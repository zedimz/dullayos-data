'use strict';

/* ═══════════════════════════════════════════════════════
   BOOT
   ═══════════════════════════════════════════════════════ */
function boot() {
  init();

  try { renderTeks(); } catch (e) { console.warn('renderTeks boot:', e); }
  try { initReveal(); } catch (e) { console.warn('initReveal boot:', e); }
  try { initCounters(); } catch (e) { console.warn('initCounters boot:', e); }

  var loadTimeout = new Promise(function(resolve) {
    setTimeout(function() { resolve({ ok: false, error: 'timeout' }); }, 5000);
  });

  Promise.race([loadFromAPI(), loadTimeout])
    .then(function(res) {
      if (res.ok) {
        console.log('✅ Data dari GitHub:', S.data);
        S.apiStatus = 'ok';
        buildDataFromAPI();
      } else {
        console.warn('⚠️ Gagal load:', res.error);
        S.data = { artikel: [], testimoni: [], galeri: [], peralatan: [], tim: [] };
        ARTICLES = {}; GALLERY = []; EQUIPMENT_DATA = {}; TESTIMONI_DATA = []; TIM_DATA = [];
        S.apiStatus = res.error === 'timeout' || (res.error && res.error.indexOf('Network') > -1)
          ? 'error' : 'empty';
      }
      renderAll();
      // FIX: re-init reveal/counters SETELAH render ulang
      initReveal();
      initCounters();
      TestiCarousel.refresh();
      HeroLayoutSwitcher.init();
    })
    .catch(function(e) {
      console.error('Boot error:', e);
      S.apiStatus = 'error';
      try { renderAll(); } catch(e2) { console.warn(e2); }
    })
    .then(function() {
      setTimeout(hidePreloader, 300);
    });

  setTimeout(function() {
    var pre = $('preloader');
    if (pre) hidePreloader();
  }, 6000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
