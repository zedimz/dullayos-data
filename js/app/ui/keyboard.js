'use strict';

/* ═══════════════════════════════════════════════════════
   KEYBOARD
   ═══════════════════════════════════════════════════════ */
function handleEsc(e) {
  if (e.key === 'Escape') {
    closeLightbox();
    closeSewaModal();
    closeArticle();
    closeCompare();
    var sb = $('sidebar');
    if (sb && sb.classList.contains('open')) closeSidebar();
  }
  var lb = $('lightbox');
  if (lb && lb.classList.contains('active')) {
    if (e.key === 'ArrowLeft') lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
  }
}
