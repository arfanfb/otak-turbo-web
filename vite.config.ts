import { defineConfig } from 'vite';
import { cleanPageLink, currentPage, pageHtml, routes } from './src/document';

export default defineConfig(({ command, mode }) => ({
  base: './',
  publicDir: false,
  server: { proxy: {
    '/api/tes-mingguan': 'http://127.0.0.1:8787',
    '/api/formasi': 'http://127.0.0.1:8787',
  } },
  define: { 'process.env.NODE_ENV': JSON.stringify(mode) },
  plugins: command === 'serve' ? [{
    name: 'studio-dev-pages',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = request.url ?? '/';
        const clean = cleanPageLink(url);
        const pathname = url.split('?', 1)[0];
        const route = routes.find(route => route.path !== '/' && route.path === pathname + '/');
        const destination = route ? route.path + url.slice(pathname.length) : clean;
        if (destination === url) return next();
        response.writeHead(308, { Location: destination });
        response.end();
      });
    },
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
