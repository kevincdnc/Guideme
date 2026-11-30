// Référence « Wikipédia de base » pour le score d'enrichissement : copie datée du texte des articles
// Wikipédia cités en source par chaque fiche.
//   node scripts/wiki-baseline.mjs            récupère les articles manquants
//   node scripts/wiki-baseline.mjs --refresh  récupère tout à nouveau
// Sortie : src/admin/data/wiki-baseline.json (utilisé par le Studio, pas par le site)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { PLACES } from '../src/data/places.js';

const OUT = new URL('../src/admin/data/wiki-baseline.json', import.meta.url);
const prev = fs.existsSync(OUT) && !process.argv.includes('--refresh') ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { articles: {} };
const UA = 'GuideMeBzh/1.0 (outil interne ; comparaison de contenus)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const titles = [...new Set(PLACES.filter((p) => p.available).flatMap((p) => (p.sources || [])
  .filter((s) => /fr\.wikipedia\.org\/wiki\//.test(s.url || ''))
  .map((s) => decodeURIComponent(s.url.split('/wiki/')[1]).replace(/_/g, ' '))))];

const save = () => {
  prev.fiches = Object.fromEntries(PLACES.filter((p) => p.available).map((p) => [p.id, (p.sources || [])
    .filter((s) => /fr\.wikipedia\.org\/wiki\//.test(s.url || ''))
    .map((s) => decodeURIComponent(s.url.split('/wiki/')[1]).replace(/_/g, ' '))]));
  fs.writeFileSync(OUT, JSON.stringify(prev, null, 1) + '\n');
};
save();
// Repli : page HTML de l'API REST (révision dans l'en-tête ETag), paragraphes et listes sans les notes
function fromHtml(t) {
  for (const base of ['https://fr.wikipedia.org/api/rest_v1/page/html/', 'https://fr.wikipedia.org/wiki/']) {
    const raw = execFileSync('curl', ['-s', '-m', '40', '-A', UA, '-w', '\n%{http_code}', base + encodeURIComponent(t.replace(/ /g, '_'))], { encoding: 'utf8', maxBuffer: 1 << 26 });
    if (raw.slice(raw.lastIndexOf('\n') + 1) !== '200') continue;
    const html = raw.slice(0, raw.lastIndexOf('\n'));
    const rev = (html.match(/"wgRevisionId":(\d+)/) || html.match(/mw:pageId[\s\S]{0,200}?revision\/(\d+)/) || html.match(/oldid=(\d+)/) || [])[1];
    const titre = ((html.match(/<title>([^<]*)<\/title>/) || [])[1] || t).replace(/&#39;/g, "'").replace(/ — Wikipédia$/, '');
    const start = html.indexOf('mw-parser-output'); const part = start > 0 ? html.slice(start) : html;
    const body = part.replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<sup[^>]*class="[^"]*(reference|mw-ref)[^"]*"[\s\S]*?<\/sup>/g, '');
    const blocks = [...body.matchAll(/<(p|li|h[2-4])[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => m[2].replace(/<[^>]+>/g, '').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()).filter((x) => x.length > 1);
    const texte = blocks.join('\n');
    if (texte.length > 200) return { titre, revision: rev ? Number(rev) : undefined, recupere: new Date().toISOString().slice(0, 10), texte, via: 'html' };
  }
  return null;
}
for (const t of titles) {
  if (prev.articles[t]) continue;
  const url = `https://fr.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&prop=extracts|revisions&rvprop=timestamp|ids&explaintext=1&redirects=1&titles=${encodeURIComponent(t)}`;
  for (let tries = 0; tries < 4; tries++) {
    // curl : passe par le proxy de l'environnement (le fetch de Node ne le fait pas)
    const raw = execFileSync('curl', ['-s', '-m', '30', '-A', UA, '-w', '\n%{http_code}', url], { encoding: 'utf8', maxBuffer: 1 << 26 });
    const code = raw.slice(raw.lastIndexOf('\n') + 1);
    if (code === '429') { // API limitée : on se rabat sur le HTML public de l'article (texte des paragraphes)
      const fb = fromHtml(t); if (fb) { prev.articles[t] = fb; console.log('ok (html)', t, `${fb.texte.length} car.`); save(); break; }
      console.log('limite atteinte, pause…', t); await sleep(60000 * (tries + 1)); continue; }
    const j = JSON.parse(raw.slice(0, raw.lastIndexOf('\n')));
    const page = j.query?.pages?.[0];
    if (!page || page.missing) { console.log('introuvable :', t); break; }
    prev.articles[t] = { titre: page.title, revision: page.revisions?.[0]?.revid, dateRevision: page.revisions?.[0]?.timestamp, recupere: new Date().toISOString().slice(0, 10), texte: page.extract || '' };
    console.log('ok', t, `${(page.extract || '').length} car.`);
    save(); // enregistré au fur et à mesure
    break;
  }
  await sleep(3000);
}
// Fiche → articles de référence
prev.fiches = Object.fromEntries(PLACES.filter((p) => p.available).map((p) => [p.id, (p.sources || [])
  .filter((s) => /fr\.wikipedia\.org\/wiki\//.test(s.url || ''))
  .map((s) => decodeURIComponent(s.url.split('/wiki/')[1]).replace(/_/g, ' '))]));
fs.writeFileSync(OUT, JSON.stringify(prev, null, 1) + '\n');
console.log(`${Object.keys(prev.articles).length} articles enregistrés.`);
