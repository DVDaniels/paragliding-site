/* Ridgehawk Paragliding Co. — site script
   Tiny progressive enhancements only. No build step. */
(function () {
  'use strict';

  // ---- Mobile nav toggle -------------------------------------------
  var toggle = document.querySelector('.nav__toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // ---- Filter bar (sites & conditions, gear) -----------------------
  // Buttons inside [data-filter-bar] toggle visibility of [data-filter-target]
  // children based on data-filter attribute matching.
  document.querySelectorAll('[data-filter-bar]').forEach(function (bar) {
    var targetSel = bar.getAttribute('data-filter-bar');
    var target = document.querySelector(targetSel);
    if (!target) return;
    var items = Array.prototype.slice.call(target.children);

    bar.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');

        items.forEach(function (item) {
          if (filter === 'all') { item.hidden = false; return; }
          var tags = (item.getAttribute('data-tags') || '').split(/\s+/);
          item.hidden = tags.indexOf(filter) === -1;
        });
      });
    });
  });

  // ---- Booking form (placeholder, no backend) ----------------------
  var form = document.querySelector('[data-book-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('[data-book-msg]');
      if (msg) {
        msg.hidden = false;
        msg.textContent = 'Thanks — your booking request landed. We will radio back within one business day.';
      }
      form.querySelectorAll('input, select, textarea, button').forEach(function (el) {
        el.disabled = true;
      });
    });
  }

  // ---- Smooth scroll to in-page anchors ----------------------------
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
