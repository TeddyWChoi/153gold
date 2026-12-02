// 페이지: 홈 / 카테고리 / 상품 상세 / 153 이야기 / 검색
// 레이아웃 참고: 판도라(카테고리 타일·베스트셀러), 아이스볼(화보 → 섹션 제목 + 더 알아보기 + 가로 슬라이드)
// 겉모습은 동양적: 한지, 쪽빛·순금, 인장, 먹선, 세로쓰기
import { PRODUCTS, CATEGORIES, OCCASIONS, MAKER, catBySlug, productById } from './data.js';
import {
  BASE, IMG, esc, seal, LINE_SYMBOL, productCard, rail, cardMedia, firstKind,
  priceText, weightText, don, addToCart, toggleWish, wish, variantLabel, priceOf,
} from './ui.js';

const realOf = (id) => `${BASE}assets/products/${id}-real.jpg`;
const aiOf = (id) => `${BASE}assets/products/${id}-ai.jpg`;

// 그물 선 그림 (먹선 필터 적용)
const NET_SVG = `<svg viewBox="0 0 320 240" class="ink-art art-net" aria-hidden="true">
  <g class="net-lines" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M30 40 Q160 20 290 40" />
    <path d="M30 40 Q50 150 110 210 M290 40 Q270 150 210 210 M110 210 Q160 225 210 210" />
    <path d="M62 37 Q80 140 125 214 M95 34 Q110 130 140 218 M128 32 Q135 125 155 220 M160 31 Q160 120 170 220 M192 32 Q185 125 185 219 M225 34 Q210 130 198 216 M258 37 Q240 140 205 212" />
    <path d="M36 70 Q160 55 284 70 M44 100 Q160 88 276 100 M55 130 Q160 120 265 130 M70 160 Q160 152 250 160 M88 188 Q160 182 232 188" />
  </g>
  <g class="net-fish" fill="none" stroke-width="1.7" stroke-linejoin="round">
    <path d="M100 110 c8 -8 20 -8 28 0 l8 -6 l-1 8 l1 8 l-8 -6 c-8 8 -20 8 -28 -4z" />
    <path d="M170 140 c8 -8 20 -8 28 0 l8 -6 l-1 8 l1 8 l-8 -6 c-8 8 -20 8 -28 -4z" />
    <path d="M140 170 c8 -8 20 -8 28 0 l8 -6 l-1 8 l1 8 l-8 -6 c-8 8 -20 8 -28 -4z" />
    <path d="M200 92 c8 -8 20 -8 28 0 l8 -6 l-1 8 l1 8 l-8 -6 c-8 8 -20 8 -28 -4z" />
  </g></svg>`;

const CUBES_SVG = `<svg viewBox="0 0 320 200" class="ink-art art-cube" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linejoin="round">
  <g stroke-width="1.5" transform="translate(40 140)"><path d="M0 -14 L14 -21 L28 -14 L28 0 L14 7 L0 0 Z M0 -14 L14 -7 L28 -14 M14 -7 L14 7" /></g>
  <g stroke-width="1.7" class="gold" transform="translate(110 158)"><path d="M0 -60 L50 -85 L100 -60 L100 0 L50 25 L0 0 Z M0 -60 L50 -35 L100 -60 M50 -35 L50 25" /></g>
  <g stroke-width="1.6" transform="translate(240 148)"><path d="M0 -36 L30 -51 L60 -36 L60 0 L30 15 L0 0 Z M0 -36 L30 -21 L60 -36 M30 -21 L30 15" /></g></g></svg>`;

// 1³ + 5³ + 3³ = 153 — 한 변 1·5·3 비율의 등각 정육면체를 같은 바닥선에 정확히 그림 (가운데 5는 금색)
function isoCube(x, y, a) {
  const c = a * 0.8660254, h = a / 2;
  const P = (px, py) => `${px.toFixed(2)} ${py.toFixed(2)}`;
  const B = [x, y], LR = [x + c, y - h], UR = [x + c, y - h - a], T = [x, y - 2 * a], UL = [x - c, y - h - a], LL = [x - c, y - h], C = [x, y - a];
  return {
    outline: `M${P(...B)} L${P(...LR)} L${P(...UR)} L${P(...T)} L${P(...UL)} L${P(...LL)} Z`,
    inner: `M${P(...UL)} L${P(...C)} L${P(...UR)} M${P(...C)} L${P(...B)}`,
    top: `M${P(...T)} L${P(...UR)} L${P(...C)} L${P(...UL)} Z`,
  };
}
const CUBES_PROP = (() => {
  const u = 20, base = 204, gap = 36;
  const sides = [1, 5, 3].map((n) => n * u);
  const half = sides.map((a) => a * 0.8660254);
  let x = 12;
  const xs = sides.map((a, i) => { const cx = x + half[i]; x = cx + half[i] + gap; return cx; });
  const parts = sides.map((a, i) => {
    const q = isoCube(xs[i], base, a);
    const gold = i === 1;
    return `<g class="${gold ? 'cube-gold' : 'cube-ink'}">
      <path d="${q.top}" class="cube-top"/>
      <path d="${q.outline}" class="cube-line"/><path d="${q.inner}" class="cube-line"/>
      <text x="${xs[i].toFixed(1)}" y="${base + 24}" text-anchor="middle" class="cube-label">${[1, 5, 3][i]}³</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${Math.ceil(x - gap + 12)} 236" class="cubes-prop" role="img" aria-label="한 변이 1, 5, 3인 정육면체 세 개">${parts}</svg>`;
})();

// 매듭으로 묶은 물고기 (액막이 명태 모티프) — 구분선 장식
export const KNOT_FISH = `<svg class="knot-fish" viewBox="0 0 240 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 30 H84" /><path d="M156 30 H236" />
  <path d="M92 30 C104 16 132 14 146 30 C132 46 104 44 92 30 Z" /><path d="M146 30 L156 22 M146 30 L156 38" />
  <circle cx="102" cy="28" r="1.6" fill="currentColor" />
  <path d="M118 18 C114 26 114 34 118 42 M124 18 C128 26 128 34 124 42" class="knot" />
  <path d="M121 42 C118 50 112 54 108 56 M121 42 C124 50 130 54 134 56" class="knot" /></g></svg>`;

function sectionHead(title, label, more, moreText = '전체 보기') {
  return `<div class="sec-head">
    <div><p class="label">${label || ''}</p><h2>${title}</h2></div>
    ${more ? `<a class="arrow-link" href="${more}">${moreText}<span aria-hidden="true">→</span></a>` : ''}
  </div>`;
}

// 홈 히어로: 한 상품을 세 가지로 확인 (AI 착용컷 · 실물 사진 · 3D)
// 첫 화면에서 사이트의 핵심 기능(AI 표기, 실물 비교, 3D)을 바로 보여줌
const HERO_SHOWCASE = () => `
  <div class="showcase" data-show="ai">
    <div class="show-tabs" role="tablist" aria-label="상품 보는 방법">
      <button type="button" role="tab" class="show-tab" data-show-tab="ai" aria-selected="true" aria-controls="show-ai" id="tab-ai">AI 착용컷</button>
      <button type="button" role="tab" class="show-tab" data-show-tab="real" aria-selected="false" aria-controls="show-real" id="tab-real" tabindex="-1">실물 사진</button>
      <button type="button" role="tab" class="show-tab" data-show-tab="3d" aria-selected="false" aria-controls="show-3d" id="tab-3d" tabindex="-1">3D로 돌려보기</button>
    </div>
    <div class="show-panels">
      <figure class="show-panel" id="show-ai" role="tabpanel" aria-labelledby="tab-ai">
        <video class="show-video" src="${BASE}assets/video/chain-necklace-ai-detail.mp4" poster="${BASE}assets/video/chain-necklace-ai-detail.jpg" autoplay muted loop playsinline aria-label="고급 컷팅 체인 목걸이를 한 목선의 AI 생성 착용 영상"></video>
        <span class="badge badge-ai">AI 생성 영상</span>
        <figcaption><b>고급 컷팅 체인 목걸이</b>AI 착용컷 · 실제 착용 모습과 다를 수 있습니다</figcaption>
      </figure>
      <figure class="show-panel" id="show-real" role="tabpanel" aria-labelledby="tab-real" hidden>
        <img class="on-white" src="${realOf('chain-necklace')}" alt="고급 컷팅 체인 목걸이 실물 사진" loading="lazy" />
        <span class="badge badge-real">실물 사진</span>
        <figcaption><b>고급 컷팅 체인 목걸이</b>실물 사진 · 촬영일과 중량을 함께 적습니다</figcaption>
      </figure>
      <div class="show-panel" id="show-3d" role="tabpanel" aria-labelledby="tab-3d" hidden>
        <div class="viewer hero-viewer" data-mode="product" data-model="chain">
          <div class="viewer-stage" tabindex="0" role="img" aria-label="고급 컷팅 체인 목걸이 3D 렌더. 끌거나 좌우 화살표 키로 회전">
            <canvas class="viewer-canvas"></canvas>
            <span class="badge badge-3d">3D 렌더</span>
            <span class="badge badge-temp">임시 모델</span>
            <p class="viewer-fallback" hidden>이 브라우저에서는 3D를 표시할 수 없습니다.</p>
          </div>
        </div>
        <p class="show-cap"><b>고급 컷팅 체인 목걸이</b>3D 렌더 · 끌어서 돌려 보세요 — <a href="#/p/chain-necklace">상품 보기</a></p>
      </div>
    </div>
  </div>`;

export function bindShowcase(root) {
  const box = root.querySelector('.showcase');
  if (!box) return;
  const vid = box.querySelector('.show-video');
  if (vid && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { vid.removeAttribute('autoplay'); vid.pause(); }
  const tabs = [...box.querySelectorAll('[data-show-tab]')];
  const select = (key, focus) => {
    box.dataset.show = key;
    tabs.forEach((t) => {
      const on = t.dataset.showTab === key;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.showTab));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      select(tabs[(i + d + tabs.length) % tabs.length].dataset.showTab, true);
    });
  });
}

// 첫 화면 슬라이더: 8초마다 넘어가고, 손대면 멈춤
export function bindHeroSlider(root) {
  const box = root.querySelector('.hs');
  if (!box) return;
  const slides = [...box.querySelectorAll('.hs-slide')];
  const tabs = [...box.querySelectorAll('.hs-tab')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR = 8000;
  let i = 0, timer = 0, auto = !reduced;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    box.style.setProperty('--i', i);
    slides.forEach((s, k) => { const on = k === i; s.dataset.active = String(on); s.toggleAttribute('inert', !on); });
    tabs.forEach((t, k) => t.toggleAttribute('aria-current', k === i));
    const vid = box.querySelector('.show-video');
    if (vid && !reduced) i === 1 ? vid.play().catch(() => {}) : vid.pause();
    schedule();
  };
  const schedule = () => {
    clearTimeout(timer);
    box.classList.toggle('is-auto', auto);
    if (!auto) return;
    // 진행선 애니메이션 다시 시작
    box.classList.remove('is-run'); void box.offsetWidth; box.classList.add('is-run');
    timer = setTimeout(() => { if (box.isConnected) go(i + 1); }, DUR);
  };
  const stop = () => { auto = false; schedule(); };
  tabs.forEach((t) => t.addEventListener('click', () => { stop(); go(+t.dataset.go); }));
  box.querySelectorAll('.hs-arrow').forEach((b) => b.addEventListener('click', () => { stop(); go(i + +b.dataset.step); }));
  box.addEventListener('hero:interact', stop);
  box.querySelectorAll('[data-show-tab]').forEach((t) => t.addEventListener('click', stop));
  box.addEventListener('focusin', (e) => { if (!e.target.closest('.hs-bar')) stop(); });
  // 쓸어 넘기기 (3D·영상 위에서는 회전·조작이 먼저)
  let sx = null, sy = 0;
  box.addEventListener('touchstart', (e) => { if (e.target.closest('canvas, .viewer-stage')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { stop(); go(i + (dx < 0 ? 1 : -1)); }
    sx = null;
  });
  go(0);
}

// ───────── 홈 ─────────
// 참고: 설화수(절제·여백), TASAKI(비대칭 편집 배치), 온지음(얇은 선·한 글자 라벨)
export function home() {
  const best = PRODUCTS.filter((p) => p.best && !p.concept);
  const newIn = PRODUCTS.filter((p) => !p.concept && !p.sample);
  const catItem = (c) => {
    const p = PRODUCTS.find((x) => x.cat === c.slug && (x.real || x.ai));
    const media = p
      ? `<img src="${p.real ? realOf(p.id) : aiOf(p.id)}" alt="" loading="lazy" />${p.real ? '' : '<span class="badge badge-ai sm">AI</span>'}`
      : c.slug === 'pendant' ? `<span class="tile-symbol">${LINE_SYMBOL}</span>` : `<span class="tile-empty">${LINE_SYMBOL}</span>`;
    return `<li><a href="#/c/${c.slug}"><span class="ci-media">${media}</span>
      <span class="ci-row"><b>${c.name}</b><span class="ci-count">${PRODUCTS.filter((x) => x.cat === c.slug).length}</span></span></a></li>`;
  };

  return `
  <!-- 첫 화면: 두 장 슬라이더 — 01 큐브 물고기 순금(3D) · 02 보이는 그대로의 금(AI·실물·3D) -->
  <section class="hs" aria-roledescription="carousel" aria-label="153 GOLD 소개">
    <div class="hs-track">
      <div class="hs-slide hero story-hero" id="hs-1" role="group" aria-roledescription="slide" aria-label="1 / 2" data-active="true">
        <div class="hero-copy">
          <p class="label">153 GOLD · Since 2007</p>
          <h1><span>믿고 던진 그물,</span> <span>찢어지지 않는 <em>금</em></span></h1>
          <p class="hero-lead">큐브 안의 물고기. 2007년부터 24K 순금 한 길. 끌어서 돌려 보세요.</p>
          <div class="hero-cta">
            <a class="btn btn-gold" href="#/make">나만의 순금 만들기</a>
            <a class="arrow-link on-dark" href="#/p/cube-fish-pendant">큐브 물고기 펜던트<span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="hero-stage sh-stage">
          <canvas class="sh-canvas" role="img" aria-label="큐브 물고기 펜던트 3D 렌더. 끌어서 돌려 볼 수 있음"></canvas>
          <span class="badge badge-3d">3D 렌더</span>
        </div>
      </div>
      <div class="hs-slide hero hero-showcase" id="hs-2" role="group" aria-roledescription="slide" aria-label="2 / 2" data-active="false" inert>
        <div class="hero-copy">
          <p class="label">See it as it is</p>
          <h2><span>보이는 그대로의 금</span></h2>
          <p class="hero-lead">AI 착용컷으로 어울림을 보고, 실물 사진으로 확인하고, 3D로 돌려 보세요.</p>
          <div class="hero-cta">
            <a class="btn btn-gold" href="#/c/all">컬렉션 보기</a>
            <a class="arrow-link on-dark" href="#/p/chain-necklace">고급 컷팅 체인 목걸이<span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="hero-stage">${HERO_SHOWCASE()}</div>
      </div>
    </div>
    <div class="hs-bar">
      <div class="hs-tabs">
        <button type="button" class="hs-tab" data-go="0" aria-controls="hs-1" aria-current="true"><span>01</span> 순금<i aria-hidden="true"></i></button>
        <button type="button" class="hs-tab" data-go="1" aria-controls="hs-2"><span>02</span> 보이는 그대로의 금<i aria-hidden="true"></i></button>
      </div>
      <div class="hs-arrows">
        <button type="button" class="hs-arrow" data-step="-1" aria-label="이전 슬라이드">←</button>
        <button type="button" class="hs-arrow" data-step="1" aria-label="다음 슬라이드">→</button>
      </div>
    </div>
  </section>

  <section class="sec" aria-labelledby="cats-h">
    ${sectionHead('<span id="cats-h">제품군</span>', 'Category', '#/c/all')}
    <ul class="cat-index">${CATEGORIES.map(catItem).join('')}</ul>
  </section>

  <section class="sec" aria-labelledby="best-h">
    ${sectionHead('<span id="best-h">많이 찾는 순금</span>', 'Best', '#/c/all')}
    ${rail(best.map(productCard), { label: '베스트 상품' })}
  </section>

  <section class="ed" aria-labelledby="ed-h">
    <figure class="ed-main"><img src="${aiOf('chain-bracelet')}" alt="손목에 찬 컷팅 체인 팔찌의 AI 생성 착용 이미지" loading="lazy" /><span class="badge badge-ai">AI 생성 이미지</span>
      <figcaption>컷팅 체인 팔찌</figcaption></figure>
    <div class="ed-copy">
      <p class="label">Everyday Gold</p>
      <h2 id="ed-h">매일 차는 순금,<br />손목 위의 작은 빛</h2>
      <p>가볍게 매일, 오래도록. 빛을 받을 때마다 결이 살아나는 컷팅 체인과 단정한 민자 반지.</p>
      <a class="arrow-link" href="#/c/bracelet">팔찌 보러 가기<span aria-hidden="true">→</span></a>
    </div>
    <figure class="ed-sub"><img src="${realOf('gold-ring')}" alt="상자에 담긴 순금 민자 반지 두 개의 실물 사진" loading="lazy" /><span class="badge badge-real">실물 사진</span>
      <figcaption>순금 민자 반지</figcaption></figure>
  </section>

  <section class="sec story-feature" aria-labelledby="st-h">
    ${sectionHead('<span id="st-h">153 이야기</span>', 'Story', '#/story', '이야기 전체 보기')}
    <div class="sf-grid">
      <figure class="sf-visual">${CUBES_PROP}<figcaption class="sf-eq">1³ + 5³ + 3³ = <b>153</b></figcaption></figure>
      <ol class="sf-list">
        <li><span class="num" aria-hidden="true">01</span><div><h3>찢어지지 않은 그물</h3><p>요한복음 21장. 밤새 비어 있던 그물에 믿고 다시 던지자 153마리가 올라왔고, 그물은 찢어지지 않았습니다.</p></div></li>
        <li><span class="num" aria-hidden="true">02</span><div><h3>세 개의 정육면체</h3><p>각 자리 수를 세제곱해 더하면 다시 153. 세제곱은 정육면체이고, 성전의 지성소도 정육면체였습니다.</p></div></li>
        <li><span class="num" aria-hidden="true">03</span><div><h3>믿을 수 있는 금</h3><p>불순물 없는 24K, 2007년부터 한 길. 보이는 그대로의 금을 보냅니다.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="gifts" aria-labelledby="gift-h">
    <div class="gifts-inner">
      ${sectionHead('<span id="gift-h">마음을 전하는 금</span>', 'Gift')}
      <ul class="gift-cols">${OCCASIONS.map((o) => `<li><a href="${o.to}"><span class="gift-num" aria-hidden="true">0${OCCASIONS.indexOf(o) + 1}</span><b>${o.title}</b><span>${o.sub}</span><span class="arrow-link on-dark">보러 가기<span aria-hidden="true">→</span></span></a></li>`).join('')}</ul>
    </div>
  </section>

  <section class="sec" aria-labelledby="new-h">
    ${sectionHead('<span id="new-h">새로 들어온 순금</span>', 'New', '#/c/all')}
    ${rail(newIn.map(productCard), { label: '새 상품' })}
  </section>`;
}

// ───────── 카테고리 / 전체 / 검색 ─────────
export function category(slug) {
  const isAll = slug === 'all';
  const c = isAll ? { name: '전체 상품', desc: '153 GOLD의 모든 순금' } : catBySlug(slug);
  if (!c) return notFound();
  const list = [...PRODUCTS.filter((p) => isAll || p.cat === slug)].sort((a, b) => Number(!!b.signature) - Number(!!a.signature));
  return `
  <section class="list-head">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> ${c.name}</nav>
    <div class="list-title"><div><h1>${c.name}</h1><p>${c.desc} · ${list.length}개</p></div></div>
    <div class="chips" role="list">
      <a role="listitem" class="chip" href="#/c/all" ${isAll ? 'aria-current="page"' : ''}>전체</a>
      ${CATEGORIES.map((x) => `<a role="listitem" class="chip" href="#/c/${x.slug}" ${x.slug === slug ? 'aria-current="page"' : ''}>${x.name}</a>`).join('')}
    </div>
  </section>
  <section class="sec list-body"><ul class="pgrid">${list.map(productCard).join('')}</ul></section>`;
}

export function search(q) {
  const k = q.trim();
  const list = k ? PRODUCTS.filter((p) => (p.name + catBySlug(p.cat).name).includes(k)) : [];
  return `
  <section class="list-head">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> 검색</nav>
    <div class="list-title"><div><h1>"${esc(k)}" 검색 결과</h1><p>${list.length}개</p></div></div>
  </section>
  <section class="sec list-body">${list.length ? `<ul class="pgrid">${list.map(productCard).join('')}</ul>` : '<p class="empty">찾는 상품이 없습니다. 카테고리에서 둘러보세요.</p>'}</section>`;
}

// ───────── 상품 상세 ─────────
const VIEWER_HTML = `
  <div class="viewer" data-mode="product">
    <div class="viewer-stage" tabindex="0" role="img" aria-label="큐브 물고기 펜던트 3D 렌더. 좌우 화살표 키로 회전">
      <svg class="wear-silhouette" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M150 0 C150 60 140 95 120 112 C80 128 30 140 0 160" />
          <path d="M250 0 C250 60 260 95 280 112 C320 128 370 140 400 160" />
          <path d="M138 104 C160 140 240 140 262 104" opacity=".45" />
        </g>
        <g class="chain" fill="none" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="2 3" stroke-linecap="round">
          <path d="M146 96 C150 170 180 220 200 238" /><path d="M254 96 C250 170 220 220 200 238" />
        </g>
      </svg>
      <canvas class="viewer-canvas"></canvas>
      <span class="badge badge-3d">3D 렌더</span>
      <span class="badge badge-temp">임시 모델</span>
      <p class="viewer-fallback" hidden>이 브라우저에서는 3D를 표시할 수 없습니다.</p>
    </div>
    <div class="viewer-ctrl">
      <div class="seg" role="group" aria-label="보기 방식">
        <button type="button" class="seg-btn" data-view="product" aria-pressed="true">제품 보기</button>
        <button type="button" class="seg-btn" data-view="wear" aria-pressed="false">착용 보기</button>
      </div>
      <div class="rotate-btns">
        <button type="button" class="icon-btn" data-rot="-1" aria-label="왼쪽으로 돌리기">⟲</button>
        <button type="button" class="icon-btn" data-rot="1" aria-label="오른쪽으로 돌리기">⟳</button>
      </div>
    </div>
    <p class="viewer-help">끌어서 360° 돌려 보세요. 키보드 ← → 로도 돌아갑니다.</p>
  </div>`;

export function product(id) {
  const p = productById(id);
  if (!p) return notFound();
  const c = catBySlug(p.cat);
  const wished = wish.read().includes(p.id);
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).concat(PRODUCTS.filter((x) => x.best && x.cat !== p.cat && x.id !== p.id)).slice(0, 6);
  const media = p.concept ? VIEWER_HTML : `
    <div class="pd-media" data-kind="${firstKind(p)}">
      <div class="pd-img">${cardMedia(p, firstKind(p))}</div>
      <div class="seg pd-seg" role="group" aria-label="사진 종류">
        <button type="button" class="seg-btn" data-kind="real" aria-pressed="${firstKind(p) === 'real'}">실물 사진</button>
        <button type="button" class="seg-btn" data-kind="ai" aria-pressed="${firstKind(p) === 'ai'}">AI 착용컷</button>
      </div>
      <p class="pd-note"></p>
    </div>`;
  return `
  <article class="pd">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> <a href="#/c/${c.slug}">${c.name}</a> <span>›</span> ${esc(p.name)}</nav>
    <div class="pd-grid">
      <div class="pd-left">${media}</div>
      <div class="pd-info">
        <p class="pd-cat">${c.name}${p.signature ? ' · 시그니처' : ''}${p.sample ? ' · 예시 상품' : ''}</p>
        <h1>${esc(p.name)}</h1>
        <p class="pd-price">${p.concept ? '출시 예정' : p.variants ? priceOf(p.variants[0]) : priceText(p)}</p>
        <dl class="spec">
          <div><dt>소재</dt><dd>24K 순금 (99.9%)</dd></div>
          <div><dt>중량</dt><dd class="pd-weight">${weightText(p)}</dd></div>
          <div><dt>구성</dt><dd>보증서 · 153 GOLD 케이스</dd></div>
        </dl>
        ${p.concept ? `<p class="pd-concept"><span>큐브 물고기 시그니처는 출시 준비 중입니다. 3D로 먼저 만나 보세요.</span></p>` : `
        ${p.variants && p.variants.length > 1 ? `<fieldset class="pd-variants"><legend>중량</legend><div class="opts">${p.variants.map((v, i) => `<label class="opt"><input type="radio" name="variant" value="${i}" ${i === 0 ? 'checked' : ''} /><span>${v.don}돈<small>${v.weight}g · ${priceOf(v)}</small></span></label>`).join('')}</div></fieldset>` : ''}
        <div class="qty" role="group" aria-label="수량">
          <button type="button" class="icon-btn" data-qty="-1" aria-label="수량 줄이기">−</button>
          <output class="qty-n" aria-live="polite">1</output>
          <button type="button" class="icon-btn" data-qty="1" aria-label="수량 늘리기">+</button>
        </div>
        <div class="pd-actions">
          <button type="button" class="btn btn-solid" data-add="${p.id}">장바구니 담기</button>
          <button type="button" class="btn btn-line wish-big" data-wish-big="${p.id}" aria-pressed="${wished}">${wished ? '♥ 관심 상품' : '♡ 관심 상품'}</button>
        </div>
        ${p.cat === 'necklace' || p.cat === 'bracelet' ? '<a class="arrow-link" href="#/make">길이·무게·각인 골라 맞춤 주문<span aria-hidden="true">→</span></a>' : ''}`}
        <details class="acc" open><summary>실물 사진 안내</summary><p>실물 사진에는 촬영일과 중량을 함께 적어 두었습니다. 착용 이미지는 실제와 다를 수 있으니 실물 사진으로 확인해 주세요.</p></details>
        <details class="acc"><summary>금 시세와 가격</summary><p>순금 상품 가격은 그날의 금 시세에 따라 달라집니다. [시세 반영 기준 — 대표님 확인 후 기입]</p></details>
        <details class="acc"><summary>배송 · 교환 · 반품</summary><p>[배송비, 출고일, 교환·반품 기준 — 스마트스토어 정책 확인 후 기입]</p></details>
      </div>
    </div>
  </article>
  <section class="sec" aria-label="함께 보면 좋은 상품">
    ${sectionHead('함께 보면 좋은 순금', 'Related', `#/c/${c.slug}`)}
    ${rail(related.map(productCard), { label: '관련 상품' })}
  </section>`;
}

// ───────── 나만의 순금 만들기 ─────────
// 고르고 · 새기고 · 대 보기. 그리기·생성이 아니라 기존 순금의 옵션을 고르는 맞춤 주문 미리보기
const radio = (name, items, cur) => items.map((it) => {
  const v = typeof it === 'object' ? it.v : it;
  const label = typeof it === 'object' ? it.label : it;
  const sub = typeof it === 'object' && it.sub ? `<small>${it.sub}</small>` : '';
  return `<label class="opt"><input type="radio" name="${name}" value="${v}" ${String(v) === String(cur) ? 'checked' : ''} /><span>${label}${sub}</span></label>`;
}).join('');

export function make() {
  return `
  <section class="mk">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> 나만의 순금 만들기</nav>
    <div class="mk-head">
      <p class="label">Made for you</p>
      <h1>나만의 순금 만들기</h1>
      <p class="lead">체인과 길이, 무게를 고르고, 이름이나 날짜를 새기고, 목에 대 보세요. 고른 그대로 공장에서 맞춤 제작합니다.</p>
    </div>
    <div class="mk-grid">
      <div class="mk-view">
        <div class="mk-modes" role="tablist" aria-label="보기 방식">
          <button type="button" role="tab" class="show-tab" data-mk-mode="product" aria-selected="true">돌려보기</button>
          <button type="button" role="tab" class="show-tab" data-mk-mode="neck" aria-selected="false">목에 걸어보기</button>
          <button type="button" role="tab" class="show-tab" data-mk-mode="photo" aria-selected="false">내 사진에 대보기</button>
        </div>
        <div class="mk-stage" tabindex="0" role="img" aria-label="고른 목걸이의 3D 렌더. 돌려보기에서는 끌어서 회전, 내 사진에서는 끌어서 위치 이동">
          <div class="mk-photo" aria-hidden="true"></div>
          <svg class="mk-neck" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M150 0 C150 70 140 110 118 128 C80 146 30 158 0 178 L0 400 L400 400 L400 178 C370 158 320 146 282 128 C260 110 250 70 250 0 Z" class="mk-skin"/>
            <path d="M138 118 C160 156 240 156 262 118" fill="none" class="mk-skin-line"/>
          </svg>
          <canvas class="mk-canvas"></canvas>
          <span class="badge badge-3d">3D 렌더</span>
          <span class="badge badge-temp">임시 모델</span>
          <div class="mk-photo-empty"><p>목선이 보이는 사진을 올리면 목걸이를 대 볼 수 있습니다.</p><label class="btn btn-gold"><input type="file" class="mk-file sr-only" accept="image/*" />사진 고르기</label><p class="mk-privacy">사진은 이 기기 안에서만 쓰이고 어디에도 올라가지 않습니다.</p></div>
        </div>
        <div class="mk-photo-tools">
          <label class="mk-change btn btn-line"><input type="file" class="mk-file sr-only" accept="image/*" />다른 사진</label>
          <label class="mk-size-label">크기 <input type="range" class="mk-size" min="30" max="160" value="62" /></label>
          <span class="mk-hint">목걸이를 끌어서 목선에 맞추세요</span>
        </div>
      </div>

      <form class="mk-form" onsubmit="return false">
        <fieldset><legend><b>01</b> 체인</legend><div class="opts two">${radio('type', MAKER.types, 'curb')}</div></fieldset>
        <fieldset><legend><b>02</b> 길이</legend><div class="opts">${radio('lengthCm', MAKER.lengths.map((v) => ({ v, label: `${v}cm` })), 45)}</div></fieldset>
        <fieldset><legend><b>03</b> 무게</legend><div class="opts">${radio('don', MAKER.dons.map((v) => ({ v, label: `${v}돈`, sub: `${(v * 3.75).toFixed(2)}g` })), 2)}</div></fieldset>
        <fieldset><legend><b>04</b> 참</legend><div class="opts">${radio('charm', MAKER.charms, 'none')}</div></fieldset>
        <fieldset class="mk-engrave"><legend><b>05</b> 각인</legend>
          <label class="mk-text-label" for="mk-text">원판에 새길 글자 (최대 10자)</label>
          <input id="mk-text" class="mk-text" name="text" maxlength="10" placeholder="예: 2026.12.9 / J♥S" autocomplete="off" />
          <div class="opts mk-size-opts" role="radiogroup" aria-label="각인 글자 크기">${radio('textSize', [{ v: 'l', label: '크게' }, { v: 'm', label: '보통' }, { v: 's', label: '작게' }], 'l')}</div>
          <p class="mk-note">이니셜·날짜·짧은 말. 원판 안에 맞게 자동으로 줄이고, 길면 두 줄로 새깁니다. 참에서 '각인 원판'을 고르면 새겨집니다.</p>
        </fieldset>
        <div class="mk-sum">
          <dl class="spec">
            <div><dt>구성</dt><dd class="sum-desc"></dd></div>
            <div><dt>중량</dt><dd class="sum-weight"></dd></div>
            <div><dt>가격</dt><dd>시세 연동 · 상담 시 확정</dd></div>
          </dl>
          <button type="button" class="btn btn-solid btn-block" data-mk-add>이대로 담기</button>
          <p class="mk-note">맞춤 제작은 주문 후 공장에서 만듭니다. 제작 기간·가격은 상담에서 안내합니다. [기간·공임 — 대표님 확인 후 기입]</p>
        </div>
      </form>
    </div>
  </section>`;
}

export function makerSummary(o) {
  const t = MAKER.types.find((x) => x.v === o.type)?.label || '';
  const c = { none: '', cube: ' · 큐브 물고기 참', tag: ` · 각인 원판${o.text ? ` "${o.text}"` : ''}` }[o.charm];
  return `${t} · ${o.lengthCm}cm · ${o.don}돈${c}`;
}

export async function bindMake(root) {
  const form = root.querySelector('.mk-form');
  if (!form) return;
  const sumDesc = root.querySelector('.sum-desc');
  const sumW = root.querySelector('.sum-weight');
  const engrave = root.querySelector('.mk-engrave');
  const update = (o) => {
    sumDesc.textContent = makerSummary(o);
    sumW.textContent = `${(o.don * 3.75).toFixed(2)}g (${o.don}돈)`;
    engrave.classList.toggle('is-off', o.charm !== 'tag');
  };
  const { initMaker } = await import('./maker.js');
  const mk = initMaker(root.querySelector('.mk'), update);
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'text') return;
    const v = t.name === 'lengthCm' || t.name === 'don' ? Number(t.value) : t.value;
    if (t.name) mk.set({ [t.name]: v });
  });
  let timer;
  form.querySelector('.mk-text').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => mk.set({ text: e.target.value.trim() }), 250);
  });
  root.querySelector('[data-mk-add]').addEventListener('click', () => {
    const o = mk.get();
    addToCart('custom-necklace', 1, { ...o, summary: makerSummary(o), weight: o.don * 3.75 });
    document.dispatchEvent(new CustomEvent('cart:open'));
  });
}

// ───────── 153 이야기 ─────────
export function story() {
  return `
  <section class="story-page">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> 153 이야기</nav>
    <div class="story-step" data-step="net">
      <div class="story-art">${NET_SVG}</div>
      <div class="story-copy"><p class="v-title" aria-hidden="true">01 · 그물</p>
        <p class="eyebrow">요한복음 21장</p>
        <h1 class="display">밤새 비어 있던 그물.<br />믿고 다시 던지자<br /><em>153</em>마리가 올라왔습니다.</h1>
        <p class="lead">그래도 그물은 찢어지지 않았습니다.<br />153 GOLD는 그 그물처럼, 담긴 것을 지키는 금을 만듭니다.</p></div>
    </div>
    <div class="story-step" data-step="cube">
      <div class="story-art">${CUBES_PROP}<p class="equation" aria-hidden="true"><span>1³</span> + <span>5³</span> + <span>3³</span> = <b>153</b></p></div>
      <div class="story-copy"><p class="v-title" aria-hidden="true">02 · 정육면체</p>
        <p class="eyebrow">트리플 큐브 수</p>
        <h2 class="display">1³ + 5³ + 3³ = 153</h2>
        <p class="lead">세제곱은 정육면체입니다. 성전의 지성소도 길이·너비·높이가 같은 정육면체였습니다<span class="ref">(열왕기상 6:20)</span>.<br />흔들리지 않는 형태, 그래서 153 GOLD의 상징은 <strong>정육면체</strong>입니다.</p></div>
    </div>
    <div class="story-step" data-step="gold">
      <div class="story-art"><div class="story-gold big" aria-hidden="true">24K</div></div>
      <div class="story-copy"><p class="v-title" aria-hidden="true">03 · 순금</p>
        <p class="eyebrow">믿을 수 있는 금</p>
        <h2 class="display">불순물 없는 24K.<br />2007년부터 한 길.</h2>
        <ul class="proof">
          <li><b>24K 순금</b><span>순도 99.9% 이상, 섞지 않습니다</span></li>
          <li><b>20년</b><span>2007년부터 온라인에서 순금만</span></li>
          <li><b>실물 공개</b><span>AI 착용컷 옆에 실물 사진과 중량을 함께</span></li>
        </ul>
        <a class="btn btn-solid" href="#/c/all">상품 보러 가기</a></div>
    </div>
  </section>`;
}

export function notFound() {
  return `<section class="list-head"><div class="list-title"><div><h1>페이지를 찾을 수 없습니다</h1><p><a href="#/">홈으로</a></p></div></div></section>`;
}

// ───────── 상세 페이지 동작 ─────────
export function bindProduct(root, id) {
  const p = productById(id);
  if (!p) return;
  const box = root.querySelector('.pd-media');
  if (box) {
    const img = box.querySelector('.pd-img');
    const note = box.querySelector('.pd-note');
    const show = (kind) => {
      img.innerHTML = cardMedia(p, kind);
      box.querySelectorAll('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
      note.innerHTML = kind === 'ai'
        ? (p.ai ? '실제 착용 모습과 다를 수 있습니다. 실물 사진으로 확인하세요.' : '')
        : `촬영일 <b>확인 중</b> · 중량 <b>${weightText(p)}</b>`;
      const im = img.querySelector('img');
      if (im) {
        const fit = () => im.classList.toggle('is-wide', im.naturalWidth > im.naturalHeight * 1.5);
        if (im.complete) fit(); else im.addEventListener('load', fit, { once: true });
      }
    };
    box.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => show(b.dataset.kind)));
    show(firstKind(p));
  }
  let n = 1;
  const out = root.querySelector('.qty-n');
  root.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
    n = Math.max(1, Math.min(99, n + Number(b.dataset.qty)));
    out.textContent = n;
  }));
  // 중량 옵션: 고르면 가격·중량이 바뀌고, 그 옵션으로 담김
  let vi = 0;
  const setVariant = () => {
    if (!p.variants) return;
    const v = p.variants[vi];
    root.querySelector('.pd-price').textContent = priceOf(v);
    root.querySelector('.pd-weight').textContent = `${v.weight}g (${don(v.weight)})`;
  };
  root.querySelectorAll('input[name="variant"]').forEach((r) => r.addEventListener('change', () => { vi = Number(r.value); setVariant(); }));
  setVariant();
  root.querySelector('[data-add]')?.addEventListener('click', () => {
    if (p.variants) {
      const v = p.variants[vi];
      addToCart(p.id, n, { summary: variantLabel(v), price: v.price, weight: v.weight });
    } else addToCart(p.id, n);
    document.dispatchEvent(new CustomEvent('cart:open'));
  });
  const wb = root.querySelector('[data-wish-big]');
  wb?.addEventListener('click', () => {
    toggleWish(p.id);
    const on = wish.read().includes(p.id);
    wb.setAttribute('aria-pressed', String(on));
    wb.textContent = on ? '♥ 관심 상품' : '♡ 관심 상품';
  });
}
