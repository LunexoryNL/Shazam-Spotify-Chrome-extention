# Shazam × Spotify Desktop

**Current release: v2.8.6** · Chrome Extension (Manifest V3) · Windows

An unofficial, Spotify-focused redesign of the Shazam browser extension.
Recognize music playing in your active Chrome tab, view your recognition
history, and open discovered tracks directly in Spotify Desktop.

The redesigned interface retains Shazam's audio fingerprinting engine and
local recognition history, while replacing the original popup with a modern,
interactive music discovery experience.

## Preview

![Custom illustration of the redesigned Shazam and Spotify popup](docs/images/readme-hero.svg)

![Custom interface mockups of the history and settings screens](docs/images/readme-screens.svg)

*These are original interface illustrations, not screenshots of a live Shazam
or Spotify account. The current implementation may differ from the mockups.*

## Features

- **Music recognition** — recognize audio from the active Chrome tab using
  the existing Shazam fingerprinting engine.
- **Spotify Desktop integration** — open a matching Spotify track when its
  ID is available; otherwise search by song title and artist.
- **Spotify Web fallback** — open Spotify in your browser when you prefer
  the web player or the desktop application does not open.
- **Redesigned interface** — modern dark theme, rounded internal panels,
  album artwork, and dedicated home, listening, result, history, and settings
  screens.
- **Live audio visualizer** — two flowing waveforms that change shape and
  amplitude according to the low, mid, and high frequencies of the captured
  tab audio.
- **Bass-reactive Shazam logo** — the logo, glowing ring, and surrounding
  circles pulse in sync with the real bass envelope. The visualizer settles
  when the audio is silent.
- **Audio-reactive album artwork** — frequency-sensitive equalizer bars
  beside the album cover on the recognition result screen while tab audio
  measurement is active.
- **Recognition history** — search by artist or title, switch between list
  and grid views, delete individual tracks, or clear the history.
- **Track previews** — listen to short previews when provided by Shazam.
- **Personalization** — persistent settings, Dutch and English labels,
  dark/light/system themes, optional animation, reduced-motion support,
  configurable Spotify integration, and optional automatic opening.

No Spotify API key or OAuth login is required for the extension's recognition
or Spotify-opening features. Saving songs to a Spotify account and adding them
to playlists are not implemented.

> **Audio scope:** the visualizer measures the captured Chrome tab, not audio
> from the standalone Spotify Desktop application or the extension's separate
> track previews. After a successful recognition, local audio measurement can
> continue while the result is open; further fingerprinting requests stop.
> Closing the popup, leaving the result, cancelling, or starting a new
> recognition stops the capture.

## Requirements

- Google Chrome on Windows.
- A complete, ready-to-load extension folder containing `manifest.json`.
- An internet connection for Shazam's recognition service.
- Spotify Desktop installed if you want to open songs in the desktop app.

The extension uses Chrome's Manifest V3 and requires tab audio capture and local
storage permissions. It also accesses Shazam's recognition and count endpoints.
No administrator access is required.

## Installation

These steps apply to a complete, ready-to-load extension ZIP. A repository
source archive downloaded through **Code → Download ZIP** is not necessarily
a complete extension.

1. Download the authorized, ready-to-load ZIP from **Releases**, if available,
   or use your locally prepared extension package.
2. Extract the ZIP to a permanent folder on your computer.
3. Open `chrome://extensions` in Google Chrome.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** (Dutch: **Uitgepakte extensie laden**).
6. Select the extracted folder that directly contains `manifest.json`.
7. Pin **Shazam × Spotify** from Chrome's Extensions menu.

Keep the extracted folder in place. Chrome loads unpacked extensions directly
from disk.

For more information, see Google's
[official guide to loading unpacked extensions](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

## Usage

1. Start playing music in a Chrome tab.
2. Open the **Shazam × Spotify** extension.
3. Click the central Shazam button to begin recognition.
4. Keep the popup open while Shazam listens. Click **Cancel** to stop.
5. Once a song is recognized, click **Open in Spotify**.

When the recognition metadata includes a valid Spotify track ID, the extension
uses a direct Spotify track link. Otherwise, it searches Spotify using the
artist and song title. Search results are not guaranteed to identify the exact
recording, remix, or release.

Chrome may ask for permission to open the Spotify Desktop application.
If it does not open, select **Open Spotify Web**. Automatic opening is
disabled by default and may be restricted by Chrome.

## History and extension IDs

Recognized songs are stored locally in Chrome using the existing
`shazam_matches` storage key. Settings are also saved locally.

Chrome stores extension data separately by extension ID and browser profile.
An unpacked copy may have a different ID from the official Shazam extension,
so the original extension's recognition history is not automatically
transferred. Removing the unpacked extension may delete its local data.
Moving the extracted folder can also change the extension ID.

The official Shazam extension can remain installed separately.

## Troubleshooting

| Issue | Solution |
| --- | --- |
| Chrome cannot load the extension | Make sure you selected the folder containing `manifest.json`, not the ZIP or an incomplete repository archive. |
| No music is recognized | Play audio in the active tab, keep the popup open, and check your internet connection. Chrome may restrict capture on some tabs. |
| Spotify Desktop does not open | Confirm that Spotify is installed and use the explicit **Open Spotify Web** fallback. Chrome may ask for confirmation before opening an external application. |
| The audio visualizer is not moving | Ensure the tab is playing sound, enable animations in settings, and check the system's reduced-motion preference. The visualizer does not measure standalone desktop audio. |
| The popup has an outer rectangular edge | Chrome controls the native popup window. The internal UI has rounded corners, but an extension cannot control the browser-owned outer frame. |
| You want to return to stock Shazam | Disable or remove this unpacked extension. The separately installed official extension is unaffected. |

## Extension structure

A locally assembled, complete extension package contains these main files:

| File or directory | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3 configuration and version |
| `popup.html` | Extension popup entry point |
| `spotify-ui.css` | Theme, layout, and audio-reactive visual styling |
| `spotify-ui.js` | Popup behavior, waveform rendering, history, settings, and Spotify actions |
| `recognition.js` | Tab audio capture, recognition orchestration, and audio analysis |
| `audio-worklet.js` | Audio processing for recognition |
| `background.bundle.js` | Background service, history storage, and Spotify Web actions |
| `assets/` | Local UI assets, font resources, and applicable license notices |

The complete working copy also requires the existing Shazam fingerprinting
worker and WASM resources. This project does not independently recreate the
Shazam recognition engine.

## Verification and limitations

The v2.8.6 implementation has been checked for JavaScript syntax, package
integrity, and simulated audio responses to bass, midrange, treble, and silence.
The synchronized bass pulse and changing waveform shapes have also been
verified using simulated frequency data.

Live recognition, the final visual appearance in Chrome, and opening Spotify
Desktop have not been independently retested with this specific release.

## Disclaimer

This is an unofficial community modification and is not affiliated with,
endorsed by, or supported by Shazam, Apple, or Spotify.

Shazam, Spotify, and their respective logos are the property of their respective
owners. The extension relies on Shazam's existing recognition engine and
online recognition services.

Only publish or distribute files you own or have permission to redistribute.
Do not upload proprietary Shazam extension files, fingerprinting binaries,
branding assets, or other copied resources without the appropriate rights.

Use this modification at your own discretion.
