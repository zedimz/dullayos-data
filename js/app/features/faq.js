'use strict';

/* ═══════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════ */
function toggleFaq(btn) {
  var item = btn.parentElement;
  var isOpen = item.classList.contains('open');
  var items = document.querySelectorAll('.faq-item');
  for (var i = 0; i < items.length; i++) items[i].classList.remove('open');
  if (!isOpen) item.classList.add('open');
}

var searchFaq = debounce(function() {
  var input = $('faqSearch');
  var q = (input && input.value ? input.value : '').toLowerCase().trim();
  var items = document.querySelectorAll('.faq-item');
  for (var i = 0; i < items.length; i++) {
    var text = items[i].textContent.toLowerCase();
    items[i].classList.toggle('hidden', !!q && text.indexOf(q) === -1);
  }
}, 150);
