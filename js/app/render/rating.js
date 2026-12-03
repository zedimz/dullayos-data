'use strict';

/* ═══════════════════════════════════════════════════════
   HITUNG RATA-RATA RATING
   ═══════════════════════════════════════════════════════ */
function calcAverageRating() {
  if (!TESTIMONI_DATA || TESTIMONI_DATA.length === 0) {
    return { avg: 5.0, count: 0 };
  }
  var total = 0;
  var valid = 0;
  TESTIMONI_DATA.forEach(function(t) {
    var r = parseInt(t.rating, 10);
    if (!isNaN(r) && r >= 1 && r <= 5) {
      total += r;
      valid++;
    }
  });
  if (valid === 0) return { avg: 5.0, count: 0 };
  var avg = total / valid;
  return { avg: Math.round(avg * 10) / 10, count: valid };
}

function updateRatingUI() {
  var r = calcAverageRating();
  var avgStr = r.avg.toFixed(1);

  var trustRatings = document.querySelectorAll('.trust-rating');
  for (var i = 0; i < trustRatings.length; i++) {
    trustRatings[i].textContent = avgStr;
  }

  var heroRating = $('heroRating');
  if (heroRating) heroRating.textContent = avgStr;

  var trustLabel = $('trustLabel');
  if (trustLabel && r.count > 0) {
    var familyCount = Math.max(r.count * 30, 100);
    var countStr = familyCount >= 1000
      ? (familyCount / 1000).toFixed(1).replace('.0', '') + 'rb'
      : familyCount + '';
    trustLabel.textContent = 'Dipercaya oleh ' + countStr + '+ keluarga di Tegal';
  }

  var trustCounts = document.querySelectorAll('.trust-count');
  if (r.count > 0) {
    var eventCount = Math.max(r.count * 30, 100);
    var eventStr = eventCount >= 1000
      ? (eventCount / 1000).toFixed(1).replace('.0', '') + 'rb+'
      : eventCount + '+';
    for (var j = 0; j < trustCounts.length; j++) {
      trustCounts[j].textContent = eventStr;
    }
  }
}
