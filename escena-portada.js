/* Portada: un hospital despiezado por plantas. La cinta de la marca baja
   del edificio hasta un equipo concreto: sede → edificio → planta → sala → equipo. */
import * as THREE from 'three';

const stage = document.querySelector('[data-hero-scene]');
if (stage) start(stage);

function start(stage) {
  const canvas = stage.querySelector('canvas');
  const labels = Array.from(stage.querySelectorAll('[data-at]'));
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
  const rim = new THREE.PointLight(0x2ec0c9, 30, 30);
  rim.position.set(-6, 3, -4);
  scene.add(rim);

  const BRAND = ['#185698', '#2EC0C9', '#4A2A8C', '#C084C4'].map(c => new THREE.Color(c));
  const building = new THREE.Group();
  scene.add(building);

  // ---------- Plantas ----------
  const W = 6, D = 4, FLOORS = 4;
  const slabs = [];
  const rnd = mulberry(7);
  const slabGeo = new THREE.BoxGeometry(W, 0.1, D);
  const edgeGeo = new THREE.EdgesGeometry(slabGeo);

  for (let i = 0; i < FLOORS; i++) {
    const f = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x14285a, metalness: 0.3, roughness: 0.55, transparent: true, opacity: 0.88 });
    const slab = new THREE.Mesh(slabGeo, mat);
    f.add(slab);
    const edgeMat = new THREE.LineBasicMaterial({ color: BRAND[i], transparent: true, opacity: 0.85 });
    f.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // Tabiques: salas dibujadas en el suelo de cada planta
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x8fb4e8, transparent: true, opacity: 0.16, depthWrite: false });
    const walls = [
      [0, -0.6, W - 0.4, 0.04], [-1.2, 0.7, 0.04, 2.6], [0.9, 0.7, 0.04, 2.6], [-1.9, -1.3, 0.04, 1.4], [1.6, -1.3, 0.04, 1.4]
    ];
    walls.forEach(([x, z, w, d]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), wallMat);
      m.position.set(x, 0.19, z);
      f.add(m);
    });

    // Equipos: puntos sobre la planta
    const dotGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const dotMat = new THREE.MeshStandardMaterial({ color: 0xe9ecf5, emissive: 0x2ec0c9, emissiveIntensity: 0.35 });
    for (let k = 0; k < 14; k++) {
      const d = new THREE.Mesh(dotGeo, dotMat);
      d.position.set((rnd() - 0.5) * (W - 0.8), 0.12, (rnd() - 0.5) * (D - 0.8));
      f.add(d);
    }
    f.userData = { index: i, edgeMat, mat, base: i };
    slabs.push(f);
    building.add(f);
  }

  // ---------- Equipo destacado (planta 2, sala de la derecha) ----------
  const target = new THREE.Group();
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x2ec0c9, emissiveIntensity: 1.4 }));
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.24, 40),
    new THREE.MeshBasicMaterial({ color: 0x2ec0c9, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  halo.rotation.x = -Math.PI / 2;
  target.add(core, halo);
  target.position.set(1.9, 0.18, 0.9);
  slabs[1].add(target);

  // ---------- Cinta en degradado ----------
  const ribbonMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uTime: { value: 0 }, uC: { value: BRAND } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uTime; uniform vec3 uC[4];
      vec3 grad(float t){ t = clamp(t,0.,1.)*3.; if(t<1.) return mix(uC[0],uC[1],t); if(t<2.) return mix(uC[1],uC[2],t-1.); return mix(uC[2],uC[3],t-2.); }
      void main(){
        float p = fract(uTime*0.18);
        float pulse = smoothstep(0.08, 0.0, abs(vUv.x - p)) * 0.9;
        vec3 c = grad(vUv.x) + pulse;
        float a = smoothstep(0.0, 0.04, vUv.x);
        gl_FragColor = vec4(c, a);
      }`
  });
  let ribbon;
  function buildRibbon(gap) {
    const top = (FLOORS - 1) * gap;
    const t = new THREE.Vector3(1.9, gap * 1 + 0.18, 0.9);
    const pts = [
      new THREE.Vector3(-2.6, top + 1.3, -1.4),
      new THREE.Vector3(-1.0, top + 0.6, 1.6),
      new THREE.Vector3(1.4, top - gap * 0.5, 1.9),
      new THREE.Vector3(2.9, gap * 1.6, 0.2),
      new THREE.Vector3(2.4, gap * 1 + 0.7, 0.9),
      t
    ];
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
    const geo = new THREE.TubeGeometry(curve, 220, 0.045, 10, false);
    if (ribbon) { ribbon.geometry.dispose(); ribbon.geometry = geo; }
    else { ribbon = new THREE.Mesh(geo, ribbonMat); building.add(ribbon); }
  }

  // ---------- Etiquetas HTML ancladas a la escena ----------
  const anchors = {
    sede: () => new THREE.Vector3(-2.6, (FLOORS - 1) * gap + 1.3, -1.4),
    edificio: () => new THREE.Vector3(-3, (FLOORS - 1) * gap + 0.1, 2),
    planta: () => new THREE.Vector3(-3, gap + 0.1, 2),
    sala: () => new THREE.Vector3(1.6, gap + 0.35, 1.9),
    equipo: () => new THREE.Vector3(1.9, gap + 0.3, 0.9)
  };

  // ---------- Interacción ----------
  let gap = 1.05, gapTarget = 1.05;
  let px = 0, py = 0, rx = 0, ry = 0;
  let hover = -1;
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
    ray.setFromCamera(mouse, camera);
    if (ray.intersectObject(target, true).length) document.getElementById('sala')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  const hero = stage.closest('.hero');
  function onScroll() {
    const h = hero.offsetHeight;
    const k = Math.min(1, Math.max(0, scrollY / h));
    gapTarget = 1.05 + k * 0.9; // al bajar, las plantas se separan
  }
  addEventListener('scroll', onScroll, { passive: true });

  function resize() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    const narrow = r.width < 560;
    camera.position.set(narrow ? 11 : 10, narrow ? 9.5 : 8.2, narrow ? 13 : 12);
    camera.lookAt(0, narrow ? 2.3 : 2.1, 0);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  buildRibbon(gap);

  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }).observe(stage);

  const clock = new THREE.Clock();
  const v = new THREE.Vector3();
  let running = false;

  function frame() {
    const t = clock.getElapsedTime();
    // Separación de plantas
    if (Math.abs(gapTarget - gap) > 0.002) {
      gap += (gapTarget - gap) * 0.08;
      buildRibbon(gap);
    }
    slabs.forEach((f, i) => { f.position.y = i * gap; });

    // Giro con el ratón y un vaivén lento
    ry += ((reduce ? 0 : Math.sin(t * 0.25) * 0.12) + px * 0.35 - ry) * 0.05;
    rx += (py * 0.08 - rx) * 0.05;
    building.rotation.set(rx, -0.5 + ry, 0);

    // Pulso del equipo
    const s = 1 + Math.sin(t * 3) * 0.12;
    core.scale.setScalar(s);
    halo.scale.setScalar(1 + ((t * 0.8) % 1) * 1.4);
    halo.material.opacity = 0.8 * (1 - ((t * 0.8) % 1));
    ribbonMat.uniforms.uTime.value = t;

    // Planta bajo el ratón
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(slabs.map(f => f.children[0]), false)[0];
    const h = hit ? slabs.findIndex(f => f.children[0] === hit.object) : -1;
    if (h !== hover) {
      hover = h;
      slabs.forEach((f, i) => { f.userData.edgeMat.opacity = h === -1 ? 0.85 : (i === h ? 1 : 0.35); f.userData.mat.opacity = i === h ? 0.98 : 0.88; });
      stage.style.cursor = ray.intersectObject(target, true).length ? 'pointer' : '';
    }
    stage.style.cursor = ray.intersectObject(target, true).length ? 'pointer' : '';

    renderer.render(scene, camera);

    // Etiquetas
    const r = stage.getBoundingClientRect();
    labels.forEach(el => {
      v.copy(anchors[el.dataset.at]());
      building.localToWorld(v);
      v.project(camera);
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * r.width}px, ${(-v.y * 0.5 + 0.5) * r.height}px)`;
    });
  }

  function loop() {
    if (running) return;
    running = true;
    const tick = () => {
      if (!visible) { running = false; return; }
      frame();
      if (reduce) { running = false; return; }
      requestAnimationFrame(tick);
    };
    tick();
  }
  stage.classList.add('is-ready');
  loop();
}

function mulberry(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
