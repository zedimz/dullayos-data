'use strict';

/* ═══════════════════════════════════════════════════════
   4. WORKER API
   ═══════════════════════════════════════════════════════ */
function apiLoad() {
  return fetch(WORKER_URL + '/load', {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  })
  .then(function(r) { return r.json(); })
  .catch(function(e) {
    return { ok: false, error: 'Network: ' + e.message };
  });
}

function apiSave(data, message) {
  return fetch(WORKER_URL + '/save', {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      data: data,
      message: message || 'Update via dashboard'
    })
  })
  .then(function(r) {
    if (r.status === 401) handleUnauthorized();
    return r.json();
  })
  .catch(function(e) {
    return { ok: false, error: 'Network: ' + e.message };
  });
}

function apiUpload(file) {
  var fd = new FormData();
  fd.append('file', file);
  return fetch(WORKER_URL + '/upload', {
    method: 'POST',
    headers: authHeaders(),
    body: fd
  })
  .then(function(r) {
    if (r.status === 401) handleUnauthorized();
    return r.json();
  })
  .catch(function(e) {
    return { ok: false, error: 'Network: ' + e.message };
  });
}

/* ═══════════════════════════════════════════════════════
   5. SAVE STATE → WORKER → GITHUB
   ═══════════════════════════════════════════════════════ */
function saveState() {
  saveCache();
  return apiSave(S.data, 'Update: ' + new Date().toLocaleString('id-ID'))
    .then(function(res) {
      if (res.ok) {
        S.connected = true;
        S.lastSync = Date.now();
        return { ok: true };
      }
      return { ok: false, error: res.error || res.detail || 'Unknown error' };
    })
    .catch(function(e) {
      return { ok: false, error: e.message || 'Unknown error' };
    });
}

/* ═══════════════════════════════════════════════════════
   6. LOAD STATE ← WORKER ← GITHUB
   ═══════════════════════════════════════════════════════ */
function loadState() {
  loadCache();
  return apiLoad().then(function(res) {
    if (res.ok && res.data) {
      DATA_KEYS.forEach(function(k) {
        // FIX #16: jangan timpa array yang gak dikirim server
        if (Array.isArray(res.data[k])) S.data[k] = res.data[k];
      });
      S.connected = true;
      S.lastSync = Date.now();
      saveCache();
      return { ok: true };
    }
    S.connected = false;
    return { ok: false, error: res.error || res.detail || 'Load failed' };
  });
}
