'use strict';

/* ═══════════════════════════════════════════════════════
   RIWAYAT LOGIN ADMIN (khusus owner)
   ═══════════════════════════════════════════════════════ */
var HISTORY = { list: [], online: [], users: [], filter: 'all', loaded: false };

function fmtFull(ts) {
  if (!ts) return '—';
  return new Date(ts).toLocaleString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

function loadHistory(showMsg) {
  var box = $('historyList');
  if (box && !HISTORY.loaded) {
    box.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-circle-notch fa-spin"></i><p>Memuat riwayat...</p></div>';
  }
  return authFetch('/auth/history').then(function (res) {
    if (res.ok) {
      HISTORY.list = res.history || [];
      HISTORY.online = res.online || [];
      HISTORY.users = res.users || [];
      HISTORY.loaded = true;
      renderHistory();
      if (showMsg) showToast('Riwayat diperbarui', 'success');
    } else {
      var msg = res.error || 'Gagal memuat riwayat';
      if (box) box.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-triangle-exclamation"></i><p>' + escapeHtml(msg) + '</p></div>';
    }
  }).catch(function () {
    if (box) box.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-wifi"></i><p>Tidak bisa terhubung ke server</p></div>';
  });
}

function renderHistory() {
  renderOnline();
  renderHistoryList();
  renderAccounts();
}

function renderOnline() {
  var box = $('onlineList');
  if (!box) return;
  var badge = $('onlineCount');
  if (badge) badge.textContent = HISTORY.online.length;

  if (!HISTORY.online.length) {
    box.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-user-slash"></i><p>Tidak ada admin yang aktif</p></div>';
    return;
  }
  box.innerHTML = HISTORY.online.map(function (o) {
    return '<div class="online-item">' +
      '<div class="online-avatar">' + escapeHtml((o.name || o.username).charAt(0).toUpperCase()) + '<span class="online-dot"></span></div>' +
      '<div class="online-body">' +
        '<div class="online-name">' + escapeHtml(o.name) + (o.isMe ? ' <span class="tag-me">Kamu</span>' : '') +
          (o.role === 'owner' ? ' <span class="tag-owner">Owner</span>' : '') + '</div>' +
        '<div class="online-meta">@' + escapeHtml(o.username) + ' · ' + escapeHtml(o.device || '-') + '</div>' +
        '<div class="online-meta">Masuk ' + fmtFull(o.since) + ' · aktif ' + formatTime(o.lastSeen) + '</div>' +
      '</div></div>';
  }).join('');
}

function renderHistoryList() {
  var box = $('historyList');
  if (!box) return;

  $$('.hist-chip').forEach(function (c) { c.classList.toggle('active', c.dataset.filter === HISTORY.filter); });

  var rows = HISTORY.list.filter(function (h) { return HISTORY.filter === 'all' || h.type === HISTORY.filter; });
  if (!rows.length) {
    box.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-clock-rotate-left"></i><p>Belum ada riwayat</p></div>';
    return;
  }

  box.innerHTML = rows.slice(0, 100).map(function (h) {
    var icon, cls, text;
    if (h.type === 'login') {
      icon = 'fa-right-to-bracket'; cls = 'ok';
      text = '<strong>' + escapeHtml(h.name || h.username) + '</strong> masuk';
    } else if (h.type === 'logout') {
      icon = 'fa-arrow-right-from-bracket'; cls = 'out';
      text = '<strong>' + escapeHtml(h.name || h.username) + '</strong> keluar';
    } else {
      icon = 'fa-triangle-exclamation'; cls = 'bad';
      text = 'Gagal masuk sebagai <strong>' + escapeHtml(h.username) + '</strong>';
    }
    var meta = [h.device, h.place, h.ip].filter(function (x) { return x && x !== '-'; }).map(escapeHtml).join(' · ');
    return '<div class="hist-item ' + cls + '">' +
      '<div class="hist-icon"><i class="fa-solid ' + icon + '"></i></div>' +
      '<div class="hist-body">' +
        '<div class="hist-text">' + text + '</div>' +
        '<div class="hist-meta">' + meta + '</div>' +
      '</div>' +
      '<div class="hist-time"><span>' + fmtFull(h.time) + '</span><em>' + formatTime(h.time) + '</em></div>' +
    '</div>';
  }).join('');
}

function renderAccounts() {
  var box = $('accountList');
  if (!box) return;
  if (!HISTORY.users.length) { box.innerHTML = ''; return; }
  var users = HISTORY.users.slice().sort(function (a, b) { return (b.lastLogin || 0) - (a.lastLogin || 0); });
  box.innerHTML = users.map(function (u) {
    return '<div class="acct-item">' +
      '<div class="online-avatar">' + escapeHtml((u.name || u.username).charAt(0).toUpperCase()) + '</div>' +
      '<div class="online-body">' +
        '<div class="online-name">' + escapeHtml(u.name) +
          (u.role === 'owner' ? ' <span class="tag-owner">Owner</span>' : '') + '</div>' +
        '<div class="online-meta">@' + escapeHtml(u.username) + '</div>' +
      '</div>' +
      '<div class="acct-stat"><span>' + (u.lastLogin ? fmtFull(u.lastLogin) : 'Belum pernah masuk') + '</span><em>' + u.loginCount + 'x masuk</em></div>' +
    '</div>';
  }).join('');
}

function setHistoryFilter(f) {
  HISTORY.filter = f;
  renderHistoryList();
}

function clearLoginHistory() {
  openConfirm('Hapus Riwayat Login', 'Semua riwayat masuk akan dihapus permanen. Lanjut?', function () {
    authFetch('/auth/history/clear', { method: 'POST' }).then(function (res) {
      if (res.ok) {
        HISTORY.list = [];
        renderHistory();
        showToast('Riwayat dibersihkan', 'success');
      } else {
        showToast(res.error || 'Gagal membersihkan', 'error');
      }
    });
  });
}

/* ── ganti password (Pengaturan) ── */
function handleChangePassword() {
  var oldEl = $('pw-old'), newEl = $('pw-new'), conf = $('pw-confirm');
  if (!oldEl || !newEl || !conf) return;
  if (!oldEl.value || !newEl.value) return showToast('Isi semua kolom password', 'error');
  if (newEl.value.length < 8) return showToast('Password baru minimal 8 karakter', 'error');
  if (newEl.value !== conf.value) return showToast('Konfirmasi password tidak sama', 'error');

  authFetch('/auth/password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ oldPassword: oldEl.value, newPassword: newEl.value })
  }).then(function (res) {
    if (res.ok) {
      oldEl.value = ''; newEl.value = ''; conf.value = '';
      showToast('✅ Password berhasil diganti', 'success');
    } else {
      showToast(res.error || 'Gagal ganti password', 'error');
    }
  });
}
