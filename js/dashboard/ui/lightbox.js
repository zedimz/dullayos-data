'use strict';

/* ═══════════════════════════════════════════════════════
   20. LIGHTBOX
   ═══════════════════════════════════════════════════════ */
function openLightbox(src, caption) {
  var lb = $('lightbox');
  var img = $('lightboxImg');
  var cap = $('lightboxCaption');
  if (img) img.src = src;
  if (cap) cap.textContent = caption || '';
  if (lb) lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(event) {
  if (event && event.target.id === 'lightboxImg') return;
  var lb = $('lightbox');
  if (lb) lb.classList.remove('active');
  document.body.style.overflow = '';
}
