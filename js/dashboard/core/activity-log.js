'use strict';

/* ═══════════════════════════════════════════════════════
   7. ACTIVITY LOG
   ═══════════════════════════════════════════════════════ */
function saveActivity() {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(S.activity.slice(0, 50)));
  } catch (e) {}
}

function loadActivity() {
  try {
    var raw = localStorage.getItem(ACTIVITY_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      S.activity = Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    S.activity = [];
  }
}

function logActivity(action, type, detail) {
  S.activity.unshift({
    id: uid('act'),
    action: action,
    type: type,
    detail: detail || '',
    by: (typeof AUTH !== 'undefined' && AUTH.user) ? AUTH.user.name : '',
    time: Date.now()
  });
  S.activity = S.activity.slice(0, 50);
  saveActivity();
}
