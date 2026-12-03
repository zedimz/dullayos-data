'use strict';

/* ═══════════════════════════════════════════════════════
   VISIBILITY
   ═══════════════════════════════════════════════════════ */
function handleVisibility() {
  var testi = document.querySelector('.testi-track');
  if (testi) testi.style.animationPlayState = document.hidden ? 'paused' : 'running';
  var trust = document.querySelector('.trust-marquee');
  if (trust) trust.style.animationPlayState = document.hidden ? 'paused' : 'running';
}
