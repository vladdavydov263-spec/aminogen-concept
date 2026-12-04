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

  /* ---------------- request / price form ---------------- */
  var reqForm = document.getElementById('requestForm');
  if (reqForm) {
    var requestData = {};
    var REQ = {
      uk: { sent: 'Анкету надіслано', thanks: 'Дякуємо. Номер запиту: ', reply: 'Відповімо протягом одного робочого дня. Якщо потрібно швидше — напишіть у Telegram: ', failTitle: 'Не вдалося надіслати автоматично', failHead: 'Скопіюйте анкету та надішліть у Telegram', failBody: 'Сайт відкритий без сервера заявок, тому форма не збереглася. Ваші дані не загублені — натисніть «Скопіювати анкету», а потім надішліть текст у Telegram.', copyBtn: 'Скопіювати анкету', openTg: 'Відкрити Telegram', copied: 'Скопійовано. Вставте текст у чат Telegram.', copyFail: 'Не вдалося скопіювати автоматично — виділіть текст у чаті вручну.', copyManual: 'Скопіюйте дані анкети вручну.', sending: 'Надсилаємо…', intro: 'AMINOGEN — запит на прайс', name: 'Ім’я', contact: 'Контакт', email: 'Email', interest: 'Цікавить', qty: 'Кількість', message: 'Коментар' },
      en: { sent: 'Request sent', thanks: 'Thank you. Request number: ', reply: 'We will reply within one business day. If you need it faster, message us on Telegram: ', failTitle: 'Could not send automatically', failHead: 'Copy the form and send it on Telegram', failBody: 'This site has no request server, so the form was not saved. Your data is still here — press “Copy form”, then send the text on Telegram.', copyBtn: 'Copy form', openTg: 'Open Telegram', copied: 'Copied. Paste the text into the Telegram chat.', copyFail: 'Could not copy automatically — select the text and copy it manually.', copyManual: 'Please copy the form data manually.', sending: 'Sending…', intro: 'AMINOGEN — price request', name: 'Name', contact: 'Contact', email: 'Email', interest: 'Interest', qty: 'Quantity', message: 'Comment' },
      de: { sent: 'Anfrage gesendet', thanks: 'Danke. Anfragenummer: ', reply: 'Wir antworten innerhalb eines Werktags. Wenn es schneller gehen soll, schreiben Sie uns auf Telegram: ', failTitle: 'Automatisches Senden nicht möglich', failHead: 'Formular kopieren und per Telegram senden', failBody: 'Diese Seite hat keinen Anfrageserver, daher wurde das Formular nicht gespeichert. Ihre Daten sind noch da — klicken Sie auf „Formular kopieren“ und senden Sie den Text per Telegram.', copyBtn: 'Formular kopieren', openTg: 'Telegram öffnen', copied: 'Kopiert. Fügen Sie den Text in den Telegram-Chat ein.', copyFail: 'Kopieren nicht möglich — markieren und kopieren Sie den Text manuell.', copyManual: 'Bitte kopieren Sie die Formulardaten manuell.', sending: 'Wird gesendet…', intro: 'AMINOGEN — Preis Anfrage', name: 'Name', contact: 'Kontakt', email: 'E-Mail', interest: 'Interesse', qty: 'Menge', message: 'Kommentar' },
      es: { sent: 'Solicitud enviada', thanks: 'Gracias. Número de solicitud: ', reply: 'Responderemos en un día laborable. Si lo necesita más rápido, escríbanos por Telegram: ', failTitle: 'No se pudo enviar automáticamente', failHead: 'Copie el formulario y envíelo por Telegram', failBody: 'Este sitio no tiene servidor de solicitudes, así que el formulario no se guardó. Sus datos siguen aquí: pulse «Copiar formulario» y envíe el texto por Telegram.', copyBtn: 'Copiar formulario', openTg: 'Abrir Telegram', copied: 'Copiado. Pegue el texto en el chat de Telegram.', copyFail: 'No se pudo copiar automáticamente: seleccione el texto y cópielo manualmente.', copyManual: 'Copie los datos del formulario manualmente.', sending: 'Enviando…', intro: 'AMINOGEN — solicitud de precio', name: 'Nombre', contact: 'Contacto', email: 'Email', interest: 'Interés', qty: 'Cantidad', message: 'Comentario' }
    }[LANG2] || {};
    var showRequestResult = function (ok, ref) {
      var msg = ok
        ? '<div class="form-ok" style="display:block;grid-column:1/-1">' +
            '<p style="font-size:.6875rem;font-weight:650;letter-spacing:.13em;text-transform:uppercase;color:#0E7C5A;margin-bottom:10px">' + REQ.sent + '</p>' +
            '<p style="font-size:1.0625rem;font-weight:600;line-height:1.45;margin-bottom:8px">' + REQ.thanks + ref + '</p>' +
            '<p class="fine" style="max-width:46ch">' + REQ.reply + '<a href="https://t.me/aminogen_ua" target="_blank" rel="noopener">@aminogen_ua</a>.</p>' +
          '</div>'
        : '<div class="form-ok" style="display:block;grid-column:1/-1">' +
            '<p style="font-size:.6875rem;font-weight:650;letter-spacing:.13em;text-transform:uppercase;color:#8A6B0F;margin-bottom:10px">' + REQ.failTitle + '</p>' +
            '<p style="font-size:1.0625rem;font-weight:600;line-height:1.45;margin-bottom:8px">' + REQ.failHead + '</p>' +
            '<p class="fine" style="max-width:52ch">' + REQ.failBody + '</p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">' +
              '<button type="button" class="btn btn-primary" id="copyRequest">' + REQ.copyBtn + '</button>' +
              '<a class="btn btn-ghost" href="https://t.me/aminogen_ua" target="_blank" rel="noopener">' + REQ.openTg + '</a>' +
            '</div>' +
            '<p class="fine" id="copyHint" style="margin-top:10px"></p>' +
          '</div>';
      reqForm.innerHTML = msg;
      var copy = document.getElementById('copyRequest');
      if (copy) {
        copy.addEventListener('click', function () {
          var text = REQ.intro + '\n' +
            REQ.name + ': ' + (requestData.name || '') + '\n' +
            REQ.contact + ': ' + (requestData.contact || '') + '\n' +
            REQ.email + ': ' + (requestData.email || '—') + '\n' +
            REQ.interest + ': ' + (requestData.interest || '') + '\n' +
            REQ.qty + ': ' + (requestData.qty || '') + '\n' +
            REQ.message + ': ' + (requestData.message || '—');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
              document.getElementById('copyHint').textContent = REQ.copied;
            }).catch(function () {
              document.getElementById('copyHint').textContent = REQ.copyFail;
            });
          } else {
            document.getElementById('copyHint').textContent = REQ.copyManual;
          }
        });
      }
    };

    reqForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      Array.prototype.forEach.call(reqForm.elements, function (el) {
        if (!el.name) return;
        if (el.type === 'checkbox') { data[el.name] = el.checked; }
        else { data[el.name] = el.value.trim(); }
      });
      if (!data.name || !data.contact || !data.ruo) {
        reqForm.reportValidity();
        return;
      }
      var btn = reqForm.querySelector('button[type="submit"]');
      requestData = data;
      if (btn) { btn.disabled = true; btn.textContent = REQ.sending; }
      fetch('/api/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        return r.json().then(function (d) { return { ok: r.ok, data: d }; });
      }).then(function (res) {
        if (!res.ok) throw new Error('request_failed');
        showRequestResult(true, res.data.ref || '');
      }).catch(function () {
        showRequestResult(false, '');
      });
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
