/* AMINOGEN — blog category filter */
(function () {
  'use strict';

  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-blog-card]'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-blog-filter]'));
  var status = document.getElementById('blog-status');
  if (!cards.length || !filters.length) return;

  function applyFilter(value) {
    var shown = 0;
    cards.forEach(function (card) {
      var visible = value === 'all' || card.getAttribute('data-category') === value;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    filters.forEach(function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-blog-filter') === value ? 'true' : 'false');
    });
    if (status) status.textContent = 'Показано публікацій: ' + shown;
  }

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-blog-filter'));
    });
  });

  applyFilter('all');
}());
