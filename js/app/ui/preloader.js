'use strict';

/* ═══════════════════════════════════════════════════════
   PRELOADER
   ═══════════════════════════════════════════════════════ */
function hidePreloader() {
  var pre = $('preloader');
  if (!pre) {
    document.body.classList.remove('no-anim');
    return;
  }
  pre.style.transition = 'opacity 0.8s ease, visibility 0.8s ease';
  pre.style.opacity = '0';
  pre.style.visibility = 'hidden';
  setTimeout(function() {
    if (pre.parentNode) pre.parentNode.removeChild(pre);
    document.body.classList.remove('no-anim');
  }, 900);
}
