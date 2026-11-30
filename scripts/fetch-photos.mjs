// Photos principales hébergées sur le site (plus rapide, pas de cookie tiers, pas de dépendance à Wikimedia)
// Pour chaque fiche : la photo principale et les 2 photos suivantes de la couverture, si elles viennent de
// Wikimedia Commons. Téléchargées une fois (vignette 1280 px), converties en WebP en 3 tailles :
//   public/photos/c/<nom>.webp (1280) · public/photos/w640/c-<nom>.webp · public/photos/w240/c-<nom>.webp
// La correspondance URL Commons → fichier local est écrite dans src/data/localPhotos.json ; src/lib/img.js
// s'en sert partout (cartes, popovers, fiche). Crédits et licences restent affichés comme avant.
// Usage : node scripts/fetch-photos.mjs   (rejouable : ne retélécharge pas ce qui existe déjà)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { PLACES } from '../src/data/places.js';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const PUB = path.join(ROOT, 'public', 'photos');
const MAP = path.join(ROOT, 'src', 'data', 'localPhotos.json');
const map = fs.existsSync(MAP) ? JSON.parse(fs.readFileSync(MAP, 'utf8')) : {};
['c', 'w640', 'w240'].forEach((d) => fs.mkdirSync(path.join(PUB, d), { recursive: true }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const wanted = new Map();
for (const p of PLACES) {
  [p.hero?.src, ...(p.photos || []).slice(0, 2).map((x) => x.src)].filter((s) => s && /upload\.wikimedia\.org\/.+\/\d+px-/.test(s))
    .forEach((s, i) => wanted.set(s, `${p.id}-${i}`));
}
let done = 0, fail = 0;
for (const [src, base] of wanted) {
  const key = src.replace(/\/\d+px-/, '/1280px-');
  const name = `${base}-${crypto.createHash('md5').update(key).digest('hex').slice(0, 6)}.webp`;
  if (map[key] && fs.existsSync(path.join(PUB, 'c', name))) continue;
  const tmp = path.join(ROOT, 'node_modules', '.cache-photo');
  let ok = false;
  for (let t = 0; t < 4 && !ok; t++) {
    try {
      execFileSync('curl', ['-sfL', '--max-time', '60', '-A', 'GuideMeBot/1.0 (site de guides touristiques)', '-o', tmp, key]);
      ok = fs.statSync(tmp).size > 5000;
    } catch { await sleep(4000 * (t + 1)); }
  }
  if (!ok) { fail++; console.warn('échec :', key); continue; }
  execFileSync('python3', ['-I', '-c', `
from PIL import Image, ImageOps
im = ImageOps.exif_transpose(Image.open(${JSON.stringify(tmp)})).convert('RGB')
for w, out in ((1280, ${JSON.stringify(path.join(PUB, 'c', name))}), (640, ${JSON.stringify(path.join(PUB, 'w640', 'c-' + name))}), (240, ${JSON.stringify(path.join(PUB, 'w240', 'c-' + name))})):
    x = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    x.save(out, 'WEBP', quality=78, method=6)
`]);
  map[key] = name; done++;
  fs.writeFileSync(MAP, JSON.stringify(map, null, 1) + '\n');
  await sleep(1500); // politesse envers Wikimedia
}
fs.rmSync(path.join(ROOT, 'node_modules', '.cache-photo'), { force: true });
console.log(`photos : ${done} ajoutées, ${fail} échecs, ${Object.keys(map).length} au total`);
