// Index léger des lieux → src/data/placesIndex.json
// L'accueil (liste, filtres, carte, popovers) n'a besoin que d'un résumé de chaque fiche ; le contenu complet
// (récit, photos, sources, repères…) est chargé seulement à l'ouverture d'une fiche (src/data/places.js).
// Lancé automatiquement avant `npm run dev` et `npm run build`.
import fs from 'node:fs';
import { PLACES } from '../src/data/places.js';

const HEAVY = ['sections', 'photos', 'sources', 'archives', 'timeline', 'practical', 'funFact', 'access', 'videos', 'film', 'plans', 'plan'];
const light = PLACES.map((p) => {
  const o = {};
  for (const [k, v] of Object.entries(p)) if (!HEAVY.includes(k)) o[k] = v;
  // médailles : seuls le niveau et le titre servent hors de la fiche (compteur, popover)
  if (p.records) o.records = p.records.map((r) => ({ medal: r.medal, title: r.title }));
  return o;
});
// Part des informations absentes de Wikipédia (pied de fiche) : même calcul que le Studio (src/admin/enrichment.js),
// fait ici une fois pour toutes, sans envoyer la copie de Wikipédia aux visiteurs
const enrSrc = fs.readFileSync(new URL('../src/admin/enrichment.js', import.meta.url), 'utf8').replace(/^import BASELINE_JSON.*$/m, 'const BASELINE_JSON = {};');
const enr = await import(`data:text/javascript,${encodeURIComponent(enrSrc)}`);
enr.setBaseline(JSON.parse(fs.readFileSync(new URL('../src/admin/data/wiki-baseline.json', import.meta.url), 'utf8')));
const scores = {};
PLACES.forEach((p) => { const e = enr.enrichment(p); if (e.indice != null && e.elements >= 20) scores[p.id] = { part: e.partNouveaux, nouveaux: e.nouveaux, total: e.elements }; });
fs.writeFileSync(new URL('../src/data/enrichScores.json', import.meta.url), JSON.stringify(scores, null, 1) + '\n');
const out = new URL('../src/data/placesIndex.json', import.meta.url);
const json = JSON.stringify(light);
if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== json) fs.writeFileSync(out, json);
console.log(`placesIndex.json : ${light.length} lieux, ${Math.round(json.length / 1024)} Ko`);
