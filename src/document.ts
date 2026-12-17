export type Page = 'home' | 'guide' | 'math' | 'weekly';

export function currentPage(pathname: string): Page {
  if (pathname.endsWith('/panduan.html')) return 'guide';
  if (pathname.endsWith('/matematika.html')) return 'math';
  if (pathname.endsWith('/tes-mingguan.html')) return 'weekly';
  return 'home';
}

export function pageHtml(page: Page, markup: string, script: string) {
  const guide = page === 'guide';
  const math = page === 'math';
  const weekly = page === 'weekly';
  const title = guide ? 'Panduan desain — OTAK TURBO' : math ? 'Matematika Kilat — OTAK TURBO' :
    weekly ? 'Simulasi SKD | Tes Mingguan' : 'OTAK TURBO — Studio latihan soal';
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${weekly ? '#17243a' : '#faf6ed'}">
  ${guide ? '' : math ? '<meta name="description" content="Latihan Matematika Kilat untuk TIU CPNS. Pelajari persen dan kuadrat, lalu cek pemahaman lewat kuis interaktif.">' :
    weekly ? '<meta name="description" content="Tes mingguan dari modul roadshow SKD CPNS yang sudah dibahas, dengan timer, soal acak, dan hasil latihan."><meta name="referrer" content="strict-origin-when-cross-origin">' :
    '<meta name="description" content="Tebak dulu, lalu cek hitunganmu. Tonton cerita animasi dan coba kuis TIU orisinal dari OTAK TURBO.">'}
  <title>${title}</title>
${weekly ? '  <link rel="stylesheet" href="tes-mingguan.css">\n' : '  <link rel="icon" href="assets/simbol.svg">\n  <link rel="stylesheet" href="style.css">\n'}${guide ? '  <link rel="stylesheet" href="panduan.css">\n' : ''}  ${script}
</head>
<body><div id="root">${markup}</div></body>
</html>\n`;
}
