"use strict";

// The original Shazam worker and WASM produce the audio fingerprint.
// This adapter owns one tab capture and one abort signal per recognition.
const recognition = (() => {
  const matchEndpoint = "https://www.shazam.com/services/webrec/match_extensionv2";
  const workerUrl = chrome.runtime.getURL("11.bundle.js");
  const sigxJSPath = chrome.runtime.getURL("8f9fb4225afac2882f56.js");
  let session;
  let visualCapture;

  function detachFingerprint(active) {
    if (!active.processor) return;
    try { active.source?.disconnect(active.processor); } catch {}
    active.processor.port.onmessage = null;
    active.processor.port.close();
    active.processor.disconnect();
    active.processor = null;
  }

  function closeCapture(active) {
    if (active.closed) return;
    active.closed = true;
    cancelAnimationFrame(active.frame);
    detachFingerprint(active);
    active.analyser?.disconnect();
    active.source?.disconnect();
    active.stream?.getTracks().forEach((track) => track.stop());
    active.context?.close().catch(() => {});
  }

  function stopVisualCapture() {
    if (!visualCapture) return;
    const active = visualCapture;
    visualCapture = undefined;
    closeCapture(active);
    active.onAudioFrame?.(new Uint8Array(1024), 0, active.context?.sampleRate || 48000, true);
  }

  function cancel() {
    session?.abort();
    stopVisualCapture();
  }

  function capture(signal) {
    return new Promise((resolve, reject) => {
      const abort = () => reject(signal.reason);
      signal.addEventListener("abort", abort, { once: true });
      chrome.tabCapture.capture({ audio: true }, (stream) => {
        signal.removeEventListener("abort", abort);
        const captureError = chrome.runtime.lastError;
        if (signal.aborted) {
          stream?.getTracks().forEach((track) => track.stop());
          return;
        }
        if (captureError || !stream) reject(new Error("capture"));
        else resolve(stream);
      });
    });
  }

  function fingerprint(audioF32, sampleRate, signal) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerUrl);
      const finish = (callback, value) => {
        worker.terminate();
        signal.removeEventListener("abort", abort);
        callback(value);
      };
      const abort = () => finish(reject, signal.reason);
      signal.addEventListener("abort", abort, { once: true });
      worker.onmessage = ({ data }) => {
        if (data.type === "sigready") finish(resolve, data.signatureArray);
        else finish(reject, new Error("recognition"));
      };
      worker.onerror = (event) => {
        event.preventDefault();
        finish(reject, new Error("recognition"));
      };
      worker.postMessage({ type: "getSigX", audioF32, index: 0, sampleRate, sigxJSPath }, [audioF32.buffer]);
    });
  }

  function base64(bytes) {
    let binary = "";
    const unsigned = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    for (let offset = 0; offset < unsigned.length; offset += 32768) {
      binary += String.fromCharCode(...unsigned.subarray(offset, offset + 32768));
    }
    return btoa(binary);
  }

  async function installation() {
    const { inidDetails, country } = await chrome.storage.local.get(["inidDetails", "country"]);
    const now = Math.floor(Date.now() / 1000);
    if (inidDetails?.inid && inidDetails.inidExpiry > now) return { inid: inidDetails.inid, country };
    const inid = crypto.randomUUID();
    await chrome.storage.local.set({ inidDetails: { inid, inidExpiry: now + 31536000 } });
    return { inid, country };
  }

  async function match(audio, rate, identity, signal) {
    const signature = await fingerprint(audio, rate, signal);
    const response = await fetch(matchEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: base64(signature),
        sessionId: crypto.randomUUID(),
        inid: identity.inid,
        lang: "en",
        country: identity.country || "US"
      }),
      signal
    });
    if (!response.ok) throw new Error("network");
    const result = await response.json();
    if (!Array.isArray(result?.results?.matches)) throw new Error("network");
    return result.results.matches.find((track) => track?.trackId && track?.attributes?.title);
  }

  function observeAudio(active, source, onAudioFrame) {
    const analyser = active.analyser = active.context.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.38;
    analyser.minDecibels = -84;
    analyser.maxDecibels = -14;
    source.connect(analyser);
    active.onAudioFrame = onAudioFrame;

    const samples = new Float32Array(analyser.fftSize);
    const frequencies = new Uint8Array(analyser.frequencyBinCount);
    let previous = 0;
    function frame(time) {
      active.frame = requestAnimationFrame(frame);
      if (time - previous < 16) return;
      previous = time;
      analyser.getFloatTimeDomainData(samples);
      analyser.getByteFrequencyData(frequencies);
      let energy = 0;
      for (const sample of samples) energy += sample * sample;
      onAudioFrame(frequencies, Math.sqrt(energy / samples.length), active.context.sampleRate);
    }
    active.frame = requestAnimationFrame(frame);
  }

  function listen(active, identity, signal, onAudioFrame) {
    return new Promise((resolve, reject) => {
      const { context, stream } = active;
      const source = active.source = context.createMediaStreamSource(stream);
      const processor = active.processor = new AudioWorkletNode(context, "tab-audio", {
        channelCount: 1,
        channelCountMode: "explicit"
      });
      const chunks = [];
      const timers = [];
      let samples = 0;
      let energy = 0;
      let pending = 0;
      let results = 0;
      let lastError;
      let settled = false;

      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        timers.forEach(clearTimeout);
        signal.removeEventListener("abort", abort);
        callback(value);
      };
      const abort = () => finish(reject, signal.reason);
      signal.addEventListener("abort", abort, { once: true });
      stream.getAudioTracks().forEach((track) => {
        track.addEventListener("ended", () => finish(reject, new Error("capture")), { once: true });
      });

      processor.onprocessorerror = () => finish(reject, new Error("capture"));
      processor.port.onmessage = ({ data: chunk }) => {
        for (const sample of chunk) energy += sample * sample;
        chunks.push(chunk);
        samples += chunk.length;
      };
      observeAudio(active, source, onAudioFrame);
      source.connect(context.destination);
      source.connect(processor);
      processor.connect(context.destination);

      const attempt = async () => {
        if (samples && Math.sqrt(energy / samples) >= 0.0005) {
          const audio = new Float32Array(samples);
          let offset = 0;
          for (const chunk of chunks) {
            audio.set(chunk, offset);
            offset += chunk.length;
          }
          pending++;
          try {
            const track = await match(audio, context.sampleRate, identity, signal);
            if (track) finish(resolve, track);
            results++;
          } catch (error) {
            lastError = error;
          } finally {
            pending--;
          }
        }
        if (!pending && finalAttempt) {
          if (results) finish(reject, new Error("noMatch"));
          else finish(reject, lastError || new Error("noAudio"));
        }
      };
      let finalAttempt = false;
      for (const delay of [3000, 6000, 9000, 12000]) {
        timers.push(setTimeout(() => {
          finalAttempt = delay === 12000;
          attempt();
        }, delay));
      }
      timers.push(setTimeout(() => finish(reject, new Error("network")), 20000));
    });
  }

  async function addCount(track, sessionSignal) {
    const signal = AbortSignal.any([sessionSignal, AbortSignal.timeout(1400)]);
    try {
      const response = await fetch(
        "https://amp.shazam.com/count/v2/web/track/" + encodeURIComponent(track.trackId),
        { signal }
      );
      if (response.ok) track.tagCount = (await response.json()).total;
    } catch {
      // A failure to fetch the optional Shazam count does not affect the match.
    }
  }

  async function start(onAudioFrame) {
    cancel();
    const controller = new AbortController();
    session = controller;
    const { signal } = controller;
    const active = {};
    let track;
    const attempts = new AbortController();
    const attemptSignal = AbortSignal.any([signal, attempts.signal]);
    const captureSignal = AbortSignal.any([signal, AbortSignal.timeout(6000)]);
    try {
      active.stream = await capture(captureSignal);
      signal.throwIfAborted();
      active.context = new AudioContext();
      const [, , identity] = await Promise.all([
        active.context.resume(),
        active.context.audioWorklet.addModule(chrome.runtime.getURL("audio-worklet.js")),
        installation()
      ]);
      signal.throwIfAborted();
      track = await listen(active, identity, attemptSignal, onAudioFrame);
    } finally {
      attempts.abort();
      if (track && !signal.aborted && active.stream.getAudioTracks().some(track => track.readyState === "live")) {
        // Keep only playback and local analyser alive on the result screen.
        // No more fingerprints or network requests are generated.
        detachFingerprint(active);
        visualCapture = active;
        active.stream.getAudioTracks().forEach((audioTrack) =>
          audioTrack.addEventListener("ended", () => {
            if (visualCapture === active) stopVisualCapture();
          }, { once: true }));
      } else closeCapture(active);
    }
    track.matchTime = Date.now();
    await addCount(track, signal);
    signal.throwIfAborted();
    return track;
  }

  addEventListener("pagehide", cancel);
  return { start, cancel, stopVisualCapture };
})();

