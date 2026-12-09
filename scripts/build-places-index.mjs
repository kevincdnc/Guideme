// Index léger des lieux → src/data/placesIndex.json
// L'accueil (liste, filtres, carte, popovers) n'a besoin que d'un résumé de chaque fiche ; le contenu complet
// (récit, photos, sources, repères…) est chargé seulement à l'ouverture d'une fiche (src/data/places.js).
// Lancé automatiquement avant `npm run dev` et `npm run build`.
import fs from 'node:fs';
import { execSync } from 'node:child_process';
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
// Date de dernière mise à jour de chaque fiche (dernier commit de son fichier), affichée en bas de fiche
const gitDate = (file) => { try { return execSync(`git log -1 --format=%cs -- "${file}"`, { encoding: 'utf8' }).trim() || null; } catch { return null; } };
const updated = {};
PLACES.forEach((p) => { const d = gitDate(`src/data/places/${p.id}.js`); if (d) updated[p.id] = d; });
const upOut = new URL('../src/data/updatedDates.json', import.meta.url);
const upJson = JSON.stringify(updated, null, 1) + '\n';
if (!fs.existsSync(upOut) || fs.readFileSync(upOut, 'utf8') !== upJson) fs.writeFileSync(upOut, upJson);
const out = new URL('../src/data/placesIndex.json', import.meta.url);
const json = JSON.stringify(light);
if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== json) fs.writeFileSync(out, json);
console.log(`placesIndex.json : ${light.length} lieux, ${Math.round(json.length / 1024)} Ko`);
