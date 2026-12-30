/* AMINOGEN Care — pre-registration quiz.
   Answers stay in this page. Telegram opens only after the visitor chooses to continue. */
(function () {
  'use strict';

  var root = document.querySelector('.care-quiz');
  if (!root) return;

  var flow = ['adult', 'goal', 'support', 'concern', 'topic'];
  var state = {};
  var current = 0;
  var back = root.querySelector('.cq-back');
  var count = root.querySelector('.cq-count');
  var bar = root.querySelector('.cq-progress span');
  var progress = root.querySelector('.cq-progress');
  var live = root.querySelector('.cq-live');
  var result = root.querySelector('.cq-result');
  var summary = root.querySelector('.cq-summary');
  var telegram = root.querySelector('.cq-telegram');
  var foot = root.querySelector('.cq-foot');

  if (!back || !count || !bar || !progress || !live || !result || !summary || !telegram) return;

  var fields = [
    ['adult', 'Вік'],
    ['goal', 'Мета'],
    ['support', 'Очікування'],
    ['concern', 'Основна складність'],
    ['topic', 'Хочу обговорити']
  ];

  function step(name) {
    return root.querySelector('[data-cq-step="' + name + '"]');
  }

  function mark(stepEl) {
    var key = stepEl.getAttribute('data-cq-key');
    var selected = state[key] && state[key].value;
    Array.prototype.forEach.call(stepEl.querySelectorAll('.cq-option'), function (option) {
      option.classList.toggle('is-selected', option.getAttribute('data-cq-value') === selected);
    });
  }

  function showStep(index, moveFocus) {
    current = index;
    Array.prototype.forEach.call(root.querySelectorAll('[data-cq-step]'), function (el) { el.hidden = true; });
    result.hidden = true;
    foot.hidden = false;
    var next = step(flow[index]);
    next.hidden = false;
    mark(next);
    count.textContent = (index + 1) + ' / ' + flow.length;
    bar.style.width = (((index + 1) / flow.length) * 100) + '%';
    progress.setAttribute('aria-valuenow', String(index + 1));
    back.hidden = index === 0;
    var heading = next.querySelector('.cq-question');
    live.textContent = 'Питання ' + (index + 1) + ' з ' + flow.length + '. ' + heading.textContent;
    if (moveFocus) heading.focus({ preventScroll: true });
  }

  function showAgeBlock() {
    Array.prototype.forEach.call(root.querySelectorAll('[data-cq-step]'), function (el) { el.hidden = true; });
    result.hidden = true;
    var blocked = step('blocked');
    blocked.hidden = false;
    count.textContent = '18+';
    bar.style.width = '0%';
    progress.setAttribute('aria-valuenow', '0');
    back.hidden = true;
    foot.hidden = true;
    var heading = blocked.querySelector('.cq-question');
    live.textContent = heading.textContent;
    heading.focus({ preventScroll: true });
  }

  function sourceSuffix() {
    try {
      var params = new URLSearchParams(window.location.search);
      var safe = /^[a-zA-Z0-9_.-]{1,36}$/;
      var parts = ['utm_source', 'utm_campaign', 'utm_content']
        .map(function (key) { return params.get(key) || ''; })
        .filter(function (value) { return safe.test(value); });
      return parts.length ? '\n\nДжерело: ' + parts.join(' / ') : '';
    } catch (error) {
      return '';
    }
  }

  function showResult() {
    Array.prototype.forEach.call(root.querySelectorAll('[data-cq-step]'), function (el) { el.hidden = true; });
    result.hidden = false;
    foot.hidden = true;
    count.textContent = 'Готово';
    bar.style.width = '100%';
    progress.setAttribute('aria-valuenow', String(flow.length));

    summary.textContent = '';
    var lines = ['Вітаю! Хочу дізнатися більше про AMINOGEN Care.', '', 'Мої відповіді з квізу:'];
    fields.forEach(function (field) {
      var entry = state[field[0]];
      if (!entry) return;
      var row = document.createElement('div');
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = field[1];
      dd.textContent = entry.label;
      row.appendChild(dt);
      row.appendChild(dd);
      summary.appendChild(row);
      lines.push('• ' + field[1] + ': ' + entry.label);
    });
    lines.push('', 'Це попередній запит із квізу на сайті. Розкажіть, будь ласка, про старт програми та умови участі.');
    telegram.href = 'https://t.me/aminogen_ua?text=' + encodeURIComponent(lines.join('\n') + sourceSuffix());

    var heading = result.querySelector('.cq-question');
    live.textContent = 'Квіз завершено. Ваші відповіді сформовані.';
    heading.focus({ preventScroll: true });
  }

  root.addEventListener('click', function (event) {
    var option = event.target.closest('.cq-option');
    if (option) {
      var parentStep = option.closest('[data-cq-step]');
      var key = parentStep.getAttribute('data-cq-key');
      state[key] = {
        value: option.getAttribute('data-cq-value'),
        label: option.getAttribute('data-cq-label') || option.querySelector('span').textContent.trim()
      };
      Array.prototype.forEach.call(parentStep.querySelectorAll('.cq-option'), function (item) {
        item.classList.toggle('is-selected', item === option);
      });
      if (key === 'adult' && state[key].value === 'no') {
        showAgeBlock();
        return;
      }
      var index = flow.indexOf(parentStep.getAttribute('data-cq-step'));
      if (index === flow.length - 1) showResult();
      else showStep(index + 1, true);
      return;
    }

    if (event.target.closest('[data-cq-reset]')) {
      state = {};
      showStep(0, true);
      return;
    }
  });

  back.addEventListener('click', function () {
    if (current > 0) showStep(current - 1, true);
  });

  showStep(0, false);
}());
