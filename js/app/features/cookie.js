'use strict';

/* ═══════════════════════════════════════════════════════
   COOKIE
   ═══════════════════════════════════════════════════════ */
function initCookie() {
  var accepted = null;
  try { accepted = localStorage.getItem('dl-cookie-accepted'); } catch(e) {}
  if (!accepted) {
    setTimeout(function() {
      var c = $('cookieConsent');
      if (c) c.classList.add('show');
    }, 3500);
  }
}

function acceptCookie() {
  try { localStorage.setItem('dl-cookie-accepted', '1'); } catch(e) {}
  var c = $('cookieConsent');
  if (c) c.classList.remove('show');
  showToast('🍪 Terima kasih!', 'success');
}

function dismissCookie() {
  var c = $('cookieConsent');
  if (c) c.classList.remove('show');
}
