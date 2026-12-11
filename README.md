# Shazam × Spotify Desktop

[![Release](https://img.shields.io/badge/Release-v2.9.2-1DB954?style=flat-square)](https://github.com/LunexoryNL/Shazam-Spotify-Chrome-extention/releases)
[![Downloads](https://img.shields.io/github/downloads/LunexoryNL/Shazam-Spotify-Chrome-extention/total?style=flat-square&color=1DB954)](https://github.com/LunexoryNL/Shazam-Spotify-Chrome-extention/releases)
![Windows](https://img.shields.io/badge/Platform-Windows-0078D4?style=flat-square)
![Chrome](https://img.shields.io/badge/Browser-Chrome-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-orange?style=flat-square)
![Spotify](https://img.shields.io/badge/Spotify-Desktop-1DB954?style=flat-square&logo=spotify&logoColor=white)

[![Stars](https://img.shields.io/github/stars/LunexoryNL/Shazam-Spotify-Chrome-extention?style=flat-square&color=yellow)](https://github.com/LunexoryNL/Shazam-Spotify-Chrome-extention/stargazers)
[![Forks](https://img.shields.io/github/forks/LunexoryNL/Shazam-Spotify-Chrome-extention?style=flat-square)](https://github.com/LunexoryNL/Shazam-Spotify-Chrome-extention/forks)
[![Issues](https://img.shields.io/github/issues/LunexoryNL/Shazam-Spotify-Chrome-extention?style=flat-square)](https://github.com/LunexoryNL/Shazam-Spotify-Chrome-extention/issues)
![Last commit](https://img.shields.io/github/last-commit/LunexoryNL/Shazam-Spotify-Chrome-extention?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20NL-blue?style=flat-square)

**Current release: v2.9.2** · Chrome Extension (Manifest V3) · Windows

An unofficial, Spotify-focused redesign of the Shazam browser extension. Recognize music playing in your active Chrome tab, review your recognition history, and open discovered tracks in Spotify Desktop.

## Preview

These are real screenshots from the supplied Imgur album. The settings capture shows the version label from that original screenshot (v2.8.6).

![Shazam × Spotify home screen with recent recognitions](https://i.imgur.com/gGoA0jC.png)

![Shazam listening screen with green Shazam rings and audio waveforms](https://i.imgur.com/ST5htTD.png)

![Recognized track screen with album art and audio bars](https://i.imgur.com/KvTSV4N.png)

| History | Settings |
| --- | --- |
| ![Recognition history screen](https://i.imgur.com/5hrmBOr.png) | ![Extension settings screen](https://i.imgur.com/VOOFgpZ.png) |

[Original screenshot album on Imgur](https://imgur.com/a/KE9xZGg).

## Features

- **Music recognition** — recognize audio from the active Chrome tab using the existing Shazam fingerprinting engine.
- **Spotify Desktop integration** — open a matching Spotify track when its ID is available; otherwise search by song title and artist.
- **Spotify Web fallback** — open Spotify in your browser when you prefer the web player or the desktop application does not open.
- **Redesigned interface** — dark theme, rounded panels, album artwork, and dedicated home, listening, result, history, and settings screens.
- **Live audio visualizer** — flowing waveforms react to the captured tab audio; rounded green bars sit beside recognized album artwork.
- **Recognition history** — search by artist or title, switch between list and grid views, delete individual tracks, or clear the history.
- **Track previews** — listen to short previews when Shazam provides one.
- **Personalization** — persistent settings, Dutch and English labels, dark/light/system themes, optional animation, reduced-motion support, configurable Spotify integration, and optional automatic opening.

No Spotify API key or OAuth login is required for recognition or opening tracks. Saving songs to a Spotify account and adding them to playlists are not implemented.

> **Audio scope:** the visualizer measures captured Chrome-tab audio and, separately, Shazam preview audio. It does not measure sound from the standalone Spotify Desktop application. Closing the popup, leaving the result, cancelling, or starting a new recognition stops tab capture.

## Requirements

- Google Chrome on Windows.
- A complete extension folder containing `manifest.json`.
- An internet connection for Shazam's recognition service.
- Spotify Desktop installed if you want to open songs in the desktop app.

The extension uses Chrome Manifest V3 and requires tab audio capture and local storage permissions. It accesses Shazam's recognition and count endpoints.

## Installation

1. Download the ready-to-load ZIP from **Releases**, if available, or use the provided extension package.
2. Extract the ZIP to a permanent folder.
3. Open `chrome://extensions` in Google Chrome.
4. Enable **Developer mode**.
5. Click **Load unpacked** (Dutch: **Uitgepakte extensie laden**).
6. Select the extracted folder that directly contains `manifest.json`.
7. Pin **Shazam × Spotify** from Chrome's Extensions menu.

Keep the extracted folder in place. Chrome loads unpacked extensions directly from disk. See Google's [guide to loading unpacked extensions](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

## Usage

1. Start playing music in a Chrome tab.
2. Open the **Shazam × Spotify** extension.
3. Click the central Shazam button to begin recognition.
4. Keep the popup open while Shazam listens. Click **Cancel** to stop.
5. Once a song is recognized, click **Open in Spotify**.

When recognition metadata includes a Spotify track ID, the extension uses a direct Spotify track link. Otherwise, it searches Spotify by artist and song title. Search results are not guaranteed to identify the exact recording, remix, or release.

Chrome may ask permission to open Spotify Desktop. If it does not open, select **Open Spotify Web**. Automatic opening is disabled by default and may be restricted by Chrome.

## History and extension IDs

Recognized songs are stored locally in Chrome using the existing `shazam_matches` storage key. Settings are also saved locally.

Chrome stores extension data by extension ID and browser profile. An unpacked copy may have a different ID from the official Shazam extension, so its history is separate. Removing the unpacked extension may delete its local data. Moving the extracted folder can also change the extension ID.

## Troubleshooting

| Issue | Solution |
| --- | --- |
| Chrome cannot load the extension | Select the folder containing `manifest.json`, not the ZIP or an incomplete repository archive. |
| No music is recognized | Play audio in the active tab, keep the popup open, and check your internet connection. Chrome may restrict capture on some tabs. |
| Spotify Desktop does not open | Confirm Spotify is installed and use **Open Spotify Web**. Chrome may ask before opening another application. |
| The audio visualizer is not moving | Ensure the tab is playing sound, enable animations in settings, and check the system's reduced-motion preference. The visualizer does not measure standalone desktop audio. |
| The popup has an outer rectangular edge | Chrome controls the native popup window. The internal UI has rounded corners, but an extension cannot control the browser-owned outer frame. |
| You want to return to stock Shazam | Disable or remove this unpacked extension. The separately installed official extension is unaffected. |

## Verification and limitations

The v2.9.2 package was loaded in Chromium. A live test song was recognized by Shazam, tab capture could be stopped, and the extension's AudioWorklet ran without a `ScriptProcessorNode` deprecation warning. The waveform responded to captured audio. Spotify Desktop handoff still depends on Chrome's external-app confirmation and was not verified through to playback.

## Disclaimer

This is an unofficial community modification and is not affiliated with, endorsed by, or supported by Shazam, Apple, or Spotify. Shazam, Spotify, and their respective logos are the property of their owners.

Only publish or distribute files you own or have permission to redistribute. Do not upload proprietary Shazam extension files, fingerprinting binaries, branding assets, or other copied resources without the appropriate rights.
