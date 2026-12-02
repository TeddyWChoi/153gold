const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./maker-BFGxqYl0.js","./viewer-DiY9k5zS.js","./storyHero-DVh_62y7.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();const ce="modulepreload",oe=function(e,t){return new URL(e,t).href},U={},B=function(t,s,a){let n=Promise.resolve();if(s&&s.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),d=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));n=Promise.allSettled(s.map(r=>{if(r=oe(r,a),r in U)return;U[r]=!0;const o=r.endsWith(".css"),h=o?'[rel="stylesheet"]':"";if(!!a)for(let u=l.length-1;u>=0;u--){const b=l[u];if(b.href===r&&(!o||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${r}"]${h}`))return;const p=document.createElement("link");if(p.rel=o?"stylesheet":ce,o||(p.as="script"),p.crossOrigin="",p.href=r,d&&p.setAttribute("nonce",d),document.head.appendChild(p),o)return new Promise((u,b)=>{p.addEventListener("load",u),p.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${r}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return n.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return t().catch(i)})},X="153gold:fontScale",w=["100","125","150"];function de(){try{const e=localStorage.getItem(X);return w.includes(e)?e:"100"}catch{return"100"}}function ue(e){try{localStorage.setItem(X,e)}catch{}}function pe(){const e=document.documentElement,t=document.querySelector('[data-fs="down"]'),s=document.querySelector('[data-fs="up"]'),a=document.querySelector(".fs-level");let n=de();const i=()=>{n==="100"?delete e.dataset.scale:e.dataset.scale=n,a.value=`${n}%`,a.textContent=`${n}%`;const c=w.indexOf(n);t.disabled=c===0,s.disabled=c===w.length-1,ue(n)},l=c=>{const d=Math.min(w.length-1,Math.max(0,w.indexOf(n)+c));n=w[d],i()};t.addEventListener("click",()=>l(-1)),s.addEventListener("click",()=>l(1)),i()}const T=[{slug:"bracelet",name:"팔찌",desc:"매일 차는 순금"},{slug:"necklace",name:"목걸이",desc:"가장 가까이 두는 금"},{slug:"mens",name:"남자팔찌",desc:"묵직한 무게감"},{slug:"pendant",name:"펜던트",desc:"큐브 물고기 시그니처"},{slug:"ring",name:"반지",desc:"약속을 담는 금"},{slug:"earring",name:"귀걸이",desc:"작고 단단한 빛"},{slug:"goldbar",name:"골드바",desc:"24K 순금 그대로"},{slug:"kids",name:"어린이",desc:"돌반지·아기 선물"}],V=[{title:"돌잔치",sub:"첫 금, 첫 약속",to:"#/c/kids"},{title:"부모님 선물",sub:"효도는 무게로",to:"#/c/necklace"},{title:"결혼 예물",sub:"변하지 않는 순금",to:"#/c/ring"}],f=[{id:"cube-fish-pendant",name:"큐브 물고기 펜던트",cat:"pendant",signature:!0,concept:!0,best:!0,weight:3.75,price:null},{id:"chain-necklace",name:"고급 컷팅 체인 목걸이",cat:"necklace",ai:!0,real:!0,best:!0,weight:null,price:null},{id:"mens-bracelet",name:"고중량 로렉스형 팔찌",cat:"mens",ai:!0,real:!0,best:!0,weight:null,price:null},{id:"gold-ring",name:"순금 민자 반지",cat:"ring",real:!0,best:!0,weight:null,price:null},{id:"flower-set",name:"꽃 모티프 목걸이·반지",cat:"necklace",real:!0,best:!0,weight:null,price:null},{id:"pendant-necklace",name:"십자가 포인트 체인",cat:"necklace",real:!0,weight:null,price:null},{id:"chain-bracelet",name:"컷팅 체인 팔찌",cat:"bracelet",ai:!0,best:!0,weight:null,price:null},{id:"ribbon-necklace",name:"리본 목걸이",cat:"necklace",ai:!0,weight:null,price:null},{id:"hjr80-pendant",name:"HJR 80 브랜드 스타일 펜던트",cat:"pendant",real:!0,best:!0,variants:[{don:5,weight:18.75,price:3998550},{don:3,weight:11.25,price:2467220},{don:2,weight:7.5,price:1676480}]},{id:"yg432-clover-pendant",name:"YG 432 클립 클로버 펜던트",cat:"pendant",real:!0,variants:[{don:1,weight:3.75,price:899630},{don:.5,weight:1.875,price:514140}]},{id:"skg2182-pendant",name:"SK-G 2182 펜던트",cat:"pendant",real:!0,variants:[{don:3,weight:11.25,price:2419840},{don:2,weight:7.5,price:1639650},{don:1,weight:3.75,price:907580}]},{id:"hello-pendant",name:"헬로 펜던트",cat:"pendant",real:!0,variants:[{don:2,weight:7.5,price:1665030}]},{id:"s3358-flower-pendant",name:"S3358 컷팅 플라워 펜던트",cat:"pendant",real:!0,variants:[{don:3,weight:11.25,price:2430120},{don:2,weight:7.5,price:1707320}]},{id:"net-bracelet",name:"그물 체인 팔찌",cat:"bracelet",sample:!0,weight:null,price:null},{id:"onetouch-earring",name:"순금 원터치 귀걸이",cat:"earring",sample:!0,weight:null,price:null},{id:"goldbar-1don",name:"순금 골드바 1돈",cat:"goldbar",sample:!0,weight:3.75,price:null},{id:"goldbar-10don",name:"순금 골드바 10돈",cat:"goldbar",sample:!0,weight:37.5,price:null},{id:"baby-ring",name:"순금 돌반지",cat:"kids",sample:!0,weight:3.75,price:null}],Y={id:"custom-necklace",name:"나만의 순금 목걸이",cat:"necklace",custom:!0,weight:null,price:null},M={types:[{v:"curb",label:"컷팅 커브 체인",sub:"납작하고 반짝이는 면"},{v:"cable",label:"둥근 케이블 체인",sub:"가늘고 단정한 고리"}],lengths:[40,45,50],dons:[1,2,3],charms:[{v:"none",label:"없음"},{v:"cube",label:"큐브 물고기"},{v:"tag",label:"각인 원판"}]},R=e=>T.find(t=>t.slug===e),L=e=>e===Y.id?Y:f.find(t=>t.id===e),C="./",be=(e,t)=>`${C}assets/products/${e}-${t}.jpg`,g=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),I='<svg class="line-symbol" viewBox="50.5 42 176 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="miter" stroke-miterlimit="10"><path d="M138.5 46 L222.5 90 L222.5 193 L138.5 238 L54.5 193 L54.5 90 Z M54.5 90 L138.5 131 L222.5 90 M138.5 131 L138.5 138.56 M138.5 173.44 L138.5 238"/><path d="M205 135 C150 184 95 188 70 156 C95 124 150 128 205 177" stroke-linecap="round"/></g></svg>';function P(e){const t=e/3.75;return Math.abs(t-Math.round(t))<.02?`${Math.round(t)}돈`:`${Number(t.toFixed(1))}돈`}const D=e=>`${e.toLocaleString("ko-KR")}원`,z=e=>{var t;if((t=e.variants)!=null&&t.length){const s=Math.min(...e.variants.map(a=>a.price));return e.variants.length>1?`${D(s)}~`:D(s)}return e.price?D(e.price):"시세 연동가 · 확인 중"},he=e=>`${e.don}돈 · ${e.weight}g`,ee=e=>{var t;if((t=e.variants)!=null&&t.length){const s=e.variants.map(i=>i.weight),a=Math.min(...s),n=Math.max(...s);return a===n?`${a}g (${P(a)})`:`${a}g ~ ${n}g`}return e.weight?`${e.weight}g (${P(e.weight)})`:"확인 중"},G=e=>D(e.price);function te(e){let t=[];return{read:()=>{try{return JSON.parse(localStorage.getItem(e))||[]}catch{return t}},write:n=>{t=n;try{localStorage.setItem(e,JSON.stringify(n))}catch{}document.dispatchEvent(new CustomEvent("store:"+e))}}}const S=te("153gold:cart"),E=te("153gold:wish");function H(e,t=1,s=null){const a=S.read(),n=s?`${e}:${s.summary}`:e,i=a.find(l=>(l.key||l.id)===n);i?i.qty+=t:a.push(s?{id:e,key:n,qty:t,opts:s}:{id:e,qty:t}),S.write(a)}function ae(e){const t=E.read();E.write(t.includes(e)?t.filter(s=>s!==e):[...t,e])}function j(e,t){if(e.concept)return`<div class="thumb-concept">${I}<span>3D로 돌려 보기</span></div><span class="badge badge-3d">3D 시안</span>`;if(!e[t])return`<div class="thumb-empty"><span class="thumb-mark">${I}</span><span>사진 준비 중</span></div>`;const s=t==="ai"?'<span class="badge badge-ai">AI 생성 이미지</span>':'<span class="badge badge-real">실물 사진</span>',a=t==="ai"?`${e.name} AI 생성 착용 이미지`:`${e.name} 실물 사진`;return`<img src="${be(e.id,t)}" alt="${g(a)}" loading="lazy" decoding="async" />${s}`}const y=e=>e.real?"real":e.ai?"ai":"real";function x(e){const t=R(e.cat),s=E.read().includes(e.id);return`<li class="pcard${e.signature?" is-sig":""}">
    <a class="pcard-link" href="#/p/${e.id}">
      <div class="pcard-media">${j(e,y(e))}${e.signature?'<span class="pcard-tag">시그니처</span>':""}</div>
      <p class="pcard-cat">${t?t.name:""}${e.sample?" · 예시":""}</p>
      <h3 class="pcard-name">${g(e.name)}</h3>
      <p class="pcard-price">${e.concept?"출시 예정":z(e)}</p>
    </a>
    <button type="button" class="wish-btn" data-wish="${e.id}" aria-pressed="${s}" aria-label="${g(e.name)} 관심 상품"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="var(--heart-fill, none)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button>
  </li>`}function me(e){e.addEventListener("click",t=>{const s=t.target.closest("[data-wish]");if(!s)return;t.preventDefault(),ae(s.dataset.wish);const a=E.read().includes(s.dataset.wish);s.setAttribute("aria-pressed",String(a))})}function N(e,{label:t}){return`<div class="rail" aria-label="${g(t)}">
    <ul class="rail-track">${e.join("")}</ul>
    <div class="rail-bar" aria-hidden="true"><span></span></div>
    <div class="rail-btns"><button type="button" class="rail-btn" data-dir="-1" aria-label="이전">←</button><button type="button" class="rail-btn" data-dir="1" aria-label="다음">→</button></div>
  </div>`}function ge(e){e.querySelectorAll(".rail").forEach(t=>{const s=t.querySelector(".rail-track"),a=t.querySelector(".rail-bar span"),n=()=>{const i=s.scrollWidth-s.clientWidth,l=s.clientWidth/s.scrollWidth;a.style.width=`${Math.max(l,.12)*100}%`,a.style.transform=`translateX(${i>0?s.scrollLeft/i*(1/Math.max(l,.12)-1)*100:0}%)`};s.addEventListener("scroll",n,{passive:!0}),new ResizeObserver(n).observe(s),t.querySelectorAll(".rail-btn").forEach(i=>i.addEventListener("click",()=>{s.scrollBy({left:Number(i.dataset.dir)*s.clientWidth*.8,behavior:"smooth"})})),n()})}const Q=e=>`${C}assets/products/${e}-real.jpg`,Z=e=>`${C}assets/products/${e}-ai.jpg`,ve=`<svg viewBox="0 0 320 240" class="ink-art art-net" aria-hidden="true">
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
  </g></svg>`;function fe(e,t,s){const a=s*.8660254,n=s/2,i=(p,u)=>`${p.toFixed(2)} ${u.toFixed(2)}`,l=[e,t],c=[e+a,t-n],d=[e+a,t-n-s],r=[e,t-2*s],o=[e-a,t-n-s],h=[e-a,t-n],m=[e,t-s];return{outline:`M${i(...l)} L${i(...c)} L${i(...d)} L${i(...r)} L${i(...o)} L${i(...h)} Z`,inner:`M${i(...o)} L${i(...m)} L${i(...d)} M${i(...m)} L${i(...l)}`,top:`M${i(...r)} L${i(...d)} L${i(...m)} L${i(...o)} Z`}}const se=(()=>{const a=[1,5,3].map(d=>d*20),n=a.map(d=>d*.8660254);let i=12;const l=a.map((d,r)=>{const o=i+n[r];return i=o+n[r]+36,o}),c=a.map((d,r)=>{const o=fe(l[r],204,d);return`<g class="${r===1?"cube-gold":"cube-ink"}">
      <path d="${o.top}" class="cube-top"/>
      <path d="${o.outline}" class="cube-line"/><path d="${o.inner}" class="cube-line"/>
      <text x="${l[r].toFixed(1)}" y="228" text-anchor="middle" class="cube-label">${[1,5,3][r]}³</text></g>`}).join("");return`<svg viewBox="0 0 ${Math.ceil(i-36+12)} 236" class="cubes-prop" role="img" aria-label="한 변이 1, 5, 3인 정육면체 세 개">${c}</svg>`})();function k(e,t,s,a="전체 보기"){return`<div class="sec-head">
    <div><p class="label">${t||""}</p><h2>${e}</h2></div>
    ${s?`<a class="arrow-link" href="${s}">${a}<span aria-hidden="true">→</span></a>`:""}
  </div>`}const ye=()=>`
  <div class="showcase" data-show="ai">
    <div class="show-tabs" role="tablist" aria-label="상품 보는 방법">
      <button type="button" role="tab" class="show-tab" data-show-tab="ai" aria-selected="true" aria-controls="show-ai" id="tab-ai">AI 착용컷</button>
      <button type="button" role="tab" class="show-tab" data-show-tab="real" aria-selected="false" aria-controls="show-real" id="tab-real" tabindex="-1">실물 사진</button>
      <button type="button" role="tab" class="show-tab" data-show-tab="3d" aria-selected="false" aria-controls="show-3d" id="tab-3d" tabindex="-1">3D로 돌려보기</button>
    </div>
    <div class="show-panels">
      <figure class="show-panel" id="show-ai" role="tabpanel" aria-labelledby="tab-ai">
        <video class="show-video" src="${C}assets/video/chain-necklace-ai-detail.mp4" poster="${C}assets/video/chain-necklace-ai-detail.jpg" autoplay muted loop playsinline aria-label="고급 컷팅 체인 목걸이를 한 목선의 AI 생성 착용 영상"></video>
        <span class="badge badge-ai">AI 생성 영상</span>
        <figcaption><b>고급 컷팅 체인 목걸이</b>AI 착용컷 · 실제 착용 모습과 다를 수 있습니다</figcaption>
      </figure>
      <figure class="show-panel" id="show-real" role="tabpanel" aria-labelledby="tab-real" hidden>
        <img class="on-white" src="${Q("chain-necklace")}" alt="고급 컷팅 체인 목걸이 실물 사진" loading="lazy" />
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
  </div>`;function $e(e){const t=e.querySelector(".showcase");if(!t)return;const s=t.querySelector(".show-video");s&&window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(s.removeAttribute("autoplay"),s.pause());const a=[...t.querySelectorAll("[data-show-tab]")],n=(i,l)=>{t.dataset.show=i,a.forEach(c=>{const d=c.dataset.showTab===i;c.setAttribute("aria-selected",String(d)),c.tabIndex=d?0:-1,d&&l&&c.focus(),document.getElementById(c.getAttribute("aria-controls")).hidden=!d})};a.forEach((i,l)=>{i.addEventListener("click",()=>n(i.dataset.showTab)),i.addEventListener("keydown",c=>{const d=c.key==="ArrowRight"?1:c.key==="ArrowLeft"?-1:0;d&&(c.preventDefault(),n(a[(l+d+a.length)%a.length].dataset.showTab,!0))})})}function we(e){const t=e.querySelector(".hs");if(!t)return;const s=[...t.querySelectorAll(".hs-slide")],a=[...t.querySelectorAll(".hs-tab")],n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=8e3;let l=0,c=0,d=!n;const r=u=>{l=(u+s.length)%s.length,t.style.setProperty("--i",l),s.forEach(($,_)=>{const F=_===l;$.dataset.active=String(F),$.toggleAttribute("inert",!F)}),a.forEach(($,_)=>$.toggleAttribute("aria-current",_===l));const b=t.querySelector(".show-video");b&&!n&&(l===1?b.play().catch(()=>{}):b.pause()),o()},o=()=>{clearTimeout(c),t.classList.toggle("is-auto",d),d&&(t.classList.remove("is-run"),t.offsetWidth,t.classList.add("is-run"),c=setTimeout(()=>{t.isConnected&&r(l+1)},i))},h=()=>{d=!1,o()};a.forEach(u=>u.addEventListener("click",()=>{h(),r(+u.dataset.go)})),t.querySelectorAll(".hs-arrow").forEach(u=>u.addEventListener("click",()=>{h(),r(l+ +u.dataset.step)})),t.addEventListener("hero:interact",h),t.querySelectorAll("[data-show-tab]").forEach(u=>u.addEventListener("click",h)),t.addEventListener("focusin",u=>{u.target.closest(".hs-bar")||h()});let m=null,p=0;t.addEventListener("touchstart",u=>{if(u.target.closest("canvas, .viewer-stage")){m=null;return}m=u.touches[0].clientX,p=u.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",u=>{if(m==null)return;const b=u.changedTouches[0].clientX-m,$=u.changedTouches[0].clientY-p;Math.abs(b)>50&&Math.abs(b)>Math.abs($)&&(h(),r(l+(b<0?1:-1))),m=null}),r(0)}function ke(){const e=f.filter(a=>a.best&&!a.concept),t=f.filter(a=>!a.concept&&!a.sample),s=a=>{const n=f.find(l=>l.cat===a.slug&&(l.real||l.ai)),i=n?`<img src="${n.real?Q(n.id):Z(n.id)}" alt="" loading="lazy" />${n.real?"":'<span class="badge badge-ai sm">AI</span>'}`:a.slug==="pendant"?`<span class="tile-symbol">${I}</span>`:`<span class="tile-empty">${I}</span>`;return`<li><a href="#/c/${a.slug}"><span class="ci-media">${i}</span>
      <span class="ci-row"><b>${a.name}</b><span class="ci-count">${f.filter(l=>l.cat===a.slug).length}</span></span></a></li>`};return`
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
        <div class="hero-stage">${ye()}</div>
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
    ${k('<span id="cats-h">제품군</span>',"Category","#/c/all")}
    <ul class="cat-index">${T.map(s).join("")}</ul>
  </section>

  <section class="sec" aria-labelledby="best-h">
    ${k('<span id="best-h">많이 찾는 순금</span>',"Best","#/c/all")}
    ${N(e.map(x),{label:"베스트 상품"})}
  </section>

  <section class="ed" aria-labelledby="ed-h">
    <figure class="ed-main"><img src="${Z("chain-bracelet")}" alt="손목에 찬 컷팅 체인 팔찌의 AI 생성 착용 이미지" loading="lazy" /><span class="badge badge-ai">AI 생성 이미지</span>
      <figcaption>컷팅 체인 팔찌</figcaption></figure>
    <div class="ed-copy">
      <p class="label">Everyday Gold</p>
      <h2 id="ed-h">매일 차는 순금,<br />손목 위의 작은 빛</h2>
      <p>가볍게 매일, 오래도록. 빛을 받을 때마다 결이 살아나는 컷팅 체인과 단정한 민자 반지.</p>
      <a class="arrow-link" href="#/c/bracelet">팔찌 보러 가기<span aria-hidden="true">→</span></a>
    </div>
    <figure class="ed-sub"><img src="${Q("gold-ring")}" alt="상자에 담긴 순금 민자 반지 두 개의 실물 사진" loading="lazy" /><span class="badge badge-real">실물 사진</span>
      <figcaption>순금 민자 반지</figcaption></figure>
  </section>

  <section class="sec story-feature" aria-labelledby="st-h">
    ${k('<span id="st-h">153 이야기</span>',"Story","#/story","이야기 전체 보기")}
    <div class="sf-grid">
      <figure class="sf-visual">${se}<figcaption class="sf-eq">1³ + 5³ + 3³ = <b>153</b></figcaption></figure>
      <ol class="sf-list">
        <li><span class="num" aria-hidden="true">01</span><div><h3>찢어지지 않은 그물</h3><p>요한복음 21장. 밤새 비어 있던 그물에 믿고 다시 던지자 153마리가 올라왔고, 그물은 찢어지지 않았습니다.</p></div></li>
        <li><span class="num" aria-hidden="true">02</span><div><h3>세 개의 정육면체</h3><p>각 자리 수를 세제곱해 더하면 다시 153. 세제곱은 정육면체이고, 성전의 지성소도 정육면체였습니다.</p></div></li>
        <li><span class="num" aria-hidden="true">03</span><div><h3>믿을 수 있는 금</h3><p>불순물 없는 24K, 2007년부터 한 길. 보이는 그대로의 금을 보냅니다.</p></div></li>
      </ol>
    </div>
  </section>

  <section class="gifts" aria-labelledby="gift-h">
    <div class="gifts-inner">
      ${k('<span id="gift-h">마음을 전하는 금</span>',"Gift")}
      <ul class="gift-cols">${V.map(a=>`<li><a href="${a.to}"><span class="gift-num" aria-hidden="true">0${V.indexOf(a)+1}</span><b>${a.title}</b><span>${a.sub}</span><span class="arrow-link on-dark">보러 가기<span aria-hidden="true">→</span></span></a></li>`).join("")}</ul>
    </div>
  </section>

  <section class="sec" aria-labelledby="new-h">
    ${k('<span id="new-h">새로 들어온 순금</span>',"New","#/c/all")}
    ${N(t.map(x),{label:"새 상품"})}
  </section>`}function Le(e){const t=e==="all",s=t?{name:"전체 상품",desc:"153 GOLD의 모든 순금"}:R(e);if(!s)return K();const a=[...f.filter(n=>t||n.cat===e)].sort((n,i)=>+!!i.signature-+!!n.signature);return`
  <section class="list-head">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> ${s.name}</nav>
    <div class="list-title"><div><h1>${s.name}</h1><p>${s.desc} · ${a.length}개</p></div></div>
    <div class="chips" role="list">
      <a role="listitem" class="chip" href="#/c/all" ${t?'aria-current="page"':""}>전체</a>
      ${T.map(n=>`<a role="listitem" class="chip" href="#/c/${n.slug}" ${n.slug===e?'aria-current="page"':""}>${n.name}</a>`).join("")}
    </div>
  </section>
  <section class="sec list-body"><ul class="pgrid">${a.map(x).join("")}</ul></section>`}function Se(e){const t=e.trim(),s=t?f.filter(a=>(a.name+R(a.cat).name).includes(t)):[];return`
  <section class="list-head">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> 검색</nav>
    <div class="list-title"><div><h1>"${g(t)}" 검색 결과</h1><p>${s.length}개</p></div></div>
  </section>
  <section class="sec list-body">${s.length?`<ul class="pgrid">${s.map(x).join("")}</ul>`:'<p class="empty">찾는 상품이 없습니다. 카테고리에서 둘러보세요.</p>'}</section>`}const Ee=`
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
  </div>`;function qe(e){const t=L(e);if(!t)return K();const s=R(t.cat),a=E.read().includes(t.id),n=f.filter(l=>l.cat===t.cat&&l.id!==t.id).concat(f.filter(l=>l.best&&l.cat!==t.cat&&l.id!==t.id)).slice(0,6),i=t.concept?Ee:`
    <div class="pd-media" data-kind="${y(t)}">
      <div class="pd-img">${j(t,y(t))}</div>
      <div class="seg pd-seg" role="group" aria-label="사진 종류">
        <button type="button" class="seg-btn" data-kind="real" aria-pressed="${y(t)==="real"}">실물 사진</button>
        <button type="button" class="seg-btn" data-kind="ai" aria-pressed="${y(t)==="ai"}">AI 착용컷</button>
      </div>
      <p class="pd-note"></p>
    </div>`;return`
  <article class="pd">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> <a href="#/c/${s.slug}">${s.name}</a> <span>›</span> ${g(t.name)}</nav>
    <div class="pd-grid">
      <div class="pd-left">${i}</div>
      <div class="pd-info">
        <p class="pd-cat">${s.name}${t.signature?" · 시그니처":""}${t.sample?" · 예시 상품":""}</p>
        <h1>${g(t.name)}</h1>
        <p class="pd-price">${t.concept?"출시 예정":t.variants?G(t.variants[0]):z(t)}</p>
        <dl class="spec">
          <div><dt>소재</dt><dd>24K 순금 (99.9%)</dd></div>
          <div><dt>중량</dt><dd class="pd-weight">${ee(t)}</dd></div>
          <div><dt>구성</dt><dd>보증서 · 153 GOLD 케이스</dd></div>
        </dl>
        ${t.concept?'<p class="pd-concept"><span>큐브 물고기 시그니처는 출시 준비 중입니다. 3D로 먼저 만나 보세요.</span></p>':`
        ${t.variants&&t.variants.length>1?`<fieldset class="pd-variants"><legend>중량</legend><div class="opts">${t.variants.map((l,c)=>`<label class="opt"><input type="radio" name="variant" value="${c}" ${c===0?"checked":""} /><span>${l.don}돈<small>${l.weight}g · ${G(l)}</small></span></label>`).join("")}</div></fieldset>`:""}
        <div class="qty" role="group" aria-label="수량">
          <button type="button" class="icon-btn" data-qty="-1" aria-label="수량 줄이기">−</button>
          <output class="qty-n" aria-live="polite">1</output>
          <button type="button" class="icon-btn" data-qty="1" aria-label="수량 늘리기">+</button>
        </div>
        <div class="pd-actions">
          <button type="button" class="btn btn-solid" data-add="${t.id}">장바구니 담기</button>
          <button type="button" class="btn btn-line wish-big" data-wish-big="${t.id}" aria-pressed="${a}">${a?"♥ 관심 상품":"♡ 관심 상품"}</button>
        </div>
        ${t.cat==="necklace"||t.cat==="bracelet"?'<a class="arrow-link" href="#/make">길이·무게·각인 골라 맞춤 주문<span aria-hidden="true">→</span></a>':""}`}
        <details class="acc" open><summary>실물 사진 안내</summary><p>실물 사진에는 촬영일과 중량을 함께 적어 두었습니다. 착용 이미지는 실제와 다를 수 있으니 실물 사진으로 확인해 주세요.</p></details>
        <details class="acc"><summary>금 시세와 가격</summary><p>순금 상품 가격은 그날의 금 시세에 따라 달라집니다. [시세 반영 기준 — 대표님 확인 후 기입]</p></details>
        <details class="acc"><summary>배송 · 교환 · 반품</summary><p>[배송비, 출고일, 교환·반품 기준 — 스마트스토어 정책 확인 후 기입]</p></details>
      </div>
    </div>
  </article>
  <section class="sec" aria-label="함께 보면 좋은 상품">
    ${k("함께 보면 좋은 순금","Related",`#/c/${s.slug}`)}
    ${N(n.map(x),{label:"관련 상품"})}
  </section>`}const q=(e,t,s)=>t.map(a=>{const n=typeof a=="object"?a.v:a,i=typeof a=="object"?a.label:a,l=typeof a=="object"&&a.sub?`<small>${a.sub}</small>`:"";return`<label class="opt"><input type="radio" name="${e}" value="${n}" ${String(n)===String(s)?"checked":""} /><span>${i}${l}</span></label>`}).join("");function Me(){return`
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
        <fieldset><legend><b>01</b> 체인</legend><div class="opts two">${q("type",M.types,"curb")}</div></fieldset>
        <fieldset><legend><b>02</b> 길이</legend><div class="opts">${q("lengthCm",M.lengths.map(e=>({v:e,label:`${e}cm`})),45)}</div></fieldset>
        <fieldset><legend><b>03</b> 무게</legend><div class="opts">${q("don",M.dons.map(e=>({v:e,label:`${e}돈`,sub:`${(e*3.75).toFixed(2)}g`})),2)}</div></fieldset>
        <fieldset><legend><b>04</b> 참</legend><div class="opts">${q("charm",M.charms,"none")}</div></fieldset>
        <fieldset class="mk-engrave"><legend><b>05</b> 각인</legend>
          <label class="mk-text-label" for="mk-text">원판에 새길 글자 (최대 10자)</label>
          <input id="mk-text" class="mk-text" name="text" maxlength="10" placeholder="예: 2026.12.9 / J♥S" autocomplete="off" />
          <div class="opts mk-size-opts" role="radiogroup" aria-label="각인 글자 크기">${q("textSize",[{v:"l",label:"크게"},{v:"m",label:"보통"},{v:"s",label:"작게"}],"l")}</div>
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
  </section>`}function J(e){var a;const t=((a=M.types.find(n=>n.v===e.type))==null?void 0:a.label)||"",s={none:"",cube:" · 큐브 물고기 참",tag:` · 각인 원판${e.text?` "${e.text}"`:""}`}[e.charm];return`${t} · ${e.lengthCm}cm · ${e.don}돈${s}`}async function Ae(e){const t=e.querySelector(".mk-form");if(!t)return;const s=e.querySelector(".sum-desc"),a=e.querySelector(".sum-weight"),n=e.querySelector(".mk-engrave"),i=r=>{s.textContent=J(r),a.textContent=`${(r.don*3.75).toFixed(2)}g (${r.don}돈)`,n.classList.toggle("is-off",r.charm!=="tag")},{initMaker:l}=await B(async()=>{const{initMaker:r}=await import("./maker-BFGxqYl0.js");return{initMaker:r}},__vite__mapDeps([0,1]),import.meta.url),c=l(e.querySelector(".mk"),i);t.addEventListener("change",r=>{const o=r.target;if(o.name==="text")return;const h=o.name==="lengthCm"||o.name==="don"?Number(o.value):o.value;o.name&&c.set({[o.name]:h})});let d;t.querySelector(".mk-text").addEventListener("input",r=>{clearTimeout(d),d=setTimeout(()=>c.set({text:r.target.value.trim()}),250)}),e.querySelector("[data-mk-add]").addEventListener("click",()=>{const r=c.get();H("custom-necklace",1,{...r,summary:J(r),weight:r.don*3.75}),document.dispatchEvent(new CustomEvent("cart:open"))})}function Ce(){return`
  <section class="story-page">
    <nav class="crumb" aria-label="현재 위치"><a href="#/">홈</a> <span>›</span> 153 이야기</nav>
    <div class="story-step" data-step="net">
      <div class="story-art">${ve}</div>
      <div class="story-copy"><p class="v-title" aria-hidden="true">01 · 그물</p>
        <p class="eyebrow">요한복음 21장</p>
        <h1 class="display">밤새 비어 있던 그물.<br />믿고 다시 던지자<br /><em>153</em>마리가 올라왔습니다.</h1>
        <p class="lead">그래도 그물은 찢어지지 않았습니다.<br />153 GOLD는 그 그물처럼, 담긴 것을 지키는 금을 만듭니다.</p></div>
    </div>
    <div class="story-step" data-step="cube">
      <div class="story-art">${se}<p class="equation" aria-hidden="true"><span>1³</span> + <span>5³</span> + <span>3³</span> = <b>153</b></p></div>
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
  </section>`}function K(){return'<section class="list-head"><div class="list-title"><div><h1>페이지를 찾을 수 없습니다</h1><p><a href="#/">홈으로</a></p></div></div></section>'}function xe(e,t){var r;const s=L(t);if(!s)return;const a=e.querySelector(".pd-media");if(a){const o=a.querySelector(".pd-img"),h=a.querySelector(".pd-note"),m=p=>{o.innerHTML=j(s,p),a.querySelectorAll("[data-kind]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.kind===p))),h.innerHTML=p==="ai"?s.ai?"실제 착용 모습과 다를 수 있습니다. 실물 사진으로 확인하세요.":"":`촬영일 <b>확인 중</b> · 중량 <b>${ee(s)}</b>`;const u=o.querySelector("img");if(u){const b=()=>u.classList.toggle("is-wide",u.naturalWidth>u.naturalHeight*1.5);u.complete?b():u.addEventListener("load",b,{once:!0})}};a.querySelectorAll("[data-kind]").forEach(p=>p.addEventListener("click",()=>m(p.dataset.kind))),m(y(s))}let n=1;const i=e.querySelector(".qty-n");e.querySelectorAll("[data-qty]").forEach(o=>o.addEventListener("click",()=>{n=Math.max(1,Math.min(99,n+Number(o.dataset.qty))),i.textContent=n}));let l=0;const c=()=>{if(!s.variants)return;const o=s.variants[l];e.querySelector(".pd-price").textContent=G(o),e.querySelector(".pd-weight").textContent=`${o.weight}g (${P(o.weight)})`};e.querySelectorAll('input[name="variant"]').forEach(o=>o.addEventListener("change",()=>{l=Number(o.value),c()})),c(),(r=e.querySelector("[data-add]"))==null||r.addEventListener("click",()=>{if(s.variants){const o=s.variants[l];H(s.id,n,{summary:he(o),price:o.price,weight:o.weight})}else H(s.id,n);document.dispatchEvent(new CustomEvent("cart:open"))});const d=e.querySelector("[data-wish-big]");d==null||d.addEventListener("click",()=>{ae(s.id);const o=E.read().includes(s.id);d.setAttribute("aria-pressed",String(o)),d.textContent=o?"♥ 관심 상품":"♡ 관심 상품"})}pe();const v=document.getElementById("main"),W=(e="")=>T.map(t=>`<li><a ${e} href="#/c/${t.slug}">${t.name}</a></li>`).join("");document.querySelector(".cat-nav").innerHTML=`<ul><li><a href="#/c/all">전체</a></li>${W()}<li><a href="#/make" class="nav-make">나만의 순금</a></li><li><a href="#/story">153 이야기</a></li></ul>`;document.querySelector("[data-menu-cats]").innerHTML=`<li><a href="#/make">나만의 순금 만들기</a></li><li><a href="#/c/all">전체 상품</a></li>${W()}`;document.querySelector("[data-footer-cats]").innerHTML=W();function ne(){const e=location.hash;if(e&&!e.startsWith("#/"))return;const[,t="",s=""]=(e||"#/").slice(1).split("/"),a=decodeURIComponent(s);let n;t?t==="c"?n=Le(a):t==="p"?n=qe(a):t==="story"?n=Ce():t==="make"?n=Me():t==="s"?n=Se(a):n=K():n=ke(),v.innerHTML=n,document.body.dataset.page=t||"home",window.scrollTo(0,0),O(),document.querySelectorAll(".cat-nav a").forEach(r=>{r.toggleAttribute("aria-current",r.getAttribute("href")===e||t==="p"&&L(a)&&r.getAttribute("href")===`#/c/${L(a).cat}`)}),ge(v),Oe(v),t==="p"&&xe(v,a),$e(v),we(v),t==="make"&&Ae(v);const i=v.querySelector(".viewer");i&&B(()=>import("./viewer-DiY9k5zS.js").then(r=>r.v),[],import.meta.url).then(r=>r.initViewer(i));const l=v.querySelector(".hs-slide.story-hero");l&&B(()=>import("./storyHero-DVh_62y7.js"),__vite__mapDeps([2,1]),import.meta.url).then(r=>r.initStoryHero(l));const c={"":"153 GOLD — 믿을 수 있는 금",story:"153 이야기 — 153 GOLD",make:"나만의 순금 만들기 — 153 GOLD"}[t],d=v.querySelector("h1");document.title=c||`${d?d.textContent.trim():""} — 153 GOLD`}me(v);window.addEventListener("hashchange",ne);function Oe(e){e.querySelectorAll(".hero").forEach(a=>setTimeout(()=>a.classList.add("is-in"),30));const t=e.querySelectorAll(".story-step, .story-cols li, .sec-head, .ed");if(!("IntersectionObserver"in window)){t.forEach(a=>a.classList.add("is-in"));return}const s=new IntersectionObserver(a=>a.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-in"),s.unobserve(n.target))}),{threshold:.2});t.forEach(a=>s.observe(a))}let A=null;function ie(e){O();const t=document.getElementById(e);A=document.activeElement,t.hidden=!1,requestAnimationFrame(()=>t.classList.add("is-open")),document.body.classList.add("no-scroll"),document.querySelectorAll(`[data-open="${e}"]`).forEach(s=>s.setAttribute("aria-expanded","true")),e==="cart"&&le(),(t.querySelector("input, a, button:not([data-close])")||t.querySelector("button")).focus()}function O(){document.querySelectorAll(".drawer:not([hidden])").forEach(e=>{e.classList.remove("is-open"),e.hidden=!0}),document.body.classList.remove("no-scroll"),document.querySelectorAll("[data-open]").forEach(e=>e.setAttribute("aria-expanded","false")),A&&document.contains(A)&&A.focus(),A=null}document.addEventListener("click",e=>{const t=e.target.closest("[data-open]");if(t){ie(t.dataset.open);return}e.target.closest("[data-close]")&&O(),e.target.closest('.drawer a[href^="#/"]')&&O()});document.addEventListener("keydown",e=>{e.key==="Escape"&&O()});document.addEventListener("cart:open",()=>ie("cart"));document.querySelector(".search-form").addEventListener("submit",e=>{e.preventDefault();const t=e.target.q.value.trim();t&&(location.hash=`#/s/${encodeURIComponent(t)}`)});document.querySelector("[data-skip]").addEventListener("click",e=>{e.preventDefault(),v.focus()});function le(){const e=document.querySelector(".cart-body"),t=S.read().filter(s=>L(s.id));if(!t.length){e.innerHTML='<p class="empty">장바구니가 비어 있습니다.</p><a class="btn btn-line" href="#/c/all">상품 둘러보기</a>';return}e.innerHTML=`<ul class="cart-list">${t.map(({id:s,qty:a,key:n,opts:i})=>{const l=L(s),c=l.custom?"#/make":`#/p/${s}`,d=n||s;return`<li class="cart-item">
      <a class="cart-thumb" href="${c}">${j(l,y(l))}</a>
      <div><a href="${c}"><b>${g(l.name)}</b></a>${i?`<p class="cart-opts">${g(i.summary)}</p>`:""}<p>${i!=null&&i.price?`${i.price.toLocaleString("ko-KR")}원`:z(l)}</p>
        <div class="qty sm" role="group" aria-label="${g(l.name)} 수량">
          <button type="button" class="icon-btn" data-cq="${g(d)}" data-d="-1" aria-label="수량 줄이기">−</button><output>${a}</output>
          <button type="button" class="icon-btn" data-cq="${g(d)}" data-d="1" aria-label="수량 늘리기">+</button>
          <button type="button" class="link-btn" data-rm="${g(d)}">삭제</button>
        </div></div></li>`}).join("")}</ul>
  <div class="cart-sum"><span>합계</span><b>시세 연동 · 확인 중</b></div>
  <button type="button" class="btn btn-solid btn-block" data-checkout>주문하기</button>
  <p class="cart-note" hidden>프로토타입이라 결제는 아직 연결되지 않았습니다.</p>`}document.querySelector(".cart-body").addEventListener("click",e=>{const t=e.target.closest("[data-cq]"),s=e.target.closest("[data-rm]");if(e.target.closest("[data-checkout]")){document.querySelector(".cart-note").hidden=!1;return}if(!t&&!s)return;let a=S.read();if(t){const n=a.find(i=>(i.key||i.id)===t.dataset.cq);n.qty=Math.max(1,Math.min(99,n.qty+Number(t.dataset.d)))}s&&(a=a.filter(n=>(n.key||n.id)!==s.dataset.rm)),S.write(a),le()});function re(){const e=S.read().reduce((s,a)=>s+a.qty,0),t=document.querySelector(".cart-count");t.hidden=!e,t.textContent=e,document.querySelector(".cart-btn").setAttribute("aria-label",e?`장바구니 ${e}개`:"장바구니")}document.addEventListener("store:153gold:cart",re);re();ne();
