'use strict';

/* ═══════════════════════════════════════════════════════
   SIDEBAR
   ═══════════════════════════════════════════════════════ */
function toggleSidebar() {
  var sb = $('sidebar');
  var ov = $('sidebarOverlay');
  
  // Cek dulu elemennya ada atau nggak biar gak error
  if (!sb || !ov) return;
  
  var isOpen = sb.classList.contains('active');
  
  if (isOpen) {
    sb.classList.remove('active');
    ov.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    sb.classList.add('active');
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
