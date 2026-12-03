'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER ALL
   ═══════════════════════════════════════════════════════ */
function renderAll() {
  try { renderTeks(); } catch (e) { console.warn('renderTeks:', e); }
  try { renderBlog(); } catch (e) { console.warn('renderBlog:', e); }
  try { renderGallery(); } catch (e) { console.warn('renderGallery:', e); }
  try { renderEquipment(); } catch (e) { console.warn('renderEquipment:', e); }
  try { renderTestimoni(); } catch (e) { console.warn('renderTestimoni:', e); }
  try { renderTim(); } catch (e) { console.warn('renderTim:', e); }
  try { updateRatingUI(); } catch (e) { console.warn('updateRatingUI:', e); }
}
