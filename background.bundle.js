"use strict";

const historyKey = "shazam_matches";
const settingsKey = "spotify_ui_settings";
let pending = Promise.resolve();
let spotifyTab;

async function changeHistory(message) {
  const values = await chrome.storage.local.get([historyKey, settingsKey]);
  const history = Array.isArray(values[historyKey]) ? values[historyKey] : [];

  if (message.type === "trackmatch") {
    if (values[settingsKey]?.saveHistory === false) return history;
    const updated = history.filter((track) => String(track.trackId) !== String(message.match.trackId));
    updated.push(message.match);
    await chrome.storage.local.set({ [historyKey]: updated });
    return updated;
  }

  const updated = message.type === "clearHistory" ? [] :
    history.filter((track) => String(track.trackId) !== String(message.trackId));
  await chrome.storage.local.set({ [historyKey]: updated });
  return updated;
}

chrome.tabs.onRemoved.addListener((tabId) => {
  if (spotifyTab?.id === tabId) spotifyTab = undefined;
});

chrome.tabs.onUpdated.addListener((tabId, change) => {
  if (spotifyTab?.id !== tabId) return;
  if (change.status === "complete") spotifyTab.loaded = true;
  if (change.status === "loading" && spotifyTab.loaded) spotifyTab = undefined;
});

async function openSpotifyWeb(url) {
  if (!/^https:\/\/open\.spotify\.com\/(?:track\/[a-zA-Z0-9]{22}|search\/[^/?#]+)$/.test(url)) {
    throw new Error("Invalid Spotify URL");
  }
  if (spotifyTab?.url === url) {
    await chrome.tabs.update(spotifyTab.id, { active: true });
    return;
  }
  const tab = await chrome.tabs.create({ url });
  spotifyTab = { id: tab.id, url, loaded: tab.status === "complete" };
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || sender.url !== chrome.runtime.getURL("popup.html")) return;
  if (!["trackmatch", "clearHistory", "deleteTrack", "openSpotifyWeb"].includes(message.type)) return;

  const operation = pending.then(() => message.type === "openSpotifyWeb"
    ? openSpotifyWeb(message.url)
    : changeHistory(message));
  pending = operation.catch(() => {});
  operation.then((value) => respond({ value }), (error) => respond({ error: error.message }));
  return true;
});
