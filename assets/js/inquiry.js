(function () {
  'use strict';

  var endpoint = 'https://script.google.com/macros/s/AKfycbxLEvxZbET6m7_7EUf1XvSlR_RoYHEqtZUHzr2JhxEEWCxq3ISv2FD697cHSkQRIpon/exec';
  var form = document.querySelector('.request-form');
  var button = form.querySelector('button[type="submit"]');
  var status = form.querySelector('[role="status"]');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (button.disabled) return;

    var fields = new FormData(form);
    var body = new URLSearchParams({
      name: fields.get('entry.321801762').trim(),
      contact: fields.get('entry.955446065').trim(),
      message: fields.get('entry.651765568').trim()
    });
    if (!body.get('name') || !body.get('contact')) {
      status.textContent = 'Будь ласка, вкажіть ім’я та контакт.';
      status.hidden = false;
      return;
    }

    button.disabled = true;
    status.textContent = 'Надсилаємо заявку…';
    status.hidden = false;

    try {
      var response = await fetch(endpoint, { method: 'POST', credentials: 'omit', body: body });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error('Submission was not confirmed');
      }
      window.location.assign('/thank-you.html');
    } catch (error) {
      status.textContent = 'Не вдалося підтвердити надсилання. Спробуйте ще раз за хвилину.';
      button.disabled = false;
    }
  });

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      button.disabled = false;
      status.hidden = true;
    }
  });
}());
