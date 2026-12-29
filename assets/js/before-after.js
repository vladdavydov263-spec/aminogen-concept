/* AMINOGEN — before/after gallery: accessible lightbox with keyboard + swipe navigation */
(function () {
  'use strict';

  var dialog = document.getElementById('ba-lightbox');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-ba-open]'));
  if (!dialog || !triggers.length || typeof dialog.showModal !== 'function') return;

  var img = document.getElementById('ba-lb-img');
  var title = document.getElementById('ba-lb-title');
  var meta = document.getElementById('ba-lb-meta');
  var count = document.getElementById('ba-lb-count');
  var closeButton = document.getElementById('ba-lb-close');
  var prevButton = document.getElementById('ba-lb-prev');
  var nextButton = document.getElementById('ba-lb-next');
  var stage = dialog.querySelector('.ba-lb__stage');
  if (!img || !title || !meta || !count || !closeButton || !prevButton || !nextButton || !stage) return;

  var items = triggers.map(function (trigger) {
    return {
      src: trigger.getAttribute('href'),
      alt: trigger.getAttribute('data-alt') || '',
      title: trigger.getAttribute('data-title') || '',
      meta: trigger.getAttribute('data-meta') || '',
      width: trigger.getAttribute('data-width') || '',
      height: trigger.getAttribute('data-height') || ''
    };
  });
  var current = 0;
  var touchStart = null;

  function pad(number) {
    return number < 10 ? '0' + number : String(number);
  }

  function preload(index) {
    var item = items[(index + items.length) % items.length];
    if (item && item.src) {
      var preloader = new Image();
      preloader.src = item.src;
    }
  }

  function render(index) {
    var item = items[index];
    current = index;
    img.src = item.src;
    img.alt = item.alt;
    if (item.width && item.height) {
      img.setAttribute('width', item.width);
      img.setAttribute('height', item.height);
    } else {
      img.removeAttribute('width');
      img.removeAttribute('height');
    }
    title.textContent = item.title;
    meta.textContent = item.meta;
    count.textContent = pad(index + 1) + ' / ' + pad(items.length);
    preload(index + 1);
    preload(index - 1);
  }

  function step(direction) {
    render((current + direction + items.length) % items.length);
  }

  triggers.forEach(function (trigger, index) {
    trigger.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      render(index);
      dialog.showModal();
      document.documentElement.classList.add('ba-lightbox-open');
    });
  });

  closeButton.addEventListener('click', function () { dialog.close(); });
  prevButton.addEventListener('click', function () { step(-1); });
  nextButton.addEventListener('click', function () { step(1); });

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('ba-lightbox-open');
  });

  document.addEventListener('keydown', function (event) {
    if (!dialog.open) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  /* Keep keyboard focus inside the modal even in browsers that let Tab reach chrome. */
  dialog.addEventListener('keydown', function (event) {
    if (event.key !== 'Tab') return;
    var focusable = [closeButton, prevButton, nextButton];
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* Click the dark space around the picture to dismiss it. */
  stage.addEventListener('click', function (event) {
    if (event.target === stage) dialog.close();
  });

  stage.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1) {
      touchStart = null;
      return;
    }
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });

  stage.addEventListener('touchend', function (event) {
    if (!touchStart || !event.changedTouches.length) return;
    var dx = event.changedTouches[0].clientX - touchStart.x;
    var dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      step(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}());
