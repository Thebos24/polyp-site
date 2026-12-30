// Counts visits to polypapp.com with GoatCounter (https://www.goatcounter.com). No cookies, nothing stored in the
// browser. It sends the page, where the visitor came from, and clicks on the App Store and Google Play buttons.
(function () {
  var COUNTER = 'https://polypapp.goatcounter.com/count';
  if (location.hostname !== 'polypapp.com' || !navigator.sendBeacon) return;

  function send(values) {
    navigator.sendBeacon(COUNTER + '?' + new URLSearchParams(values));
  }

  send({
    p: location.pathname,
    t: document.title,
    r: document.referrer,
    q: location.search, // holds campaign names such as utm_source=pinterest
    b: navigator.webdriver ? 153 : 0 // GoatCounter's code for an automated browser
  });

  function countStoreClick(event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link || (event.type === 'auxclick' && event.button !== 1)) return;
    var store = { 'apps.apple.com': 'app-store', 'play.google.com': 'google-play' }[link.hostname];
    if (store) send({ p: 'click-' + store, t: 'Click on ' + store, r: location.pathname, e: 'true' });
  }
  document.addEventListener('click', countStoreClick);
  document.addEventListener('auxclick', countStoreClick);
})();
