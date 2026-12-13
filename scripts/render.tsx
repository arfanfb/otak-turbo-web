import { writeFile } from 'node:fs/promises';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { Home } from '../src/Home';
import { Guide } from '../src/Guide';
import { pageHtml } from '../src/document';

const home = pageHtml(false, renderToString(<Home />), '<script defer src="build/studio.js"></script>');
const guide = pageHtml(true, renderToStaticMarkup(<Guide />), '');
await Promise.all([writeFile('index.html', home), writeFile('panduan.html', guide)]);
