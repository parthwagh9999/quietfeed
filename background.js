// QuietFeed — YouTube Content Script & CSS Backfill Worker
async function backfillQuietFeed() {
  try {
    const tabs = await chrome.tabs.query({ url: ["https://www.youtube.com/*"] });
    for (const tab of tabs) {
      if (!tab.id) continue;
      chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["content/quietfeed.css"]
      }).catch(() => {});
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content/quietfeed.js"]
      }).catch(() => {});
    }
  } catch {
    // Ignore restricted tab query errors
  }
}

chrome.runtime.onInstalled.addListener(() => {
  backfillQuietFeed();
});

chrome.runtime.onStartup.addListener(() => {
  backfillQuietFeed();
});
