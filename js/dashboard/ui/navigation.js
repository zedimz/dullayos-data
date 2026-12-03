'use strict';

/* ═══════════════════════════════════════════════════════
   12. NAVIGATION
   ═══════════════════════════════════════════════════════ */
var PAGE_INFO = {
  overview:  { title: 'Overview',     sub: 'Ringkasan aktivitas website' },
  artikel:   { title: 'Artikel',      sub: 'Kelola artikel blog website' },
  testimoni: { title: 'Testimoni',    sub: 'Kelola testimoni pelanggan' },
  galeri:    { title: 'Galeri',       sub: 'Kelola galeri foto website' },
  peralatan: { title: 'Peralatan',    sub: 'Kelola daftar peralatan sewa' },
  tim:       { title: 'Tim Kami',     sub: 'Kelola anggota tim' },
  settings:  { title: 'Pengaturan',   sub: 'Konfigurasi dashboard' },
  history:   { title: 'Riwayat Login', sub: 'Siapa saja yang masuk dashboard' }
};

function goToPage(page) {
  if (!PAGE_INFO[page]) return;
  if (page === 'history' && !isOwner()) { showToast('Hanya owner yang bisa lihat riwayat login', 'error'); return; }

  S.page = page;

  $$('.nav-item').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  $$('.page').forEach(function(p) { p.classList.remove('active'); });
  var target = $('page-' + page);
  if (target) target.classList.add('active');

  var titleEl = $('page-title');
  var subEl = $('page-sub');
  if (titleEl) titleEl.textContent = PAGE_INFO[page].title;
  if (subEl) subEl.textContent = PAGE_INFO[page].sub;

  if (window.innerWidth <= 768) closeSidebar();

  renderPage(page);
}

function renderPage(page) {
  switch (page) {
    case 'overview':  renderOverview(); break;
    case 'artikel':   renderList('artikel'); break;
    case 'testimoni': renderList('testimoni'); break;
    case 'galeri':    renderList('galeri'); break;
    case 'peralatan': renderList('peralatan'); break;
    case 'tim':       renderList('tim'); break;
    case 'settings':  renderSettings(); break;
    case 'history':   loadHistory(); break;
  }
}
