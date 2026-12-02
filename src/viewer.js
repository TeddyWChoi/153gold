// 3D 미리보기 — 큐브 물고기 펜던트 / 체인 목걸이(data-model="chain")
// SK의 glTF(/assets/models/pendant.glb)가 있으면 그것을, 없으면 three.js 임시 모델을 띄운다.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MODEL_URL = `${import.meta.env.BASE_URL}assets/models/pendant.glb`;
// 착용 보기에서 펜던트 고리가 걸리는 지점 (index.html 실루엣 SVG의 체인 끝 200,238 / 400)
const WEAR_POINT = { x: 0.5, y: 238 / 400 };
const WEAR_SCALE = 0.3;

function goldMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0xe3b65c, metalness: 1, roughness: 0.22 });
}

function bar(a, b, r, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r, r, len, 12);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

// 임시 모델: 정육면체 프레임 + 선으로 그린 물고기 + 고리
export function buildTempPendant() {
  const mat = goldMaterial();
  const g = new THREE.Group();
  const h = 1;
  const r = 0.045;

  // 정육면체 모서리 12개
  const v = [];
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) v.push(new THREE.Vector3(x, y, z));
  for (let i = 0; i < 8; i++) {
    for (let j = i + 1; j < 8; j++) {
      if (v[i].distanceTo(v[j]) === 2 * h) g.add(bar(v[i], v[j], r, mat));
    }
  }
  // 꼭짓점 마감
  const knob = new THREE.SphereGeometry(r * 1.25, 16, 12);
  v.forEach((p) => { const s = new THREE.Mesh(knob, mat); s.position.copy(p); g.add(s); });

  // 물고기: 로고와 같은 익투스 (두 곡선이 코에서 만나 꼬리에서 교차)
  // 로고 좌표(큐브 54.5~222.5)를 모델 좌표(-1~1)로 옮김
  const P = (x, y) => new THREE.Vector3((x - 138.5) / 84, -(y - 156) / 84, 0);
  const upper = new THREE.CubicBezierCurve3(P(70, 156), P(95, 124), P(150, 128), P(205, 177));
  const lower = new THREE.CubicBezierCurve3(P(70, 156), P(95, 188), P(150, 184), P(205, 135));
  [upper, lower].forEach((c) => g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 160, 0.045, 12, false), mat)));
  // 곡선 끝 마감
  const cap = new THREE.SphereGeometry(0.045, 12, 10);
  [P(70, 156), P(205, 177), P(205, 135)].forEach((v) => { const m = new THREE.Mesh(cap, mat); m.position.copy(v); g.add(m); });
  // 물고기를 윗면 중앙에 매다는 줄 (로고의 가운데 세로선)
  g.add(bar(P(138.5, 137.5), new THREE.Vector3(0, h, 0), 0.02, mat));

  // 고리(바일)
  const bail = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 12, 40), mat);
  bail.position.set(0, h + 0.24, 0);
  bail.rotation.y = Math.PI / 2;
  g.add(bail);

  return g;
}

// 임시 모델: 체인 목걸이
// 고리를 목에 건 모양의 닫힌 곡선을 따라 늘어놓고, 몸에 붙어 눕도록 방향을 잡음.
// type 'curb'  : 컷팅 커브 체인 — 납작한 고리를 하나씩 반대로 비틀고 면을 각지게(컷팅 광택)
// type 'cable' : 둥근 케이블 체인 — 둥근 고리를 90°씩 번갈아 엮음
// lengthCm 40·45·50 → 곡선 크기, don 1·2·3 → 고리 굵기
const GOLD_HEX = 0xe6b452;
export function buildChainNecklace({ type = 'curb', lengthCm = 45, don = 2 } = {}) {
  const curb = type !== 'cable';
  const mat = new THREE.MeshStandardMaterial({ color: GOLD_HEX, metalness: 1, roughness: curb ? 0.16 : 0.2, flatShading: curb });
  const g = new THREE.Group();
  const k = lengthCm / 45;
  const f = [0.82, 1, 1.18][Math.max(0, Math.min(2, don - 1))];
  const pts = [
    [0, -1.35, 0.5], [0.85, -0.85, 0.45], [1.25, 0.15, 0.2], [1.1, 0.95, -0.2], [0.5, 1.4, -0.5],
    [0, 1.48, -0.56], [-0.5, 1.4, -0.5], [-1.1, 0.95, -0.2], [-1.25, 0.15, 0.2], [-0.85, -0.85, 0.45],
  ].map(([x, y, z]) => new THREE.Vector3(x * k, (y - 1.48) * k + 1.48, z * k)); // 목 뒤(위쪽)는 고정, 길수록 앞이 더 내려옴
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
  const len = curve.getLength();
  const step = (curb ? 0.118 : 0.13) * f;
  const n = Math.round(len / step / 2) * 2; // 짝수 개 → 이음매에서도 번갈아 맞음
  const R = 0.1 * f;
  const geo = curb ? new THREE.TorusGeometry(R, 0.046 * f, 6, 20) : new THREE.TorusGeometry(R * 0.95, 0.03 * f, 10, 24);
  if (curb) geo.scale(1.3, 1, 0.62); else geo.scale(1.45, 1, 1);
  const m4 = new THREE.Matrix4();
  const twistQ = new THREE.Quaternion();
  const X = new THREE.Vector3(1, 0, 0);
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const p = curve.getPointAt(t);
    const T = curve.getTangentAt(t).normalize();
    let N = new THREE.Vector3(p.x, 0, p.z);
    if (N.lengthSq() < 1e-4) N.set(0, 0, 1);
    N.normalize();
    const S = new THREE.Vector3().crossVectors(N, T).normalize();
    const Z = new THREE.Vector3().crossVectors(T, S).normalize();
    m4.makeBasis(T, S, Z);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.quaternion.setFromRotationMatrix(m4);
    twistQ.setFromAxisAngle(X, curb ? (i % 2 ? 1 : -1) * 0.62 : (i % 2 ? Math.PI / 2 : 0));
    mesh.quaternion.multiply(twistQ);
    mesh.position.copy(p);
    mesh.userData.back = p.z < -0.02; // 착용 보기에서 목 뒤로 가는 부분
    g.add(mesh);
  }
  const clasp = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * f, 0.06 * f, 0.32, 16), new THREE.MeshStandardMaterial({ color: GOLD_HEX, metalness: 1, roughness: 0.25 }));
  clasp.position.copy(curve.getPointAt(0.5));
  clasp.rotation.z = Math.PI / 2;
  clasp.userData.back = true;
  g.add(clasp);
  g.userData.anchor = curve.getPointAt(0).clone(); // 앞 가운데 — 참을 거는 자리
  return g;
}

// 참: 큐브 물고기 (펜던트 임시 모델을 작게)
export function buildCubeCharm(scale = 0.26) {
  const c = buildTempPendant();
  c.scale.setScalar(scale);
  c.userData.top = 1.5 * scale; // 고리 꼭대기 높이 (원점 기준)
  return c;
}

// 참: 각인 원판 — 글자를 캔버스로 그려 금 원판 앞면에 새김
// sizeKey: 'l' 크게 · 'm' 보통 · 's' 작게 — 고른 크기를 최대로 쓰되, 원판 안쪽에 맞게 자동으로 줄이고 길면 두 줄로 나눔
export function buildTagCharm(text = '', sizeKey = 'l') {
  const g = new THREE.Group();
  const size = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#E8B95A'; ctx.fillRect(0, 0, size, size);
  // 테두리 홈
  ctx.strokeStyle = '#A97A26'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2); ctx.stroke();
  const tx = (text || '153').slice(0, 10);
  const maxFs = { l: 150, m: 110, s: 78 }[sizeKey] || 150;
  const minFs = 40;
  const font = (fs) => `600 ${fs}px "Noto Sans KR", system-ui, sans-serif`;
  const widest = (lines, fs) => { ctx.font = font(fs); return Math.max(...lines.map((l) => ctx.measureText(l).width)); };
  // 한 줄: 원 가운데 폭(지름의 약 76%)에 맞춤
  let lines = [tx];
  let fs = maxFs;
  while (fs > minFs && widest(lines, fs) > size * 0.66) fs -= 2;
  // 그래도 넘치거나 너무 작아지면 두 줄로 (띄어쓰기가 있으면 가운데 가까운 띄어쓰기에서, 없으면 글자 수 절반에서)
  if ((widest(lines, fs) > size * 0.66 || fs < maxFs * 0.6) && tx.length > 3) {
    const mid = tx.length / 2;
    const spaces = [...tx].map((c, i) => (c === ' ' ? i : -1)).filter((i) => i > 0);
    const cut = spaces.length ? spaces.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a)) : Math.ceil(mid);
    lines = [tx.slice(0, cut).trim(), tx.slice(cut).trim()].filter(Boolean);
    fs = maxFs;
    // 두 줄은 원 안쪽 위·아래 칸이라 폭을 조금 더 좁게, 줄 높이도 원 안에 들어오게
    while (fs > minFs && (widest(lines, fs) > size * 0.6 || fs * 1.2 * lines.length > size * 0.62)) fs -= 2;
  }
  ctx.font = font(fs);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lh = fs * 1.18;
  lines.forEach((line, i) => {
    const y = size / 2 + (i - (lines.length - 1) / 2) * lh + 2;
    // 새긴 홈 느낌: 밝은 테 위에 어두운 글자
    ctx.fillStyle = 'rgba(255,240,200,.55)'; ctx.fillText(line, size / 2 + 3, y + 3);
    ctx.fillStyle = '#7A5418'; ctx.fillText(line, size / 2, y);
  });
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.center.set(0.5, 0.5);
  tex.rotation = Math.PI / 2; // 원기둥 윗면 UV가 90° 돌아가 있어 글자를 바로 세움
  const face = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.85, roughness: 0.3 });
  const side = new THREE.MeshStandardMaterial({ color: GOLD_HEX, metalness: 1, roughness: 0.2 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.045, 64), [side, face, face]);
  disc.rotation.x = Math.PI / 2; // 앞면이 카메라(+z)를 보게
  disc.rotation.y = 0;
  disc.position.y = -0.3;
  g.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 28), side);
  ring.position.y = 0.04;
  g.add(ring);
  g.userData.top = 0.1;
  return g;
}

async function tryLoadGltf() {
  try {
    const res = await fetch(MODEL_URL, { method: 'HEAD' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || type.includes('text/html')) return null; // 개발 서버의 index.html 대체 응답 제외
    const gltf = await new GLTFLoader().loadAsync(MODEL_URL);
    const obj = gltf.scene;
    // 크기·중심을 임시 모델과 같은 기준(높이 약 2.5, 중심 원점)으로 맞춤
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 2.5 / Math.max(size.x, size.y, size.z);
    obj.position.sub(center).multiplyScalar(s);
    obj.scale.setScalar(s);
    const wrap = new THREE.Group();
    wrap.add(obj);
    return wrap;
  } catch {
    return null;
  }
}

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

export async function initViewer(root) {
  const stage = root.querySelector('.viewer-stage');
  const canvas = root.querySelector('.viewer-canvas');
  const tempBadge = root.querySelector('.badge-temp');

  if (!webglOK()) {
    root.querySelector('.viewer-fallback').hidden = false;
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const key = new THREE.DirectionalLight(0xfff4dd, 1.4);
  key.position.set(3, 4, 5);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, root.dataset.model === 'chain' ? 6.4 : root.classList.contains('hero-viewer') ? 10.5 : 8.5);

  // pivot: 사용자가 돌리는 축 / holder: 제품·착용 위치 이동
  const holder = new THREE.Group();
  const pivot = new THREE.Group();
  holder.add(pivot);
  scene.add(holder);

  // data-model="chain" → 체인 목걸이 임시 모델, 그 외 → 큐브 물고기 펜던트 (glTF 있으면 그것)
  let model = null;
  if (root.dataset.model === 'chain') {
    model = buildChainNecklace();
    model.position.y = -0.05;
  } else {
    model = await tryLoadGltf();
    if (model) tempBadge.hidden = true;
    else model = buildTempPendant();
  }
  pivot.add(model);

  // ── 모드(제품/착용) ──
  const BAIL_TOP = 1.5; // 임시 모델 고리 꼭대기 높이
  let mode = 'product';
  const target = { y: -0.25, s: 1 };

  function wearTargetY() {
    // 화면 비율 위치 → z=0 평면의 월드 y
    const halfH = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    return (1 - 2 * WEAR_POINT.y) * halfH;
  }
  function setMode(m) {
    mode = m;
    root.dataset.mode = m;
    if (m === 'wear') {
      target.s = WEAR_SCALE;
      target.y = wearTargetY() - BAIL_TOP * WEAR_SCALE;
    } else {
      target.s = 1;
      target.y = -0.25;
    }
    root.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === m)));
  }
  root.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.view)));
  holder.position.y = target.y;

  // ── 회전 입력 ──
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 첫 화면(hero)은 정면 근처에서 좌우로만 흔들려 물고기가 늘 보이게, 상세 페이지는 천천히 한 바퀴
  const sway = root.classList.contains('hero-viewer');
  let rotY = sway ? 0 : 0.5, rotX = 0.18, velY = 0, dragging = false, lastX = 0, lastY = 0, idleAt = 0;
  const touch = () => { idleAt = performance.now(); };

  stage.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; velY = 0; touch();
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    velY = dx * 0.012;
    rotY += velY;
    if (e.pointerType === 'mouse') rotX = THREE.MathUtils.clamp(rotX + dy * 0.008, -0.6, 0.6);
    touch();
  });
  const end = () => { dragging = false; touch(); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { velY = -0.12; touch(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { velY = 0.12; touch(); e.preventDefault(); }
  });
  root.querySelectorAll('[data-rot]').forEach((b) => b.addEventListener('click', () => {
    velY = Number(b.dataset.rot) * 0.16; touch();
  }));

  // ── 크기 ──
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (mode === 'wear') setMode('wear');
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  // ── 화면에 보일 때만 그리기 ──
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) tick(); }).observe(stage);

  let raf = 0;
  function tick() {
    cancelAnimationFrame(raf);
    // 페이지 이동으로 뷰어가 사라지면 정리
    if (!stage.isConnected) { renderer.dispose(); pmrem.dispose(); return; }
    if (!visible) return;
    if (!dragging) {
      rotY += velY;
      velY *= 0.93;
      if (Math.abs(velY) < 0.0005) velY = 0;
      if (!reduced && performance.now() - idleAt > 3500) {
        if (sway) {
          // 가장 가까운 정면(2π 배수)을 기준으로 ±0.55rad 사이를 천천히 오감
          const base = Math.round(rotY / (Math.PI * 2)) * Math.PI * 2;
          const target = base + Math.sin(performance.now() / 2600) * 0.55;
          rotY += (target - rotY) * 0.03;
        } else rotY += 0.004;
      }
    }
    pivot.rotation.set(rotX * (mode === 'wear' ? 0.3 : 1), rotY, 0);
    holder.position.y += (target.y - holder.position.y) * 0.12;
    const s = holder.scale.x + (target.s - holder.scale.x) * 0.12;
    holder.scale.setScalar(s);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  tick();
}
