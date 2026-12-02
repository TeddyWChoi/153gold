import { defineConfig } from 'vite';

// base './' → Netlify, GitHub Pages(하위 경로) 어디에 올려도 동작
export default defineConfig({
  base: './',
  server: { port: 5173 },
  // three.js 뷰어 청크(약 150KB gzip)는 뷰어 근처에서만 지연 로드되므로 경고 기준만 올림
  build: { chunkSizeWarningLimit: 700 },
});
