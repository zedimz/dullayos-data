'use strict';

/* ═══════════════════════════════════════════════════════
   25. INIT
   ═══════════════════════════════════════════════════════ */
function init() {
  // 🔐 tampilkan nama dari cache dulu, lalu verifikasi ke server
  applyUserToUI(getCachedUser());
  verifySession().then(function(valid) {
    if (valid) { showPage(); startHeartbeat(); }
  });
  setTimeout(showPage, 4000); // jaga-jaga kalau jaringan lambat

  initTheme();
  loadActivity();
  loadCache();
  renderOverview();

  $$('.nav-item').forEach(function(btn) {
    btn.addEventListener('click', function() { goToPage(btn.dataset.page); });
  });

  var themeBtn = $('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  var ov = $('sidebarOverlay');
  if (ov) ov.addEventListener('click', closeSidebar);

  var modalForm = $('modalForm');
  if (modalForm) {
    modalForm.addEventListener('click', function(e) {
      if (e.target.id === 'modalForm') closeForm();
    });
  }

  var modalConfirm = $('modalConfirm');
  if (modalConfirm) {
    modalConfirm.addEventListener('click', function(e) {
      if (e.target.id === 'modalConfirm') closeConfirm();
    });
  }

  var lb = $('lightbox');
  if (lb) {
    lb.addEventListener('click', function(e) {
      if (e.target.id === 'lightbox') closeLightbox();
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeForm();
      closeConfirm();
      closeLightbox();
      closeSidebar();
    }
  });

  goToPage('overview');

  setTimeout(function() {
    document.body.classList.remove('no-anim');
  }, 100);

  loadState().then(function(res) {
    renderPage(S.page);
    updateBadges();
    if (res.ok) showToast('☁️ Data dari GitHub', 'success');
    else showToast('⚠️ Pakai cache lokal', 'info');
  }).catch(function() {
    showToast('⚠️ Pakai cache lokal', 'info');
  });

  console.log('%c🌿 Dul Layos Admin v3.1 (GitHub via Worker)', 'color:#2563eb;font-weight:bold;font-size:18px;');
  console.log('%cDashboard loaded ✓', 'color:#06b6d4;font-size:12px;');
}
