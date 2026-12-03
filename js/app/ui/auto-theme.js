'use strict';

/* ═══════════════════════════════════════════════════════
   AUTO THEME
   ═══════════════════════════════════════════════════════ */
function initAutoThemeListener() {
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function() {
      var t = null;
      try { t = localStorage.getItem('dl-theme'); } catch(e) {}
      if (t === 'auto') applyTheme('auto');
    });
  }
}
