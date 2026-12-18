export const pagePaths = {
  home: '/',
  guide: '/panduan/',
  math: '/matematika/',
  weekly: '/tes-mingguan/',
  formasi: '/formasi/',
} as const;

export type Page = keyof typeof pagePaths;

export const routes = (Object.keys(pagePaths) as Page[]).map(page => {
  const path = pagePaths[page];
  const file = path + 'index.html';
  const previous = page === 'home' || page === 'formasi' ? file : path.slice(0, -1) + '.html';
  return { page, path, file, previous };
});

export function currentPage(pathname: string): Page {
  return routes.find(route => route.path === pathname || route.file === pathname)?.page ?? 'home';
}

export function cleanPageLink(href: string): string {
  const pathname = href.split(/[?#]/, 1)[0];
  const route = routes.find(route => route.previous === pathname || route.file === pathname);
  return route ? route.path + href.slice(pathname.length) : href;
}

export function legacyPageHtml(path: string) {
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Alamat halaman OTAK TURBO diperbarui</title>
  <link rel="canonical" href="${path}">
  <script>location.replace(${JSON.stringify(path)} + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0; url=${path}"></noscript>
</head>
<body><a href="${path}">Buka alamat baru OTAK TURBO</a></body>
</html>\n`;
}

export function pageHtml(page: Page, markup: string, script: string) {
  const guide = page === 'guide';
  const math = page === 'math';
  const weekly = page === 'weekly';
  const formasi = page === 'formasi';
  const title = guide ? 'Panduan desain — OTAK TURBO' : math ? 'Matematika Kilat — OTAK TURBO' :
    weekly ? 'Simulasi SKD | Tes Mingguan' : formasi ? 'Cari Formasi CASN 2026 — OTAK TURBO' : 'OTAK TURBO — Studio latihan soal';
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${weekly ? '#17243a' : '#faf6ed'}">
  <link rel="canonical" href="${pagePaths[page]}">
  <script>if (location.pathname === "${pagePaths[page]}index.html") location.replace("${pagePaths[page]}" + location.search + location.hash)</script>
${guide ? '' : math ? '<meta name="description" content="Latihan Matematika Kilat untuk TIU CPNS. Pelajari persen dan kuadrat, lalu cek pemahaman lewat kuis interaktif.">' :
    weekly ? '<meta name="description" content="Tes mingguan dari modul roadshow SKD CPNS yang sudah dibahas, dengan timer, soal acak, dan hasil latihan."><meta name="referrer" content="strict-origin-when-cross-origin">' :
    formasi ? '<meta name="description" content="Cari formasi CASN Nasional 2026 berdasarkan instansi, jabatan, lokasi, dan pendidikan. Cek kuota serta detail persyaratan.">' :
    '<meta name="description" content="Tebak dulu, lalu cek hitunganmu. Tonton cerita animasi dan coba kuis TIU orisinal dari OTAK TURBO.">'}
  <title>${title}</title>
${weekly ? '  <link rel="stylesheet" href="/tes-mingguan.css">\n' : '  <link rel="icon" href="/assets/simbol.svg">\n  <link rel="stylesheet" href="/style.css">\n'}${guide ? '  <link rel="stylesheet" href="/panduan.css">\n' : ''}${formasi ? '  <link rel="stylesheet" href="/formasi.css">\n' : ''}${script}
</head>
<body><div id="root">${markup}</div></body>
</html>\n`;
}
