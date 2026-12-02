// 첫 화면: 스크롤로 보는 153 이야기 (3D)
// 01 그물에 담긴 물고기 → 02 한 변 1·5·3 정육면체 → 03 금빛 큐브 물고기 (끌어서 돌려보기)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildTempPendant } from './viewer.js';

const GOLD = 0xe6b452;
const ease = (t) => t * t * (3 - 2 * t);

// 로고와 같은 익투스 물고기 (작게)
function fish(scale, mat) {
  const P = (x, y) => new THREE.Vector3((x - 138.5) / 84, -(y - 156) / 84, 0);
  const g = new THREE.Group();
  [[P(70, 156), P(95, 124), P(150, 128), P(205, 177)], [P(70, 156), P(95, 188), P(150, 184), P(205, 135)]].forEach((pts) => {
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(...pts), 60, 0.06, 8, false), mat));
  });
  g.scale.setScalar(scale);
  return g;
}

// 01 그물: 그릇 모양 그물 선 + 안에 담긴 금빛 물고기
function buildNet() {
  const g = new THREE.Group();
  const lineMat = new THREE.LineBasicMaterial({ color: 0x9aa0ad, transparent: true });
  const pts = [];
  const R = (y) => 0.55 + 1.15 * Math.sqrt(Math.max(0, (y + 1.3) / 2.6)); // 위로 갈수록 넓어지는 그물
  const ys = [];
  for (let i = 0; i <= 8; i++) ys.push(-1.3 + (2.6 * i) / 8);
  const seg = 48;
  ys.forEach((y) => { // 가로 고리
    for (let k = 0; k < seg; k++) {
      const a0 = (k / seg) * Math.PI * 2, a1 = ((k + 1) / seg) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a0) * R(y), y, Math.sin(a0) * R(y) * 0.55), new THREE.Vector3(Math.cos(a1) * R(y), y, Math.sin(a1) * R(y) * 0.55));
    }
  });
  for (let k = 0; k < 20; k++) { // 세로 줄
    const a = (k / 20) * Math.PI * 2;
    for (let i = 0; i < ys.length - 1; i++) {
      const y0 = ys[i], y1 = ys[i + 1];
      pts.push(new THREE.Vector3(Math.cos(a) * R(y0), y0, Math.sin(a) * R(y0) * 0.55), new THREE.Vector3(Math.cos(a) * R(y1), y1, Math.sin(a) * R(y1) * 0.55));
    }
  }
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  const fmat = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.22, transparent: true });
  const spots = [[-0.45, -0.4, 0.2, 0.3], [0.5, -0.1, -0.1, -0.4], [0.05, 0.35, 0.25, 0.2], [-0.25, 0.75, -0.2, -0.1], [0.55, 0.65, 0.15, 0.5]];
  g.userData.fish = spots.map(([x, y, z, r], i) => {
    const f = fish(0.42, fmat);
    f.position.set(x, y, z);
    f.rotation.set(0, r, (i % 2 ? 0.15 : -0.15));
    f.userData.base = f.position.y;
    g.add(f);
    return f;
  });
  g.position.y = -0.1;
  return g;
}

// 02 정육면체 세 개: 한 변 1·5·3, 같은 바닥선, 가운데(5)만 금색
function buildCubes() {
  const g = new THREE.Group();
  const u = 0.3;
  const sides = [1, 5, 3].map((n) => n * u);
  const gap = 0.45;
  const total = sides.reduce((a, b) => a + b, 0) + gap * 2;
  let x = -total / 2;
  sides.forEach((s, i) => {
    const gold = i === 1;
    const box = new THREE.BoxGeometry(s, s, s);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box), new THREE.LineBasicMaterial({ color: gold ? 0xd9b979 : 0xc9cdd6, transparent: true }));
    const wrap = new THREE.Group();
    wrap.add(edges);
    if (gold) {
      const face = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.9, roughness: 0.35, transparent: true, opacity: 0.18 }));
      face.userData.maxOpacity = 0.18;
      wrap.add(face);
    }
    wrap.position.set(x + s / 2, -1 + s / 2, 0);
    x += s + gap;
    g.add(wrap);
  });
  g.rotation.set(0.42, -0.62, 0);
  return g;
}

export function initStoryHero(root) {
  const canvas = root.querySelector('.sh-canvas');
  const chapters = [...root.querySelectorAll('.sh-ch')];
  const dots = [...root.querySelectorAll('.sh-dot')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xfff4dd, 1.3);
  key.position.set(3, 4, 5);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const stage = new THREE.Group();
  scene.add(stage);
  const net = buildNet();
  const cubes = buildCubes();
  const pendant = new THREE.Group();
  pendant.add(buildTempPendant());
  pendant.children[0].position.y = -0.25;
  pendant.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
  const scenes = [net, cubes, pendant];
  scenes.forEach((s) => stage.add(s));

  function setOpacity(obj, a) {
    obj.visible = a > 0.01;
    obj.traverse((o) => {
      if (!o.material) return;
      o.material.opacity = a * (o.userData.maxOpacity ?? 1);
    });
  }

  // 화면 비율에 따라 3D 위치: 넓은 화면은 오른쪽, 좁은 화면은 위쪽
  let wide = true;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wide = w / h > 1.1;
    stage.position.set(wide ? 1.55 : 0, wide ? 0 : 1.35, 0);
    stage.scale.setScalar(wide ? 1 : 0.6);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // 스크롤 진행도 → 장면 가중치
  const centers = [0.1, 0.5, 0.9];
  let progress = 0;
  function readProgress() {
    const r = root.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    progress = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  }
  window.addEventListener('scroll', readProgress, { passive: true });
  readProgress();

  // 03 장면: 끌어서 돌려보기
  let dragging = false, lastX = 0, userRot = 0, vel = 0;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; vel = (e.clientX - lastX) * 0.01; userRot += vel; lastX = e.clientX; });
  const end = () => { dragging = false; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  root.querySelector('.sh-skip')?.addEventListener('click', () => {
    root.nextElementSibling?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
  dots.forEach((d, i) => d.addEventListener('click', () => {
    const span = root.offsetHeight - window.innerHeight;
    window.scrollTo({ top: root.offsetTop + span * centers[i], behavior: reduced ? 'auto' : 'smooth' });
  }));

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) tick(); }).observe(root);

  let active = -1, raf = 0;
  const t0 = performance.now();
  function tick() {
    cancelAnimationFrame(raf);
    if (!root.isConnected) { renderer.dispose(); pmrem.dispose(); window.removeEventListener('scroll', readProgress); return; }
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    const w = centers.map((c) => ease(Math.max(0, 1 - Math.abs(progress - c) / 0.34)));
    const best = w.indexOf(Math.max(...w));
    if (best !== active) {
      active = best;
      chapters.forEach((c, i) => c.classList.toggle('is-on', i === best));
      dots.forEach((d, i) => d.setAttribute('aria-current', i === best ? 'step' : 'false'));
      root.dataset.ch = best;
    }
    scenes.forEach((s, i) => {
      setOpacity(s, w[i]);
      const k = 0.85 + 0.15 * w[i];
      s.scale.setScalar(k);
    });
    const sway = reduced ? 0 : Math.sin(t * 0.5) * 0.25;
    net.rotation.y = sway - progress * 0.8;
    net.userData.fish.forEach((f, i) => { f.position.y = f.userData.base + (reduced ? 0 : Math.sin(t * 1.2 + i) * 0.05); });
    cubes.rotation.y = -0.62 + (reduced ? 0 : Math.sin(t * 0.4) * 0.15) + (progress - 0.5) * 0.6;
    if (!dragging) { userRot += vel; vel *= 0.93; }
    pendant.rotation.set(0.15, userRot + (reduced ? 0 : Math.sin(t * 0.45) * 0.55), 0);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  tick();
}
