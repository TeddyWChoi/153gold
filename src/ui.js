// 공용 조각: 인장, 심볼, 상품 카드, 장바구니·위시리스트 저장소
import { catBySlug } from './data.js';

export const BASE = import.meta.env.BASE_URL;
export const IMG = (id, kind) => `${BASE}assets/products/${id}-${kind}.jpg`;
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// 인장(낙관): 인주색 사각 바탕에 흰 한자를 세로로
export function seal(text = '153', { size = 56, label = '153 인장' } = {}) {
  const chars = [...text];
  const n = chars.length;
  const step = 76 / n;
  const fs = Math.min(36, step * 0.92);
  const t = chars.map((c, i) =>
    `<text x="50" y="${12 + step * i + step / 2}" text-anchor="middle" dominant-baseline="central" font-size="${fs}">${c}</text>`).join('');
  return `<svg class="seal" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${label}">
    <rect x="3" y="3" width="94" height="94" rx="7" class="seal-bg"/>
    <rect x="9" y="9" width="82" height="82" rx="3" fill="none" class="seal-line"/>
    <g class="seal-text">${t}</g></svg>`;
}

// 선형 큐브 물고기 심볼 (로고와 같은 도형, 색은 글자색)
export const LINE_SYMBOL = `<svg class="line-symbol" viewBox="50.5 42 176 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="miter" stroke-miterlimit="10"><path d="M138.5 46 L222.5 90 L222.5 193 L138.5 238 L54.5 193 L54.5 90 Z M54.5 90 L138.5 131 L222.5 90 M138.5 131 L138.5 138.56 M138.5 173.44 L138.5 238"/><path d="M205 135 C150 184 95 188 70 156 C95 124 150 128 205 177" stroke-linecap="round"/></g></svg>`;

export function don(g) {
  const d = g / 3.75;
  return Math.abs(d - Math.round(d)) < 0.02 ? `${Math.round(d)}돈` : `${Number(d.toFixed(1))}돈`;
}
// 중량 옵션(variants)이 있으면: 가격은 최저가~, 중량은 범위
const won = (n) => `${n.toLocaleString('ko-KR')}원`;
export const priceText = (p) => {
  if (p.variants?.length) {
    const min = Math.min(...p.variants.map((v) => v.price));
    return p.variants.length > 1 ? `${won(min)}~` : won(min);
  }
  return p.price ? won(p.price) : '시세 연동가 · 확인 중';
};
export const variantLabel = (v) => `${v.don}돈 · ${v.weight}g`;
export const weightText = (p) => {
  if (p.variants?.length) {
    const ws = p.variants.map((v) => v.weight);
    const lo = Math.min(...ws), hi = Math.max(...ws);
    return lo === hi ? `${lo}g (${don(lo)})` : `${lo}g ~ ${hi}g`;
  }
  return p.weight ? `${p.weight}g (${don(p.weight)})` : '확인 중';
};
export const priceOf = (v) => won(v.price);

// ── 저장소 (localStorage, 실패해도 동작) ──
function store(key) {
  let mem = [];
  const read = () => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return mem; } };
  const write = (v) => { mem = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* 무시 */ } document.dispatchEvent(new CustomEvent('store:' + key)); };
  return { read, write };
}
export const cart = store('153gold:cart');
export const wish = store('153gold:wish');

// opts: 맞춤 주문 옵션 (나만의 순금 만들기). 같은 상품이라도 옵션이 다르면 따로 담음
export function addToCart(id, qty = 1, opts = null) {
  const items = cart.read();
  const key = opts ? `${id}:${opts.summary}` : id;
  const it = items.find((x) => (x.key || x.id) === key);
  if (it) it.qty += qty; else items.push(opts ? { id, key, qty, opts } : { id, qty });
  cart.write(items);
}
export function toggleWish(id) {
  const w = wish.read();
  wish.write(w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
}

// ── 상품 카드 ──
// 실물 사진이 있으면 실물을 먼저 (TRUST)
export function cardMedia(p, kind) {
  if (p.concept) {
    return `<div class="thumb-concept">${LINE_SYMBOL}<span>3D로 돌려 보기</span></div><span class="badge badge-3d">3D 시안</span>`;
  }
  if (!p[kind]) {
    return `<div class="thumb-empty"><span class="thumb-mark">${LINE_SYMBOL}</span><span>사진 준비 중</span></div>`;
  }
  const badge = kind === 'ai' ? '<span class="badge badge-ai">AI 생성 이미지</span>' : '<span class="badge badge-real">실물 사진</span>';
  const alt = kind === 'ai' ? `${p.name} AI 생성 착용 이미지` : `${p.name} 실물 사진`;
  return `<img src="${IMG(p.id, kind)}" alt="${esc(alt)}" loading="lazy" decoding="async" />${badge}`;
}
export const firstKind = (p) => (p.real ? 'real' : p.ai ? 'ai' : 'real');

export function productCard(p) {
  const c = catBySlug(p.cat);
  const wished = wish.read().includes(p.id);
  return `<li class="pcard${p.signature ? ' is-sig' : ''}">
    <a class="pcard-link" href="#/p/${p.id}">
      <div class="pcard-media">${cardMedia(p, firstKind(p))}${p.signature ? '<span class="pcard-tag">시그니처</span>' : ''}</div>
      <p class="pcard-cat">${c ? c.name : ''}${p.sample ? ' · 예시' : ''}</p>
      <h3 class="pcard-name">${esc(p.name)}</h3>
      <p class="pcard-price">${p.concept ? '출시 예정' : priceText(p)}</p>
    </a>
    <button type="button" class="wish-btn" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${esc(p.name)} 관심 상품"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="var(--heart-fill, none)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button>
  </li>`;
}

// 카드 안 관심 버튼 (이벤트 위임)
export function bindWish(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-wish]');
    if (!b) return;
    e.preventDefault();
    toggleWish(b.dataset.wish);
    const on = wish.read().includes(b.dataset.wish);
    b.setAttribute('aria-pressed', String(on));
  });
}

// 가로 슬라이드 + 진행 막대 (아이스볼 참고)
export function rail(items, { label }) {
  return `<div class="rail" aria-label="${esc(label)}">
    <ul class="rail-track">${items.join('')}</ul>
    <div class="rail-bar" aria-hidden="true"><span></span></div>
    <div class="rail-btns"><button type="button" class="rail-btn" data-dir="-1" aria-label="이전">←</button><button type="button" class="rail-btn" data-dir="1" aria-label="다음">→</button></div>
  </div>`;
}
export function bindRails(root) {
  root.querySelectorAll('.rail').forEach((r) => {
    const track = r.querySelector('.rail-track');
    const bar = r.querySelector('.rail-bar span');
    const upd = () => {
      const max = track.scrollWidth - track.clientWidth;
      const vis = track.clientWidth / track.scrollWidth;
      bar.style.width = `${Math.max(vis, 0.12) * 100}%`;
      bar.style.transform = `translateX(${max > 0 ? (track.scrollLeft / max) * ((1 / Math.max(vis, 0.12)) - 1) * 100 : 0}%)`;
    };
    track.addEventListener('scroll', upd, { passive: true });
    new ResizeObserver(upd).observe(track);
    r.querySelectorAll('.rail-btn').forEach((b) => b.addEventListener('click', () => {
      track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth * 0.8, behavior: 'smooth' });
    }));
    upd();
  });
}
