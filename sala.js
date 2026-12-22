/* Ficha de la sala de ejemplo: une la escena 3D con la etiqueta, el historial y la lista de equipos. */
import { ASSETS, PATH, startRoom } from './escena-sala.js';

const box = document.querySelector('[data-room]');
const EN = document.documentElement.lang === 'en';
const T = EN
  ? { pick: 'Tap a device.', pickText: 'Each point in the room is a device with its own record. Drag to turn the room.', crit: 'Criticality', prev: 'Next preventive', maint: 'Maintenance', hist: 'History', docs: 'Documents' }
  : { pick: 'Pulsa un equipo.', pickText: 'Cada punto de la sala es un equipo con su propia ficha. Arrastra para girar la sala.', crit: 'Criticidad', prev: 'Próximo preventivo', maint: 'Mantenimiento', hist: 'Historial', docs: 'Documentos' };

if (box) {
  const card = box.querySelector('[data-room-card]');
  const list = box.querySelector('[data-room-list]');
  const resetBtn = box.querySelector('[data-room-reset]');
  const stage = box.querySelector('[data-room-stage]');

  const chips = {};
  ASSETS.forEach(a => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (a.warn ? ' chip--warn' : '');
    b.textContent = a.name;
    b.addEventListener('click', () => { show(a.id); room && room.select(a.id); });
    list.appendChild(b);
    chips[a.id] = b;
  });

  const room = startRoom(stage, id => show(id));

  resetBtn.addEventListener('click', () => { show(null); room && room.reset(); });

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Código de barras de mentira, sacado del propio código del equipo
  function barcode(code) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 28');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('tag__bars');
    let x = 0, seed = 0;
    for (const ch of code) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    while (x < 118) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const w = 1 + (seed >>> 28) % 3;
      const r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', 0); r.setAttribute('width', w); r.setAttribute('height', 28);
      svg.appendChild(r);
      x += w + 1 + ((seed >>> 24) % 2);
    }
    return svg;
  }

  function show(id) {
    Object.entries(chips).forEach(([k, c]) => c.setAttribute('aria-pressed', String(k === id)));
    resetBtn.hidden = !id;
    card.textContent = '';
    if (!id) {
      card.appendChild(el('p', 'card-empty__title', T.pick));
      card.appendChild(el('p', 'card-empty__text', T.pickText));
      return;
    }
    const a = ASSETS.find(x => x.id === id);

    const tag = el('div', 'tag');
    const head = el('div', 'tag__head');
    head.appendChild(el('span', 'tag__brand', 'dyMap'));
    head.appendChild(el('span', 'tag__state' + (a.warn ? ' is-warn' : ''), a.state));
    tag.appendChild(head);
    tag.appendChild(el('p', 'tag__code', a.code));
    tag.appendChild(barcode(a.code));
    tag.appendChild(el('p', 'tag__name', a.name));
    tag.appendChild(el('p', 'tag__path', PATH.join(' › ')));
    card.appendChild(tag);

    const facts = el('dl', 'facts');
    [[T.crit, a.crit], [T.prev, a.prev], [T.maint, a.contract]].forEach(([k, v]) => {
      const d = el('div'); d.appendChild(el('dt', null, k)); d.appendChild(el('dd', null, v)); facts.appendChild(d);
    });
    card.appendChild(facts);

    const cols = el('div', 'card-cols');
    const h = el('div');
    h.appendChild(el('h3', null, T.hist));
    const ul = el('ul');
    a.log.forEach(([d, t]) => { const li = el('li'); li.appendChild(el('time', null, d)); li.appendChild(document.createTextNode(t)); ul.appendChild(li); });
    h.appendChild(ul);
    const dd = el('div');
    dd.appendChild(el('h3', null, T.docs));
    const ul2 = el('ul', 'docs');
    a.docs.forEach(x => ul2.appendChild(el('li', null, x)));
    dd.appendChild(ul2);
    cols.append(h, dd);
    card.appendChild(cols);
  }

  show(null);
}
