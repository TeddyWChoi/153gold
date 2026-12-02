// 글자 크기 3단계 (100 / 125 / 150%), localStorage 저장
const KEY = '153gold:fontScale';
const STEPS = ['100', '125', '150'];

function read() {
  try { const v = localStorage.getItem(KEY); return STEPS.includes(v) ? v : '100'; } catch { return '100'; }
}
function write(v) {
  try { localStorage.setItem(KEY, v); } catch { /* 저장 불가 환경은 무시 */ }
}

export function initFontScale() {
  const root = document.documentElement;
  const down = document.querySelector('[data-fs="down"]');
  const up = document.querySelector('[data-fs="up"]');
  const out = document.querySelector('.fs-level');
  let cur = read();

  const apply = () => {
    if (cur === '100') delete root.dataset.scale; else root.dataset.scale = cur;
    out.value = `${cur}%`;
    out.textContent = `${cur}%`;
    const i = STEPS.indexOf(cur);
    down.disabled = i === 0;
    up.disabled = i === STEPS.length - 1;
    write(cur);
  };
  const step = (d) => {
    const i = Math.min(STEPS.length - 1, Math.max(0, STEPS.indexOf(cur) + d));
    cur = STEPS[i];
    apply();
  };

  down.addEventListener('click', () => step(-1));
  up.addEventListener('click', () => step(1));
  apply();
}
