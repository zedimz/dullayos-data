'use strict';

/* ═══════════════════════════════════════════════════════
   LOGIN — Dul Layos Admin
   Verifikasi ke Cloudflare Worker (/auth/login)
   ═══════════════════════════════════════════════════════ */
var AUTH_TOKEN_KEY = 'dulLayos_token';
var AUTH_USER_KEY  = 'dulLayos_user';

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var form = $('loginForm'), card = document.querySelector('.login-card');
  var userEl = $('username'), passEl = $('password'), rememberEl = $('remember');
  var btn = $('loginBtn'), alertBox = $('loginAlert'), alertText = $('loginAlertText');
  var lockTimer = null;

  /* ── tema ── */
  function setThemeIcon() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('themeIcon').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  $('themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('dl-theme', next); localStorage.setItem('dulLayos_theme', next); } catch (e) {}
    setThemeIcon();
  });
  setThemeIcon();

  /* ── helper UI ── */
  function showAlert(msg, kind) {
    alertText.textContent = msg;
    alertBox.className = 'login-alert' + (kind ? ' ' + kind : '');
    alertBox.hidden = false;
  }
  function hideAlert() { alertBox.hidden = true; }
  function setLoading(on) {
    btn.disabled = on;
    btn.classList.toggle('loading', on);
  }
  function fail(msg, field) {
    showAlert(msg);
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    [userEl, passEl].forEach(function (el) { el.closest('.field').classList.remove('invalid'); });
    if (field) { field.closest('.field').classList.add('invalid'); field.focus(); }
  }
  function startLock(seconds) {
    clearInterval(lockTimer);
    var left = seconds;
    btn.disabled = true;
    lockTimer = setInterval(function () {
      left--;
      if (left <= 0) {
        clearInterval(lockTimer);
        btn.disabled = false;
        hideAlert();
        return;
      }
      var m = Math.floor(left / 60), s = left % 60;
      showAlert('Terlalu banyak percobaan. Coba lagi dalam ' + m + ':' + (s < 10 ? '0' : '') + s);
    }, 1000);
  }

  /* ── tampil/sembunyi password + caps lock ── */
  $('togglePw').addEventListener('click', function () {
    var show = passEl.type === 'password';
    passEl.type = show ? 'text' : 'password';
    this.innerHTML = '<i class="fa-solid ' + (show ? 'fa-eye-slash' : 'fa-eye') + '"></i>';
    passEl.focus();
  });
  passEl.addEventListener('keyup', function (e) {
    $('capsHint').hidden = !(e.getModifierState && e.getModifierState('CapsLock'));
  });
  [userEl, passEl].forEach(function (el) {
    el.addEventListener('input', function () {
      el.closest('.field').classList.remove('invalid');
      if (!lockTimer) hideAlert();
    });
  });

  /* ── simpan sesi ── */
  function saveSession(token, user, remember) {
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY); localStorage.removeItem(AUTH_USER_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY); sessionStorage.removeItem(AUTH_USER_KEY);
      var store = remember ? localStorage : sessionStorage;
      store.setItem(AUTH_TOKEN_KEY, token);
      store.setItem(AUTH_USER_KEY, JSON.stringify(user));
      return true;
    } catch (e) { return false; }
  }
  function getStoredToken() {
    try { return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY); }
    catch (e) { return null; }
  }
  function clearStored() {
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY); localStorage.removeItem(AUTH_USER_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY); sessionStorage.removeItem(AUTH_USER_KEY);
    } catch (e) {}
  }

  /* ── kalau sudah login & sesi masih valid → langsung ke dashboard ── */
  (function autoRedirect() {
    var t = getStoredToken();
    if (!t) return;
    showAlert('Memeriksa sesi...', 'info');
    fetch(WORKER_URL + '/auth/me', { headers: { 'Authorization': 'Bearer ' + t } })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, json: j }; }); })
      .then(function (res) {
        if (res.json && res.json.ok) { location.replace('/login/admin'); return; }
        if (res.status === 401) clearStored();
        hideAlert();
      })
      .catch(function () { hideAlert(); });
  })();

  /* ── submit ── */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var username = userEl.value.trim();
    var password = passEl.value;

    if (!username) return fail('Username wajib diisi.', userEl);
    if (!password) return fail('Password wajib diisi.', passEl);

    hideAlert();
    setLoading(true);

    fetch(WORKER_URL + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username, password: password, remember: rememberEl.checked })
    })
    .then(function (r) { return r.json().then(function (j) { return { status: r.status, json: j }; }); })
    .then(function (res) {
      var j = res.json || {};
      if (j.ok && j.token) {
        if (!saveSession(j.token, j.user, rememberEl.checked)) {
          setLoading(false);
          return fail('Browser memblokir penyimpanan. Matikan mode private lalu coba lagi.');
        }
        showAlert('Berhasil masuk. Selamat datang, ' + j.user.name + '!', 'ok');
        setTimeout(function () { location.replace('/login/admin'); }, 500);
        return;
      }
      setLoading(false);
      if (res.status === 429 && j.retryAfter) {
        card.classList.add('shake');
        startLock(j.retryAfter);
        return;
      }
      if (res.status === 401) {
        var msg = j.error || 'Username atau password salah';
        if (typeof j.remaining === 'number' && j.remaining <= 2) msg += ' (sisa ' + j.remaining + ' percobaan)';
        passEl.value = '';
        return fail(msg, passEl);
      }
      fail(j.error || 'Gagal masuk. Coba lagi.');
    })
    .catch(function () {
      setLoading(false);
      fail('Tidak bisa terhubung ke server. Cek internet kamu.');
    });
  });
})();
