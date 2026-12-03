'use strict';

/* ═══════════════════════════════════════════════════════
   CTA + NEWSLETTER — 2 KOLOM DI LANDSCAPE
   ═══════════════════════════════════════════════════════ */
function initCtaNewsletterGrid() {
  var wrapper = document.querySelector('.cta-newsletter-wrapper');
  if (!wrapper) return;

  function apply() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var isLandscape = w > h;
    var isMobileOrTablet = w <= 1024;
    var enoughWidth = w >= 560;

    if (isLandscape && isMobileOrTablet && enoughWidth) {
      wrapper.classList.add('two-cols');
    } else {
      wrapper.classList.remove('two-cols');
    }
  }

  apply();
  var t;
  window.addEventListener('resize', function() {
    clearTimeout(t);
    t = setTimeout(apply, 200);
  });
  window.addEventListener('orientationchange', function() {
    setTimeout(apply, 300);
  });
}
