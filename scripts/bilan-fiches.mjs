// Bilan des fiches d'un pays (ou d'une fiche) : ce qui manque pour progresser et ce qui reste à trancher.
// Usage : npm run fiches:bilan -- cap-sizun   |   npm run fiches:bilan -- pointe-du-van   |   (sans argument : tout)
// Sert de base aux rendez-vous avec les collectivités ; le jugement de qualité se fait ensuite à la lecture.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
const index = JSON.parse(fs.readFileSync(path.join(root, 'src/data/placesIndex.json'), 'utf8'));
const all = Array.isArray(index) ? index : Object.values(index);
const ids = all.filter((p) => !arg || p.region === arg || p.id === arg).map((p) => p.id);
if (!ids.length) { console.error(`Aucune fiche pour « ${arg} ». Pays : ${[...new Set(all.map((p) => p.region))].join(', ')}`); process.exit(1); }

const RESERVE = (await import(pathToFileURL(path.join(root, 'src/admin/data/reserve.js')))).default;
const enrichDir = path.join(root, 'src/admin/data/enrich');
const books = fs.readdirSync(enrichDir).filter((f) => f.endsWith('.json'))
  .map((f) => ({ id: f.replace('.json', ''), ...JSON.parse(fs.readFileSync(path.join(enrichDir, f), 'utf8')) }));
const publishedSrc = fs.readFileSync(path.join(root, 'src/data/studioPublished.js'), 'utf8');
const published = JSON.parse(publishedSrc.slice(publishedSrc.indexOf('{'), publishedSrc.lastIndexOf('}') + 1));

const { ficheScore } = await import(pathToFileURL(path.join(root, 'src/admin/ficheScore.js')));
const words = (s) => (s || '').split(/\s+/).filter(Boolean).length;
const score = (i) => i.score ?? i.item?.note ?? Number((i.origin || '').match(/grille (\d+)\/10/)?.[1]);

for (const id of ids) {
  const mod = await import(pathToFileURL(path.join(root, `src/data/places/${id}.js`)));
  const base = Object.values(mod).find((v) => v && typeof v === 'object' && v.id === id);
  const p = { ...base, ...(published[id] || {}) };
  const secs = p.sections || [];
  const recit = secs.flatMap((s) => s.paragraphs || []);
  const an = secs.flatMap((s) => s.anecdotes || []);
  const good = an.filter((a) => (a.note ?? 6) >= 6);
  const weak = an.filter((a) => (a.note ?? 6) < 6);
  const dismissed = new Set(p.reserveDismissed || []);
  const ideas = RESERVE.filter((i) => i.place === id && !dismissed.has(i.id));
  const isRefo = (i) => /^Reformulation proposée/.test(i.title);
  const notes = ideas.filter((i) => i.type === 'note' && !isRefo(i));
  const refos = ideas.filter((i) => i.type === 'note' && isRefo(i));
  const goodIdeas = ideas.filter((i) => i.type === 'anecdote' && score(i) >= 6 && !an.some((a) => a.title === i.item?.title));
  const doubts = books.flatMap((b) => (b.infos || [])
    .filter((x) => (x.statut === 'contredit' || x.flag === 'doute') && (x.dests || []).some((d) => d.kind === 'fiche' && d.id === id))
    .map((x) => ({ ...x, book: b.id })));
  const legends = p.legends || [];
  const photos = (p.photos || []).length, archives = (p.archives || []).length;

  const missing = [];
  if (words(recit.join(' ')) < 500) missing.push(`récit court (${words(recit.join(' '))} mots) : viser 600 à 900 mots en 3 ou 4 parties`);
  if (good.length < 10) missing.push(`${good.length} anecdotes notées 6 ou plus : viser 10${goodIdeas.length ? ` (${goodIdeas.length} candidates en réserve)` : ''}`);
  if (weak.length) missing.push(`${weak.length} anecdotes notées 5 ou moins à réécrire ou sortir`);
  if (an.length > 15) missing.push(`${an.length} anecdotes : plus que 15, à équilibrer avec le récit`);
  if (!legends.length) missing.push('aucune légende');
  if (legends.some((l) => !l.truth)) missing.push(`${legends.filter((l) => !l.truth).length} légende(s) sans « ce qu'on en sait »`);
  if (photos < 6) missing.push(`${photos} photos libres : viser 6 ou plus`);
  if (!archives) missing.push('aucune image ancienne (carte postale, archive)');
  if (!(p.practical || []).length) missing.push('pas d\'infos pratiques');
  if ((p.sources || []).length < 5) missing.push(`${(p.sources || []).length} sources seulement`);

  const q = ficheScore(p);
  console.log(`\n## ${p.title} (${id}) · qualité ${String(q.total).replace('.', ',')}/10\n`);
  console.log(`Récit ${words(recit.join(' '))} mots · anecdotes ${an.length} (dont ${good.length} à 6+) · légendes ${legends.length} · photos ${photos} · archives ${archives} · sources ${(p.sources || []).length}`);
  console.log('\n**Pour progresser**');
  console.log(missing.length ? missing.map((m) => `- ${m}`).join('\n') : '- rien d\'évident : relire pour la qualité');
  console.log(`\n**À trancher** (${notes.length + doubts.length})`);
  notes.forEach((n) => console.log(`- ${n.title.replace(/^À vérifier : /, '')} : ${(n.text ?? n.item?.text ?? '').slice(0, 300)}`));
  doubts.forEach((d) => console.log(`- [${d.book}, p. ${d.page}] ${d.text.slice(0, 220)}${d.note ? ` (${d.note.slice(0, 160)})` : ''}`));
  if (!notes.length && !doubts.length) console.log('- rien');
  if (refos.length) console.log(`\n**Reformulations proposées en réserve** : ${refos.length} (${refos.map((r) => r.title.replace(/^Reformulation proposée : /, '')).join(' · ')})`);
}
