'use strict';

/* ═══════════════════════════════════════════════════════
   19. CONFIRM MODAL
   ═══════════════════════════════════════════════════════ */
function openConfirm(title, msg, callback) {
  S.pendingConfirm = callback;
  var modal = $('modalConfirm');
  var titleEl = $('confirm-title');
  var subEl = $('confirm-sub');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = msg;
  if (modal) modal.classList.add('active');
}

function closeConfirm() {
  var modal = $('modalConfirm');
  if (modal) modal.classList.remove('active');
  S.pendingConfirm = null;
}

function runConfirm() {
  var fn = S.pendingConfirm;
  closeConfirm();
  if (typeof fn === 'function') fn();
}
