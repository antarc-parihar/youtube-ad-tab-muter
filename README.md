
# YouTube Ad Tab Muter

A lightweight Chrome Extension (Manifest V3) that automatically mutes the active YouTube browser tab whenever an advertisement starts playing and unmutes it as soon as the main video resumes.

## Features

- **Automatic Tab-Level Muting:** Uses Chrome's native `chrome.tabs` API to mute the entire browser tab during ads rather than altering the video player's volume slider.
- **Preserves Manual Mute State:** If you manually mute the tab before an ad starts, the extension remembers your preference and keeps the tab muted after the ad finishes.
- **Instant DOM Detection:** Combines a targeted `MutationObserver` on `#movie_player` (`ad-showing` / `ad-interrupting` classes) with YouTube SPA navigation handling (`yt-navigate-finish`) and a lightweight fallback check.
- **Zero External Dependencies:** Built with vanilla JavaScript and Manifest V3 with minimal permissions.

## Project Structure

```text
youtube-ad-tab-muter/
├── manifest.json      # Manifest V3 configuration and permissions
├── background.js      # Service worker managing tab mute states
├── content.js         # Content script observing YouTube player ad states
├── LICENSE            # MIT License
└── README.md          # Project documentation
```

## Installation (Chrome Developer Mode)

1. **Clone the repository:**

   ```bash
   git clone https://github.com/antarc-parihar/youtube-ad-tab-muter.git
   ```

   Alternatively, click **Code → Download ZIP** on GitHub and extract the folder.

2. Open Google Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the `youtube-ad-tab-muter` project folder.
5. Open any YouTube video. When an ad plays, Chrome's speaker icon on the tab will automatically switch to muted and unmute once your video starts.

## Updating After Code Changes

If you pull updates or modify any of the extension files:

1. Navigate to `chrome://extensions`.
2. Click the **Reload** icon (↻) on the **YouTube Ad Tab Muter** card.
3. Refresh any open YouTube tabs (`F5`).

## How It Works

1. **`content.js`** monitors `#movie_player` on YouTube pages for the `ad-showing` and `ad-interrupting` CSS classes.
2. When an ad state transition occurs, `content.js` sends a `SET_TAB_MUTE` message to the background service worker.
3. **`background.js`** checks the sender tab's `mutedInfo.muted` state and stores manually muted tab IDs using `chrome.storage.session`.
4. The extension toggles the tab's mute state through `chrome.tabs.update(tabId, { muted })`.
5. Manual mute states are preserved across service worker restarts using session storage.

## Permissions & Privacy

- **`storage`:** Used exclusively with `chrome.storage.session` to track manually muted tabs during the current browser session.
- **`*://*.youtube.com/*`:** Allows the content script to detect advertisement states on YouTube pages.
- **No Data Collection:** The extension runs entirely locally. It does not collect, track, store, or transmit personal data or browsing activity.

## Author

**SHUBHAM PARIHAR**

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
