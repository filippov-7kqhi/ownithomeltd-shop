(function () {
  'use strict';

  /* Mobile menu */
  var menuButton = document.getElementById('menu-button');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
  }

  menuButton.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function () { setMenu(false); });

  /* Legal dialogs (Esc closes a modal dialog natively) */
  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.dataset.dialog);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  document.querySelectorAll('dialog').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
  });

  /* Decorative pattern: simple geometric tiles */
  var P = '#C2186F', Y = '#FFC53D', K = '#1F1A24', C = '#FFF8F3';
  var shapes = {
    q: function (a, b, c) { // quarter circles
      return rect(a) + '<path fill="' + b + '" d="M0 0H100A100 100 0 0 1 0 100Z"/><path fill="' + c + '" d="M0 0H50A50 50 0 0 1 0 50Z"/>';
    },
    l: function (a, b, c) { // leaf
      return rect(a) + '<path fill="' + b + '" d="M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z"/><circle fill="' + c + '" cx="50" cy="50" r="13"/>';
    },
    h: function (a, b, c) { // stacked half circles
      return rect(a) + '<path fill="' + b + '" d="M0 50A50 50 0 0 1 100 50Z"/><path fill="' + c + '" d="M0 100A50 50 0 0 1 100 100Z"/>';
    },
    r: function (a, b) { // corner arcs
      return rect(a) + '<path fill="none" stroke="' + b + '" stroke-width="14" d="M0 22A22 22 0 0 0 22 0M0 52A52 52 0 0 0 52 0M0 82A82 82 0 0 0 82 0"/>';
    },
    f: function (a, b, c) { // four petals
      var petal = 'M50 50A50 50 0 0 1 0 0A50 50 0 0 1 50 50Z';
      return rect(a) + [0, 90, 180, 270].map(function (d) {
        return '<path fill="' + b + '" transform="rotate(' + d + ' 50 50)" d="' + petal + '"/>';
      }).join('') + '<circle fill="' + c + '" cx="50" cy="50" r="10"/>';
    }
  };
  function rect(fill) { return '<rect x="-0.5" y="-0.5" width="101" height="101" fill="' + fill + '"/>'; }

  // shape, colours, quarter turns
  var tiles = [
    ['q', Y, K, C, 2], ['r', C, P, '', 1], ['l', K, Y, P, 0], ['h', C, K, Y, 0], ['q', Y, P, C, 3], ['r', K, C, '', 0],
    ['f', C, P, Y, 0], ['q', K, Y, P, 0], ['h', Y, P, K, 1], ['r', K, Y, '', 3], ['l', C, P, Y, 1], ['q', Y, C, K, 1],
    ['l', Y, K, C, 1], ['h', C, P, K, 3], ['f', K, C, Y, 0], ['q', C, Y, P, 2], ['r', Y, K, '', 2], ['h', K, Y, C, 2],
    ['r', K, C, '', 2], ['l', C, K, Y, 0], ['q', Y, P, K, 1], ['l', K, C, P, 1], ['f', C, K, P, 0], ['q', K, P, Y, 0],
    ['h', C, Y, P, 2], ['q', K, C, Y, 3], ['r', C, K, '', 0], ['h', Y, K, C, 1], ['l', K, Y, C, 0], ['r', C, P, '', 3],
    ['q', Y, K, P, 1], ['f', K, Y, C, 0], ['l', Y, P, C, 1], ['r', K, Y, '', 1], ['q', C, P, K, 2], ['l', Y, K, P, 0]
  ];
  var pattern = document.getElementById('pattern');
  pattern.innerHTML = tiles.map(function (t, i) {
    return '<g transform="translate(' + (i % 6) * 100 + ' ' + Math.floor(i / 6) * 100 + ')"><g class="tile" style="transform:rotate(' + t[4] * 90 + 'deg)">' + shapes[t[0]](t[1], t[2], t[3]) + '</g></g>';
  }).join('');

  var turns = tiles.map(function (t) { return t[4]; });
  document.getElementById('shuffle').addEventListener('click', function () {
    pattern.querySelectorAll('.tile').forEach(function (tile, i) {
      turns[i] += 1 + Math.floor(Math.random() * 3);
      tile.style.transform = 'rotate(' + turns[i] * 90 + 'deg)';
    });
  });

  /* Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
