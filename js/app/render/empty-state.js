'use strict';

/* ═══════════════════════════════════════════════════════
   EMPTY STATE
   ═══════════════════════════════════════════════════════ */
function emptyState(icon, title, desc) {
  return '<div class="empty-state-public">' +
    '<i class="fa-solid ' + icon + '"></i>' +
    '<h3>' + esc(title) + '</h3>' +
    '<p>' + esc(desc) + '</p>' +
  '</div>';
}

function emptyStateWithRetry(icon, title, desc) {
  return '<div class="empty-state-public">' +
    '<i class="fa-solid ' + icon + '"></i>' +
    '<h3>' + esc(title) + '</h3>' +
    '<p>' + esc(desc) + '</p>' +
    '<button class="btn btn-outline" onclick="location.reload()" style="margin-top:1rem;">' +
      '<i class="fa-solid fa-rotate"></i> Muat Ulang' +
    '</button>' +
  '</div>';
}
