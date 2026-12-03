'use strict';

/* ═══════════════════════════════════════════════════════
   11. SIDEBAR
   ═══════════════════════════════════════════════════════ */
function toggleSidebar() {
  var sb = $('sidebar');
  var ov = $('sidebarOverlay');
  if (!sb || !ov) return;
  // FIX #4: pake class '.open' sesuai CSS
  var isOpen = sb.classList.contains('open');
  if (isOpen) {
    sb.classList.remove('open');
    ov.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    sb.classList.add('open');
    ov.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeSidebar() {
  var sb = $('sidebar');
  var ov = $('sidebarOverlay');
  if (sb) sb.classList.remove('open');
  if (ov) ov.classList.remove('active');
  document.body.style.overflow = '';
}
