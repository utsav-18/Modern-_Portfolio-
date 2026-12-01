import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.tmp/portfolio-ssr/entry-server.js';

const index = new URL('../dist/index.html', import.meta.url);
const template = await readFile(index, 'utf8');
const marker = '<!--portfolio-content-->';
if (!template.includes(marker)) throw new Error('Portfolio prerender marker is missing.');
// Let the stylesheet and orbital artwork download ahead of client hydration.
const markup = template.replace('<script type="module" crossorigin', '<script type="module" fetchpriority="low" crossorigin');
await writeFile(index, markup.replace(marker, () => render()));
