// Inventaire des informations manquantes d'une région (par défaut le Cap Sizun)
// Usage : node scripts/audit-fiches.mjs [id-de-région]   → liste par fiche + docs/manques-<région>.md
import fs from 'node:fs';
import { PLACES, REGIONS } from '../src/data/places.js';
import { ADDRESSES } from '../src/data/addresses.js';

const regionId = process.argv[2] || 'cap-sizun';
const region = REGIONS.find((r) => r.id === regionId);
const BASE = JSON.parse(fs.readFileSync(new URL('../src/admin/data/wiki-baseline.json', import.meta.url)));
// distinctions : champ protections, sinon la ligne « Protection » des phares
const protectionsOf = (p) => p.protections || ((t) => { const m = t.match(/(Classé|Inscrit) monument historique \((\d{4})\)/); return m ? [{ type: 'mh', detail: m[2] }] : []; })(p.lighthouse?.protection || '');
const LOCAL = JSON.parse(fs.readFileSync(new URL('../src/data/localPhotos.json', import.meta.url)));
const words = (p) => [p.teaser, ...(p.sections || []).flatMap((s) => [...(s.paragraphs || []), ...(s.anecdotes || []).map((a) => a.text)]), ...(p.timeline || []).map((t) => t.text)].join(' ').split(/\s+/).filter(Boolean).length;
const hasPractical = (p, re) => (p.practical || []).some((x) => re.test(`${x.title} ${x.text}`));
const out = [];
for (const id of region.ids) {
  const p = PLACES.find((x) => x.id === id);
  if (!p) continue;
  const m = []; // [catégorie, manque]
  const a = ADDRESSES[id];
  if (!a) m.push(['Pratique', 'adresse absente']); else if (!a.cp) m.push(['Pratique', 'adresse sans code postal']);
  if (!p.access) m.push(['Pratique', 'accessibilité (PMR, sentier, toilettes) non renseignée']);
  const sea = p.access?.level === 'non'; // phare en mer : ni horaires, ni tarif, ni parking
  if (!sea && !hasPractical(p, /horaire|ouvert|ouverture|toute l'année|accès libre|visite/i)) m.push(['Pratique', "horaires / ouverture (ou « accès libre toute l'année »)"]);
  if (!hasPractical(p, /parking|stationnement|navette|se garer/i) && !/phare-(vieille|tevennec|ar-men)/.test(id)) m.push(['Pratique', 'parking / stationnement']);
  if (!sea && !hasPractical(p, /gratuit|payant|tarif|€|prix/i)) m.push(['Pratique', 'gratuit ou payant (tarifs)']);
  if (!hasPractical(p, /toilette|wc|sanitaire/i) && !/phare-(vieille|tevennec|ar-men)/.test(id)) m.push(['Pratique', 'toilettes']);
  protectionsOf(p).forEach((x) => { if (!/\d{4}/.test(String(x.detail || ''))) m.push(['Distinctions', `date de la distinction « ${x.type} » inconnue`]); });
  if (!(p.records || []).length) m.push(['Contenu', 'aucune médaille (normal si rien d\'exceptionnel à l\'échelle France/Europe/monde)']);
  if (!(p.timeline || []).length) m.push(['Contenu', 'aucun repère chronologique']);
  else if (p.timeline.length < 4) m.push(['Contenu', `seulement ${p.timeline.length} repère(s) chronologique(s)`]);
  const anec = (p.sections || []).flatMap((s) => s.anecdotes || []).length;
  if (anec < 3) m.push(['Contenu', `seulement ${anec} anecdote(s)`]);
  if (!p.funFact) m.push(['Contenu', '« Le saviez-vous ? » absent']);
  if ((p.facts || []).length < 2) m.push(['Contenu', 'moins de 2 chiffres clés']);
  const w = words(p); if (w < 800) m.push(['Contenu', `texte court : ${w} mots (cible SEO : 800)`]);
  const ph = (p.photos?.length || 0) + (p.hero ? 1 : 0);
  if (ph < 5) m.push(['Photos', `seulement ${ph} photo(s)`]);
  if (!(p.archives || []).length) m.push(['Photos', 'aucune image d\'archive (carte postale, gravure…)']);
  if (!(BASE.fiches?.[id] || []).some((t) => BASE.articles?.[t])) m.push(['Admin', 'référence Wikipédia non récupérée (score d\'enrichissement en attente)']);
  if (!(p.sources || []).some((s) => /wikipedia/.test(s.url || ''))) m.push(['Sources', 'Wikipédia non cité']);
  if ((p.sources || []).filter((s) => !/wikipedia/.test(s.url || '')).length < 3) m.push(['Sources', 'moins de 3 sources hors Wikipédia']);
  const lh = p.lighthouse ? Object.entries(p.lighthouse).filter(([, v]) => /vérifier|non renseign/i.test(String(v))).map(([k]) => k) : [];
  if (lh.length) m.push(['Phare', `champs à vérifier : ${lh.join(', ')}`]);
  out.push({ p, m });
}
const md = [`# Informations manquantes : ${region.label}`, '', `Inventaire automatique (${new Date().toISOString().slice(0, 10)}), ${out.length} fiches.`, ''];
out.forEach(({ p, m }) => { md.push(`## ${p.shortTitle}`); const cats = [...new Set(m.map((x) => x[0]))]; cats.forEach((c) => md.push(`- **${c}** : ${m.filter((x) => x[0] === c).map((x) => x[1]).join(' · ')}`)); md.push(''); });
fs.mkdirSync(new URL('../docs/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL(`../docs/manques-${regionId}.md`, import.meta.url), md.join('\n'));
console.log(md.join('\n'));
