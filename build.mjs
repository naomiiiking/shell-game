import { mkdir, readFile, writeFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const [html, css, catalog, engine, progress, app, image] = await Promise.all([
  read('index.html'), read('style.css'), read('catalog.js'), read('engine.js'), read('progress.js'), read('app.js'),
  readFile(new URL('assets/terminal-hero.jpg', import.meta.url)),
]);

const script = [catalog, engine, progress, app].map(source =>
  source.replace(/^import .* from '\.\/[^']+';\n/gm, '').replace(/^export /gm, ''),
).join('\n').replaceAll('assets/terminal-hero.jpg', `data:image/jpeg;base64,${image.toString('base64')}`);

const standalone = html
  .replace('<html lang="en">', '<html lang="en" data-standalone>')
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${css}</style>`)
  .replace('<script type="module" src="app.js"></script>', () => `<script type="module">\n${script}</script>`);

await mkdir(new URL('dist/', import.meta.url), { recursive: true });
await writeFile(new URL('dist/Shell Quest.html', import.meta.url), standalone);
console.log('Built dist/Shell Quest.html');
