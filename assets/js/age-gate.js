(function () {
  'use strict';

  var key = 'aminogen.age-confirmed.v1';
  try {
    if (sessionStorage.getItem(key) === 'yes') return;
  } catch (error) {
    // The prompt still works on this page if browser storage is unavailable.
  }

  var copy = {
    uk: ['Вам виповнилося 18 років?', 'Матеріали AMINOGEN призначені лише для лабораторних досліджень. Сайт доступний відвідувачам віком від 18 років.', 'Так, мені є 18', 'Мені ще немає 18', 'Доступ до сайту обмежено', 'Відвідувати сайт AMINOGEN можна з 18 років.'],
    en: ['Are you 18 or older?', 'AMINOGEN materials are for laboratory research only. This site is for visitors aged 18 and over.', 'Yes, I’m 18 or older', 'I’m under 18', 'Access restricted', 'You must be at least 18 to visit AMINOGEN.'],
    de: ['Sind Sie mindestens 18 Jahre alt?', 'AMINOGEN-Materialien sind ausschließlich für die Laborforschung bestimmt. Diese Website ist ab 18 Jahren zugänglich.', 'Ja, ich bin mindestens 18', 'Ich bin unter 18', 'Zugang beschränkt', 'AMINOGEN ist erst ab 18 Jahren zugänglich.'],
    es: ['¿Tienes 18 años o más?', 'Los materiales de AMINOGEN son solo para investigación de laboratorio. Este sitio está dirigido a mayores de edad, a partir de los 18 años.', 'Sí, tengo 18 años o más', 'Tengo menos de 18 años', 'Acceso restringido', 'Para visitar AMINOGEN debes tener al menos 18 años.']
  }[document.documentElement.lang.slice(0, 2)] || [
    'Are you 18 or older?', 'This site is for visitors aged 18 and over.', 'Yes, I’m 18 or older', 'I’m under 18', 'Access restricted', 'You must be at least 18 to visit AMINOGEN.'
  ];

  var dialog = document.createElement('dialog');
  dialog.className = 'age-gate';
  dialog.setAttribute('aria-labelledby', 'age-gate-title');
  dialog.setAttribute('aria-describedby', 'age-gate-description');
  dialog.innerHTML = '<div class="age-gate-card">' +
    '<span class="age-gate-brand">AMINOGEN</span>' +
    '<h1 id="age-gate-title" tabindex="-1" autofocus></h1>' +
    '<p id="age-gate-description"></p>' +
    '<div class="age-gate-actions">' +
      '<button class="btn btn-primary" type="button"></button>' +
      '<button class="btn btn-ghost" type="button"></button>' +
    '</div></div>';

  var title = dialog.querySelector('h1');
  var description = dialog.querySelector('p');
  var actions = dialog.querySelector('.age-gate-actions');
  var buttons = actions.querySelectorAll('button');

  function restrict() {
    title.textContent = copy[4];
    description.textContent = copy[5];
    title.focus();
    actions.hidden = true;
  }

  title.textContent = copy[0];
  description.textContent = copy[1];
  buttons[0].textContent = copy[2];
  buttons[1].textContent = copy[3];
  dialog.addEventListener('cancel', function (event) { event.preventDefault(); });

  buttons[0].addEventListener('click', function () {
    try { sessionStorage.setItem(key, 'yes'); } catch (error) {}
    dialog.close();
    dialog.remove();
    document.documentElement.classList.remove('age-gate-active');
  });
  buttons[1].addEventListener('click', function () {
    try { sessionStorage.setItem(key, 'no'); } catch (error) {}
    restrict();
  });

  document.body.appendChild(dialog);
  dialog.showModal();
  document.documentElement.classList.add('age-gate-active');
  try {
    if (sessionStorage.getItem(key) === 'no') restrict();
  } catch (error) {}
}());
