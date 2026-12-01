(function () {
  // Opened straight from disk (file://): folder links need an explicit index.html
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^[a-z]+:/i.test(h) && !/^#/.test(h) && (h === '' || /\/$/.test(h))) a.setAttribute('href', h + 'index.html');
    });
  }
  // On small screens start with the menu closed
  var menu = document.querySelector('.menu');
  if (menu && window.matchMedia('(max-width: 820px)').matches) menu.removeAttribute('open');

  // Images hosted on sites that no longer exist: replace them with a short note
  function broken(img) {
    if (img.dataset.fallback) {
      var fb = img.dataset.fallback; delete img.dataset.fallback; img.src = fb; return;
    }
    if (img.closest('.grid')) {
      var a = img.closest('a');
      img.remove();
      if (a) a.classList.add('noimg');
      return;
    }
    if (img.closest('.side')) return;
    var a = img.closest('a');
    var note = document.createElement('p');
    note.className = 'gone';
    if (a && a.getAttribute('href') && !/\.(jpe?g|png|gif)(\?|$)/i.test(a.getAttribute('href'))) {
      note.innerHTML = 'Immagine non più disponibile. <a href="' + a.getAttribute('href') + '">Fonte originale</a>';
    } else {
      note.textContent = 'Immagine non più disponibile.';
    }
    var target = (a && a.querySelectorAll('img').length === 1) ? a : img;
    target.replaceWith(note);
  }
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) broken(img);
    else img.addEventListener('error', function () { broken(img); });
  });
})();
