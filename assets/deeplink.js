/* Tab deep links (P0-3): #tab=read|name|fortune|match.
   Kept separate from app.js; #share= / #match-invite= are share-card.js. */
(function () {
  'use strict';
  var TABS = { read: 1, name: 1, fortune: 1, match: 1 };
  function apply() {
    var m = (window.location.hash || '').match(/^#tab=(read|name|fortune|match)$/);
    if (m && TABS[m[1]]) {
      var btn = document.getElementById('tab-' + m[1]);
      if (btn && !btn.classList.contains('active')) btn.click();
    }
    if (/[?&]lang=en\b/.test(window.location.search)) {
      var toggle = document.getElementById('lang-toggle');
      if (toggle && document.documentElement.getAttribute('lang') !== 'en') toggle.click();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  window.addEventListener('hashchange', apply);
  window.SajuDeeplink = { apply: apply };
})();
