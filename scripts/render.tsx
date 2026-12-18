import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { Home } from '../src/Home';
import { FormasiPage } from '../src/FormasiPage';
import { Guide } from '../src/Guide';
import { MathPage } from '../src/MathPage';
import { WeeklyTest } from '../src/WeeklyTest';
import { legacyPageHtml, pageHtml, routes } from '../src/document';

const script = '<script defer src="/build/studio.js"></script>';
const markup = {
  home: renderToString(<Home />),
  guide: renderToStaticMarkup(<Guide />),
  math: renderToString(<MathPage />),
  weekly: renderToString(<WeeklyTest />),
  formasi: renderToString(<FormasiPage />),
};

await Promise.all(routes.map(async ({ page, path, file, previous }) => {
  const output = file.slice(1);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, pageHtml(page, markup[page], page === 'guide' ? '' : script));
  if (previous !== file) await writeFile(previous.slice(1), legacyPageHtml(path));
}));
