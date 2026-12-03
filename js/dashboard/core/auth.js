'use strict';

/* ═══════════════════════════════════════════════════════
   AUTH — sesi login admin (token dari Cloudflare Worker)
   ═══════════════════════════════════════════════════════ */
var AUTH_TOKEN_KEY = 'dulLayos_token';
var AUTH_USER_KEY  = 'dulLayos_user';
var AUTH = { user: null, heartbeat: null };

function getToken() {
  try { return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY) || null; }
  catch (e) { return null; }
}

function getCachedUser() {
  try {
    var raw = localStorage.getItem(AUTH_USER_KEY) || sessionStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function cacheUser(user) {
  try {
    var store = localStorage.getItem(AUTH_TOKEN_KEY) ? localStorage : sessionStorage;
    store.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } catch (e) {}
}

function clearAuth() {
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY); localStorage.removeItem(AUTH_USER_KEY);
    sessionStorage.removeItem(AUTH_TOKEN_KEY); sessionStorage.removeItem(AUTH_USER_KEY);
  } catch (e) {}
  AUTH.user = null;
  if (AUTH.heartbeat) clearInterval(AUTH.heartbeat);
}

function redirectToLogin() {
  clearAuth();
  location.replace('/login');
}

// Dipanggil kalau server balas 401 (sesi habis / token salah)
function handleUnauthorized() {
  redirectToLogin();
}

function authHeaders(extra) {
  var h = { 'Authorization': 'Bearer ' + (getToken() || '') };
  if (extra) for (var k in extra) h[k] = extra[k];
  return h;
}

// fetch JSON ke /auth/* dengan token; 401 → balik ke login
function authFetch(path, opts) {
  opts = opts || {};
  opts.headers = authHeaders(opts.headers);
  return fetch(WORKER_URL + path, opts).then(function (r) {
    if (r.status === 401 && path !== '/auth/password') handleUnauthorized();
    return r.json().then(function (j) { j._status = r.status; return j; });
  });
}

function isOwner() {
  return !!(AUTH.user && AUTH.user.canViewHistory);
}

/* ── tampilkan nama admin yang sedang masuk ── */
function applyUserToUI(user) {
  if (!user) return;
  AUTH.user = user;
  var name = user.name || user.username || 'Admin';
  var role = user.role === 'owner' ? 'Owner' : 'Admin';

  var set = function (id, txt) { var el = $(id); if (el) el.textContent = txt; };
  set('topbar-avatar', name.charAt(0).toUpperCase());
  set('topbar-user-name', name);
  set('topbar-user-role', role);
  set('sidebar-user-avatar', name.charAt(0).toUpperCase());
  set('sidebar-user-name', name);
  set('sidebar-user-role', '@' + user.username + ' · ' + role);

  $$('.owner-only').forEach(function (el) { el.hidden = !user.canViewHistory; });
}

// cek sesi ke server. return Promise<boolean valid>
function verifySession() {
  return fetch(WORKER_URL + '/auth/me', { headers: authHeaders() })
    .then(function (r) {
      if (r.status === 401) { handleUnauthorized(); return false; }
      return r.json();
    })
    .then(function (j) {
      if (j === false) return false;
      if (j && j.ok && j.user) {
        cacheUser(j.user);
        applyUserToUI(j.user);
        return true;
      }
      return true; // server error lain → jangan tendang keluar
    })
    .catch(function () { return true; }); // offline → pakai cache
}

function startHeartbeat() {
  if (AUTH.heartbeat) clearInterval(AUTH.heartbeat);
  AUTH.heartbeat = setInterval(function () {
    if (!document.hidden) verifySession();
  }, 5 * 60 * 1000);
}

function showPage() {
  document.documentElement.classList.remove('auth-pending');
}
