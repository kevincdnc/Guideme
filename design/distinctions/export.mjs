// Exporte les pictogrammes de distinctions (src/components/Protections.jsx) en SVG et PNG.
// Usage : node design/distinctions/export.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { transformSync } from 'esbuild';
const require = createRequire(import.meta.url);
const dir = path.dirname(new URL(import.meta.url).pathname);
const src = fs.readFileSync(path.join(dir, '../../src/components/Protections.jsx'), 'utf8');
const code = transformSync(src, { loader: 'jsx', format: 'esm', jsx: 'automatic' }).code;
const tmp = path.join(dir, '.prot.mjs');
fs.writeFileSync(tmp, code);
const { Logo, PROT_TYPES } = await import(tmp + '?t=' + Date.now());
fs.unlinkSync(tmp);
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { chromium } = require('playwright');
const b = await chromium.launch();
const p = await b.newPage({ deviceScaleFactor: 1 });
for (const [id, t] of Object.entries(PROT_TYPES)) {
  let svg = renderToStaticMarkup(React.createElement(Logo, { type: id })).replace(' aria-hidden="true"', '');
  if (!svg) continue;
  svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" ');
  fs.writeFileSync(path.join(dir, `${id}.svg`), svg + '\n');
  await p.setContent(`<body style="margin:0;background:transparent">${svg.replace('width="24" height="24"', 'width="512" height="512"')}</body>`);
  await p.setViewportSize({ width: 512, height: 512 });
  await p.screenshot({ path: path.join(dir, `${id}.png`), omitBackground: true });
  // mh-classe et mh-inscrit partagent le même pictogramme : renommer en monument-historique
  console.log(id, '—', [t.label, t.sub].filter(Boolean).join(' '));
}
await b.close();
