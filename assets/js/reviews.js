/* AMINOGEN — reviews gallery: search, category/product filters, sorting */
(function () {
  'use strict';

  var grid = document.getElementById('rv-grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.rv-card'));
  var q = document.getElementById('rv-q');
  var category = document.getElementById('rv-category');
  var product = document.getElementById('rv-product');
  var sort = document.getElementById('rv-sort');
  var reset = document.getElementById('rv-reset');
  var count = document.getElementById('rv-count');
  var empty = document.getElementById('rv-empty');
  if (!cards.length || !q || !category || !product || !sort || !count || !empty) return;

  // A flat haystack per card: text, tags, facts, names, batch and product.
  cards.forEach(function (card) {
    card.dataset.search = card.textContent.replace(/\s+/g, ' ').toLowerCase();
  });

  function normalise(value) {
    return (value || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function sortCards(mode) {
    var sorted = cards.slice().sort(function (a, b) {
      if (mode === 'rating') {
        return (Number(b.dataset.rating) || 0) - (Number(a.dataset.rating) || 0) ||
          (b.dataset.date || '').localeCompare(a.dataset.date || '');
      }
      if (mode === 'oldest') return (a.dataset.date || '').localeCompare(b.dataset.date || '');
      return (b.dataset.date || '').localeCompare(a.dataset.date || '');
    });
    sorted.forEach(function (card) { grid.appendChild(card); });
  }

  function applyFilters() {
    var query = normalise(q.value);
    var tokens = query ? query.split(' ') : [];
    var categoryValue = category.value || 'all';
    var productValue = product.value || 'all';
    var shown = 0;

    sortCards(sort.value);

    cards.forEach(function (card) {
      var hay = card.dataset.search || '';
      var textMatch = tokens.every(function (token) { return hay.indexOf(token) !== -1; });
      var categoryMatch = categoryValue === 'all' || card.dataset.category === categoryValue;
      var productMatch = productValue === 'all' || card.dataset.product === productValue;
      var visible = textMatch && categoryMatch && productMatch;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    count.textContent = 'Показано ' + shown + ' з ' + cards.length;
    empty.hidden = shown !== 0;

    var filtering = query !== '' || categoryValue !== 'all' || productValue !== 'all' || sort.value !== 'newest';
    reset.hidden = !filtering;
  }

  q.addEventListener('input', applyFilters);
  category.addEventListener('change', applyFilters);
  product.addEventListener('change', applyFilters);
  sort.addEventListener('change', applyFilters);

  reset.addEventListener('click', function () {
    q.value = '';
    category.value = 'all';
    product.value = 'all';
    sort.value = 'newest';
    applyFilters();
    q.focus();
  });

  // Keep state when the browser restores a form after back/forward navigation.
  window.addEventListener('pageshow', applyFilters);

  applyFilters();
})();
