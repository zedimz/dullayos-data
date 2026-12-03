'use strict';

/* ═══════════════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════════════ */
function init() {
  try { initTheme_safe(); } catch(e) { console.warn(e); }
  try { initAnnouncementState(); } catch(e) { console.warn(e); }
  try { initCookie(); } catch(e) { console.warn(e); }
  try { initFavorites(); } catch(e) { console.warn(e); }
  try { initSmoothScroll(); } catch(e) { console.warn(e); }
  try { initAutoThemeListener(); } catch(e) { console.warn(e); }
  try { initCtaNewsletterGrid(); } catch(e) { console.warn(e); }

  var themeToggle = $('themeToggle');
  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('keydown', handleEsc);
  document.addEventListener('visibilitychange', handleVisibility);

  var lb = $('lightbox');
  if (lb) {
    lb.addEventListener('click', function(e) {
      if (e.target.id === 'lightbox') closeLightbox();
    });
  }

  ['sewaModal', 'compareModal'].forEach(function(id) {
    var el = $(id);
    if (el) {
      el.addEventListener('click', function(e) {
        if (e.target.id === id) {
          if (id === 'sewaModal') closeSewaModal();
          if (id === 'compareModal') closeCompare();
        }
      });
    }
  });

  updateScrollUI();
  console.log('%c🌿 Dul Layos Tegal', 'color:#2563eb;font-weight:bold;font-size:20px;');
  console.log('%cJS v8.1 (FIXED) loaded ✓', 'color:#06b6d4;font-size:12px;');
}
