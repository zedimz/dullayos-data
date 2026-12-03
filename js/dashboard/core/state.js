'use strict';

/* ═══════════════════════════════════════════════════════
   2. STATE
   ═══════════════════════════════════════════════════════ */
var S = {
  page: 'overview',
  data: {
    artikel: [],
    testimoni: [],
    galeri: [],
    peralatan: [],
    tim: []
  },
  activity: [],
  editing: null,
  editingType: null,
  pendingConfirm: null,
  searchQuery: {},
  connected: false,
  lastSync: null,
  toastTimer: null,
  isLoading: false
};

var CACHE_KEY = 'dulLayos_cache_v3';
var ACTIVITY_KEY = 'dulLayos_activity_v3';
var DATA_KEYS = ['artikel', 'testimoni', 'galeri', 'peralatan', 'tim'];

/* ═══════════════════════════════════════════════════════
   3. CACHE — biar instant render + offline fallback
   ═══════════════════════════════════════════════════════ */
function saveCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(S.data));
  } catch (e) {
    console.warn('Cache save failed:', e.message);
  }
}

function loadCache() {
  try {
    var raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return;
    var parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      DATA_KEYS.forEach(function(k) {
        // FIX #16: hanya overwrite kalau key ada
        if (Array.isArray(parsed[k])) S.data[k] = parsed[k];
      });
    }
  } catch (e) {
    console.warn('Cache load failed:', e.message);
  }
}
