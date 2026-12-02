# 153 GOLD 브랜드 사이트 (프로토타입)

홍익대학교 IDAS 거시디자인경영 II 디자인 오딧 과제 — 153 GOLD 자체 쇼핑몰 시안.

- 홈 / 카테고리 / 상품 상세 / 153 이야기 / 나만의 순금 만들기(`#/make`) / 장바구니(결제 미연결)
- AI 착용컷 · 실물 사진 · 3D 렌더 비교, 글자 크기 조절(100·125·150%)
- Vite + vanilla JS + three.js 0.170.0

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 에 배포용 파일
```

상품 이미지·로고는 `public/assets/`, 상품 데이터는 `src/data.js`. 프로젝트 맥락과 디자인 규칙은 `CLAUDE.md` 참고.
