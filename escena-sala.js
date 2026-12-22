/* Sala de ejemplo: un box de UCI en 3D. Cada equipo se puede pulsar y
   enseña su etiqueta, su estado, su historial y sus documentos.
   DATOS DE EJEMPLO, inventados para la demo. */
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

const ASSETS_ES = [
  { id: 'cama', code: 'EM-0730', name: 'Cama de UCI', crit: 'Media', state: 'Operativo', prev: '19/02/2027', contract: 'Mantenimiento propio',
    docs: ['Manual de uso', 'Declaración de conformidad', 'Referencia UDI'],
    log: [['19/08/2026', 'Preventivo semestral. Frenos y barandillas revisados.'], ['02/05/2026', 'Correctivo: motor de elevación. 3 h.']] },
  { id: 'monitor', code: 'EM-0734', name: 'Monitor de constantes', crit: 'Alta', state: 'Operativo', prev: '15/03/2027', contract: 'Mantenimiento propio',
    docs: ['Manual de uso', 'Certificado de seguridad eléctrica'],
    log: [['15/09/2026', 'Preventivo semestral. Alarmas verificadas.'], ['11/06/2026', 'Correctivo: sensor de SpO₂ sustituido.']] },
  { id: 'respirador', code: 'EM-0733', name: 'Respirador', crit: 'Alta', state: 'Operativo', prev: '08/01/2027', contract: 'Mantenimiento externo',
    docs: ['Manual de uso', 'Certificado de calibración', 'Referencia UDI', 'Contrato de mantenimiento'],
    log: [['08/10/2026', 'Preventivo trimestral. Sensores de flujo verificados.'], ['21/07/2026', 'Correctivo: alarma de presión. 1 h.'], ['08/07/2026', 'Preventivo trimestral.']] },
  { id: 'bomba', code: 'EM-0738', name: 'Bomba de infusión', crit: 'Media', state: 'Revisión pendiente', warn: true, prev: '27/12/2026', contract: 'Mantenimiento propio',
    docs: ['Manual de uso', 'Referencia UDI'],
    log: [['27/06/2026', 'Preventivo semestral.'], ['02/04/2026', 'Correctivo: cambio de batería.']] },
  { id: 'desfibrilador', code: 'EM-0741', name: 'Desfibrilador', crit: 'Alta', state: 'Operativo', prev: '05/02/2027', contract: 'Mantenimiento externo',
    docs: ['Manual de uso', 'Certificado de verificación', 'Caducidad de parches y batería'],
    log: [['05/11/2026', 'Preventivo trimestral. Batería al 96 %.'], ['05/08/2026', 'Preventivo trimestral.']] },
  { id: 'lampara', code: 'EM-0745', name: 'Lámpara de exploración', crit: 'Baja', state: 'Operativo', prev: '30/04/2027', contract: 'Mantenimiento propio',
    docs: ['Manual de uso'],
    log: [['30/10/2026', 'Preventivo anual. Brazo articulado ajustado.']] }
];
const PATH_ES = ['Hospital de ejemplo', 'Edificio B', 'Planta 2', 'UCI · Box 7'];

// Versión en inglés de los mismos datos de ejemplo
const EN_TEXT = {
  cama: ['ICU bed', 'Medium', 'In service', 'In-house maintenance', ['User manual', 'Declaration of conformity', 'UDI reference'], ['Six-monthly preventive. Brakes and side rails checked.', 'Corrective: lift motor. 3 h.']],
  monitor: ['Vital signs monitor', 'High', 'In service', 'In-house maintenance', ['User manual', 'Electrical safety certificate'], ['Six-monthly preventive. Alarms verified.', 'Corrective: SpO₂ sensor replaced.']],
  respirador: ['Ventilator', 'High', 'In service', 'External maintenance', ['User manual', 'Calibration certificate', 'UDI reference', 'Maintenance contract'], ['Quarterly preventive. Flow sensors verified.', 'Corrective: pressure alarm. 1 h.', 'Quarterly preventive.']],
  bomba: ['Infusion pump', 'Medium', 'Check due', 'In-house maintenance', ['User manual', 'UDI reference'], ['Six-monthly preventive.', 'Corrective: battery replaced.']],
  desfibrilador: ['Defibrillator', 'High', 'In service', 'External maintenance', ['User manual', 'Verification certificate', 'Pad and battery expiry dates'], ['Quarterly preventive. Battery at 96%.', 'Quarterly preventive.']],
  lampara: ['Examination lamp', 'Low', 'In service', 'In-house maintenance', ['User manual'], ['Annual preventive. Articulated arm adjusted.']]
};
const ASSETS_EN = ASSETS_ES.map(a => {
  const [name, crit, state, contract, docs, logs] = EN_TEXT[a.id];
  return { ...a, name, crit, state, contract, docs, log: a.log.map(([d], i) => [d, logs[i]]) };
});
const EN = document.documentElement.lang === 'en';
export const ASSETS = EN ? ASSETS_EN : ASSETS_ES;
export const PATH = EN ? ['Sample hospital', 'Building B', 'Floor 2', 'ICU · Bay 7'] : PATH_ES;

export function startRoom(stage, onSelect) {
  const canvas = stage.querySelector('canvas');
  const pinsLayer = stage.querySelector('[data-pins]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { stage.classList.add('is-flat'); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const HOME = { pos: new THREE.Vector3(6.4, 5.6, 7.2), target: new THREE.Vector3(0, 0.8, -0.3) };
  camera.position.copy(HOME.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.minPolarAngle = 0.5;
  controls.maxPolarAngle = 1.35;
  controls.minAzimuthAngle = -0.15;
  controls.maxAzimuthAngle = 1.65;
  controls.target.copy(HOME.target);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a93a8, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(4, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -5; sun.shadow.camera.right = 5; sun.shadow.camera.top = 5; sun.shadow.camera.bottom = -5;
  sun.shadow.radius = 4;
  scene.add(sun);

  // ---------- Utilidades ----------
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.1, ...o });
  function box(g, w, h, d, m, x, y, z, r = 0) {
    const geo = r ? roundedBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
    return mesh;
  }
  function cyl(g, rt, rb, h, m, x, y, z, seg = 20) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  }
  function tube(g, pts, r, m) {
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 8), m);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  }

  // ---------- Sala ----------
  const room = new THREE.Group();
  scene.add(room);
  const floor = box(room, 6.4, 0.1, 5.4, mat(0xdfe5f0, { roughness: 0.4 }), 0, -0.05, 0);
  floor.castShadow = false;
  // juntas del suelo
  const grid = new THREE.GridHelper(6.4, 8, 0xc9d1e0, 0xc9d1e0);
  grid.position.y = 0.002; grid.scale.z = 5.4 / 6.4; room.add(grid);
  const wallM = mat(0xf6f7fb, { roughness: 0.9 });
  box(room, 6.4, 2.8, 0.12, wallM, 0, 1.4, -2.76);
  box(room, 0.12, 2.8, 5.4, wallM, -3.26, 1.4, 0);
  // zócalo con el degradado de la marca
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.06), new THREE.MeshBasicMaterial({ map: gradientTexture() }));
  stripe.position.set(0, 0.9, -2.69); room.add(stripe);
  const stripe2 = stripe.clone(); stripe2.geometry = new THREE.PlaneGeometry(5.4, 0.06);
  stripe2.rotation.y = Math.PI / 2; stripe2.position.set(-3.19, 0.9, 0); room.add(stripe2);
  // panel de tomas de gases (decorado)
  const panel = box(room, 1.6, 0.34, 0.08, mat(0xe2e6ee), 0.3, 1.5, -2.66, 0.03);
  [-0.5, -0.25, 0, 0.25, 0.5].forEach((dx, i) => cyl(room, 0.04, 0.04, 0.05, mat([0x2ec0c9, 0x4a2a8c, 0x185698, 0xffffff, 0xc084c4][i]), 0.3 + dx, 1.5, -2.6).rotation.x = Math.PI / 2);
  // ventana
  box(room, 0.06, 1.1, 1.6, mat(0xbfe9ee, { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.6 }), -3.19, 1.6, 1.2);

  // ---------- Equipos ----------
  const groups = {};
  const steel = mat(0xb8c0cf, { metalness: 0.6, roughness: 0.35 });
  const white = mat(0xffffff, { roughness: 0.5 });
  const dark = mat(0x1b2440, { roughness: 0.4 });

  // Cama
  {
    const g = new THREE.Group();
    box(g, 1.05, 0.22, 2.2, mat(0xdfe3ea), 0, 0.42, 0, 0.04);
    box(g, 0.98, 0.16, 2.05, mat(0xf4f6fb, { roughness: 0.85 }), 0, 0.62, 0.02, 0.06);
    box(g, 0.55, 0.1, 0.32, white, 0, 0.74, -0.78, 0.05); // almohada
    box(g, 1.05, 0.55, 0.06, mat(0x185698), 0, 0.72, -1.1, 0.03);
    box(g, 1.05, 0.35, 0.06, mat(0x185698), 0, 0.62, 1.1, 0.03);
    [-0.53, 0.53].forEach(x => box(g, 0.03, 0.14, 1.2, steel, x, 0.78, -0.1));
    [[-0.42, -0.95], [0.42, -0.95], [-0.42, 0.95], [0.42, 0.95]].forEach(([x, z]) => { cyl(g, 0.03, 0.03, 0.3, steel, x, 0.18, z); cyl(g, 0.06, 0.06, 0.04, dark, x, 0.04, z).rotation.z = Math.PI / 2; });
    g.position.set(0.35, 0, -1.2);
    groups.cama = g;
  }
  // Monitor de constantes (en la pared)
  const ecg = ecgTexture();
  {
    const g = new THREE.Group();
    box(g, 0.08, 0.08, 0.45, steel, 0, 0, 0.2);
    box(g, 0.78, 0.52, 0.07, dark, 0, 0, 0.45, 0.03);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.44), new THREE.MeshBasicMaterial({ map: ecg.texture }));
    screen.position.set(0, 0, 0.486);
    g.add(screen);
    g.position.set(-0.75, 1.85, -2.7);
    g.rotation.y = 0.35;
    groups.monitor = g;
  }
  // Respirador
  {
    const g = new THREE.Group();
    box(g, 0.6, 0.06, 0.6, dark, 0, 0.1, 0, 0.02);
    [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]].forEach(([x, z]) => cyl(g, 0.04, 0.04, 0.05, dark, x, 0.04, z));
    cyl(g, 0.05, 0.05, 0.75, steel, 0, 0.5, 0);
    box(g, 0.5, 0.6, 0.4, white, 0, 1.15, 0, 0.05);
    box(g, 0.36, 0.26, 0.02, mat(0x0b1a3a, { emissive: 0x2ec0c9, emissiveIntensity: 0.5 }), 0, 1.25, 0.21, 0.01);
    tube(g, [new THREE.Vector3(0.2, 1.05, 0.15), new THREE.Vector3(0.5, 0.9, 0.3), new THREE.Vector3(0.85, 0.95, 0.1), new THREE.Vector3(1.25, 0.86, -0.25)], 0.028, mat(0x9fd8e8, { transparent: true, opacity: 0.85 }));
    g.position.set(-0.9, 0, -1.55);
    groups.respirador = g;
  }
  // Bomba de infusión con su palo de goteo
  {
    const g = new THREE.Group();
    cyl(g, 0.28, 0.28, 0.04, dark, 0, 0.06, 0, 5);
    cyl(g, 0.022, 0.022, 1.95, steel, 0, 1.02, 0);
    box(g, 0.26, 0.2, 0.16, white, 0, 1.05, 0.06, 0.03);
    box(g, 0.26, 0.2, 0.16, white, 0, 1.3, 0.06, 0.03);
    box(g, 0.16, 0.06, 0.005, mat(0x0b1a3a, { emissive: 0xc084c4, emissiveIntensity: 0.6 }), 0, 1.08, 0.142);
    box(g, 0.16, 0.06, 0.005, mat(0x0b1a3a, { emissive: 0xc084c4, emissiveIntensity: 0.6 }), 0, 1.33, 0.142);
    box(g, 0.34, 0.02, 0.02, steel, 0, 1.98, 0);
    box(g, 0.16, 0.26, 0.05, mat(0xd9f3f5, { transparent: true, opacity: 0.75, roughness: 0.1 }), 0.12, 1.78, 0, 0.03);
    tube(g, [new THREE.Vector3(0.12, 1.64, 0), new THREE.Vector3(0.1, 1.2, 0.12), new THREE.Vector3(-0.3, 0.9, 0.3), new THREE.Vector3(-0.6, 0.75, 0.4)], 0.008, mat(0xffffff));
    g.position.set(1.4, 0, -1.65);
    groups.bomba = g;
  }
  // Desfibrilador en su carro
  {
    const g = new THREE.Group();
    box(g, 0.62, 0.85, 0.46, mat(0xe6e9f0), 0, 0.5, 0, 0.04);
    [0.25, 0.5, 0.75].forEach(y => box(g, 0.56, 0.01, 0.005, steel, 0, y, 0.232));
    [[-0.25, -0.18], [0.25, -0.18], [-0.25, 0.18], [0.25, 0.18]].forEach(([x, z]) => cyl(g, 0.04, 0.04, 0.05, dark, x, 0.04, z));
    box(g, 0.44, 0.2, 0.32, mat(0x7a1f6e), 0, 1.03, 0, 0.04);
    box(g, 0.18, 0.12, 0.01, mat(0x0b1a3a, { emissive: 0x2ec0c9, emissiveIntensity: 0.5 }), -0.08, 1.05, 0.165);
    box(g, 0.08, 0.06, 0.1, mat(0xfbbf24), 0.15, 1.16, 0.06, 0.02);
    g.position.set(2.25, 0, 0.4);
    g.rotation.y = -0.6;
    groups.desfibrilador = g;
  }
  // Lámpara de exploración (brazo en la pared lateral)
  {
    const g = new THREE.Group();
    box(g, 0.08, 0.3, 0.16, steel, 0, 0, 0);
    tube(g, [new THREE.Vector3(0.04, 0, 0), new THREE.Vector3(0.45, 0.12, 0.1), new THREE.Vector3(0.9, 0.05, 0.25), new THREE.Vector3(1.15, -0.15, 0.3)], 0.025, steel);
    const head = cyl(g, 0.18, 0.12, 0.1, white, 1.2, -0.22, 0.3, 28);
    head.rotation.z = 0.5;
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), new THREE.MeshBasicMaterial({ color: 0xfff4d6 }));
    lens.position.set(1.23, -0.28, 0.3); lens.rotation.set(-Math.PI / 2 + 0.5, 0, 0); lens.rotation.y = 0;
    lens.lookAt(1.4, -1.2, 0.3);
    g.add(lens);
    g.position.set(-3.16, 1.95, -0.3);
    groups.lampara = g;
  }

  // ---------- Registro de equipos ----------
  const order = ASSETS.map(a => a.id);
  const meta = {};
  order.forEach((id, i) => {
    const g = groups[id];
    g.userData.id = id;
    // material propio por equipo para poder resaltarlo
    g.traverse(o => { if (o.isMesh && o.material.isMeshStandardMaterial) o.material = o.material.clone(); });
    scene.add(g);
    const b = new THREE.Box3().setFromObject(g);
    const c = b.getCenter(new THREE.Vector3());
    meta[id] = { center: c, top: new THREE.Vector3(c.x, b.max.y + 0.15, c.z), size: b.getSize(new THREE.Vector3()).length() };
  });

  // Pines HTML sobre cada equipo
  const pins = {};
  order.forEach((id, i) => {
    const a = ASSETS[i];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pin' + (a.warn ? ' pin--warn' : '');
    b.innerHTML = `<span class="pin__dot" aria-hidden="true"></span><span class="pin__name">${a.name}</span>`;
    b.setAttribute('aria-label', `${a.name}, ${a.code}`);
    b.addEventListener('click', e => { e.stopPropagation(); select(id); });
    pinsLayer.appendChild(b);
    pins[id] = b;
  });

  // ---------- Selección y resaltado ----------
  let hovered = null, selected = null;
  const camGoal = { pos: HOME.pos.clone(), target: HOME.target.clone(), active: false };

  function tint(id, amount) {
    if (!id) return;
    groups[id].traverse(o => {
      if (o.isMesh && o.material.isMeshStandardMaterial) {
        if (o.userData.baseEmissive === undefined) { o.userData.baseEmissive = o.material.emissive.getHex(); o.userData.baseInt = o.material.emissiveIntensity; }
        if (amount) { o.material.emissive.setHex(0x2ec0c9); o.material.emissiveIntensity = amount; }
        else { o.material.emissive.setHex(o.userData.baseEmissive); o.material.emissiveIntensity = o.userData.baseInt; }
      }
    });
  }
  function refreshTints() {
    order.forEach(id => tint(id, 0));
    if (selected) tint(selected, 0.28);
    if (hovered && hovered !== selected) tint(hovered, 0.16);
  }

  function select(id, fromOutside) {
    selected = id;
    refreshTints();
    Object.entries(pins).forEach(([k, p]) => p.classList.toggle('is-on', k === id));
    if (id) {
      const m = meta[id];
      const dir = new THREE.Vector3().subVectors(HOME.pos, HOME.target).normalize();
      camGoal.target.copy(m.center);
      camGoal.pos.copy(m.center).addScaledVector(dir, Math.max(3.2, m.size * 2.4));
    } else {
      camGoal.target.copy(HOME.target);
      camGoal.pos.copy(HOME.pos);
    }
    camGoal.active = true;
    if (!fromOutside && onSelect) onSelect(id);
    wake();
  }

  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let downAt = null;
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(order.map(id => groups[id]), true)[0];
    if (!hit) return null;
    let o = hit.object;
    while (o && !o.userData.id) o = o.parent;
    return o ? o.userData.id : null;
  }
  canvas.addEventListener('pointermove', e => {
    const id = pick(e);
    if (id !== hovered) { hovered = id; refreshTints(); canvas.style.cursor = id ? 'pointer' : 'grab'; wake(); }
  });
  canvas.addEventListener('pointerleave', () => { hovered = null; refreshTints(); wake(); });
  canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; camGoal.active = false; });
  canvas.addEventListener('pointerup', e => {
    if (!downAt) return;
    const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
    downAt = null;
    if (moved < 6) { const id = pick(e); if (id) select(id); }
  });
  controls.addEventListener('change', wake);

  // ---------- Tamaño, bucle y ahorro ----------
  function resize() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.fov = r.width < 600 ? 44 : 34;
    camera.updateProjectionMatrix();
    wake();
  }
  new ResizeObserver(resize).observe(stage);

  let visible = false, running = false, idleFrames = 0;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }).observe(stage);
  const v = new THREE.Vector3();

  function frame() {
    if (camGoal.active) {
      const k = reduce ? 1 : 0.08;
      camera.position.lerp(camGoal.pos, k);
      controls.target.lerp(camGoal.target, k);
      if (camera.position.distanceTo(camGoal.pos) < 0.01) camGoal.active = false;
    }
    controls.update();
    ecg.draw();
    renderer.render(scene, camera);
    const r = canvas.getBoundingClientRect();
    order.forEach(id => {
      v.copy(meta[id].top).project(camera);
      const out = v.x < -0.98 || v.x > 0.95 || v.y > 0.95 || v.y < -0.95;
      pins[id].style.visibility = out ? 'hidden' : '';
      pins[id].style.transform = `translate(${(v.x * 0.5 + 0.5) * r.width}px, ${(-v.y * 0.5 + 0.5) * r.height}px)`;
    });
  }
  function wake() {
    idleFrames = 0;
    if (running || !visible) return;
    running = true;
    const tick = () => {
      if (!visible) { running = false; return; }
      frame();
      idleFrames++;
      // El monitor sigue latiendo; si no hay movimiento, baja a ~20 fps
      if (reduce && idleFrames > 60 && !camGoal.active) { running = false; return; }
      if (idleFrames > 120 && !camGoal.active) setTimeout(() => requestAnimationFrame(tick), 40);
      else requestAnimationFrame(tick);
    };
    tick();
  }
  resize();
  stage.classList.add('is-ready');
  return { select: id => select(id, true), reset: () => select(null, true) };
}

// ---------- Texturas dibujadas ----------
function gradientTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 4;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 256, 0);
  [['#185698', 0], ['#2EC0C9', 0.35], ['#4A2A8C', 0.7], ['#C084C4', 1]].forEach(([col, s]) => g.addColorStop(s, col));
  x.fillStyle = g; x.fillRect(0, 0, 256, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function ecgTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const x = c.getContext('2d');
  const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace;
  let p = 0;
  const wave = t => {
    t = t % 1;
    if (t < 0.1) return Math.sin(t / 0.1 * Math.PI) * 6;
    if (t > 0.18 && t < 0.2) return -10;
    if (t >= 0.2 && t < 0.23) return 70;
    if (t >= 0.23 && t < 0.26) return -22;
    if (t > 0.4 && t < 0.55) return Math.sin((t - 0.4) / 0.15 * Math.PI) * 14;
    return 0;
  };
  function draw() {
    p += 3;
    x.fillStyle = '#071330'; x.fillRect(0, 0, 512, 320);
    x.strokeStyle = 'rgba(46,192,201,0.12)'; x.lineWidth = 1;
    for (let i = 0; i < 512; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 320); x.stroke(); }
    for (let j = 0; j < 320; j += 32) { x.beginPath(); x.moveTo(0, j); x.lineTo(512, j); x.stroke(); }
    const lines = [['#2EC0C9', 110, 1], ['#C084C4', 215, 0.7]];
    lines.forEach(([col, base, amp]) => {
      x.strokeStyle = col; x.lineWidth = 4; x.beginPath();
      for (let i = 0; i < 400; i++) { const y = base - wave((i + p) / 160) * amp; i ? x.lineTo(i, y) : x.moveTo(i, y); }
      x.stroke();
    });
    x.fillStyle = '#2EC0C9'; x.font = '600 54px Inter, Arial'; x.fillText('72', 420, 125);
    x.fillStyle = '#C084C4'; x.font = '600 44px Inter, Arial'; x.fillText('98', 425, 230);
    x.fillStyle = '#AEB6CC'; x.font = '500 20px Inter, Arial'; x.fillText('FC', 420, 60); x.fillText('SpO₂', 420, 170);
    texture.needsUpdate = true;
  }
  draw();
  return { texture, draw };
}

function roundedBox(w, h, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(s, { depth: d - r * 0.6, bevelEnabled: true, bevelThickness: r * 0.3, bevelSize: r * 0.3, bevelSegments: 2, curveSegments: 6 });
  geo.translate(0, 0, -(d - r * 0.6) / 2);
  return geo;
}
