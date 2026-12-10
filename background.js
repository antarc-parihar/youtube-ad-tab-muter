/**
 * Project: YouTube Ad Tab Muter
 * File: background.js
 * Author: SHUBHAM PARIHAR
 * License: MIT
 * Description: Background service worker that toggles Chrome tab mute state during YouTube ads.
 */

async function getUserMutedTabs() {
    const data = await chrome.storage.session.get("userMutedTabs");
    return new Set(data.userMutedTabs || []);
}

async function saveUserMutedTabs(tabSet) {
    await chrome.storage.session.set({ userMutedTabs: [...tabSet] });
}

chrome.runtime.onMessage.addListener((message, sender) => {
    if (message.type !== "SET_TAB_MUTE" || !sender.tab?.id) return;

    const tabId = sender.tab.id;
    const currentlyMuted = sender.tab.mutedInfo?.muted ?? false;

    (async () => {
        const userMutedTabs = await getUserMutedTabs();

        if (message.shouldMute) {
            if (currentlyMuted) {
                userMutedTabs.add(tabId);
                await saveUserMutedTabs(userMutedTabs);
            } else {
                await chrome.tabs.update(tabId, { muted: true });
            }
        } else {
            if (!userMutedTabs.has(tabId)) {
                await chrome.tabs.update(tabId, { muted: false });
            }
            if (userMutedTabs.delete(tabId)) {
                await saveUserMutedTabs(userMutedTabs);
            }
        }
    })();
});

chrome.tabs.onRemoved.addListener(async (tabId) => {
    const userMutedTabs = await getUserMutedTabs();
    if (userMutedTabs.delete(tabId)) {
        await saveUserMutedTabs(userMutedTabs);
    }
});