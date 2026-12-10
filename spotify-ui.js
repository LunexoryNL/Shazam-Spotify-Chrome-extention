(() => {
  "use strict";

  const HISTORY_KEY = "shazam_matches";
  const SETTINGS_KEY = "spotify_ui_settings";
  const defaults = {
    spotifyEnabled: true,
    preferDesktop: true,
    autoOpen: false,
    saveHistory: true,
    animations: true,
    theme: "dark",
    language: "nl",
    historyLayout: "list"
  };
  const strings = {
    nl: {
      history: "Geschiedenis",
      settings: "Instellingen",
      recognize: "Tik om muziek te herkennen",
      recognizeHint: "Herken muziek uit je huidige tabblad",
      listening: "Bezig met luisteren...",
      listeningHint: "Houd het geluid even aan.",
      cancel: "Annuleren",
      openSpotify: "Open in Spotify",
      recent: "Recent herkend",
      listenAgain: "Opnieuw herkennen",
      search: "Zoek artiest of nummer",
      clear: "Alles wissen",
      emptyHistory: "Nog geen herkende nummers",
      emptyHistoryHint: "Herken een nummer en het verschijnt hier.",
      noMatch: "Geen nummer gevonden",
      noMatchHint: "Probeer het nog eens met duidelijker geluid.",
      audioError: "Geen audio gedetecteerd",
      retry: "Opnieuw proberen",
      spotifyIntegration: "Spotify-integratie",
      spotifyIntegrationHint: "Toon Spotify-acties in de extensie",
      desktop: "Spotify-desktopapp",
      desktopHint: "Open nummers bij voorkeur in de desktopapp",
      autoOpen: "Automatisch openen",
      autoOpenHint: "Probeer Spotify te openen na herkenning",
      saveHistory: "Geschiedenis opslaan",
      saveHistoryHint: "Bewaar herkende nummers op dit apparaat",
      animations: "Animaties",
      animationsHint: "Gebruik subtiele interface-animaties",
      darkMode: "Donkere modus",
      language: "Taal",
      dutch: "Nederlands",
      english: "English",
      version: "Extensie-versie",
      back: "Terug",
      clearHistory: "Geschiedenis wissen",
      confirmClear: "Alle herkende nummers wissen?",
      confirmDelete: "Dit nummer uit de geschiedenis verwijderen?",
      keep: "Behouden",
      delete: "Verwijderen",
      copied: "Gekopieerd",
      copyFailed: "Kopiëren is niet gelukt",
      spotifyOff: "Schakel Spotify-integratie in bij Instellingen.",
      spotifySearch: "Link naar Spotify kopiëren",
      resultsEmpty: "Geen zoekresultaten",
      resultsEmptyHint: "Probeer een andere titel of artiest.",
      captureError: "Geen toegang tot tabbladaudio",
      captureHint: "Open de extensie via de werkbalk op het tabblad dat geluid afspeelt.",
      networkError: "Shazam is niet bereikbaar",
      networkHint: "Controleer je verbinding en probeer het opnieuw.",
      audioHint: "Speel muziek af in het huidige tabblad en probeer opnieuw.",
      spotifyOpenFailed: "Spotify kon niet worden geopend.",
      unofficial: "Onofficiële extensie voor Shazam en Spotify",
      list: "Lijstweergave",
      grid: "Rasterweergave",
      home: "Herkenning",
      playPreview: "Fragment afspelen",
      pausePreview: "Fragment pauzeren",
      previewError: "Fragment is niet beschikbaar",
      copyTitle: "Titel kopiëren",
      copyArtist: "Artiest kopiëren",
      deleteTrack: "Verwijderen uit geschiedenis",
      deleted: "Nummer verwijderd",
      cleared: "Geschiedenis gewist",
      recognitionUnavailable: "De Shazam-herkenningsknop is niet beschikbaar.",
      webFallback: "Open Spotify Web",
      matchCount: "Shazams",
      menu: "Meer opties"
    },
    en: {
      history: "History",
      settings: "Settings",
      recognize: "Tap to identify music",
      recognizeHint: "Identify music from your current tab",
      listening: "Listening...",
      listeningHint: "Keep the audio playing for a moment.",
      cancel: "Cancel",
      openSpotify: "Open in Spotify",
      recent: "Recently recognized",
      listenAgain: "Identify another song",
      search: "Search artist or title",
      clear: "Clear all",
      emptyHistory: "No recognized songs yet",
      emptyHistoryHint: "Identify a song and it will appear here.",
      noMatch: "No song found",
      noMatchHint: "Try again with clearer audio.",
      audioError: "No audio detected",
      retry: "Try again",
      spotifyIntegration: "Spotify integration",
      spotifyIntegrationHint: "Show Spotify actions in the extension",
      desktop: "Spotify desktop app",
      desktopHint: "Prefer opening songs in the desktop app",
      autoOpen: "Open automatically",
      autoOpenHint: "Try to open Spotify after recognition",
      saveHistory: "Save history",
      saveHistoryHint: "Keep recognized songs on this device",
      animations: "Animations",
      animationsHint: "Use subtle interface animations",
      darkMode: "Dark mode",
      language: "Language",
      dutch: "Nederlands",
      english: "English",
      version: "Extension version",
      back: "Back",
      clearHistory: "Clear history",
      confirmClear: "Clear all recognized songs?",
      confirmDelete: "Remove this song from history?",
      keep: "Keep",
      delete: "Delete",
      copied: "Copied",
      copyFailed: "Could not copy",
      spotifyOff: "Enable Spotify integration in Settings.",
      spotifySearch: "Copy Spotify link",
      resultsEmpty: "No search results",
      resultsEmptyHint: "Try a different title or artist.",
      captureError: "Unable to capture tab audio",
      captureHint: "Open the extension from the toolbar on the tab playing audio.",
      networkError: "Unable to reach Shazam",
      networkHint: "Check your connection and try again.",
      audioHint: "Play music in the current tab and try again.",
      spotifyOpenFailed: "Could not open Spotify.",
      unofficial: "Unofficial extension for Shazam and Spotify",
      list: "List view",
      grid: "Grid view",
      home: "Recognition",
      playPreview: "Play preview",
      pausePreview: "Pause preview",
      previewError: "Preview unavailable",
      copyTitle: "Copy title",
      copyArtist: "Copy artist",
      deleteTrack: "Remove from history",
      deleted: "Song removed",
      cleared: "History cleared",
      recognitionUnavailable: "The Shazam recognition button is unavailable.",
      webFallback: "Open Spotify Web",
      matchCount: "Shazams",
      menu: "More options"
    }
  };
  const paths = {
    history: "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />",
    settings: "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
    desktop: "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />",
    list: "<path d=\"M3 5h.01\" /><path d=\"M3 12h.01\" /><path d=\"M3 19h.01\" /><path d=\"M8 5h13\" /><path d=\"M8 12h13\" /><path d=\"M8 19h13\" />",
    bolt: "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />",
    moon: "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />",
    globe: "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" />",
    motion: "<path d=\"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2\" />",
    close: "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
    play: "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
    pause: "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />",
    search: "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
    more: "<circle cx=\"12\" cy=\"12\" r=\"1\" /><circle cx=\"19\" cy=\"12\" r=\"1\" /><circle cx=\"5\" cy=\"12\" r=\"1\" />",
    trash: "<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
    copy: "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
    share: "<path d=\"M9 17H7A5 5 0 0 1 7 7h2\" /><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\" /><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\" />",
    external: "<path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
    back: "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />",
    artist: "<circle cx=\"12\" cy=\"8\" r=\"5\" /><path d=\"M20 21a8 8 0 0 0-16 0\" />",
    chevron: "<path d=\"m9 18 6-6-6-6\" />",
    spotify: '<path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.357a.75.75 0 0 1-1.03.249c-2.824-1.726-6.38-2.116-10.568-1.16a.75.75 0 0 1-.334-1.462c4.583-1.047 8.512-.596 11.683 1.343a.75.75 0 0 1 .249 1.03zm1.473-3.277a.94.94 0 0 1-1.29.31c-3.232-1.986-8.16-2.56-11.984-1.4a.938.938 0 1 1-.544-1.795c4.369-1.326 9.799-.686 13.508 1.592a.94.94 0 0 1 .31 1.293zm.127-3.413C15.23 8.367 8.84 8.155 5.142 9.278a1.125 1.125 0 1 1-.654-2.153c4.245-1.289 11.303-1.041 15.765 1.607a1.125 1.125 0 0 1-1.15 1.935z"></path>'
  };

  const root = document.getElementById("spotify-ui");
  if (!root || !globalThis.chrome?.storage?.local) {
    throw new Error("Spotify popup UI could not initialize: required extension elements are missing.");
  }

  let settings = { ...defaults };
  let matches = [];
  let screen = "home";
  let selectedMatch = null;
  let state = "idle";
  let contextMatch = null;
  let confirmAction = null;
  let toastTimer = 0;
  let recognitionRequest = 0;
  let desktopAttempt;
  let displayedLevel = 0;
  let visualBands = Array(14).fill(0);
  let bassEnvelope = 0;
  let midEnvelope = 0;
  let highEnvelope = 0;
  let wavePhases = [0, 0, 0];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let capturedTrackId;
  let menuAnchor;
  let dialogAnchor;
  let ready = false;
  const preview = new Audio();
  let previewTrackId;
  preview.addEventListener("ended", stopPreview);
  preview.addEventListener("error", () => {
    if (previewTrackId === undefined) return;
    stopPreview();
    showToast(t("previewError"));
  });
  let historyQuery = "";

  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  systemTheme.addEventListener("change", render);
  const t = (key) => (strings[settings.language] || strings.nl)[key] || key;
  const svg = (name, size = 20) =>
    `<svg class="glyph-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ""}</svg>`;

  const wave = (position) => `<svg class="signal-line" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="wave-${position}">
      <stop offset="0" stop-color="currentColor" stop-opacity="0"/>
      <stop offset="14%" stop-color="currentColor" stop-opacity=".35"/>
      <stop offset="30%" stop-color="currentColor" stop-opacity=".95"/>
      <stop offset="63%" stop-color="currentColor"/>
      <stop offset="86%" stop-color="currentColor" stop-opacity=".35"/>
      <stop offset="100%" stop-color="currentColor" stop-opacity="${position === "backdrop" ? ".13" : "0"}"/>
    </linearGradient></defs>
    <path d="M0 60H400" stroke="url(#wave-${position})" vector-effect="non-scaling-stroke"/>
  </svg>`;
  // The reference has two irregular, inward-growing envelopes.
  const equalizerProfiles = [
    [4, 6, 12, 25, 42, 25, 9, 5, 9, 19, 38, 55, 75, 43],
    [24, 42, 74, 56, 38, 20, 9, 6, 10, 21, 43, 26, 13, 6]
  ];
  const equalizer = `<div class="hero-equalizer" aria-hidden="true">${equalizerProfiles.map((side, sideIndex) =>
    `<div class="equalizer-side">${side.map((height, index) => {
      const proximity = (sideIndex === 0 ? index : side.length - 1 - index) / (side.length - 1);
      const alpha = .10 + .68 * proximity;
      return `<i style="--bar-height:${height}px;--bar-opacity:${alpha.toFixed(2)};--bar-duration:${2.1 + ((index * 7 + sideIndex * 3) % 8) * .19}s;--bar-delay:-${index * .17}s"></i>`;
    }).join("")}</div>`).join("")}</div>`;
  root.innerHTML = `
    <div class="spotify-shell" data-theme="dark" data-motion="on">
      <header class="spotify-header">
        <button class="brand-lockup" type="button" data-screen="home">
          <span class="brand-shazam"><span class="brand-medallion"><img src="shazam-mark.svg" alt="" /></span><span>Shazam</span></span>
          <span class="brand-divider" aria-hidden="true">×</span>
          <span class="brand-spotify">${svg("spotify", 20)}<span>Spotify</span></span>
        </button>
        <nav class="header-actions" aria-label="Main navigation">
          <button class="icon-button" type="button" data-screen="history" data-tip="history" aria-label="History">${svg("history")}</button>
          <button class="icon-button" type="button" data-screen="settings" data-tip="settings" aria-label="Settings">${svg("settings")}</button>
        </nav>
      </header>
      <main class="screen-content">
        <section class="screen-view" data-view="home">
          <div class="home-state" id="home-state">
            <section class="empty-state" id="empty-state">
              <button class="shazam-orb" type="button" data-action="recognize" aria-label="Identify music"><img src="shazam-mark.svg" alt="" /></button>
              <h1 data-text="recognize"></h1>
              <p data-text="recognizeHint"></p>
            </section>
            <section class="listening-state" id="listening-state" aria-live="polite" hidden>
              <div class="listening-backdrop">${wave("backdrop")}</div>
              <div class="listening-orb" aria-hidden="true">
                <span class="orb-ring ring-one"></span><span class="orb-ring ring-two"></span>
                <span class="orb-ring ring-three"></span>
                <span class="orb-logo"><img src="shazam-mark.svg" alt="" /></span>
              </div>
              <h1 data-text="listening"></h1>
              <p data-text="listeningHint"></p>
              <div class="listening-wave">${wave("front")}</div>
              <button class="secondary-button cancel-button" type="button" data-action="cancel">${svg("close", 17)}<span data-text="cancel"></span></button>
            </section>
            <section class="message-state" id="message-state" hidden>
              <span class="message-icon" id="message-icon">${svg("search", 27)}</span>
              <h1 id="message-title"></h1>
              <p id="message-description"></p>
              <button class="secondary-button" type="button" data-action="recognize"><span data-text="retry"></span></button>
            </section>
            <article class="track-hero" id="track-hero" hidden></article>
          </div>
          <section class="recent-section" id="recent-section" hidden>
            <div class="section-heading"><h2 data-text="recent"></h2><button class="icon-button recent-more" type="button" data-screen="history" data-label="history">${svg("chevron", 19)}</button></div>
            <div class="recent-strip" id="recent-strip"></div>
          </section>
          <button class="recognize-again" id="recognize-again" type="button" data-action="recognize" hidden>${svg("history", 17)}<span data-text="listenAgain"></span></button>
        </section>
        <section class="screen-view" data-view="history" hidden>
          <div class="history-layout">
            <button type="button" data-action="history-list" data-label="list" aria-pressed="true">${svg("history")}</button>
            <button type="button" data-action="history-grid" data-label="grid" aria-pressed="false">${svg("list")}</button>
          </div>
          <div class="page-heading">
            <h1 data-text="history"></h1>
            <button class="text-button danger-text" type="button" data-action="confirm-clear" data-text="clear"></button>
          </div>
          <label class="search-field">${svg("search", 18)}<input id="history-search" type="search" autocomplete="off" data-placeholder="search" data-label="search" /></label>
          <div class="history-list" id="history-list"></div>
          <div class="empty-history" id="empty-history" hidden><span class="empty-history-icon">${svg("history", 28)}</span><strong></strong><p></p></div>
        </section>
        <section class="screen-view" data-view="settings" hidden>
          <div class="page-heading">
            <button class="icon-button back-button" type="button" data-screen="home" aria-label="Back">${svg("back")}</button>
            <h1 data-text="settings"></h1><span class="heading-spacer"></span>
          </div>
          <div class="settings-list" id="settings-list"></div>
          <div class="version-row"><span data-text="version"></span><strong id="extension-version"></strong></div>
          <p class="unofficial-note" data-text="unofficial"></p>
        </section>
      </main>
      <div class="context-menu" id="context-menu" role="menu" hidden></div>
      <div class="modal-layer" id="modal-layer" hidden>
        <section class="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <h2 id="confirm-title"></h2><p id="confirm-description"></p>
          <div class="dialog-actions">
            <button class="secondary-button" type="button" data-action="dismiss-confirm" data-text="keep"></button>
            <button class="danger-button" type="button" data-action="accept-confirm" data-text="delete"></button>
          </div>
        </section>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    </div>`;

  const shell = root.querySelector(".spotify-shell");
  const views = [...root.querySelectorAll("[data-view]")];
  const homeState = root.querySelector("#home-state");
  const emptyState = root.querySelector("#empty-state");
  const listeningState = root.querySelector("#listening-state");
  const messageState = root.querySelector("#message-state");
  const hero = root.querySelector("#track-hero");
  const recentSection = root.querySelector("#recent-section");
  const historyList = root.querySelector("#history-list");
  const contextMenu = root.querySelector("#context-menu");
  const modalLayer = root.querySelector("#modal-layer");
  const toast = root.querySelector("#toast");

  function setTextContent() {
    root.querySelectorAll("[data-text]").forEach((element) => {
      element.textContent = t(element.dataset.text);
    });
    document.documentElement.lang = settings.language;
    root.querySelectorAll("[data-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.label));
      if (!element.matches(".history-layout button")) element.title = t(element.dataset.label);
    });
    root.querySelector(".brand-lockup").setAttribute("aria-label", t("unofficial"));
    root.querySelectorAll("[data-placeholder]").forEach((element) => {
      element.placeholder = t(element.dataset.placeholder);
    });
    root.querySelectorAll("[data-screen]").forEach((button) => {
      const key = button.dataset.tip || button.dataset.screen;
      button.title = t(key);
      if (button.matches(".header-actions button")) {
        button.setAttribute("aria-label", t(key));
        button.setAttribute("aria-pressed", String(button.dataset.screen === screen));
      }
    });
    root.querySelectorAll(".back-button").forEach((button) => {
      button.title = t("back");
      button.setAttribute("aria-label", t("back"));
    });
    root.querySelector(".shazam-orb").setAttribute("aria-label", t("recognize"));
    root.querySelector("#extension-version").textContent =
      chrome.runtime.getManifest().version;
    if (screen === "settings") renderSettings();
    if (screen === "history") renderHistory();
    if (screen === "home") renderHome();
  }

  function trackTitle(track) {
    return track?.attributes?.title || track?.title || "";
  }

  function trackArtist(track) {
    return track?.attributes?.primaryArtist || track?.artist || "";
  }

  function trackImage(track) {
    const url = track?.attributes?.images?.coverArtHq || track?.attributes?.images?.coverArt ||
      track?.image || "";
    return /^https:\/\//i.test(url) ? url : chrome.runtime.getURL("assets/nocoverart.jpeg");
  }

  function trackQuery(track) {
    return [trackArtist(track), trackTitle(track)].filter(Boolean).join(" ").trim();
  }

  function trackTime(track) {
    const value = Number(track?.matchTime || track?.timestamp || 0);
    return Number.isFinite(value) && value > 0 ? value : 0;
  }

  function relativeTime(timestamp) {
    if (!timestamp) return "";
    const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
    if (settings.language === "en") {
      if (minutes < 1) return "just now";
      if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
      const days = Math.floor(hours / 24);
      return `${days} day${days === 1 ? "" : "s"} ago`;
    }
    if (minutes < 1) return "zojuist";
    if (minutes < 60) return `${minutes} ${minutes === 1 ? "minuut" : "minuten"} geleden`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ${hours === 1 ? "uur" : "uur"} geleden`;
    const days = Math.floor(hours / 24);
    return `${days} ${days === 1 ? "dag" : "dagen"} geleden`;
  }

  function sortedMatches() {
    return matches.slice().sort((a, b) => trackTime(b) - trackTime(a));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function showScreen(nextScreen) {
    if (screen !== nextScreen) {
      root.querySelector("main").scrollTop = 0;
      stopPreview();
      if (nextScreen !== "home") {
        recognition.stopVisualCapture();
        capturedTrackId = undefined;
      }
    }
    screen = nextScreen;
    views.forEach((view) => {
      view.hidden = view.dataset.view !== screen;
    });
    closeMenu();
    shell.dataset.activeView = screen;
    render();
  }

  function render() {
    shell.dataset.theme = settings.theme === "system"
      ? (systemTheme.matches ? "dark" : "light") : settings.theme;
    shell.dataset.motion = settings.animations ? "on" : "off";
    setTextContent();
  }

  function setTrackImage(img, track) {
    img.alt = "";
    img.addEventListener("error", () => {
      if (!img.dataset.fallback) {
        img.dataset.fallback = "used";
        img.src = chrome.runtime.getURL("assets/nocoverart.jpeg");
      }
    }, { once: true });
    img.src = trackImage(track);
  }

  function makeButton(className, action, label, iconName, trackId) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.action = action;
    if (trackId) button.dataset.trackId = String(trackId);
    if (label) {
      button.setAttribute("aria-label", label);
      button.title = label;
    }
    if (action === "menu") {
      button.setAttribute("aria-haspopup", "menu");
      button.setAttribute("aria-expanded", "false");
    }
    if (iconName) button.innerHTML = svg(iconName, 18);
    if (action === "spotify") {
      button.innerHTML = className.includes("spotify-icon-button")
        ? svg("spotify", 19)
        : `${svg("spotify", 19)}<span>${t("openSpotify")}</span>${svg("external", 16)}`;
    }
    return button;
  }

  function renderHome() {
    const currentTrack = selectedMatch;
    const isListening = state === "listening";
    const messages = {
      noMatch: ["noMatch", "noMatchHint"],
      noAudio: ["audioError", "audioHint"],
      capture: ["captureError", "captureHint"],
      network: ["networkError", "networkHint"]
    };
    const error = messages[state];
    const hasError = Boolean(error);
    emptyState.hidden = Boolean(currentTrack) || isListening || hasError;
    listeningState.hidden = !isListening;
    messageState.hidden = !hasError;
    hero.hidden = !currentTrack || isListening || hasError;
    root.querySelector("#recognize-again").hidden = !currentTrack || isListening || hasError;

    if (hasError) {
      root.querySelector("#message-title").textContent = t(error[0]);
      root.querySelector("#message-description").textContent = t(error[1]);
    }

    if (currentTrack && !isListening && !hasError) {
      hero.innerHTML = equalizer;
      if (String(currentTrack.trackId) === capturedTrackId) updateResultBars();
      const glow = document.createElement("div");
      glow.className = "artwork-glow";
      glow.setAttribute("aria-hidden", "true");
      const glowImage = document.createElement("img");
      setTrackImage(glowImage, currentTrack);
      glow.append(glowImage);
      const image = document.createElement("img");
      image.className = "hero-artwork";
      setTrackImage(image, currentTrack);

      const copy = document.createElement("div");
      copy.className = "hero-copy";
      const title = document.createElement("h1");
      title.title = trackTitle(currentTrack);
      title.textContent = trackTitle(currentTrack) || (settings.language === "en" ? "Unknown track" : "Onbekend nummer");
      const artist = document.createElement("p");
      artist.textContent = trackArtist(currentTrack);
      const count = document.createElement("span");
      count.className = "hero-count";
      const tagCount = Number(currentTrack.tagCount);
      if (Number.isFinite(tagCount) && tagCount > 0) {
        const mark = document.createElement("img");
        mark.src = "shazam-mark.svg";
        mark.alt = "";
        count.append(mark, `${tagCount.toLocaleString(settings.language)} ${t("matchCount")}`);
      } else count.hidden = true;
      copy.append(title, artist, count);

      const actions = document.createElement("div");
      actions.className = "hero-actions";
      if (settings.spotifyEnabled && spotifyLinks(currentTrack)) {
        actions.append(makeButton("spotify-button", "spotify", t("openSpotify"), null, currentTrack.trackId));
      }
      const menuButton = makeButton("round-action", "menu", t("menu"), "more", currentTrack.trackId);
      menuButton.title = t("menu");
      actions.append(menuButton);
      hero.append(glow, image, copy, actions);
      const fallback = document.createElement("button");
      fallback.type = "button";
      fallback.className = "text-button desktop-fallback";
      fallback.dataset.action = "spotify-web";
      fallback.dataset.trackId = String(currentTrack.trackId);
      fallback.textContent = t("webFallback");
      fallback.hidden = !settings.spotifyEnabled || !settings.preferDesktop || desktopAttempt !== String(currentTrack.trackId);
      hero.append(fallback);
    }

    const recent = sortedMatches().slice(0, 5);
    recentSection.hidden = !recent.length || isListening || hasError;
    root.querySelector(".shazam-orb").disabled = !ready;
    renderRecent(recent);
  }

  function previewUrl(track) {
    const url = track?.attributes?.streaming?.preview;
    return typeof url === "string" && url.startsWith("https://") ? url : null;
  }

  function refreshPreviewButtons() {
    root.querySelectorAll('[data-action="preview"]').forEach((button) => {
      const playing = button.dataset.trackId === previewTrackId;
      const label = t(playing ? "pausePreview" : "playPreview");
      button.title = label;
      button.setAttribute("aria-label", label);
      button.querySelector(".recent-play").innerHTML = svg(playing ? "pause" : "play", 18);
    });
  }

  function stopPreview() {
    if (previewTrackId === undefined) return;
    previewTrackId = undefined;
    preview.pause();
    preview.removeAttribute("src");
    preview.load();
    refreshPreviewButtons();
  }

  async function togglePreview(track) {
    const id = String(track?.trackId);
    if (id === previewTrackId) {
      stopPreview();
      return;
    }
    const url = previewUrl(track);
    if (!url) return;
    previewTrackId = id;
    preview.src = url;
    refreshPreviewButtons();
    try {
      await preview.play();
    } catch (error) {
      if (error.name === "AbortError" || id !== previewTrackId) return;
      stopPreview();
      showToast(t("previewError"));
    }
  }

  function renderRecent(items) {
    const strip = root.querySelector("#recent-strip");
    strip.replaceChildren();
    for (const track of items) {
      const card = document.createElement("div");
      card.className = "recent-card";
      const hasPreview = Boolean(previewUrl(track));
      const tile = makeButton("recent-art", hasPreview ? "preview" : "select-track", trackTitle(track), null, track.trackId);
      const img = document.createElement("img");
      setTrackImage(img, track);
      tile.append(img);
      if (hasPreview) {
        const play = document.createElement("span");
        play.className = "recent-play";
        tile.append(play);
      }
      const title = makeButton("recent-title", "select-track", trackTitle(track), null, track.trackId);
      title.textContent = trackTitle(track);
      card.append(tile, title);
      strip.append(card);
    }
    refreshPreviewButtons();
  }

  function renderHistory() {
    const query = historyQuery.trim().toLocaleLowerCase();
    const items = sortedMatches().filter((track) =>
      `${trackTitle(track)} ${trackArtist(track)}`.toLocaleLowerCase().includes(query)
    );
    historyList.dataset.layout = settings.historyLayout;
    root.querySelector('[data-action="history-list"]').setAttribute("aria-pressed", String(settings.historyLayout !== "grid"));
    root.querySelector('[data-action="history-grid"]').setAttribute("aria-pressed", String(settings.historyLayout === "grid"));
    root.querySelector('[data-view="history"] [data-action="confirm-clear"]').disabled = !matches.length;
    historyList.replaceChildren();
    items.forEach((track) => {
      const row = document.createElement("article");
      row.className = "history-card";
      const image = document.createElement("img");
      image.className = "history-artwork";
      setTrackImage(image, track);

      const details = document.createElement("button");
      details.type = "button";
      details.className = "history-details";
      details.dataset.action = "select-track";
      details.dataset.trackId = String(track.trackId || "");
      const title = document.createElement("strong");
      title.textContent = trackTitle(track);
      title.title = title.textContent;
      const artist = document.createElement("span");
      artist.textContent = trackArtist(track);
      const time = document.createElement("small");
      time.textContent = relativeTime(trackTime(track));
      details.append(title, artist, time);

      const actions = document.createElement("div");
      actions.className = "history-actions";
      if (settings.spotifyEnabled && spotifyLinks(track)) actions.append(makeButton("spotify-icon-button", "spotify", t("openSpotify"), "spotify", track.trackId));
      actions.append(makeButton("icon-button more-action", "menu", t("menu"), "more", track.trackId));
      if (settings.spotifyEnabled && settings.preferDesktop && desktopAttempt === String(track.trackId)) {
        const fallback = document.createElement("button");
        fallback.type = "button";
        fallback.className = "text-button desktop-fallback";
        fallback.dataset.action = "spotify-web";
        fallback.dataset.trackId = String(track.trackId);
        fallback.textContent = t("webFallback");
        row.append(image, details, actions, fallback);
      } else row.append(image, details, actions);
      historyList.append(row);
    });
    const empty = root.querySelector("#empty-history");
    empty.hidden = items.length > 0;
    empty.querySelector("strong").textContent = t(query ? "resultsEmpty" : "emptyHistory");
    empty.querySelector("p").textContent = t(query ? "resultsEmptyHint" : "emptyHistoryHint");
  }

  function settingRow({ key, title, description, type = "switch" }) {
    const row = document.createElement("div");
    row.className = "setting-row";
    const text = document.createElement("div");
    text.className = "setting-copy";
    const heading = document.createElement("strong");
    heading.textContent = t(title);
    const hint = document.createElement("span");
    hint.textContent = description ? t(description) : "";
    text.append(heading);
    if (description) text.append(hint);
    const icons = { spotifyEnabled: "spotify", preferDesktop: "desktop", autoOpen: "bolt",
      saveHistory: "history", animations: "motion", theme: "moon", language: "globe" };
    const icon = document.createElement("div");
    icon.className = "setting-icon";
    icon.innerHTML = svg(icons[key], 20);
    row.append(icon, text);

    if (type === "switch") {
      const control = document.createElement("button");
      control.type = "button";
      control.className = "switch-control";
      control.dataset.setting = key;
      control.disabled = !settings.spotifyEnabled && (key === "autoOpen" || key === "preferDesktop");
      control.setAttribute("role", "switch");
      control.setAttribute("aria-checked", String(Boolean(settings[key])));
      control.setAttribute("aria-label", t(title));
      control.append(document.createElement("span"));
      row.append(control);
    } else {
      const select = document.createElement("select");
      select.className = "setting-select";
      select.dataset.setting = key;
      select.setAttribute("aria-label", t(title));
      const options = type === "language"
        ? [["nl", t("dutch")], ["en", t("english")]]
        : [["dark", settings.language === "en" ? "Always" : "Altijd (aanbevolen)"], ["system", settings.language === "en" ? "System" : "Systeem"], ["light", settings.language === "en" ? "Light" : "Licht"]];
      options.forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        option.selected = settings[key] === value;
        select.append(option);
      });
      row.append(select);
    }
    return row;
  }

  function renderSettings() {
    const list = root.querySelector("#settings-list");
    if (!list) return;
    list.replaceChildren(
      settingRow({ key: "spotifyEnabled", title: "spotifyIntegration", description: "spotifyIntegrationHint" }),
      settingRow({ key: "autoOpen", title: "autoOpen", description: "autoOpenHint" }),
      settingRow({ key: "saveHistory", title: "saveHistory", description: "saveHistoryHint" }),
      settingRow({ key: "theme", title: "darkMode", type: "theme" }),
      settingRow({ key: "language", title: "language", type: "language" }),
      settingRow({ key: "preferDesktop", title: "desktop", description: "desktopHint" }),
      settingRow({ key: "animations", title: "animations", description: "animationsHint" })
    );
    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "setting-clear";
    clearButton.dataset.action = "confirm-clear";
    clearButton.innerHTML = svg("trash", 18);
    clearButton.append(t("clearHistory"));
    clearButton.disabled = !matches.length;
    list.append(clearButton);
  }

  function getTrack(trackId) {
    if (selectedMatch && String(selectedMatch.trackId) === String(trackId)) return selectedMatch;
    return matches.find((item) => String(item.trackId) === String(trackId)) || null;
  }

  function spotifyLinks(track) {
    if (!track) return null;
    const attributes = track.attributes || {};
    const metadata = track.metadata || {};
    const providers = [
      track.spotifyTrackId, attributes.spotifyTrackId, track.spotifyId, attributes.spotifyId,
      track.spotify, attributes.spotify, metadata.openin?.spotify, attributes.openin?.spotify,
      track.spotifyUrl, attributes.spotifyUrl, track.spotifyUri, attributes.spotifyUri,
      attributes.streaming?.spotify, attributes.streaming?.deeplink,
      ...(Array.isArray(attributes.streaming?.providers)
        ? attributes.streaming.providers.filter((provider) => provider?.id === "spotify") : [])
    ];
    for (const provider of providers) {
      const value = typeof provider === "object" && provider
        ? (provider.uri || provider.url || provider.trackId || provider.link || provider.deeplink) : provider;
      if (typeof value !== "string") continue;
      const id = /^(?:spotify:track:|https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?track\/)?([A-Za-z0-9]{22})(?:[?#].*)?$/.exec(value)?.[1];
      if (id) return { desktop: "spotify:track:" + id, web: "https://open.spotify.com/track/" + id };
    }
    const query = trackQuery(track);
    if (!query) return null;
    const encoded = encodeURIComponent(query.toWellFormed());
    return { desktop: "spotify:search:" + encoded, web: "https://open.spotify.com/search/" + encoded };
  }

  async function send(message) {
    const response = await chrome.runtime.sendMessage(message);
    if (!response || response.error) throw new Error(response?.error ?? "Extension message failed");
    return response.value;
  }

  function openSpotify(track) {
    const links = spotifyLinks(track);
    if (!settings.spotifyEnabled || !links) return;
    if (!settings.preferDesktop) {
      openSpotifyWeb(track);
      return;
    }
    desktopAttempt = String(track.trackId);
    chrome.tabs.update({ url: links.desktop }).catch(() => showToast(t("spotifyOpenFailed")));
    render();
  }

  async function openSpotifyWeb(track) {
    const links = spotifyLinks(track);
    if (!settings.spotifyEnabled || !links) return;
    try {
      await send({ type: "openSpotifyWeb", url: links.web });
    } catch {
      showToast(t("spotifyOpenFailed"));
    }
  }

  function closeMenu(restoreFocus = false) {
    contextMenu.hidden = true;
    contextMatch = null;
    menuAnchor?.setAttribute("aria-expanded", "false");
    if (restoreFocus) menuAnchor?.focus();
    menuAnchor = null;
  }

  function openMenu(trackId, anchor) {
    const track = getTrack(trackId);
    if (!track) return;
    closeMenu();
    contextMatch = track;
    menuAnchor = anchor;
    anchor.setAttribute("aria-expanded", "true");
    contextMenu.replaceChildren();
    const items = [
      ["spotify", "openSpotify", "spotify"],
      ["spotify-web", "webFallback", "external"],
      ["copy-search", "spotifySearch", "share"],
      ["copy-title", "copyTitle", "copy"],
      ["copy-artist", "copyArtist", "artist"],
      ["delete", "deleteTrack", "trash"]
    ];
    items.forEach(([action, label, iconName], index) => {
      if (["spotify", "spotify-web", "copy-search"].includes(action) &&
          (!settings.spotifyEnabled || !spotifyLinks(track))) return;
      if (action === "spotify-web" && !settings.preferDesktop) return;
      if (action === "delete" && !matches.some((item) => String(item.trackId) === String(track.trackId))) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `menu-item${action === "delete" ? " menu-delete" : ""}${index === 1 ? " menu-separator" : ""}`;
      button.dataset.action = `menu-${action}`;
      button.setAttribute("role", "menuitem");
      button.innerHTML = `${svg(iconName, 17)}<span></span>`;
      button.querySelector("span").textContent = t(label);
      contextMenu.append(button);
    });
    contextMenu.hidden = false;
    const rect = anchor.getBoundingClientRect();
    const menuRect = contextMenu.getBoundingClientRect();
    const shellRect = shell.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.right - menuRect.width, shellRect.right - menuRect.width - 12));
    const top = Math.max(68, Math.min(rect.bottom + 6, shellRect.bottom - menuRect.height - 12));
    contextMenu.style.left = `${left - shellRect.left}px`;
    contextMenu.style.top = `${top - shellRect.top}px`;
    contextMenu.querySelector("button")?.focus({ preventScroll: true });
  }

  function confirm(message, callback) {
    root.querySelector("#confirm-title").textContent = message;
    root.querySelector("#confirm-description").textContent = "";
    confirmAction = callback;
    dialogAnchor = document.activeElement;
    modalLayer.hidden = false;
    root.querySelector(".spotify-header").inert = true;
    root.querySelector("main").inert = true;
    root.querySelector('[data-action="dismiss-confirm"]').focus();
  }

  function dismissConfirm() {
    const action = confirmAction;
    confirmAction = null;
    modalLayer.hidden = true;
    root.querySelector(".spotify-header").inert = false;
    root.querySelector("main").inert = false;
    dialogAnchor?.focus();
    dialogAnchor = null;
    return action;
  }

  async function persistSettings(changes, anchor) {
    const previous = settings;
    settings = { ...settings, ...changes };
    const current = settings;
    render();
    const selector = anchor?.dataset.setting
      ? `[data-setting="${anchor.dataset.setting}"]` : `[data-action="${anchor?.dataset.action}"]`;
    root.querySelector(selector)?.focus({ preventScroll: true });
    try {
      await chrome.storage.local.set({ [SETTINGS_KEY]: current });
    } catch (error) {
      if (settings === current) settings = previous;
      render();
      showToast(error.message);
    }
  }

  async function mutateHistory(message, success) {
    try {
      matches = await send(message);
      if (message.type === "clearHistory" || String(selectedMatch?.trackId) === String(message.trackId)) {
        recognition.stopVisualCapture();
        selectedMatch = null;
      }
      render();
      showToast(t(success));
    } catch (error) {
      showToast(error.message);
    }
  }

  function deleteTrack(track) {
    return mutateHistory({ type: "deleteTrack", trackId: track.trackId }, "deleted");
  }

  function clearHistory() {
    return mutateHistory({ type: "clearHistory" }, "cleared");
  }

  function copyText(value) {
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    showToast(copied ? t("copied") : t("copyFailed"));
  }

  function handleMenuAction(action) {
    const track = contextMatch;
    closeMenu(true);
    if (!track) return;
    if (action === "spotify") openSpotify(track);
    else if (action === "spotify-web") openSpotifyWeb(track);
    else if (action === "copy-search") copyText(spotifyLinks(track)?.web || "");
    else if (action === "copy-title") copyText(trackTitle(track));
    else if (action === "copy-artist") copyText(trackArtist(track));
    else if (action === "delete") confirm(t("confirmDelete"), () => deleteTrack(track));
  }

  const listeningLines = [
    {shape: listeningState.querySelector(".listening-backdrop path")},
    {shape: listeningState.querySelector(".listening-wave path")}
  ];

  // Convert the measured FFT to 14 logarithmic bands from bass to treble.
  function spectrumBands(frequencies, sampleRate = 48000) {
    const binHz = sampleRate / (frequencies.length * 2);
    return Array.from({ length: 14 }, (_, band) => {
      const first = Math.max(1, Math.floor(45 * (12000 / 45) ** (band / 14) / binHz));
      const last = Math.min(frequencies.length, Math.max(first + 1,
        Math.ceil(45 * (12000 / 45) ** ((band + 1) / 14) / binHz)));
      let sum = 0, peak = 0;
      for (let bin = first; bin < last; bin++) {
        const value = (frequencies[bin] || 0) / 255;
        sum += value * value;
        peak = Math.max(peak, value);
      }
      return Math.max(0, Math.min(1, .65 * peak + .35 * Math.sqrt(sum / Math.max(1, last - first))));
    });
  }

  // Exponential attack/release at the analyser's ~60 Hz update rate.
  // Bass is rounded off more slowly; mids and treble can hit much harder.
  function followEnvelope(previous, next, attackMs, releaseMs) {
    const duration = next > previous ? attackMs : releaseMs;
    return previous + (next - previous) * (1 - Math.exp(-16.67 / duration));
  }

  function groupEnergy(bands, start, end) {
    const values = bands.slice(start, end).sort((a, b) => b - a);
    const count = Math.min(3, values.length);
    let sum = 0;
    for (let i = 0; i < count; i++) sum += values[i];
    const energy = count ? .7 * values[0] + .3 * sum / count : 0;
    return Math.pow(Math.max(0, (energy - .07) / .93), .95);
  }

  // The actual frequency mix shapes the path: bass has long, broad waves,
  // mids form more numerous lobes, and high notes add finer, faster ripples.
  // A fixed sample grid and continuous phases avoid sudden jumps.
  function waveformPath(line = 1, levels = [bassEnvelope, midEnvelope, highEnvelope], phases = wavePhases) {
    const count = 64;
    const dx = 400 / count;
    const weights = line ? [24, 46, 51] : [17, 26, 30];
    const cycles = [1.65, 3.6, 6.5];
    const points = Array.from({length: count + 1}, (_, i) => {
      const t = i / count;
      // The tapered ends preserve the reference's fading horizontal baseline.
      const taper = Math.pow(Math.sin(Math.PI * t), 1.15);
      const value = levels.reduce((sum, level, band) =>
        sum + weights[band] * level * Math.sin(2 * Math.PI * cycles[band] * t - phases[band] + line * .45 * (band + 1)), 0);
      return taper * value;
    });
    const maximum = Math.max(1, ...points.map(Math.abs));
    const scale = Math.min(1, 49 / maximum);
    const y = points.map(value => 60 + value * scale);
    // Catmull-Rom to cubic Bezier: smooth slopes at each shared point,
    // with no per-point hard clipping or angular polyline.
    let path = "M0 60";
    for (let i = 0; i < count; i++) {
      const previous = y[Math.max(0, i - 1)];
      const current = y[i];
      const next = y[i + 1];
      const after = y[Math.min(count, i + 2)];
      const control1 = current + (next - previous) / 6;
      const control2 = next - (after - current) / 6;
      path += ` C${((i + 1/3) * dx).toFixed(2)} ${control1.toFixed(2)} ${((i + 2/3) * dx).toFixed(2)} ${control2.toFixed(2)} ${((i + 1) * dx).toFixed(2)} ${next.toFixed(2)}`;
    }
    return path;
  }

  function updateResultBars() {
    const motion = settings.animations && !reducedMotion.matches;
    const shared = .46 * bassEnvelope + 1.05 * midEnvelope + 1.15 * highEnvelope;
    hero.querySelectorAll(".hero-equalizer i").forEach((bar, index) => {
      const band = index < 14 ? 13 - index : index - 14;
      const local = visualBands[band] || 0;
      // The base heights retain the distinctive inward-growing silhouette.
      // Mids/treble generate much larger movement than the bass breathing.
      const tonal = band < 4 ? .35 * bassEnvelope : band < 10 ? .75 * midEnvelope : .90 * highEnvelope;
      const scale = motion ? .08 + displayedLevel * (shared + tonal + .25 * local) : 1;
      bar.style.setProperty("--bar-scale", String(Math.max(.08, Math.min(2.55, scale))));
    });
  }

  function drawWaveform(frequencies, level, sampleRate, ended = false) {
    if (ended) {
      resetWaveform();
      updateResultBars();
      return;
    }
    // A soft RMS gate rejects silence but does not suppress quiet upper harmonics.
    const audible = level < .0008 ? 0 : Math.min(1, Math.pow(level / .025, .48));
    displayedLevel = followEnvelope(displayedLevel, audible, 33, 155);
    if (displayedLevel < .005) displayedLevel = 0;
    const measured = spectrumBands(frequencies, sampleRate);
    visualBands = visualBands.map((old, i) =>
      followEnvelope(old, audible ? measured[i] : 0, i < 4 ? 72 : 30, i < 4 ? 250 : 115));

    // At 45-12000 Hz logarithmically spread across 14 bands:
    // bass 45-222 Hz, midrange 222-2429 Hz, treble 2429-12000 Hz.
    bassEnvelope = followEnvelope(bassEnvelope, audible * groupEnergy(measured, 0, 4), 85, 270);
    midEnvelope = followEnvelope(midEnvelope, audible * groupEnergy(measured, 4, 10), 34, 135);
    highEnvelope = followEnvelope(highEnvelope, audible * groupEnergy(measured, 10, 14), 30, 115);

    // Continuous movement: high frequencies travel more quickly.
    // The energy envelopes determine the amount of each visible wave.
    const speeds = [.045, .115, .225];
    const levels = [bassEnvelope, midEnvelope, highEnvelope];
    wavePhases = wavePhases.map((phase, i) =>
      (phase + speeds[i] * (.6 + .4 * levels[i])) % (2 * Math.PI));

    if (settings.animations && !reducedMotion.matches) {
      if (state === "listening") {
        listeningLines.forEach(({shape}, line) => {
          shape.setAttribute("d", waveformPath(line));
        });
        listeningState.style.setProperty("--audio-level", String(Math.min(1, .65 * bassEnvelope + .55 * midEnvelope + .55 * highEnvelope)));
        // Exactly the same smoothed bass envelope drives the wave and logo.
        // Mid/high frequencies keep moving the wave without pulsing the logo.
        listeningState.style.setProperty("--bass-level", String(Math.max(0, Math.min(1, bassEnvelope))));
      } else if (screen === "home" && String(selectedMatch?.trackId) === capturedTrackId) {
        updateResultBars();
      }
    }
  }

  function resetWaveform() {
    displayedLevel = 0;
    visualBands.fill(0);
    bassEnvelope = midEnvelope = highEnvelope = 0;
    wavePhases = [0, 0, 0];
    for (const {shape} of listeningLines) shape.setAttribute("d", "M0 60H400");
    listeningState.style.removeProperty("--audio-level");
    listeningState.style.removeProperty("--bass-level");
  }

  async function startRecognition() {
    if (!ready || state === "listening") return;
    const request = ++recognitionRequest;
    stopPreview();
    resetWaveform();
    capturedTrackId = undefined;
    desktopAttempt = undefined;
    state = "listening";
    showScreen("home");
    root.querySelector(".cancel-button").focus();
    let track;
    try {
      track = await recognition.start((frequencies, level, sampleRate, ended) => {
        if (request === recognitionRequest) drawWaveform(frequencies, level, sampleRate, ended);
      });
    } catch (error) {
      if (request !== recognitionRequest) return;
      state = error.name === "TimeoutError" ? "capture" : error.message;
      if (!["capture", "network", "noAudio", "noMatch"].includes(state)) state = "network";
      showScreen("home");
      root.querySelector("#message-state button").focus({ preventScroll: true });
      return;
    }
    if (request !== recognitionRequest) return;
    state = "idle";
    selectedMatch = track;
    capturedTrackId = String(track.trackId);
    if (!settings.animations || reducedMotion.matches) recognition.stopVisualCapture();
    showScreen("home");
    try {
      matches = await send({ type: "trackmatch", match: track });
      if (request !== recognitionRequest) return;
      render();
    } catch (error) {
      showToast(error.message);
    }
    if (settings.autoOpen && request === recognitionRequest) openSpotify(track);
  }

  function cancelRecognition() {
    recognitionRequest++;
    recognition.cancel();
    capturedTrackId = undefined;
    resetWaveform();
    state = "idle";
    render();
    root.querySelector(hero.hidden ? ".shazam-orb" : "#recognize-again").focus({ preventScroll: true });
  }

  root.addEventListener("click", (event) => {
    if (!contextMenu.hidden && !event.target.closest("#context-menu")) {
      const sameAnchor = menuAnchor?.contains(event.target);
      closeMenu();
      if (sameAnchor) return;
    }
    const screenButton = event.target.closest("button[data-screen]");
    if (screenButton) {
      showScreen(screenButton.dataset.screen);
      return;
    }
    const settingControl = event.target.closest("[data-setting]");
    if (settingControl) {
      const key = settingControl.dataset.setting;
      if (settingControl.tagName === "SELECT") {
        return;
      } else {
        persistSettings({ [key]: !settings[key] }, settingControl);
      }
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) {
      if (!event.target.closest("#context-menu")) closeMenu();
      return;
    }
    const action = actionButton.dataset.action;
    const trackId = actionButton.dataset.trackId;
    if (action === "recognize") startRecognition();
    else if (action === "cancel") cancelRecognition();
    else if (action === "spotify") openSpotify(getTrack(trackId));
    else if (action === "spotify-web") openSpotifyWeb(getTrack(trackId));
    else if (action === "preview") togglePreview(getTrack(trackId));
    else if (action === "history-list" || action === "history-grid") {
      persistSettings({ historyLayout: action.slice(8) }, actionButton);
    }
    else if (action === "menu") openMenu(trackId, actionButton);
    else if (action === "select-track") {
      if (state === "listening") return;
      recognition.stopVisualCapture();
      capturedTrackId = undefined;
      selectedMatch = getTrack(trackId);
      stopPreview();
      state = "idle";
      showScreen("home");
    } else if (action.startsWith("menu-")) handleMenuAction(action.slice(5));
    else if (action === "confirm-clear") confirm(t("confirmClear"), clearHistory);
    else if (action === "dismiss-confirm") dismissConfirm();
    else if (action === "accept-confirm") dismissConfirm()?.();
  });

  root.addEventListener("input", (event) => {
    if (event.target.id === "history-search") {
      historyQuery = event.target.value;
      renderHistory();
    }
  });

  root.addEventListener("change", (event) => {
    if (event.target.matches("select[data-setting]")) {
      persistSettings({ [event.target.dataset.setting]: event.target.value }, event.target);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modalLayer.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismissConfirm();
      } else if (event.key === "Tab") {
        const buttons = [...modalLayer.querySelectorAll("button")];
        if (document.activeElement === buttons[event.shiftKey ? 0 : 1]) {
          event.preventDefault();
          buttons[event.shiftKey ? 1 : 0].focus();
        }
      }
      return;
    }
    if (!contextMenu.hidden) {
      const buttons = [...contextMenu.querySelectorAll("button")];
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeMenu(true);
      } else if (["ArrowDown", "ArrowUp"].includes(event.key)) {
        event.preventDefault();
        const index = buttons.indexOf(document.activeElement);
        const offset = event.key === "ArrowDown" ? 1 : -1;
        buttons[(index + offset + buttons.length) % buttons.length]?.focus();
      } else if (event.key === "Tab") closeMenu(true);
    }
  });

  root.querySelector("main").addEventListener("scroll", () => closeMenu());
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[HISTORY_KEY]) return;
    const value = changes[HISTORY_KEY].newValue;
    matches = Array.isArray(value) ? value : [];
    closeMenu();
    render();
  });

  async function initialize() {
    render();
    try {
      const result = await chrome.storage.local.get([HISTORY_KEY, SETTINGS_KEY]);
      matches = Array.isArray(result[HISTORY_KEY]) ? result[HISTORY_KEY] : [];
      settings = { ...defaults, ...(result[SETTINGS_KEY] || {}) };
    } catch (error) {
      showToast(error.message);
    }
    ready = true;
    render();
  }

  resetWaveform();
  initialize();
})();

