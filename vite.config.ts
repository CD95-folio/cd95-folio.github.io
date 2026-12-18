import { defineConfig, type Plugin } from 'vite';
import { prerenderIndexHtml } from './src/data/prerender';
import { SITE } from './src/data/site';

function prerenderPortfolioHtml(): Plugin {
  return {
    name: 'prerender-portfolio-html',
    transformIndexHtml(html) {
      return prerenderIndexHtml(html, SITE);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [prerenderPortfolioHtml()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
});
