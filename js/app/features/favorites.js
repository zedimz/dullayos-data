'use strict';

/* ═══════════════════════════════════════════════════════
   FAVORITES
   ═══════════════════════════════════════════════════════ */
function initFavorites() {
  try {
    S.favorites = JSON.parse(localStorage.getItem('dl-favorites') || '[]');
    if (!Array.isArray(S.favorites)) S.favorites = [];
  } catch(e) { S.favorites = []; }
  updateFavCount();
  syncFavButtons();
}

function toggleFav(btn, title) {
  var idx = S.favorites.indexOf(title);
  if (idx > -1) {
    S.favorites.splice(idx, 1);
    btn.classList.remove('active');
    var i1 = btn.querySelector('i');
    if (i1) i1.className = 'fa-regular fa-heart';
    showToast('💔 Dihapus dari favorit', 'info');
  } else {
    S.favorites.push(title);
    btn.classList.add('active');
    var i2 = btn.querySelector('i');
    if (i2) i2.className = 'fa-solid fa-heart';
    showToast('❤️ Ditambahkan ke favorit', 'success');
  }
  try { localStorage.setItem('dl-favorites', JSON.stringify(S.favorites)); } catch(e) {}
  updateFavCount();
}

function updateFavCount() {
  var count = $('favCount');
  if (!count) return;
  if (S.favorites.length > 0) {
    count.textContent = S.favorites.length;
    count.style.display = 'flex';
  } else {
    count.style.display = 'none';
  }
}

function syncFavButtons() {
  var btns = document.querySelectorAll('.gallery-item-fav');
  for (var i = 0; i < btns.length; i++) {
    var btn = btns[i];
    var parent = btn.closest('.gallery-item');
    var title = parent ? parent.dataset.title : null;
    if (title && S.favorites.indexOf(title) > -1) {
      btn.classList.add('active');
      var icon = btn.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-heart';
    }
  }
}

function toggleFavPanel() {
  if (S.favorites.length === 0) {
    showToast('Belum ada favorit. Klik ❤️ di galeri.', 'info');
    return;
  }
  showToast('❤️ Favorit Anda (' + S.favorites.length + '):\n• ' + S.favorites.join('\n• '), 'info', 5000);
}
