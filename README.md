# Shazam - Spotify Desktop

A local Windows patch that keeps Shazam's existing recognition engine and
history storage while replacing its popup with a Spotify-focused interface.

**Patch release:** 1.1

The patch is applied locally to an installed copy of the official Shazam
extension. This repository does **not** include Shazam's extension files.

> **Compatibility:** Google Chrome on Windows and the official Shazam extension
> version **2.7.0**. Other versions are intentionally rejected by the installer.

## What it changes

- Reuses Shazam's existing click-to-recognize and cancel controls behind the
  redesigned interface.
- Provides home, listening, result, history, and settings screens.
- Reads and updates the existing `shazam_matches` history, including search,
  delete-one, and clear-all actions.
- Opens Spotify using a search for the song title and artist. Shazam's track ID
  is not a Spotify track ID, so the exact match is not guaranteed.
- Includes a web-search fallback, persistent settings, English/Dutch labels,
  reduced-motion support, and a compact context menu.
- Leaves the original Shazam installation and its history untouched.

Spotify features that require OAuth or Spotify Web API access, such as saving a
track to a Spotify account or adding it to a playlist, are not shown.

## Requirements

- Windows and Google Chrome.
- The official Shazam extension, version 2.7.0, installed in Chrome.
- Spotify desktop installed if you want to open songs in the desktop app.
- No administrator access, API key, account, or additional browser permissions
  are required by this patch.

## New installation

1. Download this repository using **Code → Download ZIP** (or clone it using
   the URL shown on its GitHub page).
2. Extract the ZIP, if applicable, into a folder you plan to keep in place.
   The generated extension uses files from that folder.
3. Install the official Shazam extension from the
   [Chrome Web Store](https://chromewebstore.google.com/detail/mmioliijnhnoblpgimnlajmefafdfilb)
   if it is not already installed.
4. Run `Install.cmd`. The installer will find a Chrome profile automatically
   when possible. If it finds multiple copies, choose the correct profile. If
   it cannot find Shazam, paste the path to the folder containing its
   `manifest.json`.
5. The installer creates a `Shazam-Spotify` folder beside the scripts. It
   copies the local Shazam installation there and applies the patch; it does
   not modify the original installation.
6. In Chrome, open `chrome://extensions`, enable **Developer mode**, select
   **Load unpacked**, and choose the generated `Shazam-Spotify` folder.
7. Pin the new extension from Chrome's Extensions menu. Start recognition with
   the Shazam button, then choose **Open in Spotify**. Chrome may ask you to
   confirm opening Spotify.

Keep the generated folder and this project folder in their current locations.
Chrome loads the unpacked extension from disk and does not update it
automatically.

## Updating an existing patch installation

This is for an existing **Shazam - Spotify Desktop (local patch)** installation,
not the original Shazam extension.

1. Back up the `shazam_matches` history first if it is important to you.
2. Download and extract the new project files.
3. Run `Update.cmd` and select the existing `Shazam-Spotify` folder.
4. Open `chrome://extensions` and click **Reload** on the patched extension.

The update script supports the previous 1.0 patch format and the current
patched extension. It stops if the selected folder or patch markers do not
match what it expects. Do not remove the existing extension if you want to
preserve its history.

## History and extension IDs

Chrome stores extension history separately for each extension ID. The patched
copy has a different ID from the official Shazam extension, so existing
history remains in the original extension and is not automatically transferred.
The original extension can remain installed; you may disable it after checking
that you no longer need it.

## Troubleshooting

- **Unsupported version:** The installer only supports Shazam 2.7.0 with the
  expected popup files. Install or restore that official version; do not force
  the patch onto a different version.
- **Spotify does not open:** Confirm Spotify desktop is installed, then test
  `spotify:search:Daft%20Punk` from the Windows Run dialog. Chrome may require
  confirmation before opening an external app.
- **Extension disappears after moving folders:** Load the unpacked extension
  again from its new location, or move the project and generated folder back.
- **Want to return to stock Shazam:** Disable or remove the patched extension
  in `chrome://extensions`. The original installation is separate.

## Repository contents

| File | Purpose |
| --- | --- |
| `Install.cmd` / `Install.ps1` | Create the patched extension from a local Shazam installation |
| `Update.cmd` / `Update.ps1` | Update a supported existing patch installation |
| `patch.json` | Local-install patch rules |
| `upgrade.json` | Upgrade patch rules |
| `spotify-dark.css` | Popup theme |
| `spotify-ui.js` / `spotify-ui.css` | Functional popup interface and design |
| `LEESMIJ.txt` | Dutch-language instructions |

The generated `Shazam-Spotify` folder contains files copied from the locally
installed Shazam extension. It is intentionally excluded from Git by
`.gitignore`. **Do not upload generated extension files, Shazam assets, or
other files copied from the official extension to this repository.**

## Disclaimer

This is an unofficial community modification and is not affiliated with,
endorsed by, or supported by Shazam, Apple, or Spotify. Shazam recognition,
history storage, and the original extension behavior are provided by the
official extension. Use this patch at your own discretion.
