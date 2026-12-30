// Counts visits to polypapp.com with our own counter. No cookies, nothing stored in the browser.
// It sends the page, where the visitor came from, and clicks on the App Store and Google Play buttons.
(function () {
  var COUNTER = 'https://COUNTER-ADDRESS/count'; // fill in the address of the Cloudflare Worker before publishing
  if (location.hostname !== 'polypapp.com' || !navigator.sendBeacon || navigator.webdriver) return;

  function send(click) {
    navigator.sendBeacon(COUNTER, JSON.stringify({
      page: location.pathname,
      referrer: document.referrer,
      campaign: new URLSearchParams(location.search).get('utm_source') || '',
      click: click
    }));
  }

  send();

  function countStoreClick(event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link || (event.type === 'auxclick' && event.button !== 1)) return;
    var store = { 'apps.apple.com': 'app-store', 'play.google.com': 'google-play' }[link.hostname];
    if (store) send(store);
  }
  document.addEventListener('click', countStoreClick);
  document.addEventListener('auxclick', countStoreClick);
})();
