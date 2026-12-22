/* dyftec · comportamiento del Inicio */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cabecera: sólida tras la portada, se oculta al bajar ---------- */
  var bar = document.querySelector('[data-bar]');
  var hero = document.querySelector('.hero');
  var sticky = document.querySelector('[data-sticky]');
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    var past = hero ? y > hero.offsetHeight - 80 : y > 40;
    bar.classList.toggle('is-solid', y > 40);
    if (!bar.classList.contains('is-open')) {
      bar.classList.toggle('is-hidden', past && y > lastY + 4);
      if (y < lastY - 4) bar.classList.remove('is-hidden');
    }
    // El botón fijo de móvil sale después de la portada y se esconde al llegar al formulario
    if (sticky) {
      var demo = document.getElementById('demo');
      var atDemo = demo && demo.getBoundingClientRect().top < window.innerHeight * 0.8;
      sticky.classList.toggle('is-on', past && !atDemo);
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú de móvil ---------- */
  var toggle = document.querySelector('.bar__toggle');
  var nav = document.getElementById('menu');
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
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Ejemplo: mapa de activos (DATOS DE EJEMPLO, inventados para la demo) ---------- */
  var DATA = {
    name: 'Hospital de ejemplo',
    groups: [
      { name: 'Edificio A · Bloque quirúrgico', rooms: [
        { name: 'Quirófano 3', items: [
          { id: 'EM-0412', name: 'Mesa quirúrgica', crit: 'Alta', state: 'Operativo', prev: '14/01/2027', contract: 'Mantenimiento externo',
            docs: ['Manual de uso', 'Certificado de seguridad eléctrica', 'Referencia UDI'],
            log: [['02/12/2026', 'Preventivo trimestral. Sin incidencias.'], ['18/09/2026', 'Correctivo: cambio de mando. 2 h.'], ['03/09/2026', 'Preventivo trimestral.']] },
          { id: 'EM-0415', name: 'Lámpara quirúrgica', crit: 'Alta', state: 'Operativo', prev: '20/02/2027', contract: 'Mantenimiento propio',
            docs: ['Manual de uso', 'Declaración de conformidad'],
            log: [['20/08/2026', 'Preventivo semestral.'], ['11/05/2026', 'Correctivo: sustitución de módulo LED.']] },
          { id: 'EM-0420', name: 'Equipo de anestesia', crit: 'Alta', state: 'Revisión pendiente', warn: true, prev: '29/12/2026', contract: 'Mantenimiento externo',
            docs: ['Manual de servicio', 'Informe de verificación', 'Referencia UDI'],
            log: [['29/06/2026', 'Preventivo semestral. Calibración correcta.'], ['14/03/2026', 'Correctivo: fuga en circuito. 3 h.']] }
        ] }
      ] },
      { name: 'Edificio B · Hospitalización', rooms: [
        { name: 'UCI · Box 7', items: [
          { id: 'EM-0733', name: 'Respirador', crit: 'Alta', state: 'Operativo', prev: '08/01/2027', contract: 'Mantenimiento externo',
            docs: ['Manual de uso', 'Certificado de calibración', 'Referencia UDI'],
            log: [['08/10/2026', 'Preventivo trimestral. Sensores verificados.'], ['21/07/2026', 'Correctivo: alarma de presión. 1 h.']] },
          { id: 'EM-0734', name: 'Monitor de constantes', crit: 'Media', state: 'Operativo', prev: '15/03/2027', contract: 'Mantenimiento propio',
            docs: ['Manual de uso', 'Certificado de seguridad eléctrica'],
            log: [['15/09/2026', 'Preventivo semestral.']] },
          { id: 'EM-0738', name: 'Bomba de infusión', crit: 'Media', state: 'Revisión pendiente', warn: true, prev: '27/12/2026', contract: 'Mantenimiento propio',
            docs: ['Manual de uso', 'Referencia UDI'],
            log: [['27/06/2026', 'Preventivo semestral.'], ['02/04/2026', 'Correctivo: cambio de batería.']] }
        ] },
        { name: 'Urgencias · Sala de críticos', items: [
          { id: 'EM-0901', name: 'Desfibrilador', crit: 'Alta', state: 'Operativo', prev: '05/02/2027', contract: 'Mantenimiento externo',
            docs: ['Manual de uso', 'Certificado de verificación', 'Caducidad de parches y batería'],
            log: [['05/11/2026', 'Preventivo trimestral. Batería al 96 %.'], ['05/08/2026', 'Preventivo trimestral.']] }
        ] }
      ] }
    ]
  };

  var tree = document.querySelector('[data-map-tree]');
  var card = document.querySelector('[data-map-card]');
  var search = document.querySelector('[data-map-search]');
  var empty = document.querySelector('[data-map-empty]');
  var buttons = [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function renderTree() {
    var root = el('div', 'map__group');
    root.appendChild(el('span', 'map__node map__node--root', DATA.name));
    var lvl1 = el('div', 'map__children');
    DATA.groups.forEach(function (g) {
      var gEl = el('div', 'map__group');
      gEl.appendChild(el('span', 'map__node', g.name));
      var lvl2 = el('div', 'map__children');
      g.rooms.forEach(function (r) {
        var rEl = el('div', 'map__group');
        rEl.appendChild(el('span', 'map__label', r.name));
        r.items.forEach(function (it) {
          var b = el('button', 'map__item');
          b.type = 'button';
          b.setAttribute('role', 'treeitem');
          b.setAttribute('aria-selected', 'false');
          b.appendChild(el('span', null, it.name));
          var dot = el('span', 'map__dot' + (it.warn ? ' map__dot--warn' : ''));
          dot.title = it.state;
          b.appendChild(dot);
          b._item = it;
          b._path = [DATA.name, g.name, r.name];
          b._room = rEl;
          b._group = gEl;
          b.addEventListener('click', function () { select(b); });
          buttons.push(b);
          rEl.appendChild(b);
        });
        lvl2.appendChild(rEl);
      });
      gEl.appendChild(lvl2);
      lvl1.appendChild(gEl);
    });
    root.appendChild(lvl1);
    tree.appendChild(root);
  }

  function select(b) {
    buttons.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    var it = b._item;
    card.textContent = '';
    card.appendChild(el('p', 'map__path', b._path.join(' · ')));
    card.appendChild(el('h3', 'map__name', it.name));
    var facts = el('dl', 'map__facts');
    [['Código', it.id], ['Estado', it.state], ['Criticidad', it.crit], ['Próximo preventivo', it.prev], ['Contrato', it.contract]].forEach(function (f) {
      var d = el('div');
      d.appendChild(el('dt', null, f[0]));
      d.appendChild(el('dd', null, f[1]));
      facts.appendChild(d);
    });
    card.appendChild(facts);
    var cols = el('div', 'map__cols');
    var h = el('div');
    h.appendChild(el('h4', null, 'Historial'));
    var ul = el('ul');
    it.log.forEach(function (l) {
      var li = el('li');
      li.appendChild(el('time', null, l[0]));
      li.appendChild(document.createTextNode(l[1]));
      ul.appendChild(li);
    });
    h.appendChild(ul);
    var d = el('div');
    d.appendChild(el('h4', null, 'Documentos unidos'));
    var ul2 = el('ul');
    it.docs.forEach(function (x) { ul2.appendChild(el('li', null, x)); });
    d.appendChild(ul2);
    cols.appendChild(h);
    cols.appendChild(d);
    card.appendChild(cols);
  }

  function filter() {
    var q = search.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    var shown = 0;
    buttons.forEach(function (b) {
      var n = b._item.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      var ok = !q || n.indexOf(q) > -1;
      b.hidden = !ok;
      if (ok) shown++;
    });
    // Ocultar salas y edificios sin resultados
    tree.querySelectorAll('.map__group').forEach(function (g) {
      if (g.querySelector('.map__item')) g.hidden = !g.querySelector('.map__item:not([hidden])');
    });
    empty.hidden = shown > 0;
    var first = buttons.filter(function (b) { return !b.hidden; })[0];
    if (q && first) select(first);
  }

  if (tree && card) {
    renderTree();
    select(buttons[0]);
    search.addEventListener('input', filter);
  }

  /* ---------- Pestañas: una respuesta para cada persona ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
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

  /* ---------- Formulario de muestra: comprueba los campos, no envía nada ---------- */
  var form = document.querySelector('[data-form]');
  if (form) {
    var msg = form.querySelector('[data-form-msg]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (f) {
        return f.type === 'checkbox' ? !f.checked : !f.value.trim() || (f.type === 'email' && !f.checkValidity());
      });
      form.querySelectorAll('[aria-invalid]').forEach(function (f) { f.removeAttribute('aria-invalid'); });
      if (bad.length) {
        bad.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
        msg.className = 'form__msg is-error';
        var names = bad.map(function (f) {
          return f.type === 'checkbox' ? 'aceptar la privacidad' : f.closest('label').firstChild.textContent.trim().toLowerCase();
        });
        msg.textContent = 'Falta: ' + names.join(', ') + '.';
        bad[0].focus();
        return;
      }
      msg.className = 'form__msg is-ok';
      msg.textContent = 'Todo correcto. En la web real aquí se enviaría la solicitud; en esta propuesta no se envía nada.';
    });
  }
})();
