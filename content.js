/**
 * Project: YouTube Ad Tab Muter
 * File: content.js
 * Author: SHUBHAM PARIHAR
 * License: MIT
 * Description: Content script that detects YouTube ad playback and notifies the background worker.
 */

let isAdCurrentlyPlaying = false;
let playerObserver = null;

function sendMuteState(shouldMute) {
    if (!chrome.runtime?.id) return;
    chrome.runtime.sendMessage({
        type: "SET_TAB_MUTE",
        shouldMute
    }).catch(() => {
        // Ignore errors if the extension context was invalidated after a reload
    });
}

function checkAdState() {
    const player = document.querySelector("#movie_player");

    if (!player) {
        if (isAdCurrentlyPlaying) {
            isAdCurrentlyPlaying = false;
            sendMuteState(false);
        }
        return;
    }

    const adPlaying =
        player.classList.contains("ad-showing") ||
        player.classList.contains("ad-interrupting");

    if (adPlaying && !isAdCurrentlyPlaying) {
        isAdCurrentlyPlaying = true;
        sendMuteState(true);
    } else if (!adPlaying && isAdCurrentlyPlaying) {
        isAdCurrentlyPlaying = false;
        sendMuteState(false);
    }
}

function attachPlayerObserver() {
    const player = document.querySelector("#movie_player");
    if (!player) return;

    if (playerObserver) {
        playerObserver.disconnect();
    }

    playerObserver = new MutationObserver(checkAdState);
    playerObserver.observe(player, {
        attributes: true,
        attributeFilter: ["class"]
    });

    checkAdState();
}

// Re-attach when YouTube navigates between pages (SPA navigation)
window.addEventListener("yt-navigate-finish", attachPlayerObserver);
attachPlayerObserver();

// Lightweight fallback for edge cases
setInterval(checkAdState, 1000);