chrome.runtime.sendMessage({ type: 'TAB_ACTIVE', url: window.location.hostname });

window.addEventListener('beforeunload', () => {
  chrome.runtime.sendMessage({ type: 'TAB_INACTIVE', url: window.location.hostname });
});