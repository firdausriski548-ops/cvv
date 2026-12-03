(function () {
  'use strict';
  var wadah = document.getElementById('bola');
  var jumlah = window.innerWidth < 600 ? 14 : 28;
  if (wadah) {
    for (var i = 0; i < jumlah; i++) {
      var b = document.createElement('span');
      var ukuran = 26 + Math.random() * 56;
      b.className = 'fb';
      b.style.width = b.style.height = ukuran + 'px';
      b.style.left = Math.random() * 100 + '%';
      b.style.animationDuration = 14 + Math.random() * 18 + 's';
      b.style.animationDelay = '-' + Math.random() * 30 + 's';
      b.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      wadah.appendChild(b);
    }
  }
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var buka = menu.classList.toggle('buka');
      burger.setAttribute('aria-expanded', buka ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('buka');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }
  var unduh = document.getElementById('unduh');
  if (unduh) {
    unduh.addEventListener('click', function () { window.print(); });
  }
})();
