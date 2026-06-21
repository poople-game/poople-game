// Open a URL in a new tab. chrome.tabs.create needs no permission for creation.
function openUrl(url) {
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
    chrome.tabs.create({ url });
  } else if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener');
  }
}

// Delegate clicks on any [data-url] → open site, then close the popup.
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-url]');
  if (!el) return;
  e.preventDefault();
  openUrl(el.getAttribute('data-url'));
  if (typeof window !== 'undefined') window.close();
});
