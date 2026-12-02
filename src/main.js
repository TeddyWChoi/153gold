// 앱 셸: 라우터(#/…), 메뉴·검색·장바구니 서랍, 글자 크기
import { initFontScale } from './fontScale.js';
import { CATEGORIES, productById } from './data.js';
import { cart, wish, bindWish, bindRails, IMG, cardMedia, firstKind, priceText, esc } from './ui.js';
import { home, category, product, story, search, notFound, bindProduct, bindShowcase, bindHeroSlider, make, bindMake } from './pages.js';

initFontScale();

const main = document.getElementById('main');

// ── 카테고리 메뉴 (헤더 줄, 서랍, 푸터) ──
const catLinks = (cls = '') => CATEGORIES.map((c) => `<li><a ${cls} href="#/c/${c.slug}">${c.name}</a></li>`).join('');
document.querySelector('.cat-nav').innerHTML = `<ul><li><a href="#/c/all">전체</a></li>${catLinks()}<li><a href="#/make" class="nav-make">나만의 순금</a></li><li><a href="#/story">153 이야기</a></li></ul>`;
document.querySelector('[data-menu-cats]').innerHTML = `<li><a href="#/make">나만의 순금 만들기</a></li><li><a href="#/c/all">전체 상품</a></li>${catLinks()}`;
document.querySelector('[data-footer-cats]').innerHTML = catLinks();

// ── 라우터 ──
function route() {
  const h = location.hash;
  if (h && !h.startsWith('#/')) return; // #main 같은 페이지 안 이동은 무시
  const [, page = '', arg = ''] = (h || '#/').slice(1).split('/');
  const a = decodeURIComponent(arg);
  let html;
  if (!page) html = home();
  else if (page === 'c') html = category(a);
  else if (page === 'p') html = product(a);
  else if (page === 'story') html = story();
  else if (page === 'make') html = make();
  else if (page === 's') html = search(a);
  else html = notFound();

  main.innerHTML = html;
  document.body.dataset.page = page || 'home';
  window.scrollTo(0, 0);
  closeAll();

  // 현재 메뉴 표시
  document.querySelectorAll('.cat-nav a').forEach((x) => {
    x.toggleAttribute('aria-current', x.getAttribute('href') === h || (page === 'p' && productById(a) && x.getAttribute('href') === `#/c/${productById(a).cat}`));
  });

  bindRails(main);
  reveal(main);
  if (page === 'p') bindProduct(main, a);
  bindShowcase(main);
  bindHeroSlider(main);
  if (page === 'make') bindMake(main);
  const v = main.querySelector('.viewer');
  if (v) import('./viewer.js').then((m) => m.initViewer(v));
  const sh = main.querySelector('.hs-slide.story-hero');
  if (sh) import('./storyHero.js').then((m) => m.initStoryHero(sh));
  const t = { '': '153 GOLD — 믿을 수 있는 금', story: '153 이야기 — 153 GOLD', make: '나만의 순금 만들기 — 153 GOLD' }[page];
  const h1 = main.querySelector('h1');
  document.title = t || `${h1 ? h1.textContent.trim() : ''} — 153 GOLD`;
}
bindWish(main);
window.addEventListener('hashchange', route);

// 스크롤하면 선 그림·문구가 나타남
function reveal(root) {
  // 첫 화면은 기다리지 않고 바로 등장
  root.querySelectorAll('.hero').forEach((h) => setTimeout(() => h.classList.add('is-in'), 30));
  const els = root.querySelectorAll('.story-step, .story-cols li, .sec-head, .ed');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  els.forEach((e) => io.observe(e));
}

// ── 서랍 (메뉴·검색·장바구니) ──
let lastFocus = null;
function open(id) {
  closeAll();
  const d = document.getElementById(id);
  lastFocus = document.activeElement;
  d.hidden = false;
  requestAnimationFrame(() => d.classList.add('is-open'));
  document.body.classList.add('no-scroll');
  document.querySelectorAll(`[data-open="${id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'true'));
  if (id === 'cart') renderCart();
  (d.querySelector('input, a, button:not([data-close])') || d.querySelector('button')).focus();
}
function closeAll() {
  document.querySelectorAll('.drawer:not([hidden])').forEach((d) => {
    d.classList.remove('is-open');
    d.hidden = true;
  });
  document.body.classList.remove('no-scroll');
  document.querySelectorAll('[data-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  lastFocus = null;
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o) { open(o.dataset.open); return; }
  if (e.target.closest('[data-close]')) closeAll();
  if (e.target.closest('.drawer a[href^="#/"]')) closeAll();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
document.addEventListener('cart:open', () => open('cart'));

document.querySelector('.search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = e.target.q.value.trim();
  if (q) location.hash = `#/s/${encodeURIComponent(q)}`;
});
document.querySelector('[data-skip]').addEventListener('click', (e) => { e.preventDefault(); main.focus(); });

// ── 장바구니 ──
function renderCart() {
  const body = document.querySelector('.cart-body');
  const items = cart.read().filter((x) => productById(x.id));
  if (!items.length) {
    body.innerHTML = '<p class="empty">장바구니가 비어 있습니다.</p><a class="btn btn-line" href="#/c/all">상품 둘러보기</a>';
    return;
  }
  body.innerHTML = `<ul class="cart-list">${items.map(({ id, qty, key, opts }) => {
    const p = productById(id);
    const href = p.custom ? '#/make' : `#/p/${id}`;
    const k = key || id;
    return `<li class="cart-item">
      <a class="cart-thumb" href="${href}">${cardMedia(p, firstKind(p))}</a>
      <div><a href="${href}"><b>${esc(p.name)}</b></a>${opts ? `<p class="cart-opts">${esc(opts.summary)}</p>` : ''}<p>${opts?.price ? `${opts.price.toLocaleString('ko-KR')}원` : priceText(p)}</p>
        <div class="qty sm" role="group" aria-label="${esc(p.name)} 수량">
          <button type="button" class="icon-btn" data-cq="${esc(k)}" data-d="-1" aria-label="수량 줄이기">−</button><output>${qty}</output>
          <button type="button" class="icon-btn" data-cq="${esc(k)}" data-d="1" aria-label="수량 늘리기">+</button>
          <button type="button" class="link-btn" data-rm="${esc(k)}">삭제</button>
        </div></div></li>`;
  }).join('')}</ul>
  <div class="cart-sum"><span>합계</span><b>시세 연동 · 확인 중</b></div>
  <button type="button" class="btn btn-solid btn-block" data-checkout>주문하기</button>
  <p class="cart-note" hidden>프로토타입이라 결제는 아직 연결되지 않았습니다.</p>`;
}
document.querySelector('.cart-body').addEventListener('click', (e) => {
  const q = e.target.closest('[data-cq]');
  const r = e.target.closest('[data-rm]');
  if (e.target.closest('[data-checkout]')) { document.querySelector('.cart-note').hidden = false; return; }
  if (!q && !r) return;
  let items = cart.read();
  if (q) {
    const it = items.find((x) => (x.key || x.id) === q.dataset.cq);
    it.qty = Math.max(1, Math.min(99, it.qty + Number(q.dataset.d)));
  }
  if (r) items = items.filter((x) => (x.key || x.id) !== r.dataset.rm);
  cart.write(items);
  renderCart();
});
function updateCount() {
  const n = cart.read().reduce((s, x) => s + x.qty, 0);
  const el = document.querySelector('.cart-count');
  el.hidden = !n;
  el.textContent = n;
  document.querySelector('.cart-btn').setAttribute('aria-label', n ? `장바구니 ${n}개` : '장바구니');
}
document.addEventListener('store:153gold:cart', updateCount);
updateCount();

route();
