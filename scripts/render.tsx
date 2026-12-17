import { writeFile } from 'node:fs/promises';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { Home } from '../src/Home';
import { Guide } from '../src/Guide';
import { MathPage } from '../src/MathPage';
import { WeeklyTest } from '../src/WeeklyTest';
import { pageHtml } from '../src/document';

const script = '<script defer src="build/studio.js"></script>';
const home = pageHtml('home', renderToString(<Home />), script);
const guide = pageHtml('guide', renderToStaticMarkup(<Guide />), '');
const math = pageHtml('math', renderToString(<MathPage />), script);
const weekly = pageHtml('weekly', renderToString(<WeeklyTest />), script);
await Promise.all([
  writeFile('index.html', home), writeFile('panduan.html', guide), writeFile('matematika.html', math),
  writeFile('tes-mingguan.html', weekly)
]);
