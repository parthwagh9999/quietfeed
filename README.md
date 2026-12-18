# QuietFeed — Surgical Video-Site Distraction Stripper

> Individually hide addictive home feeds, Shorts, recommended sidebars, comments, and grayscale thumbnails with zero-flicker toggles.

**Manifest V3 (`v1.1.0`)** · Local-First · Zero Login · Zero Tracking

![QuietFeed Preview](docs/preview.png)

## What It Can Do (Screenshots)

| 1. Calm Feed Toggles | 2. Study Mode Preset |
| :---: | :---: |
| ![1. Calm Feed Toggles](docs/01-overview.png)<br>_Granular switches for Home Feed, Shorts, Sidebar, Comments, and Grayscale._ | ![2. Study Mode Preset](docs/02-action.png)<br>_One click strips distraction algorithms while keeping search & subscriptions._ |

| 3. Intent-Only Preset | 4. Standard Feed Restore |
| :---: | :---: |
| ![3. Intent-Only Preset](docs/03-controls.png)<br>_Minimal monochrome mode for targeted tutorial lookups._ | ![4. Standard Feed Restore](docs/04-result.png)<br>_One-click Off preset restores default browsing immediately._ |

## Overview
Surgically hide YouTube Home Feed, Shorts, recommendations, comments, end-cards, and live chat while preserving playlists and transcripts. Built using `Toolbar Action Popup, Content Script Page Integration, Background Service Worker` with `chrome.storage.local` persistence and zero external dependencies.

## Features
- Zero-flicker `document_start` CSS toggles for Home Feed, Shorts, Recommendations, Comments, End Screens/Cards, and Live Chat (while preserving lecture playlists, chapters, and transcripts)
- Locale-independent Shorts hiding + auto-redirect from `/shorts/<id>` into the standard `/watch?v=` player
- YouTube Autoplay disabler + 1-click Deep Study, Intentional, and Normal presets
- 15-minute Pause button, Calm Grayscale thumbnails, and Reset to Defaults
- Instant live updates with zero page reload

## Reset & Data Controls
Dedicated recovery and reset actions are built into the UI so you can clear state cleanly at any point:

- `Reset to Defaults`

## Permissions & Privacy
**Permissions declared in `manifest.json`:** `storage, scripting, tabs`

- **`storage`**: Persists user preferences, rules, and local data inside `chrome.storage` without external servers.
- **`scripting`**: Injects local styles or reader/helper scripts into pages when requested.
- **`tabs`**: Reads/manages open browser tabs, URLs, or titles only when performing user-initiated tab actions.

- **Host access (`https://www.youtube.com/*`)**: Used solely for local DOM integration without sending page data off-device.

All data stays inside your browser profile. See [PRIVACY.md](PRIVACY.md).

## Install Locally (Developer Mode)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/parthwagh9999/quietfeed.git
   ```
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the cloned `quietfeed` folder.

## Project Structure
```text
quietfeed/
.gitignore
LICENSE.md
PRIVACY.md
README.md
background.js
manifest.json
content/
  quietfeed.css
  quietfeed.js
docs/
  preview.png
  01-overview.png
  02-action.png
  03-controls.png
  04-result.png
icons/
  icon128.png
  icon16.png
  icon48.png
popup/
  popup.css
  popup.html
  popup.js
```

## License
Source-Available for **Personal, Non-Commercial Use Only**. See [LICENSE.md](LICENSE.md).
