'use strict';

/* ═══════════════════════════════════════════════════════
   TOAST
   ═══════════════════════════════════════════════════════ */
var toastQueue = [];
var toastActive = false;

function showToast(msg, type, duration) {
  type = type || 'info';
  duration = duration || 2500;
  toastQueue.push({ msg: msg, type: type, duration: duration });
  processToastQueue();
}

function processToastQueue() {
  if (toastActive || toastQueue.length === 0) return;
  toastActive = true;
  var item = toastQueue.shift();
  var t = $('toast');
  if (!t) { toastActive = false; return; }

  // FIX: pakai replace supaya `\n` render sebagai newline di textContent via CSS
  t.textContent = item.msg;
  t.className = 'toast ' + item.type;
  t.style.whiteSpace = 'pre-line';

  raf(function() {
    raf(function() { t.classList.add('show'); });
  });

  clearTimeout(S.toastTimer);
  S.toastTimer = setTimeout(function() {
    t.classList.remove('show');
    setTimeout(function() {
      toastActive = false;
      processToastQueue();
    }, 400);
  }, item.duration);
}
