/* Portada: cómo encuentra dyMap un equipo dentro de un hospital.
   Es una secuencia en 5 pasos que se repite sola:
   1. el hospital entero   2. se abre por plantas   3. se ilumina la planta 2
   4. se ilumina la sala (UCI · Box 7)   5. aparece el equipo con su ficha.
   Los textos están en el HTML (data-step, data-at), así sirve igual en español y en inglés. */
import * as THREE from 'three';

const stage = document.querySelector('[data-hero-scene]');
if (stage) start(stage);

function start(stage) {
  const canvas = stage.querySelector('canvas');
  const labels = Array.from(stage.querySelectorAll('[data-at]'));
  const card = stage.querySelector('[data-hero-card]');
  const stepsBox = document.querySelector('[data-hero-steps]');
  const stepBtns = stepsBox ? Array.from(stepsBox.querySelectorAll('[data-step]')) : [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    document.documentElement.classList.add('no-webgl');
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xbfd6ff, 0x0b1a3a, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(6, 10, 6);
  scene.add(key);

  const BRAND = [0x185698, 0x2ec0c9, 0x4a2a8c, 0xc084c4];
  const building = new THREE.Group();
  scene.add(building);

  // ---------- Plantas ----------
  // Cada planta es un plano: pasillo central y 8 salas (4 a cada lado).
  // En cada sala, los equipos van en una cuadrícula de 2 × 2 huecos.
  const W = 6, D = 4, FLOORS = 4, TARGET_FLOOR = 1;
  const XS = [-2.9, -1.45, 0, 1.45, 2.9];          // tabiques entre salas
  const CORR = 0.3;                                  // medio ancho del pasillo
  const ROOM_Z = [[CORR, 1.9], [-1.9, -CORR]];       // salas norte y sur
  const TARGET_ROOM = { x: 2.175, z: 1.1 };          // UCI · Box 7: norte, la última
  const TARGET_SLOT = { x: 2.175 + 0.32, z: 1.1 - 0.34 };
  const slabs = [];
  const rnd = mulberry(11);
  const slabGeo = new THREE.BoxGeometry(W, 0.1, D);
  const edgeGeo = new THREE.EdgesGeometry(slabGeo);
  const devGeo = new THREE.BoxGeometry(0.16, 0.1, 0.16);
  const H = 0.22;

  for (let i = 0; i < FLOORS; i++) {
    const f = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x14285a, metalness: 0.3, roughness: 0.55, transparent: true, opacity: 0.9 });
    f.add(new THREE.Mesh(slabGeo, mat));
    const edgeMat = new THREE.LineBasicMaterial({ color: BRAND[i], transparent: true, opacity: 0.9 });
    f.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // Tabiques: dos muros largos a lo largo del pasillo y los cortes entre salas
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x8fb4e8, transparent: true, opacity: 0.22, depthWrite: false });
    const wall = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), wallMat);
      m.position.set(x, 0.05 + H / 2, z);
      f.add(m);
    };
    wall(0, CORR, 5.8, 0.03);
    wall(0, -CORR, 5.8, 0.03);
    XS.slice(1, -1).forEach(x => { wall(x, (CORR + 1.9) / 2, 0.03, 1.9 - CORR); wall(x, -(CORR + 1.9) / 2, 0.03, 1.9 - CORR); });

    // Equipos en cuadrícula
    const devMat = new THREE.MeshStandardMaterial({ color: 0xe9ecf5, emissive: 0x2ec0c9, emissiveIntensity: 0.3, transparent: true, opacity: 1 });
    const warnMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xfbbf24, emissiveIntensity: 0.5, transparent: true, opacity: 1 });
    for (let r = 0; r < 4; r++) {
      ROOM_Z.forEach(([z0, z1]) => {
        const cx = (XS[r] + XS[r + 1]) / 2, cz = (z0 + z1) / 2;
        [[-0.32, -0.34], [0.32, -0.34], [-0.32, 0.34], [0.32, 0.34]].forEach(([dx, dz]) => {
          const isTarget = i === TARGET_FLOOR && Math.abs(cx + dx - TARGET_SLOT.x) < 0.01 && Math.abs(cz + dz - TARGET_SLOT.z) < 0.01;
          if (isTarget) return;                       // ese hueco es el respirador
          const v = rnd();
          if (v < 0.22) return;                       // hueco vacío
          const d = new THREE.Mesh(devGeo, v > 0.95 ? warnMat : devMat);
          d.position.set(cx + dx, 0.1, cz + dz);
          f.add(d);
        });
      });
    }
    f.userData = { mat, edgeMat, wallMat, dotMat: devMat, warnMat };
    slabs.push(f);
    building.add(f);
  }

  // Fachada de cristal: solo se ve en el paso 1, para que se lea como "un edificio"
  const shellMat = new THREE.LineBasicMaterial({ color: 0x8fb4e8, transparent: true, opacity: 0 });
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.2, 1, D + 0.2)), shellMat);
  building.add(shell);

  // Sala destacada (UCI · Box 7) en la planta 2
  const roomMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0, depthWrite: false });
  const room = new THREE.Mesh(new THREE.BoxGeometry(1.41, 0.3, 1.56), roomMat);
  room.position.set(TARGET_ROOM.x, 0.2, TARGET_ROOM.z);
  slabs[TARGET_FLOOR].add(room);
  const roomEdgeMat = new THREE.LineBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0 });
  const roomEdge = new THREE.LineSegments(new THREE.EdgesGeometry(room.geometry), roomEdgeMat);
  roomEdge.position.copy(room.position);
  slabs[TARGET_FLOOR].add(roomEdge);

  // Equipo (respirador)
  const target = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x2ec0c9, emissiveIntensity: 1.4, transparent: true, opacity: 0 });
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.2), coreMat);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 40), haloMat);
  halo.rotation.x = -Math.PI / 2;
  const beamMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0 });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.2, 8), beamMat);
  beam.position.y = 0.6;
  target.add(core, halo, beam);
  target.position.set(TARGET_SLOT.x, 0.12, TARGET_SLOT.z);
  slabs[TARGET_FLOOR].add(target);

  // ---------- Recorrido con el scroll ----------
  // Al bajar, el scroll avanza un "tiempo" f de 0 a 4. Cada paso tiene una meseta
  // (la escena se queda quieta un momento para leer) y luego pasa al siguiente.
  // shift: desplaza el edificio a un lado mientras se lee el titular (paso 1).
  const TARGETS = [
    { gap: 0.42, zoom: 0,    shell: 1, others: 1,    room: 0, eq: 0,    shift: 1 },
    { gap: 1.35, zoom: 0,    shell: 0, others: 1,    room: 0, eq: 0,    shift: 0 },
    { gap: 1.35, zoom: 0.35, shell: 0, others: 0.18, room: 0, eq: 0,    shift: 0 },
    { gap: 1.35, zoom: 0.7,  shell: 0, others: 0.18, room: 1, eq: 0.35, shift: 0 },
    { gap: 1.35, zoom: 1,    shell: 0, others: 0.18, room: 1, eq: 1,    shift: 0 }
  ];
  const s = { ...TARGETS[0] };
  const goal = { ...TARGETS[0] };
  const tour = stage.closest('[data-tour]');
  const pin = tour ? tour.querySelector('.hero__pin') : null;
  const LEN = 4.6;                       // 4 pasos y un poco de margen al final
  const smooth = x => x * x * (3 - 2 * x);
  let step = -1, f = 0;

  function setStep(n) {
    if (n === step) return;
    step = n;
    stepBtns.forEach((b, i) => {
      b.setAttribute('aria-current', i === n ? 'step' : 'false');
      b.classList.toggle('is-done', i < n);
    });
    labels.forEach(el => el.classList.toggle('is-on', +el.dataset.step === n));
    if (card) card.classList.toggle('is-on', n === 4);
    if (pin) pin.dataset.step = n;
  }

  function readScroll() {
    let p = 1;
    if (tour) {
      const range = tour.offsetHeight - innerHeight;
      p = range > 0 ? Math.min(1, Math.max(0, -tour.getBoundingClientRect().top / range)) : 1;
    }
    f = Math.min(4, p * LEN);
    const i = Math.min(3, Math.floor(f));
    const local = f >= 4 ? 1 : smooth(Math.min(1, Math.max(0, (f - i - 0.25) / 0.6)));
    const A = TARGETS[i], B = TARGETS[i + 1];
    for (const key in A) goal[key] = A[key] + (B[key] - A[key]) * local;
    setStep(f >= 4 ? 4 : (local > 0.5 ? i + 1 : i));
    if (stepsBox) stepsBox.style.setProperty('--p', (f / 4).toFixed(3));
    wake();
  }
  addEventListener('scroll', readScroll, { passive: true });

  // Los botones de pasos llevan el scroll a la meseta de cada paso
  stepBtns.forEach((b, i) => b.addEventListener('click', () => {
    if (!tour) return;
    const range = tour.offsetHeight - innerHeight;
    const top = tour.getBoundingClientRect().top + scrollY;
    const fi = i === 0 ? 0 : Math.min(4, i + 0.05);
    scrollTo({ top: top + (fi / LEN) * range + 1, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // ---------- Interacción ----------
  let px = 0, py = 0, rx = 0, ry = 0;
  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2(9, 9);
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width * 2 - 1;
    py = (e.clientY - r.top) / r.height * 2 - 1;
    mouse.set(px, -py);
  });
  stage.addEventListener('pointerleave', () => { px = py = 0; mouse.set(9, 9); });
  stage.addEventListener('click', () => {
    if (step < 4) return;
    ray.setFromCamera(mouse, camera);
    if (ray.intersectObject(core, false).length) document.getElementById('sala')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  let narrow = false, vw = 1, vh = 1;
  function resize() {
    const r = stage.getBoundingClientRect();
    vw = r.width; vh = r.height;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    narrow = vw < 760;
    camera.updateProjectionMatrix();
    wake();
  }
  new ResizeObserver(resize).observe(stage);

  // ---------- Anclas de las etiquetas ----------
  const tmp = new THREE.Vector3();
  const anchor = {
    hospital: () => tmp.set(-W / 2, (FLOORS - 1) * s.gap + 0.5, D / 2),
    edificio: () => tmp.set(-W / 2, (FLOORS - 1) * s.gap + 0.2, D / 2),
    planta: () => tmp.set(-W / 2, TARGET_FLOOR * s.gap + 0.1, D / 2),
    sala: () => tmp.set(1.45, TARGET_FLOOR * s.gap + 0.4, 1.9),
    equipo: () => tmp.set(TARGET_SLOT.x, TARGET_FLOOR * s.gap + 1.25, TARGET_SLOT.z)
  };

  const clock = new THREE.Clock();
  const v = new THREE.Vector3();
  const look = new THREE.Vector3();
  const wide = new THREE.Vector3();
  const near = new THREE.Vector3();
  const tgt = new THREE.Vector3();
  const lookWide = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const ease = (a, b, k) => a + (b - a) * k;

  function frame(snap) {
    const t = clock.getElapsedTime();
    const k = snap ? 1 : 0.12;
    for (const key in goal) s[key] = ease(s[key], goal[key], k);

    slabs.forEach((f, i) => {
      f.position.y = i * s.gap;
      const a = i === TARGET_FLOOR ? 1 : s.others;
      f.userData.mat.opacity = 0.9 * a;
      f.userData.edgeMat.opacity = 0.9 * a;
      f.userData.wallMat.opacity = 0.18 * a;
      f.userData.dotMat.opacity = a;
      f.userData.warnMat.opacity = a;
    });
    slabs[TARGET_FLOOR].userData.edgeMat.color.setHex(step >= 2 ? 0x2ec0c9 : BRAND[TARGET_FLOOR]);
    shell.scale.y = (FLOORS - 1) * s.gap + 0.5;
    shell.position.y = shell.scale.y / 2 - 0.15;
    shellMat.opacity = 0.5 * s.shell;
    roomMat.opacity = 0.22 * s.room * (0.8 + Math.sin(t * 3) * 0.2);
    roomEdgeMat.opacity = s.room;

    const pulse = reduce ? 0 : (t * 0.8) % 1;
    coreMat.opacity = s.eq;
    core.scale.setScalar(1 + (reduce ? 0 : Math.sin(t * 3) * 0.08));
    halo.scale.setScalar(1 + pulse * 1.6);
    haloMat.opacity = 0.8 * (1 - pulse) * s.eq;
    beamMat.opacity = step >= 4 ? s.eq : 0;

    // Giro: vaivén lento + ratón; al acercarse se queda casi quieto
    const free = 1 - s.zoom * 0.8;
    ry = ease(ry, ((reduce ? 0 : Math.sin(t * 0.25) * 0.12) + px * 0.3) * free, 0.05);
    rx = ease(rx, py * 0.06 * free, 0.05);
    building.rotation.set(rx, -0.5 + ry, 0);
    building.position.y = -0.4 * (s.gap - 0.42); // al abrirse, el edificio no se sale por arriba

    // Cámara: de la vista general hasta el equipo
    building.updateMatrixWorld();
    target.getWorldPosition(tgt);
    wide.set(narrow ? 11 : 10, narrow ? 9.5 : 8.6, narrow ? 13 : 12.5);
    lookWide.set(0, narrow ? 1.7 : 1.5, 0);
    offset.set(narrow ? 6 : 5.2, narrow ? 5.4 : 4.4, narrow ? 7.6 : 6.4);
    near.copy(tgt).add(offset);
    camera.position.lerpVectors(wide, near, s.zoom);
    look.lerpVectors(lookWide, tgt, s.zoom);
    camera.lookAt(look);
    // Mientras se lee el titular, el edificio se aparta: a la derecha en escritorio, abajo en móvil
    if (narrow) camera.setViewOffset(vw, vh, 0, -vh * (0.12 + 0.1 * s.shift), vw, vh);
    else camera.setViewOffset(vw, vh, -vw * 0.2 * s.shift, 0, vw, vh);

    renderer.render(scene, camera);

    // Etiquetas y ficha, proyectadas sobre la escena
    const r = stage.getBoundingClientRect();
    const place = (el, p) => {
      v.copy(p); building.localToWorld(v); v.project(camera);
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * r.width}px, ${(-v.y * 0.5 + 0.5) * r.height}px)`;
    };
    labels.forEach(el => { if (el.classList.contains('is-on')) place(el, anchor[el.dataset.at]()); });
    if (card && !narrow) place(card, anchor.equipo());
    else if (card) card.style.transform = '';
    let over = false;
    if (step >= 4) { ray.setFromCamera(mouse, camera); over = ray.intersectObject(core, false).length > 0; }
    stage.style.cursor = over ? 'pointer' : '';
  }

  // ---------- Bucle (se para fuera de pantalla) ----------
  let visible = true, running = false;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }).observe(stage);
  function wake() {
    if (running || !visible) return;
    running = true;
    let n = 0;
    const tick = () => {
      if (!visible) { running = false; return; }
      frame(reduce);
      if (reduce && ++n > 2) { running = false; return; }
      requestAnimationFrame(tick);
    };
    tick();
  }

  resize();
  readScroll();
  frame(true);
  stage.classList.add('is-ready');
  wake();
}

function mulberry(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
