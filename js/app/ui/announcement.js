'use strict';

/* ═══════════════════════════════════════════════════════
   ANNOUNCEMENT
   ═══════════════════════════════════════════════════════ */
function closeAnnouncement() {
  var a = $('announcement');
  if (a) a.classList.add('hidden');
  try { localStorage.setItem('dl-announcement-closed', '1'); } catch(e) {}
}

function initAnnouncementState() {
  var closed = null;
  try { closed = localStorage.getItem('dl-announcement-closed'); } catch(e) {}
  if (closed === '1') {
    var a = $('announcement');
    if (a) a.classList.add('hidden');
  }
}
