// 첫 화면 슬라이드 01: 금빛 큐브 물고기 (끌어서 돌려보기)
// 슬라이드가 보이는 동안만 그림 (root.dataset.active === 'false'면 멈춤)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildTempPendant } from './viewer.js';

export function initStoryHero(root) {
  const canvas = root.querySelector('.sh-canvas');
  if (!canvas) return;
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
  camera.position.set(0, 0, 7.4);

  const pendant = new THREE.Group();
  pendant.add(buildTempPendant());
  pendant.children[0].position.y = -0.25;
  scene.add(pendant);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 세로로 긴 화면에서도 펜던트가 잘리지 않게
    camera.position.z = w / h < 1 ? 7.4 / Math.max(0.62, w / h) : 7.4;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // 끌어서 돌려보기
  let dragging = false, lastX = 0, userRot = 0, vel = 0;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId);
    root.dispatchEvent(new CustomEvent('hero:interact', { bubbles: true }));
  });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; vel = (e.clientX - lastX) * 0.01; userRot += vel; lastX = e.clientX; });
  const end = () => { dragging = false; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) tick(); }).observe(canvas);
  new MutationObserver(() => tick()).observe(root, { attributes: true, attributeFilter: ['data-active'] });

  let raf = 0;
  const t0 = performance.now();
  function tick() {
    cancelAnimationFrame(raf);
    if (!root.isConnected) { renderer.dispose(); pmrem.dispose(); return; }
    if (!visible || root.dataset.active === 'false') return;
    const t = (performance.now() - t0) / 1000;
    if (!dragging) { userRot += vel; vel *= 0.93; }
    pendant.rotation.set(0.15, userRot + (reduced ? 0 : Math.sin(t * 0.45) * 0.55), 0);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  tick();
}
