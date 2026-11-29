// Mobile menu of the shared top bar (components/Nav.astro), on the home and on case pages.
(function () {
  'use strict';
  var menu = document.getElementById('menu'), burger = document.getElementById('burger');
  if (!menu || !burger) return;
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { burger.setAttribute('aria-expanded', String(menu.classList.toggle('open'))); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
})();
