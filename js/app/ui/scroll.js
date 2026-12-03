'use strict';

/* ═══════════════════════════════════════════════════════
   SCROLL
   ═══════════════════════════════════════════════════════ */
function updateScrollUI() {
  var scrollTop = window.scrollY || window.pageYOffset;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  var prog = $('scrollProgress');
  if (prog) prog.style.width = progress + '%';

  var nav = $('navbar');
  if (nav) {
    if (scrollTop > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }

  var topBtn = $('floatTop');
  if (topBtn) {
    if (scrollTop > 500) topBtn.classList.add('show');
    else topBtn.classList.remove('show');
  }

  var sticky = $('stickyCta');
  if (sticky) {
    if (scrollTop > 600) sticky.classList.add('show');
    else sticky.classList.remove('show');
  }

  S.ticking = false;
}

function handleScroll() {
  if (!S.ticking) {
    S.ticking = true;
    raf(updateScrollUI);
  }
}
