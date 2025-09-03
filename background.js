chrome.tabs.onActivated.addListener((activeInfo) => {
    updateTabState(activeInfo.tabId);
});

function updateTabState(activeTabId) {
    chrome.tabs.query({}, (tabs) => {
        tabs.forEach(function (tab) {
            if (tab.url && tab.url.includes("youtube.com/watch")) {
                chrome.tabs.sendMessage(tab.id, {
                    action: tab.id === activeTabId ? "play" : "pause"
                });
            }
        });
    });
}