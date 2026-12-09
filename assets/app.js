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

  // Кнопка на /mods/: качает клиентские моды прямо с CDN Modrinth.
  // Версии закреплены под сервер 26.3, поэтому ссылки статические, без запросов к API.
  var dlBtn = document.getElementById('download-mods');
  if (dlBtn) {
    var FILES = [
      'https://cdn.modrinth.com/data/P7dR8mSH/versions/nhe4QKNC/fabric-api-0.169.0%2B26.3.jar',
      'https://cdn.modrinth.com/data/AANobbMI/versions/bAZQdGpg/sodium-fabric-0.9.2%2Bmc26.3.jar',
      'https://cdn.modrinth.com/data/fxxUqruK/versions/iIrM8ZKQ/voxy-0.2.20-beta.jar',
      'https://cdn.modrinth.com/data/84zcagOb/versions/ETxYoOtv/voxy-server-side-fabric.jar',
      'https://cdn.modrinth.com/data/ha1mEyJS/versions/fN0Xg4Uq/PlayerAnimationLibMerged-1.3.0%2Bmc.26.x.jar',
      'https://cdn.modrinth.com/data/pZ2wrerK/versions/jjfj4MtR/emotecraft-for-MC26.1-26.4-3.6.0-a.build.181.jar',
      'https://cdn.modrinth.com/data/dw7LChq9/versions/WVRk2pJA/PatPat-1.3.2%2B26.3%2Bfabric.jar',
      'https://cdn.modrinth.com/data/qMYudiOM/versions/uNiC6Sw2/nofigura-0.1.6.14%2B26.3-fabric-mc.jar',
      'https://cdn.modrinth.com/data/9eGKb6K1/versions/x9jLR94Q/voicechat-fabric-2.6.27%2B26.3.jar'
    ];
    dlBtn.addEventListener('click', function () {
      FILES.forEach(function (url, i) {
        setTimeout(function () {
          var a = document.createElement('a');
          a.href = url;
          a.rel = 'noopener';
          document.body.appendChild(a);
          a.click();
          a.remove();
        }, i * 450);
      });
    });
  }
})();
