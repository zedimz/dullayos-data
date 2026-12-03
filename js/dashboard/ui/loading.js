'use strict';

/* ═══════════════════════════════════════════════════════
   9. LOADING
   ═══════════════════════════════════════════════════════ */
function showLoading(text) {
  var l = $('loading');
  var txt = $('loadingText');
  if (txt) txt.textContent = text || 'Memuat...';
  if (l) l.classList.add('active');
  S.isLoading = true;
}

function hideLoading() {
  var l = $('loading');
  if (l) l.classList.remove('active');
  S.isLoading = false;
}
