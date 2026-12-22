/* dyftec · comportamiento común de las páginas */
(function () {
  'use strict';
  var EN = document.documentElement.lang === 'en';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Cabecera: sólida al bajar, se esconde al bajar y vuelve al subir ---------- */
  var bar = $('[data-bar]');
  var hero = $('.hero');
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    var past = hero ? y > hero.offsetHeight - 80 : y > 40;
    bar.classList.toggle('is-solid', y > 40);
    if (!bar.classList.contains('is-open')) {
      if (past && y > lastY + 4) bar.classList.add('is-hidden');
      if (y < lastY - 4 || !past) bar.classList.remove('is-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú de móvil ---------- */
  var toggle = $('.bar__toggle');
  var nav = $('#menu');
  function setMenu(open) {
    bar.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!bar.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bar.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Aparecer una vez al entrar en pantalla ---------- */
  var items = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Problema: con Excel / con dyMap ---------- */
  var sw = $('.switch');
  if (sw) {
    var list = $('[data-problem]');
    $$('button', sw).forEach(function (b) {
      b.addEventListener('click', function () {
        var after = b.dataset.mode === 'despues';
        $$('button', sw).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        list.classList.toggle('is-after', after);
        $$('li', list).forEach(function (li, i) {
          setTimeout(function () {
            $('[data-antes]', li).hidden = after;
            $('[data-despues]', li).hidden = !after;
            li.classList.remove('is-flip'); void li.offsetWidth; li.classList.add('is-flip');
          }, reduce ? 0 : i * 90);
        });
      });
    });
  }

  /* ---------- Pestañas ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box);
    function show(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); show(n, true); }
      });
    });
  });

  /* ---------- Pedir demo: el correo se escribe mientras eliges ---------- */
  $$('[data-mailer]').forEach(function (form) {
    var TO = 'comercial@dyftec.com';
    var subj = $('[data-mail-subject]', form);
    var body = $('[data-mail-body]', form);
    var open = $('[data-mail-open]', form);
    var copy = $('[data-mail-copy]', form);
    var msg = $('[data-mail-msg]', form);
    var text = '', subject = '';

    function joinList(a) {
      if (a.length < 2) return a.join('');
      return a.slice(0, -1).join(', ') + (EN ? ' and ' : ' y ') + a[a.length - 1];
    }
    function build() {
      var f = new FormData(form);
      var nombre = (f.get('nombre') || '').trim();
      var org = (f.get('org') || '').trim();
      var sector = f.get('sector');
      var equipos = f.get('equipos');
      var pre = f.getAll('preocupa');

      var lines;
      if (EN) {
        subject = 'dyMap demo' + (org ? ' · ' + org : '');
        lines = ['Hello,', ''];
        var me = nombre ? 'I’m ' + nombre + (org ? ', from ' + org : '') + '. ' : (org ? 'I’m writing from ' + org + '. ' : '');
        lines.push(me + 'We work in ' + sector + ' and maintain ' + equipos + ' devices, roughly.');
        if (pre.length) lines.push('What worries us most is ' + joinList(pre) + '.');
        lines.push('', 'I’d like to see a dyMap demo with cases similar to ours. Which day would suit you?', '', 'Thanks,', nombre || '');
      } else {
        subject = 'Demo de dyMap' + (org ? ' · ' + org : '');
        lines = ['Hola:', ''];
        var yo = nombre ? 'Soy ' + nombre + (org ? ', de ' + org : '') + '. ' : (org ? 'Os escribo de ' + org + '. ' : '');
        lines.push(yo + 'Trabajamos en ' + sector + ' y mantenemos ' + equipos + ' equipos, más o menos.');
        if (pre.length) lines.push('Lo que más nos preocupa es ' + joinList(pre) + '.');
        lines.push('', 'Me gustaría ver una demo de dyMap con casos parecidos a los nuestros. ¿Qué día os vendría bien?', '', 'Gracias,', nombre || '');
      }
      text = lines.join('\n').trim();

      subj.textContent = subject;
      body.textContent = text;
      open.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    }
    form.addEventListener('input', build);
    form.addEventListener('change', build);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    copy.addEventListener('click', function () {
      var done = function () { msg.textContent = EN ? 'Text copied. Paste it into an email to ' + TO + '.' : 'Texto copiado. Pégalo en un correo a ' + TO + '.'; };
      var fail = function () { msg.textContent = EN ? 'Could not copy. Select the text and copy it by hand.' : 'No se ha podido copiar. Selecciona el texto y cópialo a mano.'; };
      if (navigator.clipboard) navigator.clipboard.writeText((EN ? 'To: ' : 'Para: ') + TO + (EN ? '\nSubject: ' : '\nAsunto: ') + subject + '\n\n' + text).then(done, fail); else fail();
    });
    build();
  });

  /* ---------- Calculadora de precios (tarifa pública, al mes, sin impuestos) ---------- */
  var calc = $('[data-calc]');
  if (calc) {
    var users = $('[data-calc-users]', calc);
    var usersOut = $('[data-calc-users-out]', calc);
    var planEl = $('[data-calc-plan]', calc);
    var priceEl = $('[data-calc-price]', calc);
    var linesEl = $('[data-calc-lines]', calc);
    var altEl = $('[data-calc-alt]', calc);
    var eur = function (n) { return EN ? '€' + n.toLocaleString('en-GB') : n.toLocaleString('es-ES') + ' €'; };
    var L = EN ? {
      taller: 'Workshop plan', more: function (n, p) { return n + ' more concurrent user' + (n > 1 ? 's' : '') + ' (' + eur(p) + ' each)'; },
      mov: 'Mobility', inf: 'Report designer', idi: 'Multi-language', con: 'Accounting (Spain)',
      empresa: 'Business plan (mobility and reports included)', names: { Taller: 'Workshop', Empresa: 'Business', Grupo: 'Group' },
      grupo1: 'Several companies: Group plan only', grupo2: 'Includes 18 concurrent users, multi-company, multi-language and accounting',
      grupoAlt: 'The Group price is worked out with dyftec.', tailored: 'Tailored', month: '/month',
      withE: function (v) { return 'With Business it would be ' + v + ' a month, with mobility and reports included.'; },
      withT: function (v) { return 'With Workshop it would be ' + v + ' a month.'; },
      oneTrade: 'Workshop only allows one trade and one warehouse.', over18: ' With more than 18 people at once, ask about the Group plan too.'
    } : {
      taller: 'Plan Taller', more: function (n, p) { return n + ' usuario' + (n > 1 ? 's' : '') + ' más a la vez (' + eur(p) + ' cada uno)'; },
      mov: 'Movilidad', inf: 'Personalizador de informes', idi: 'Multi-idioma', con: 'Contabilidad (España)',
      empresa: 'Plan Empresa (movilidad e informes incluidos)', names: { Taller: 'Taller', Empresa: 'Empresa', Grupo: 'Grupo' },
      grupo1: 'Varias empresas: solo en el plan Grupo', grupo2: 'Incluye 18 usuarios a la vez, multiempresa, multi-idioma y contabilidad',
      grupoAlt: 'El precio de Grupo se calcula con dyftec.', tailored: 'A medida', month: '/mes',
      withE: function (v) { return 'Con Empresa serían ' + v + ' al mes, con movilidad e informes incluidos.'; },
      withT: function (v) { return 'Con Taller serían ' + v + ' al mes.'; },
      oneTrade: 'Taller solo admite un oficio y un almacén.', over18: ' Con más de 18 personas a la vez, pregunta también por el plan Grupo.'
    };

    function taller(u, o) {
      if (o.oficios || o.empresas) return null;
      var l = [[L.taller, 49]];
      if (u > 3) l.push([L.more(u - 3, 5), (u - 3) * 5]);
      if (o.movilidad) l.push([L.mov, 30]);
      if (o.informes) l.push([L.inf, 50]);
      if (o.idiomas) l.push([L.idi, 30]);
      if (o.contabilidad) l.push([L.con, 30]);
      return l;
    }
    function empresa(u, o) {
      if (o.empresas) return null;
      var l = [[L.empresa, 249]];
      if (u > 6) l.push([L.more(u - 6, 10), (u - 6) * 10]);
      if (o.idiomas) l.push([L.idi, 30]);
      if (o.contabilidad) l.push([L.con, 30]);
      return l;
    }
    var sum = function (l) { return l.reduce(function (a, x) { return a + x[1]; }, 0); };

    function update() {
      var u = +users.value;
      usersOut.textContent = u;
      var o = {};
      $$('[data-calc-opt]', calc).forEach(function (c) { o[c.dataset.calcOpt] = c.checked; });
      var t = taller(u, o), e = empresa(u, o);
      var best, name, other = '';
      if (o.empresas) {
        name = 'Grupo';
        priceEl.innerHTML = L.tailored;
        linesEl.innerHTML = '<li><span>' + L.grupo1 + '</span></li><li><span>' + L.grupo2 + '</span></li>';
        altEl.textContent = L.grupoAlt;
      } else {
        if (t && sum(t) <= sum(e)) { best = t; name = 'Taller'; if (e) other = L.withE(eur(sum(e))); }
        else { best = e; name = 'Empresa'; if (t) other = L.withT(eur(sum(t))); else if (o.oficios) other = L.oneTrade; }
        priceEl.innerHTML = eur(sum(best)) + '<small>' + L.month + '</small>';
        linesEl.innerHTML = best.map(function (x) { return '<li><span>' + x[0] + '</span><b>' + eur(x[1]) + '</b></li>'; }).join('');
        if (u > 18) other += L.over18;
        altEl.textContent = other.trim();
      }
      planEl.textContent = L.names[name];
      users.style.setProperty('--p', ((u - 1) / 24 * 100) + '%');
    }
    calc.addEventListener('input', update);
    update();
  }
})();

// Señal para la animación de entrada de las cabeceras (una sola vez)
requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('is-loaded'); }); });
