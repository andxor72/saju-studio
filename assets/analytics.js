/* GA4 placeholder (P0-2). Empty ID = load nothing, no network request.
   Fill SAJU_GA4_ID only after the boss issues a real measurement ID. */
(function () {
  'use strict';
  window.SAJU_GA4_ID = '';
  var loaded = false;
  function load() {
    var id = window.SAJU_GA4_ID;
    if (!id || loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }
  window.SajuAnalytics = {
    load: load,
    track: function (name, params) {
      if (!window.SAJU_GA4_ID) return;
      load();
      if (window.gtag) window.gtag('event', name, params || {});
    }
  };
  load();
})();
