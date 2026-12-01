// Métadonnées des images Wikimedia Commons utilisées dans les fiches (auteur, date, description, licence)
// → src/data/mediaMeta.json, pour légender chaque ressource en fin de fiche (« En images »).
// Source : API de Wikimedia Commons (imageinfo / extmetadata), description en français si elle existe.
// Usage : node scripts/fetch-media-meta.mjs   (ne récupère que les fichiers absents du JSON)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { PLACES } from '../src/data/places.js';

const OUT = new URL('../src/data/mediaMeta.json', import.meta.url);
const meta = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const fileOf = (src) => { const m = String(src || '').match(/upload\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/); return m ? decodeURIComponent(m[1]) : null; };
const files = new Set();
for (const p of PLACES.filter((x) => x.available)) {
  [p.hero, ...(p.photos || []), ...(p.archives || []), p.lighthouse?.plan].forEach((x) => { const f = fileOf(x?.src); if (f) files.add(f); });
  (p.sections || []).forEach((s) => { const f = typeof s.image === 'string' && fileOf(s.image); if (f) files.add(f); });
}
const todo = [...files].filter((f) => !meta[f]);
const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < todo.length; i += 40) {
  const batch = todo.slice(i, i + 40);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata&iiextmetadatalanguage=fr&titles=${encodeURIComponent(batch.map((f) => `File:${f}`).join('|'))}`;
  let j = null;
  for (let t = 0; t < 4 && !j; t++) {
    const raw = execFileSync('curl', ['-s', '-m', '40', '-A', 'GuideMeBzh/1.0 (outil interne ; légendes des images)', url], { encoding: 'utf8', maxBuffer: 1 << 26 });
    try { j = JSON.parse(raw); } catch { await sleep(30000 * (t + 1)); }
  }
  const norm = Object.fromEntries((j.query?.normalized || []).map((n) => [n.to, n.from]));
  for (const pg of Object.values(j.query?.pages || {})) {
    const em = pg.imageinfo?.[0]?.extmetadata;
    if (!em) continue;
    const name = (norm[pg.title] || pg.title).replace(/^File:/, '');
    const date = strip(em.DateTimeOriginal?.value);
    meta[name] = {
      auteur: strip(em.Artist?.value).replace(/^Auteur inconnu.*|^Unknown author.*/i, 'Auteur inconnu'),
      date: date.length > 60 ? date.slice(0, 60) : date,
      description: strip(em.ImageDescription?.value).slice(0, 400),
      licence: strip(em.LicenseShortName?.value),
      titre: strip(em.ObjectName?.value),
    };
  }
  console.log(`${Math.min(i + 40, todo.length)}/${todo.length}`);
  await sleep(3000);
}
fs.writeFileSync(OUT, JSON.stringify(meta, null, 1) + '\n');
console.log(`mediaMeta.json : ${Object.keys(meta).length} fichiers`);
