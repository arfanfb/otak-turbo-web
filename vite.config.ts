import { defineConfig } from 'vite';
import { pageHtml } from './src/document';

export default defineConfig(({ command, mode }) => ({
  base: './',
  publicDir: false,
  define: { 'process.env.NODE_ENV': JSON.stringify(mode) },
  plugins: command === 'serve' ? [{
    name: 'studio-dev-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(_html, context) {
        return pageHtml(context.path.endsWith('/panduan.html'), '', '<script type="module" src="/src/dev.tsx"></script>');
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
