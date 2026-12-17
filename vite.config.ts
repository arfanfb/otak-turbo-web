import { defineConfig } from 'vite';
import { currentPage, pageHtml } from './src/document';

export default defineConfig(({ command, mode }) => ({
  base: './',
  publicDir: false,
  server: { proxy: { '/api/tes-mingguan': 'http://127.0.0.1:8787' } },
  define: { 'process.env.NODE_ENV': JSON.stringify(mode) },
  plugins: command === 'serve' ? [{
    name: 'studio-dev-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(_html, context) {
        return pageHtml(currentPage(context.path), '', '<script type="module" src="/src/dev.tsx"></script>');
      }
    }
  }] : [],
  build: {
    outDir: 'build',
    lib: {
      entry: 'src/client.tsx',
      name: 'OtakTurboStudio',
      formats: ['iife'],
      fileName: () => 'studio.js'
    }
  }
}));
