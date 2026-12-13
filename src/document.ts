export function pageHtml(guide: boolean, markup: string, script: string) {
  const title = guide ? 'Panduan desain — OTAK TURBO' : 'OTAK TURBO — Studio latihan soal';
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf6ed">
  ${guide ? '' : '<meta name="description" content="Tebak dulu, lalu cek hitunganmu. Tonton cerita animasi dan coba kuis TIU orisinal dari OTAK TURBO.">'}
  <title>${title}</title>
  <link rel="icon" href="assets/simbol.svg">
  <link rel="stylesheet" href="style.css">
  ${guide ? '<link rel="stylesheet" href="panduan.css">' : ''}
  ${script}
</head>
<body><div id="root">${markup}</div></body>
</html>\n`;
}
