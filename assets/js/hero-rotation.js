(function () {
  'use strict';

  var frame = document.querySelector('[data-hero-rotation]');
  if (!frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var second = frame.querySelector('[data-src]');
  var toggle = frame.querySelector('button');
  var timer;

  function start() {
    timer = window.setInterval(function () {
      frame.classList.toggle('is-next');
    }, 5000);
  }

  second.addEventListener('load', function () {
    toggle.hidden = false;
    start();
  }, { once: true });

  toggle.addEventListener('click', function () {
    if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    } else {
      start();
    }
    toggle.textContent = timer === undefined ? 'Відновити зміну фото' : 'Призупинити зміну фото';
  });

  second.src = second.dataset.src;
}());
