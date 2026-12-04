/* AMINOGEN concept — interactions (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------------- demo lot data (sample only) ---------------- */
  var LOTS = {
    'LYTR-20260102': {
      product: 'Tirzepatide 15 mg',
      id: 'AG-TIR-015',
      purity: '99,905%',
      content: '15,06 мг / флакон',
      identity: 'Підтверджено (LC-MS)',
      lab: 'Janoshik Analytical, CZ',
      report: 'J-26-0412',
      date: '04/2026',
      demo: true
    },
    'TIR015-24A001': {
      product: 'Tirzepatide 15 mg',
      id: 'AG-TIR-015',
      purity: '99,612%',
      content: '15,06 мг / флакон',
      identity: 'Підтверджено (LC-MS)',
      lab: 'Janoshik Analytical, CZ',
      report: 'J-25-1877',
      date: '11/2025',
      demo: true
    },
    'RET10-25C014': {
      product: 'Retatrutide 10 mg',
      id: 'AG-RET-010',
      purity: '99,438%',
      content: '10,12 мг / флакон',
      identity: 'Підтверджено (LC-MS)',
      lab: 'Janoshik Analytical, CZ',
      report: 'J-25-2204',
      date: '12/2025',
      demo: true
    }
  };
  var LANG2 = (document.documentElement.lang || 'uk').slice(0, 2);
  var PER_PACK = { uk: 'за упаковку', en: 'per pack', de: 'pro Packung', es: 'por paquete' }[LANG2] || 'за упаковку';
  var UNIT = { uk: 'мг', en: 'mg', de: 'mg', es: 'mg' }[LANG2] || 'мг';
  var CHEVRON = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var WARN = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.1"/></svg>';

  var form = document.getElementById('verifyForm');
  var report = document.getElementById('report');
  var lotInput = document.getElementById('lot');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderReport(raw) {
    var lot = raw.trim().toUpperCase();
    if (!lot) { report.innerHTML = ''; return; }
    var d = LOTS[lot];
    var hint = document.getElementById('lotHint');
    if (hint) { hint.style.display = d ? 'none' : ''; }
    if (!d) {
      report.innerHTML =
        '<div class="report-empty">' + WARN +
        '<p>Для партії <strong>' + esc(lot) + '</strong> публічного запису ще немає. ' +
        'Напишіть нам — надішлемо сертифікат саме для цієї партії. ' +
        '<a href="index.html#request" style="color:#A8C6F5">Запросити сертифікат</a>.</p></div>';
      return;
    }
    report.innerHTML =
      '<div class="report-card">' +
        '<div class="report-head">' +
          '<span class="report-name">' + esc(d.product) + '</span>' +
          '<span class="report-status">' + (d.demo ? 'Зразок запису' : 'Партія перевірена') + '</span>' +
        '</div>' +
        '<dl class="report-rows">' +
          '<div><dt>ID продукту</dt><dd>' + esc(d.id) + '</dd></div>' +
          '<div><dt>Номер партії</dt><dd>' + esc(lot) + '</dd></div>' +
          '<div><dt>Чистота (HPLC)</dt><dd>' + esc(d.purity) + '</dd></div>' +
          '<div><dt>Вміст</dt><dd>' + esc(d.content) + '</dd></div>' +
          '<div><dt>Ідентичність</dt><dd>' + esc(d.identity) + '</dd></div>' +
          '<div><dt>Лабораторія</dt><dd>' + esc(d.lab) + '</dd></div>' +
        '</dl>' +
        '<div class="report-foot">' +
          '<a href="index.html#request">Запросити PDF сертифіката ' + CHEVRON + '</a>' +
          '<span>Звіт ' + esc(d.report) + ' · ' + esc(d.date) + '</span>' +
        '</div>' +
      '</div>';
  }

  if (form && report) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      renderReport(lotInput.value);
    });
    var preset = new URLSearchParams(window.location.search).get('lot');
    if (preset) {
      lotInput.value = preset;
      renderReport(preset);
    }

    Array.prototype.forEach.call(document.querySelectorAll('.link-demo'), function (btn) {
      btn.addEventListener('click', function () {
        lotInput.value = btn.getAttribute('data-lot');
        renderReport(lotInput.value);
        lotInput.focus();
      });
    });
  }

  /* ---------------- catalog filters ---------------- */
  var chips = document.querySelectorAll('.chip');
  var products = document.querySelectorAll('.product');

  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      var filter = chip.getAttribute('data-filter');
      Array.prototype.forEach.call(chips, function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      Array.prototype.forEach.call(products, function (p) {
        var show = filter === 'all' || p.getAttribute('data-cat') === filter;
        p.hidden = !show;
      });
    });
  });

  /* ---------------- mobile nav ---------------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var targets = document.querySelectorAll('.product, .step, .log-card, .partner, .doc-link, .trust-item');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 120px 0px', threshold: 0.01 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + 'ms';
      io.observe(el);
    });

    /* safety net: never leave content hidden (print, screenshots, odd browsers) */
    window.setTimeout(function () {
      Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-in'); });
    }, 1400);
  }

  /* ---------------- tabs (product, policies) ---------------- */
  var tabGroups = document.querySelectorAll('.tabs');
  Array.prototype.forEach.call(tabGroups, function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('.tab'));

    function activate(tab) {
      var panelId = tab.getAttribute('aria-controls');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('.tab-panel'), function (p) {
        var on = p.id === panelId;
        p.classList.toggle('is-active', on);
        if (on) { p.removeAttribute('hidden'); } else { p.setAttribute('hidden', ''); }
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); activate(next);
      });
    });

    var hash = (window.location.hash || '').replace('#', '');
    if (hash) {
      var match = tabs.filter(function (t) { return t.getAttribute('aria-controls') === hash; })[0];
      if (match) { activate(match); }
    }
  });

  /* ---------------- catalog: dose switch (one card per substance) ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.product'), function (card) {
    var sw = card.querySelector('.dose-switch');
    if (!sw) return;
    sw.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-sku]');
      if (!btn) return;
      Array.prototype.forEach.call(sw.querySelectorAll('button'), function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var price = parseInt(btn.getAttribute('data-price'), 10) || 0;
      var priceEl = card.querySelector('[data-price-out]');
      if (priceEl) priceEl.innerHTML = String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₴<small>' + PER_PACK + '</small>';
      var idEl = card.querySelector('[data-id]');
      if (idEl) idEl.textContent = btn.getAttribute('data-id') || idEl.textContent;
      var art = card.querySelector('[data-art-dose]');
      if (art) art.innerHTML = btn.getAttribute('data-dose') + '<small>' + UNIT + '</small>';
      var dose = btn.getAttribute('data-dose');
      var cart = card.querySelector('[data-cart]');
      if (cart) cart.href = 'shop/index.html?cart=' + btn.getAttribute('data-sku') + ':1';
      var detail = card.querySelector('[data-detail]');
      if (detail && dose) {
        var base = detail.getAttribute('data-base') || detail.href.split('&dose=')[0];
        detail.setAttribute('data-base', base);
        detail.href = base + '&dose=' + dose;
      }
    });
  });

  /* ---------------- product gallery ---------------- */
  var galleryMain = document.getElementById('galleryMain');
  var thumbs = document.querySelectorAll('.gallery-thumbs button');
  if (galleryMain && thumbs.length) {
    Array.prototype.forEach.call(thumbs, function (btn) {
      btn.addEventListener('click', function () {
        galleryMain.src = btn.getAttribute('data-full');
        Array.prototype.forEach.call(thumbs, function (b) { b.classList.toggle('is-active', b === btn); });
      });
    });
  }
})();
