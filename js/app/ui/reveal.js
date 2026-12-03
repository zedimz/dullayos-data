'use strict';

/* ═══════════════════════════════════════════════════════
   REVEAL — FIX: re-observe elemen baru setiap render
   ═══════════════════════════════════════════════════════ */
var revealObserver = null;

function getRevealObserver() {
  if (revealObserver) return revealObserver;
  revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.classList.add('active');
        }, 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -80px 0px' });
  return revealObserver;
}

function initReveal() {
  var reveals = document.querySelectorAll('.reveal:not(.active)');
  if (!reveals.length) return;
  if (prefersReducedMotion) {
    for (var i = 0; i < reveals.length; i++) reveals[i].classList.add('active');
    return;
  }
  var obs = getRevealObserver();
  reveals.forEach(function(el) { obs.observe(el); });
}
