// 나만의 순금 만들기 — 고르고(체인·길이·중량·참), 새기고(각인), 대 보기(목 실루엣·내 사진)
// 그리기·생성이 아니라, 이미 있는 순금 제품의 옵션을 고르는 맞춤 주문 미리보기 (공장 직거래 맞춤 제작)
// 내 사진은 브라우저 안에서만 쓰고 어디에도 올리지 않음
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildChainNecklace, buildCubeCharm, buildTagCharm } from './viewer.js';

export function initMaker(root, onChange) {
  const stage = root.querySelector('.mk-stage');
  const canvas = root.querySelector('.mk-canvas');
  const photoLayer = root.querySelector('.mk-photo');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xfff4dd, 1.3);
  key.position.set(3, 4, 5);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  const holder = new THREE.Group(); // 위치·크기 (착용 보기)
  const pivot = new THREE.Group();  // 회전
  holder.add(pivot);
  scene.add(holder);

  const opts = { type: 'curb', lengthCm: 45, don: 2, charm: 'none', text: '', textSize: 'l' };
  let model = null;
  let fit = 1, neckTop = 1.5;

  function dispose(obj) {
    obj.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material;
      (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { if (x.map) x.map.dispose(); x.dispose(); });
    });
  }
  function rebuild() {
    if (model) { pivot.remove(model); dispose(model); }
    model = new THREE.Group();
    pivot.add(model);
    const chain = buildChainNecklace(opts);
    model.add(chain);
    const a = chain.userData.anchor;
    if (opts.charm !== 'none') {
      const c = opts.charm === 'cube' ? buildCubeCharm(0.26) : buildTagCharm(opts.text, opts.textSize);
      c.position.set(a.x, a.y - c.userData.top - 0.02, a.z + 0.02);
      model.add(c);
    }
    // 크기 재기: 돌려보기에서는 무대에 꽉 맞게, 가운데 정렬
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -center.y, 0);
    fit = Math.min(1.25, 3.3 / Math.max(size.x, size.y));
    // 착용 보기에서 보이는 앞쪽 고리 중 가장 높은 곳 → 목 밑선에 맞춤
    neckTop = -Infinity;
    chain.children.forEach((o) => { if (o.userData.back === false) neckTop = Math.max(neckTop, o.position.y); });
    neckTop -= center.y;
    applyMode();
    onChange?.({ ...opts });
  }

  // ── 보기 방식: product(돌려보기) / neck(목 실루엣) / photo(내 사진) ──
  let mode = 'product';
  const photo = { x: 0, y: 0.15, s: 0.62 }; // 내 사진 위 목걸이 위치(화면 비율)·크기
  function halfH() { return camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); }
  function applyMode() {
    root.dataset.mode = mode;
    const wear = mode !== 'product';
    model?.traverse((o) => { if (o.userData.back !== undefined) o.visible = !(wear && o.userData.back); });
    // 목에 걸어보기: 크기 고정(0.78) → 길이·무게 차이가 그대로 보임. 목 뒤 끝을 실루엣 목선 높이에 맞춤
    if (mode === 'neck') { target.s = 0.7; target.x = 0; target.y = halfH() * 0.37 - neckTop * target.s; }
    else if (mode === 'photo') { const h = halfH(); target.x = photo.x * h * camera.aspect; target.y = photo.y * h; target.s = photo.s; }
    else { target.x = 0; target.y = 0; target.s = fit; }
  }
  const target = { x: 0, y: 0, s: 1 };
  root.querySelectorAll('[data-mk-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mkMode;
    root.querySelectorAll('[data-mk-mode]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    if (mode !== 'product') { rotY = 0; velY = 0; }
    applyMode();
  }));

  // ── 내 사진 (브라우저 안에서만) ──
  let photoURL = null;
  root.querySelectorAll('.mk-file').forEach((file) => file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    if (photoURL) URL.revokeObjectURL(photoURL);
    photoURL = URL.createObjectURL(f);
    photoLayer.style.backgroundImage = `url("${photoURL}")`;
    root.classList.add('has-photo');
    root.querySelector('[data-mk-mode="photo"]').click();
    file.value = '';
  }));
  const sizeIn = root.querySelector('.mk-size');
  sizeIn?.addEventListener('input', () => { photo.s = Number(sizeIn.value) / 100; applyMode(); });

  // ── 끌기: 돌려보기 모드는 회전, 내 사진 모드는 위치 이동 ──
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rotY = 0, velY = 0, dragging = false, lastX = 0, lastY = 0, idleAt = 0;
  stage.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; velY = 0; idleAt = performance.now(); stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    if (mode === 'photo') {
      photo.x += (dx / stage.clientWidth) * 2;
      photo.y -= (dy / stage.clientHeight) * 2;
      applyMode();
    } else if (mode === 'product') { velY = dx * 0.012; rotY += velY; }
    idleAt = performance.now();
  });
  const end = () => { dragging = false; idleAt = performance.now(); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step) return;
    e.preventDefault();
    if (mode === 'photo') { photo.x += step[0] * 0.03; photo.y += step[1] * 0.03; applyMode(); }
    else if (mode === 'product') { velY = step[0] * 0.12; idleAt = performance.now(); }
  });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    applyMode();
  }
  new ResizeObserver(resize).observe(stage);

  let raf = 0;
  function tick() {
    cancelAnimationFrame(raf);
    if (!stage.isConnected) { dispose(scene); renderer.dispose(); pmrem.dispose(); if (photoURL) URL.revokeObjectURL(photoURL); return; }
    if (mode === 'product') {
      if (!dragging) {
        rotY += velY; velY *= 0.93;
        if (!reduced && performance.now() - idleAt > 3000) {
          const base = Math.round(rotY / (Math.PI * 2)) * Math.PI * 2;
          rotY += (base + Math.sin(performance.now() / 2600) * 0.6 - rotY) * 0.03;
        }
      }
      pivot.rotation.set(0.22, rotY, 0);
    } else {
      pivot.rotation.set(0.12, 0, 0);
    }
    holder.position.x += (target.x - holder.position.x) * 0.15;
    holder.position.y += (target.y - holder.position.y) * 0.15;
    holder.scale.setScalar(holder.scale.x + (target.s - holder.scale.x) * 0.15);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }

  resize();
  rebuild();
  tick();
  if (import.meta.env.DEV) window.__mk = { scene, camera, renderer, holder, pivot, render: () => renderer.render(scene, camera) };

  return {
    set(next) {
      const textOnly = Object.keys(next).length === 1 && ('text' in next || 'textSize' in next);
      Object.assign(opts, next);
      if (textOnly && opts.charm !== 'tag') { onChange?.({ ...opts }); return; }
      rebuild();
    },
    get: () => ({ ...opts }),
  };
}
