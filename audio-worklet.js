"use strict";

class TabAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = new Float32Array(4096);
    this.length = 0;
  }

  process(inputs) {
    const channel = inputs[0][0];
    if (!channel) return true;

    let offset = 0;
    while (offset < channel.length) {
      const count = Math.min(this.buffer.length - this.length, channel.length - offset);
      this.buffer.set(channel.subarray(offset, offset + count), this.length);
      offset += count;
      this.length += count;

      if (this.length === this.buffer.length) {
        this.port.postMessage(this.buffer, [this.buffer.buffer]);
        this.buffer = new Float32Array(4096);
        this.length = 0;
      }
    }
    return true;
  }
}

registerProcessor("tab-audio", TabAudioProcessor);
