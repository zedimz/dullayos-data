'use strict';

/* ═══════════════════════════════════════════════════════
   COUNTER
   ═══════════════════════════════════════════════════════ */
function initCounters() {
  var counters = document.querySelectorAll('[data-count]:not([data-done])');
  if (!counters.length) return;

  function animateCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    var plus = el.querySelector('.plus');
    var plusText = plus ? plus.outerHTML : '';
    var duration = 2200;
    var start = performance.now();

    function step(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(eased * target);
      el.innerHTML = (plusText || '') + value;
      if (progress < 1) raf(step);
      else el.innerHTML = (plusText || '') + target;
    }
    raf(step);
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      if (el.dataset.done) return;
      el.dataset.done = '1';
      setTimeout(function() { animateCounter(el); }, 200);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(function(el) { observer.observe(el); });
}
