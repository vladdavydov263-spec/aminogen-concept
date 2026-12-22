/* AMINOGEN — data-driven product page (UA) */
(function () {
  'use strict';

  var DATA = {
    'tirzepatide': {
      compare: true,
      name: 'Tirzepatide',
      category: 'Метаболічний пептид · подвійний агоніст GIP / GLP-1',
      sub: 'Ліофілізований порошок · упаковка: 2 флакони (порошок + вода 3 мл)',
      description: 'Тирзепатид — одна синтетична молекула з 39 амінокислот, а не суміш пептидів GIP і GLP-1. Вона одночасно активує рецептори GIP і GLP-1, тому його називають подвійним агоністом. У клінічних дослідженнях ця дія впливає на апетит, спорожнення шлунка та глікемію.',
      molecule: [
        ['Одна молекула, не суміш', 'Тирзепатид складається з 39 амінокислот і є однією синтетичною молекулою. GIP і GLP-1 — це два рецептори, на які вона діє, а не два окремі пептиди у флаконі.'],
        ['Подвійний механізм', 'Активація GIP і GLP-1 рецепторів впливає на насичення, моторику шлунка та інсулінову відповідь. Саме тому молекулу називають подвійним агоністом.'],
        ['Що в упаковці', 'Один флакон ліофілізованого порошку з заявленою кількістю мг і один флакон бактеріостатичної води 3 мл для розведення. Номер партії та QR-код — на коробці.']
      ],
      doses: [
        { mg: 15, label: '15 мг', sku: 'tir-15', price: 119, oldPrice: 157, id: 'AG-TIR-015', img: 'assets/img/tirzepatide-15.jpg?v=20261222-3ml', wide: true },
        { mg: 10, label: '10 мг', sku: 'tir-10', price: 89, oldPrice: 112, id: 'AG-TIR-010', img: 'assets/img/tirzepatide-10.jpg?v=20261222-3ml', wide: true }
      ],
      clinical: {
        title: 'SURMOUNT‑1: до −24 кг за 72 тижні',
        intro: 'У дослідженні SURMOUNT-1 люди з ожирінням або надлишковою вагою без діабету отримували тирзепатид у дозах 5, 10 або 15 мг на тиждень. Середнє зниження маси тіла за 72 тижні залежало від дози.',
        columns: ['Доза в дослідженні', 'Середнє зниження ваги'],
        rows: [['5 мг', '−16 кг · 16,0%'], ['10 мг', '−22 кг · 21,4%'], ['15 мг', '−24 кг · 22,5%']],
        source: 'SURMOUNT-1, NEJM 2022 · 72 тижні · учасники з ожирінням або надлишковою вагою без діабету',
        note: 'Це дані про препарат тирзепатид, а не про наш матеріал. Цифри не є інструкцією із застосування чи рекомендацією дози.',
        side: ['У частини учасників дослідження спостерігалися нудота, блювання, діарея або запор.', 'Деякі учасники відзначали зниження апетиту.', 'Дозу підбирали поступово під наглядом лікаря.']
      },
      storage: [
        'Ліофілізований порошок зберігайте в сухому темному місці, за температури 2–8 °C, якщо інше не зазначено на коробці.',
        'Після розведення зберігайте флакон за 2–8 °C, не заморожуйте.',
        'Тримайте флакон вертикально, кришку — цілою до використання.'
      ]
    },
    'retatrutide': {
      compare: true,
      name: 'Retatrutide',
      category: 'Метаболічний пептид · потрійний агоніст GIP / GLP-1 / глюкагону',
      sub: 'Ліофілізований порошок · упаковка: 2 флакони (порошок + вода 3 мл)',
      description: 'Ретатрутид — одна синтетична молекула, що активує три рецептори: GIP, GLP-1 і глюкагону. Це не комбінація трьох пептидів, а одна молекула з потрійною дією; саме тому його називають потрійним агоністом.',
      molecule: [
        ['Одна молекула, три рецептори', 'Ретатрутид активує GIP, GLP-1 і рецептор глюкагону. У дослідженнях додаткова дія на глюкагоновий рецептор пов’язана з впливом на жирову тканину та енергетичний обмін.'],
        ['Дослідницький статус', 'Молекула перебуває в клінічній розробці; у багатьох країнах вона не зареєстрована як лікарський засіб. Наш матеріал — дослідницький, не для застосування людьми.'],
        ['Що в упаковці', 'Один флакон ліофілізованого порошку з заявленою кількістю мг і один флакон бактеріостатичної води 3 мл. Номер партії та QR-код — на коробці.']
      ],
      doses: [
        {
          mg: 20, label: '20 мг', sku: 'ret-20', price: 129, oldPrice: 162, id: 'AG-RET-020', img: 'assets/img/retatrutide-20.jpg?v=20261222-3ml', wide: true,
          report: {
            url: 'assets/docs/retatrutide-20-report-141.pdf',
            lab: 'PepTegrity',
            details: 'Звіт № 141 · партія № 77042.'
          }
        }
      ],
      clinical: {
        title: 'До 24,2% маси тіла за 48 тижнів',
        intro: 'У фазі 2 дослідження ретатрутиду люди з ожирінням або надлишковою вагою без діабету отримували 1, 4, 8 або 12 мг на тиждень. Середнє зниження маси тіла за 48 тижнів залежало від дози.',
        columns: ['Доза в дослідженні', 'Середнє зниження ваги'],
        rows: [['1 мг', '8,7%'], ['4 мг', '17,1%'], ['8 мг', '22,8%'], ['12 мг', '24,2%']],
        source: 'Фаза 2, NEJM 2023 · 48 тижнів · учасники з ожирінням або надлишковою вагою без діабету',
        note: 'Це дані клінічного дослідження молекули, а не нашого матеріалу. Наведені цифри не є інструкцією чи рекомендацією дози.',
        side: ['У частини учасників фази 2 спостерігалися нудота, діарея, блювання або запор.', 'Деякі учасники відзначали зниження апетиту.', 'Дозу підбирали поступово під наглядом лікаря.']
      },
      storage: [
        'Ліофілізований порошок зберігайте в сухому темному місці, за температури 2–8 °C, якщо інше не зазначено на коробці.',
        'Після розведення зберігайте флакон за 2–8 °C, не заморожуйте.',
        'Тримайте флакон вертикально, кришку — цілою до використання.'
      ]
    },
    'mots-c': {
      name: 'Mots-C',
      category: 'Мітохондріальний пептид · 16 амінокислот',
      sub: 'Ліофілізований порошок · упаковка: 2 флакони (порошок + вода 3 мл)',
      description: 'Mots-C — мітохондріальний пептид із 16 амінокислот, який кодується мітохондріальною ДНК. У дослідженнях на клітинах і тваринах його пов’язують із регуляцією метаболізму та чутливістю до інсуліну; великих завершених клінічних досліджень ефективності в людей немає.',
      molecule: [
        ['Що це', 'Mots-C — короткий пептид, що утворюється в мітохондріях і бере участь у метаболічній сигналізації. Це не гормон і не лікарський засіб.'],
        ['Що показують дослідження', 'Доклінічні роботи описують вплив на метаболізм і стресостійкість клітин. Людські дані обмежені, тому ми не робимо заяв про зниження ваги чи терапевтичний ефект.'],
        ['Що в упаковці', 'Один флакон ліофілізованого порошку 40 мг і один флакон бактеріостатичної води 3 мл. Номер партії та QR-код — на коробці.']
      ],
      doses: [
        {
          mg: 40, label: '40 мг', sku: 'mot-40', price: 139, oldPrice: 173, id: 'AG-MOT-040', img: 'assets/img/mots-c-40.jpg?v=20261222-3ml', wide: true,
          report: {
            url: 'assets/docs/mots-c-40-f5b5xl4x.pdf',
            lab: 'Verifi Labs',
            details: 'Звіт F5B5XL4X · зразок PNYA. Номер партії у звіті не зазначено.'
          }
        }
      ],
      clinical: {
        title: 'Дослідницький статус',
        intro: 'Для Mots-C немає завершених великих клінічних досліджень ефективності в людей. Тому на цій сторінці немає таблиці зниження ваги — ми не переносимо доклінічні результати на людей.',
        columns: ['Що відомо', 'Статус'],
        rows: [['Доклінічні дослідження метаболізму', 'Є, на клітинах і тваринах'], ['Клінічні дослідження ефективності', 'Немає завершених великих'], ['Зареєстрований лікарський засіб', 'Ні'], ['Дані про зниження ваги в людей', 'Не встановлені']],
        source: 'Огляд доклінічних публікацій; клінічні дані обмежені',
        note: 'Ми не заявляємо терапевтичний ефект і не наводимо схем дозування.',
        side: ['Людські дані про безпеку обмежені.', 'Доклінічні дослідження не замінюють клінічних.', 'Не застосовуйте матеріал для самолікування.']
      },
      storage: [
        'Ліофілізований порошок зберігайте в сухому темному місці, за температури 2–8 °C, якщо інше не зазначено на коробці.',
        'Після розведення зберігайте флакон за 2–8 °C, не заморожуйте.',
        'Тримайте флакон вертикально, кришку — цілою до використання.'
      ]
    },
    'bpc-tb': {
      name: 'BPC-157 + TB-500',
      category: 'Пептидний комплекс · BPC-157 + TB-500',
      sub: 'Ліофілізований порошок · упаковка: 2 флакони (порошок + вода 3 мл)',
      description: 'BPC-157 — синтетичний пептид із 15 амінокислот; TB-500 — фрагмент тимозину бета-4. У дослідженнях на тваринах комплекс вивчали в контексті відновлення тканин; великих завершених клінічних досліджень ефективності в людей немає.',
      molecule: [
        ['Дві молекули в одному комплексі', 'BPC-157 (15 амінокислот) і TB-500 — різні пептиди; у цій позиції вони по 15 мг. Це не одна молекула, а дослідницький комплекс.'],
        ['Дослідницький статус', 'Доклінічні роботи описують вплив на відновлення тканин у тварин. Людські дані обмежені; ми не заявляємо терапевтичний ефект.'],
        ['Що в упаковці', 'Два флакони: ліофілізований комплекс 15+15 мг і бактеріостатична вода 3 мл. Номер партії та QR-код — на коробці.']
      ],
      doses: [
        { mg: 15, label: '15+15 мг', sku: 'bpc-tb-15', price: 119, oldPrice: 161, id: 'AG-BPC-TB-1515', img: 'assets/img/bpc-tb-1515.jpg?v=20261222-3ml', wide: true }
      ],
      clinical: {
        title: 'Дослідницький статус',
        intro: 'Для комплексу BPC-157 + TB-500 немає завершених великих клінічних досліджень ефективності в людей. Доклінічні дані не переносимо на людей.',
        columns: ['Що відомо', 'Статус'],
        rows: [['Доклінічні дослідження відновлення тканин', 'Є, на тваринах'], ['Клінічні дослідження ефективності', 'Немає завершених великих'], ['Зареєстрований лікарський засіб', 'Ні'], ['Дані про ефект у людей', 'Не встановлені']],
        source: 'Огляд доклінічних публікацій; клінічні дані обмежені',
        note: 'Ми не заявляємо терапевтичний ефект і не наводимо схем дозування.',
        side: ['Людські дані про безпеку обмежені.', 'Доклінічні дослідження не замінюють клінічних.', 'Не застосовуйте матеріал для самолікування.']
      },
      storage: [
        'Ліофілізований порошок зберігайте в сухому темному місці, за температури 2–8 °C, якщо інше не зазначено на коробці.',
        'Після розведення зберігайте флакон за 2–8 °C, не заморожуйте.',
        'Тримайте флакон вертикально, кришку — цілою до використання.'
      ]
    }
  };

  /* Peptide pens — all five are status "soon" for now. */
  function addPen(key, opts) {
    DATA[key] = {
      soon: true,
      compare: false,
      name: opts.name,
      category: opts.category,
      sub: 'Пептидна ручка · 1 ручка в упаковці · статус: скоро',
      description: opts.description,
      molecule: [
        ['Що в упаковці', '1 пептидна ручка в упаковці. Номер партії та QR-код — на коробці. Сертифікат аналізу (COA) — онлайн за номером партії.'],
        ['Формат', 'Пептидна ручка, 1 ручка в упаковці.'],
        ['Коротко про молекулу', opts.summary],
        ['Для оптових покупців', 'Ціна та наявність — за запитом. Резерв партії та партнерські умови — через менеджера.'],
        ['Тільки для лабораторних досліджень', 'Не для людей або тварин. Не є лікарським засобом. Не містить інструкцій щодо дозування або застосування.']
      ],
      doses: [{
        mg: opts.mg, label: opts.label, sku: opts.sku, price: opts.price, oldPrice: opts.oldPrice,
        id: opts.id, img: opts.img + '?v=20261222-pens-16x9', pen: true, soon: true
      }],
      clinical: DATA[opts.clinical].clinical,
      storage: ['Умови зберігання — на упаковці.'],
      specPack: '1 пептидна ручка в упаковці',
      specForm: 'Пептидна ручка',
      specStatus: 'Скоро',
      doseSuffix: ' у ручці',
      keyPack: '1 ручка',
      keyForm: 'Пептидна ручка',
      keyStore: 'Умови — на упаковці',
      buyNote: '1 пептидна ручка в упаковці. Статус: скоро. Партнерські умови — за запитом.'
    };
  }
  addPen('pen-tir-10', {
    name: 'Tirzepatide', mg: 10, label: '10 мг', sku: 'tir-pen-10', price: 89,
    id: 'AG-TIR-010-PEN', img: 'assets/img/pen-tir-10.jpg', clinical: 'tirzepatide',
    category: 'Пептидна ручка · подвійний агоніст GIP / GLP-1',
    summary: 'Одна молекула, 39 амінокислот. Подвійний агоніст GIP / GLP-1.',
    description: 'Тирзепатид — одна синтетична молекула з 39 амінокислот, а не суміш пептидів. Вона діє на рецептори GIP і GLP-1, тому її називають подвійним агоністом. У цьому форматі молекула постачається як пептидна ручка для лабораторних досліджень. Медичні або терапевтичні заяви щодо ручки не наводяться.'
  });
  addPen('pen-tir-40', {
    name: 'Tirzepatide', mg: 40, label: '40 мг', sku: 'tir-pen-40', price: 199, oldPrice: 250,
    id: 'AG-TIR-040-PEN', img: 'assets/img/pen-tir-40.jpg', clinical: 'tirzepatide',
    category: 'Пептидна ручка · подвійний агоніст GIP / GLP-1',
    summary: 'Одна молекула, 39 амінокислот. Подвійний агоніст GIP / GLP-1.',
    description: 'Тирзепатид — одна синтетична молекула з 39 амінокислот, а не суміш пептидів. Вона діє на рецептори GIP і GLP-1, тому її називають подвійним агоністом. У цьому форматі молекула постачається як пептидна ручка для лабораторних досліджень. Медичні або терапевтичні заяви щодо ручки не наводяться.'
  });
  addPen('pen-ret-20', {
    name: 'Retatrutide', mg: 20, label: '20 мг', sku: 'ret-pen-20', price: 100,
    id: 'AG-RET-020-PEN', img: 'assets/img/pen-ret-20.jpg', clinical: 'retatrutide',
    category: 'Пептидна ручка · потрійний агоніст GIP / GLP-1 / глюкагону',
    summary: 'Одна молекула, три рецептори: GIP, GLP-1 і глюкагон.',
    description: 'Ретатрутид — одна синтетична молекула, що активує три рецептори: GIP, GLP-1 і глюкагону. Це не комбінація трьох пептидів, а одна молекула з потрійною дією. У цьому форматі молекула постачається як пептидна ручка для лабораторних досліджень. Медичні або терапевтичні заяви щодо ручки не наводяться.'
  });
  addPen('pen-mots-40', {
    name: 'Mots-C', mg: 40, label: '40 мг', sku: 'mot-pen-40', price: 129,
    id: 'AG-MOT-040-PEN', img: 'assets/img/pen-mots-40.jpg', clinical: 'mots-c',
    category: 'Пептидна ручка · мітохондріальний пептид',
    summary: 'Мітохондріальний пептид, 16 амінокислот.',
    description: 'Mots-C — мітохондріальний пептид із 16 амінокислот, який кодується мітохондріальною ДНК. У дослідженнях на клітинах і тваринах його пов’язують із регуляцією метаболізму; великих завершених клінічних досліджень ефективності в людей немає. У форматі пептидної ручки матеріал призначений для лабораторних досліджень.'
  });
  addPen('pen-bpc-tb', {
    name: 'BPC-157 + TB-500', mg: 15, label: '15+15 мг', sku: 'bpc-tb-pen-15', price: 129,
    id: 'AG-BPC-TB-1515-PEN', img: 'assets/img/pen-bpc-tb-1515.jpg', clinical: 'bpc-tb',
    category: 'Пептидна ручка · комплекс BPC-157 + TB-500',
    summary: 'Два пептиди в комплексі: BPC-157 і TB-500, по 15 мг.',
    description: 'BPC-157 — синтетичний пептид із 15 амінокислот; TB-500 — фрагмент тимозину бета-4. У доклінічних дослідженнях комплекс вивчали в контексті відновлення тканин; великих завершених клінічних досліджень ефективності в людей немає. У форматі пептидної ручки матеріал призначений для лабораторних досліджень.'
  });

  var params = new URLSearchParams(window.location.search);
  var slug = params.get('p') || 'tirzepatide';
  if (!DATA[slug]) slug = 'tirzepatide';
  var d = DATA[slug];
  var doseParam = parseInt(params.get('dose'), 10);
  var active = d.doses.filter(function (x) { return x.mg === doseParam; })[0] || d.doses[0];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + String(n); }

  function renderDose() {
    var label = active.label || (active.mg + ' мг');
    var soon = Boolean(active.soon || d.soon);
    var buyNote = document.getElementById('pBuyNote');
    if (buyNote) buyNote.textContent = d.buyNote || 'За упаковку з 2 флаконів (вода 3 мл). Партнерські умови — за запитом.';
    var keyPack = document.getElementById('pKeyPack');
    if (keyPack) keyPack.textContent = d.keyPack || '2 флакони · вода 3 мл';
    var keyForm = document.getElementById('pKeyForm');
    if (keyForm) keyForm.textContent = d.keyForm || 'Ліофілізат';
    var keyStore = document.getElementById('pKeyStore');
    if (keyStore) keyStore.textContent = d.keyStore || '2–8 °C до відновлення';
    var doseRow = document.getElementById('doseRow');
    if (doseRow) doseRow.hidden = soon;
    var soonChip = document.getElementById('pSoon');
    if (soonChip) soonChip.hidden = !soon;
    document.getElementById('pName').textContent = d.name + ' ' + label;
    document.title = d.name + ' ' + label + ' (' + active.id + ') — AMINOGEN';
    document.getElementById('pId').textContent = active.id;
    document.getElementById('pPrice').innerHTML = (active.oldPrice ? '<span class="price-old">' + money(active.oldPrice) + '</span>' : '') + '<span class="price-new">' + money(active.price) + '</span>';
    var cartEl = document.getElementById('pCart');
    if (cartEl) {
      if (soon) {
        cartEl.textContent = 'Скоро';
        cartEl.removeAttribute('href');
        cartEl.classList.add('is-disabled');
        cartEl.setAttribute('aria-disabled', 'true');
      } else {
        cartEl.textContent = 'Додати в кошик';
        cartEl.href = 'shop/index.html?cart=' + active.sku + ':1';
        cartEl.classList.remove('is-disabled');
        cartEl.removeAttribute('aria-disabled');
      }
    }
    document.getElementById('pGalleryCaption').textContent = d.name + ' ' + label;
    var gmain = document.getElementById('galleryMain');
    var gph = document.getElementById('galleryPlaceholder');
    var gthumbs = document.getElementById('galleryThumbs');
    var img = active.img;
    if (gmain) {
      var gmainWrap = gmain.closest('.gallery-main');
      if (gmainWrap) {
        gmainWrap.classList.toggle('is-wide', Boolean(active.wide));
        gmainWrap.classList.toggle('is-pen', Boolean(active.pen));
      }
      if (img) {
        gmain.src = img;
        gmain.alt = d.name + ' ' + label;
        gmain.hidden = false;
      } else {
        gmain.hidden = true;
      }
    }
    if (gph) {
      gph.hidden = Boolean(img);
      var phn = document.getElementById('phName');
      if (phn) phn.textContent = d.name + ' ' + label;
    }
    if (gthumbs) {
      gthumbs.hidden = !img;
      var firstThumb = gthumbs.querySelector('button');
      if (firstThumb && img) {
        firstThumb.setAttribute('data-full', img);
        var ti = firstThumb.querySelector('img');
        if (ti) { ti.src = img; ti.alt = d.name + ' ' + label; }
      }
    }
    document.getElementById('pCaptionId').textContent = active.id;
    var sw = document.getElementById('doseSwitch');
    if (sw) {
      Array.prototype.forEach.call(sw.querySelectorAll('button'), function (b) {
        var on = Number(b.getAttribute('data-mg')) === active.mg;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    var specId = document.querySelector('[data-spec-id]');
    if (specId) specId.textContent = active.id;
    var specDose = document.querySelector('[data-spec-dose]');
    if (specDose) specDose.textContent = label + (d.doseSuffix || ' у флаконі');

    var report = active.report;
    var reportPanel = document.getElementById('pReport');
    reportPanel.hidden = !report;
    document.getElementById('pNoReport').hidden = Boolean(report);
    if (report) {
      document.getElementById('pReportTitle').textContent = d.name + ' ' + label + ' · ' + report.lab;
      document.getElementById('pReportDetails').textContent = report.details;
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-report-link]'), function (link) {
      if (report) link.href = report.url;
      else link.removeAttribute('href');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-report-lab]'), function (label) {
      label.textContent = report ? report.lab : 'Див. звіт';
    });
    document.getElementById('pQuickReport').hidden = !report;
  }

  document.getElementById('pBreadcrumb').textContent = d.name;
  document.getElementById('pCategory').textContent = d.category;
  document.getElementById('pSub').textContent = d.sub;
  document.getElementById('pMolecule').innerHTML = d.molecule.map(function (m) {
    return '<h2>' + esc(m[0]) + '</h2><p>' + esc(m[1]) + '</p>';
  }).join('');
  document.getElementById('pCoverage').innerHTML = d.description ? '<p>' + esc(d.description) + '</p>' : '';

  var sw = document.getElementById('doseSwitch');
  sw.innerHTML = d.doses.map(function (x) {
    var short = (x.label || (x.mg + ' мг')).replace(' мг', '');
    return '<button type="button" data-mg="' + x.mg + '" aria-pressed="false">' + short + '</button>';
  }).join('');
  sw.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-mg]');
    if (!b) return;
    var mg = Number(b.getAttribute('data-mg'));
    active = d.doses.filter(function (x) { return x.mg === mg; })[0] || active;
    renderDose();
  });

  var cl = d.clinical;
  document.getElementById('pClinicalTitle').textContent = cl.title;
  document.getElementById('pClinicalIntro').textContent = cl.intro;
  document.getElementById('pClinicalTable').innerHTML =
    '<caption>' + esc(d.name) + ' · клінічні дані</caption>' +
    '<thead><tr><th>' + esc(cl.columns[0]) + '</th><th>' + esc(cl.columns[1]) + '</th></tr></thead>' +
    '<tbody>' + cl.rows.map(function (r) {
      return '<tr><td class="dose-cell">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>';
    }).join('') + '</tbody>';
  document.getElementById('pClinicalSource').textContent = cl.source;
  var cmpLink = document.getElementById('pCompare');
  if (cmpLink) cmpLink.hidden = !d.compare;
  document.getElementById('pClinicalNote').textContent = cl.note;
  document.getElementById('pSide').innerHTML = cl.side.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');

  var specStatus = d.specStatus ? '<tr><th scope="row">Статус</th><td>' + esc(d.specStatus) + '</td></tr>' : '';
  document.getElementById('pSpecBody').innerHTML =
    '<tr><th scope="row">Ідентифікатор продукту</th><td data-spec-id>' + active.id + '</td></tr>' +
    '<tr><th scope="row">Сполука</th><td>' + esc(d.name) + '</td></tr>' +
    '<tr><th scope="row">Дозування</th><td data-spec-dose>' + (active.label || (active.mg + ' мг')) + (d.doseSuffix || ' у флаконі') + '</td></tr>' +
    '<tr><th scope="row">Упаковка</th><td>' + esc(d.specPack || '2 флакони: порошок + вода 3 мл') + '</td></tr>' +
    '<tr><th scope="row">Форма</th><td>' + esc(d.specForm || 'Ліофілізований порошок для відновлення') + '</td></tr>' +
    specStatus +
    '<tr><th scope="row">Чистота</th><td>HPLC-UV, для кожної партії (див. COA)</td></tr>' +
    '<tr><th scope="row">Ідентичність</th><td>LC-MS, для кожної партії</td></tr>' +
    '<tr><th scope="row">Лабораторія</th><td data-report-lab>Див. звіт</td></tr>';

  document.getElementById('pStorage').innerHTML = d.storage.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');

  renderDose();

  // tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .tab'));
  function activate(tab) {
    var id = tab.getAttribute('aria-controls');
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.tab-panel'), function (p) {
      var on = p.id === id;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { activate(t); }); });

  // in-page links to tabs
  Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('data-tab');
      var tab = tabs.filter(function (t) { return t.getAttribute('aria-controls') === id; })[0];
      if (tab) { e.preventDefault(); activate(tab); tab.focus(); }
    });
  });
})();
