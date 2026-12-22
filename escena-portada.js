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
  const W = 6, D = 4, FLOORS = 4, TARGET_FLOOR = 1;
  const slabs = [];
  const rnd = mulberry(7);
  const slabGeo = new THREE.BoxGeometry(W, 0.1, D);
  const edgeGeo = new THREE.EdgesGeometry(slabGeo);
  const dotGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const walls = [[0, -0.6, W - 0.4, 0.04], [-1.2, 0.7, 0.04, 2.6], [0.9, 0.7, 0.04, 2.6], [-1.9, -1.3, 0.04, 1.4], [1.6, -1.3, 0.04, 1.4]];

  for (let i = 0; i < FLOORS; i++) {
    const f = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x14285a, metalness: 0.3, roughness: 0.55, transparent: true, opacity: 0.9 });
    f.add(new THREE.Mesh(slabGeo, mat));
    const edgeMat = new THREE.LineBasicMaterial({ color: BRAND[i], transparent: true, opacity: 0.9 });
    f.add(new THREE.LineSegments(edgeGeo, edgeMat));
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x8fb4e8, transparent: true, opacity: 0.18, depthWrite: false });
    walls.forEach(([x, z, w, d]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), wallMat);
      m.position.set(x, 0.19, z);
      f.add(m);
    });
    const dotMat = new THREE.MeshStandardMaterial({ color: 0xe9ecf5, emissive: 0x2ec0c9, emissiveIntensity: 0.35, transparent: true, opacity: 1 });
    for (let k = 0; k < 14; k++) {
      const d = new THREE.Mesh(dotGeo, dotMat);
      d.position.set((rnd() - 0.5) * (W - 0.8), 0.12, (rnd() - 0.5) * (D - 0.8));
      if (i === TARGET_FLOOR && d.position.x > 0.8 && d.position.z > -0.7) d.position.x -= 2.2; // la sala destacada queda limpia
      f.add(d);
    }
    f.userData = { mat, edgeMat, wallMat, dotMat };
    slabs.push(f);
    building.add(f);
  }

  // Fachada de cristal: solo se ve en el paso 1, para que se lea como "un edificio"
  const shellMat = new THREE.LineBasicMaterial({ color: 0x8fb4e8, transparent: true, opacity: 0 });
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.2, 1, D + 0.2)), shellMat);
  building.add(shell);

  // Sala destacada (UCI · Box 7) en la planta 2
  const roomMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0, depthWrite: false });
  const room = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.3, 2.46), roomMat);
  room.position.set(1.85, 0.2, 0.68);
  slabs[TARGET_FLOOR].add(room);
  const roomEdgeMat = new THREE.LineBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0 });
  const roomEdge = new THREE.LineSegments(new THREE.EdgesGeometry(room.geometry), roomEdgeMat);
  roomEdge.position.copy(room.position);
  slabs[TARGET_FLOOR].add(roomEdge);

  // Equipo (respirador)
  const target = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x2ec0c9, emissiveIntensity: 1.4, transparent: true, opacity: 0 });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 24), coreMat);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 40), haloMat);
  halo.rotation.x = -Math.PI / 2;
  const beamMat = new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0 });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.2, 8), beamMat);
  beam.position.y = 0.6;
  target.add(core, halo, beam);
  target.position.set(1.9, 0.2, 0.9);
  slabs[TARGET_FLOOR].add(target);

  // ---------- Pasos ----------
  // gap: separación entre plantas · zoom: 0 = vista general, 1 = cerca del equipo
  const STEPS = [
    { gap: 0.42, zoom: 0,    hold: 2600 },
    { gap: 1.35, zoom: 0,    hold: 2600 },
    { gap: 1.35, zoom: 0.35, hold: 2600 },
    { gap: 1.35, zoom: 0.7,  hold: 2600 },
    { gap: 1.35, zoom: 1,    hold: 5200 }
  ];
  const s = { gap: 0.42, zoom: 0, shell: 1, others: 1, room: 0, eq: 0 };
  let step = 0, timer = null, paused = false;

  function goTo(n, user) {
    step = n;
    stepBtns.forEach((b, i) => {
      b.setAttribute('aria-current', i === n ? 'step' : 'false');
      b.classList.toggle('is-done', i < n);
    });
    labels.forEach(el => el.classList.toggle('is-on', +el.dataset.step === n));
    if (card) card.classList.toggle('is-on', n === 4);
    if (stepsBox) {
      stepsBox.style.setProperty('--hold', STEPS[n].hold + 'ms');
      stepsBox.classList.remove('is-running'); void stepsBox.offsetWidth;
      if (!paused && !reduce) stepsBox.classList.add('is-running');
    }
    clearTimeout(timer);
    if (!reduce && !paused) timer = setTimeout(() => goTo((step + 1) % STEPS.length), STEPS[n].hold);
    if (user) wake();
  }
  stepBtns.forEach((b, i) => b.addEventListener('click', () => {
    // Si alguien elige un paso, la secuencia espera un rato antes de seguir
    paused = true; goTo(i, true);
    clearTimeout(timer);
    timer = setTimeout(() => { paused = false; goTo((step + 1) % STEPS.length); }, 9000);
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

  let narrow = false;
  function resize() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    narrow = r.width < 560;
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
    sala: () => tmp.set(0.92, TARGET_FLOOR * s.gap + 0.4, 1.9),
    equipo: () => tmp.set(1.9, TARGET_FLOOR * s.gap + 1.25, 0.9)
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
    const k = snap ? 1 : 0.06;
    const st = STEPS[step];
    s.gap = ease(s.gap, st.gap, k);
    s.zoom = ease(s.zoom, st.zoom, k * 0.8);
    s.shell = ease(s.shell, step === 0 ? 1 : 0, k);
    s.others = ease(s.others, step >= 2 ? 0.18 : 1, k);
    s.room = ease(s.room, step >= 3 ? 1 : 0, k);
    s.eq = ease(s.eq, step >= 4 ? 1 : (step === 3 ? 0.35 : 0), k);

    slabs.forEach((f, i) => {
      f.position.y = i * s.gap;
      const a = i === TARGET_FLOOR ? 1 : s.others;
      f.userData.mat.opacity = 0.9 * a;
      f.userData.edgeMat.opacity = 0.9 * a;
      f.userData.wallMat.opacity = 0.18 * a;
      f.userData.dotMat.opacity = a;
    });
    slabs[TARGET_FLOOR].userData.edgeMat.color.setHex(step >= 2 ? 0x2ec0c9 : BRAND[TARGET_FLOOR]);
    shell.scale.y = (FLOORS - 1) * s.gap + 0.5;
    shell.position.y = shell.scale.y / 2 - 0.15;
    shellMat.opacity = 0.5 * s.shell;
    roomMat.opacity = 0.22 * s.room * (0.8 + Math.sin(t * 3) * 0.2);
    roomEdgeMat.opacity = s.room;

    const pulse = reduce ? 0 : (t * 0.8) % 1;
    coreMat.opacity = s.eq;
    core.scale.setScalar(1 + (reduce ? 0 : Math.sin(t * 3) * 0.12));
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
  goTo(reduce ? 4 : 0);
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
