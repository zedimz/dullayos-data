'use strict';

/* ═══════════════════════════════════════════════════════
   LIGHTBOX
   ═══════════════════════════════════════════════════════ */
function openLightbox(index) {
  S.currentGalleryIndex = index;
  var item = GALLERY[index];
  if (!item) return;

  var img = $('lightboxImg');
  var cap = $('lightboxCaption');
  var lb = $('lightbox');

  if (img) img.src = item.src || PLACEHOLDER;
  if (cap) cap.textContent = item.title;
  if (lb) lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  var lb = $('lightbox');
  if (lb) lb.classList.remove('active');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  if (GALLERY.length === 0) return;
  S.currentGalleryIndex = (S.currentGalleryIndex + dir + GALLERY.length) % GALLERY.length;
  var item = GALLERY[S.currentGalleryIndex];
  if (!item) return;
  var img = $('lightboxImg');
  var cap = $('lightboxCaption');
  if (img) {
    img.style.transition = 'opacity 0.3s ease';
    img.style.opacity = '0';
    setTimeout(function() {
      img.src = item.src || PLACEHOLDER;
      img.style.opacity = '1';
    }, 250);
  }
  if (cap) cap.textContent = item.title;
}
