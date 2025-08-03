let activeTab = null;
let timeData = {};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['timeData'], (result) => {
    if (result.timeData) timeData = result.timeData;
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TAB_ACTIVE') {
    activeTab = { url: message.url, startTime: Date.now() };
  } else if (message.type === 'TAB_INACTIVE' && activeTab && activeTab.url === message.url) {
    const timeSpent = Math.floor((Date.now() - activeTab.startTime) / 1000);
    timeData[message.url] = (timeData[message.url] || 0) + timeSpent;
    chrome.storage.local.set({ timeData });
    chrome.runtime.sendMessage({ type: 'UPDATE_TIME', timeData });
    activeTab = null;
  }
});

setInterval(() => {
  if (activeTab) {
    const timeSpent = Math.floor((Date.now() - activeTab.startTime) / 1000);
    timeData[activeTab.url] = (timeData[activeTab.url] || 0) + timeSpent;
    chrome.storage.local.set({ timeData });
    chrome.runtime.sendMessage({ type: 'UPDATE_TIME', timeData });
    activeTab.startTime = Date.now();
  }
}, 60000);