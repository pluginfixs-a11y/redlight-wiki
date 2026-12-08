// Мелочи интерфейса: копирование адреса, мобильное меню.
(function () {
  var hint = document.createElement('div');
  hint.className = 'copy-hint';
  hint.textContent = 'Адрес скопирован';
  document.body.appendChild(hint);

  function flash(text) {
    hint.textContent = text;
    hint.classList.add('is-on');
    clearTimeout(flash.t);
    flash.t = setTimeout(function () { hint.classList.remove('is-on'); }, 1600);
  }

  document.querySelectorAll('[data-copy]').forEach(function (el) {
    el.addEventListener('click', function () {
      var value = el.getAttribute('data-copy');
      var done = function () {
        el.classList.add('is-done');
        flash('Адрес скопирован: ' + value);
        setTimeout(function () { el.classList.remove('is-done'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () { flash('Не удалось скопировать'); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        if (ok) { done(); } else { flash('Не удалось скопировать'); }
      }
    });
  });

  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
