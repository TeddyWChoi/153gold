// 상품·카테고리 데이터 — 스마트스토어를 대체하는 자체몰 기준
// 이미지 출처: 153 GOLD 스마트스토어 상품 이미지 (오딧 자료에서 추출)
// ※ 상품명·가격·중량은 대표님 확인 후 실제 값으로 교체 (price/weight가 null이면 화면에 "확인 중"으로 표시)
// ※ sample: true 는 사진이 아직 없는 대표 상품 유형 (스마트스토어 실제 상품으로 교체)

// 카테고리: 스마트스토어 메뉴 순서
export const CATEGORIES = [
  { slug: 'bracelet', name: '팔찌', desc: '매일 차는 순금' },
  { slug: 'necklace', name: '목걸이', desc: '가장 가까이 두는 금' },
  { slug: 'mens', name: '남자팔찌', desc: '묵직한 무게감' },
  { slug: 'pendant', name: '펜던트', desc: '큐브 물고기 시그니처' },
  { slug: 'ring', name: '반지', desc: '약속을 담는 금' },
  { slug: 'earring', name: '귀걸이', desc: '작고 단단한 빛' },
  { slug: 'goldbar', name: '골드바', desc: '24K 순금 그대로' },
  { slug: 'kids', name: '어린이', desc: '돌반지·아기 선물' },
];

// 선물 추천 (판도라의 SYMBOLIC GIFTS 자리)
// ※ 한자 표기는 쓰지 않음 (12/1 피드백: 중국 사이트처럼 보임)
export const OCCASIONS = [
  { title: '돌잔치', sub: '첫 금, 첫 약속', to: '#/c/kids' },
  { title: '부모님 선물', sub: '효도는 무게로', to: '#/c/necklace' },
  { title: '결혼 예물', sub: '변하지 않는 순금', to: '#/c/ring' },
];

// ai / real: 이미지 있음 → public/assets/products/<id>-ai.jpg / -real.jpg
// concept: 아직 판매 전 시안 (3D로만 보기)
export const PRODUCTS = [
  { id: 'cube-fish-pendant', name: '큐브 물고기 펜던트', cat: 'pendant', signature: true, concept: true, best: true, weight: 3.75, price: null },
  { id: 'chain-necklace', name: '고급 컷팅 체인 목걸이', cat: 'necklace', ai: true, real: true, best: true, weight: null, price: null },
  { id: 'mens-bracelet', name: '고중량 로렉스형 팔찌', cat: 'mens', ai: true, real: true, best: true, weight: null, price: null },
  { id: 'gold-ring', name: '순금 민자 반지', cat: 'ring', real: true, best: true, weight: null, price: null },
  { id: 'flower-set', name: '꽃 모티프 목걸이·반지', cat: 'necklace', real: true, best: true, weight: null, price: null },
  { id: 'pendant-necklace', name: '십자가 포인트 체인', cat: 'necklace', real: true, weight: null, price: null },
  { id: 'chain-bracelet', name: '컷팅 체인 팔찌', cat: 'bracelet', ai: true, best: true, weight: null, price: null },
  { id: 'ribbon-necklace', name: '리본 목걸이', cat: 'necklace', ai: true, weight: null, price: null },
  // ── 스마트스토어 펜던트 카테고리 (12/2 캡처 기준: 상품명·중량·판매가 실제 값, 중량별 상품은 옵션으로 묶음) ──
  { id: 'hjr80-pendant', name: 'HJR 80 브랜드 스타일 펜던트', cat: 'pendant', real: true, best: true,
    variants: [{ don: 5, weight: 18.75, price: 3998550 }, { don: 3, weight: 11.25, price: 2467220 }, { don: 2, weight: 7.5, price: 1676480 }] },
  { id: 'yg432-clover-pendant', name: 'YG 432 클립 클로버 펜던트', cat: 'pendant', real: true,
    variants: [{ don: 1, weight: 3.75, price: 899630 }, { don: 0.5, weight: 1.875, price: 514140 }] },
  { id: 'skg2182-pendant', name: 'SK-G 2182 펜던트', cat: 'pendant', real: true,
    variants: [{ don: 3, weight: 11.25, price: 2419840 }, { don: 2, weight: 7.5, price: 1639650 }, { don: 1, weight: 3.75, price: 907580 }] },
  { id: 'hello-pendant', name: '헬로 펜던트', cat: 'pendant', real: true,
    variants: [{ don: 2, weight: 7.5, price: 1665030 }] },
  { id: 's3358-flower-pendant', name: 'S3358 컷팅 플라워 펜던트', cat: 'pendant', real: true,
    variants: [{ don: 3, weight: 11.25, price: 2430120 }, { don: 2, weight: 7.5, price: 1707320 }] },
  { id: 'net-bracelet', name: '그물 체인 팔찌', cat: 'bracelet', sample: true, weight: null, price: null },
  { id: 'onetouch-earring', name: '순금 원터치 귀걸이', cat: 'earring', sample: true, weight: null, price: null },
  { id: 'goldbar-1don', name: '순금 골드바 1돈', cat: 'goldbar', sample: true, weight: 3.75, price: null },
  { id: 'goldbar-10don', name: '순금 골드바 10돈', cat: 'goldbar', sample: true, weight: 37.5, price: null },
  { id: 'baby-ring', name: '순금 돌반지', cat: 'kids', sample: true, weight: 3.75, price: null },
];

// 나만의 순금 만들기로 담은 맞춤 목걸이 (목록에는 안 보이고 장바구니에만)
export const CUSTOM = { id: 'custom-necklace', name: '나만의 순금 목걸이', cat: 'necklace', custom: true, weight: null, price: null };
export const MAKER = {
  types: [{ v: 'curb', label: '컷팅 커브 체인', sub: '납작하고 반짝이는 면' }, { v: 'cable', label: '둥근 케이블 체인', sub: '가늘고 단정한 고리' }],
  lengths: [40, 45, 50],
  dons: [1, 2, 3],
  charms: [{ v: 'none', label: '없음' }, { v: 'cube', label: '큐브 물고기' }, { v: 'tag', label: '각인 원판' }],
};

export const catBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const productById = (id) => (id === CUSTOM.id ? CUSTOM : PRODUCTS.find((p) => p.id === id));
