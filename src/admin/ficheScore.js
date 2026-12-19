// Note de qualité d'une fiche, sur 10 (Studio et `npm run fiches:bilan`).
// Deux parts :
//  · Avancement du travail (3,5) : fiche enrichie 1,25 · équilibrée 1,25 · photos validées 1
//    (statuts dans data/ficheStatus.js ; « photos validées » est coché dans le Studio).
//  · Qualité du contenu (6,5) : anecdotes 2,5 (nombre de bonnes, note moyenne des meilleures, conformité aux règles) ·
//    récit 1,25 · accroche 0,5 · légendes 0,5 · photos 0,75 · image ancienne 0,25 · infos pratiques 0,25 · sources 0,5.
// Code couleur : 8,5 et plus vert, de 7 à 8,5 orange, sous 7 rouge.

import { GRANDS_PAYS } from '../data/meta.js';
import { ENRICHED_REGIONS, BALANCED_REGIONS, ENRICHED_EXTRA, BALANCED_EXTRA } from './data/ficheStatus.js';

const words = (s) => (s || '').split(/\s+/).filter(Boolean).length;
const sentences = (s) => (s || '').split(/[.!?…»](\s|$)/).filter((x) => x && x.trim().length > 3).length;
const clamp = (x) => Math.max(0, Math.min(1, x));
const regionOf = (id) => GRANDS_PAYS.flatMap((g) => g.pays).find((r) => r.ids.includes(id))?.id;

export function ficheStatus(p) {
  const r = regionOf(p.id);
  return {
    enriched: ENRICHED_REGIONS.includes(r) || ENRICHED_EXTRA.includes(p.id),
    balanced: BALANCED_REGIONS.includes(r) || BALANCED_EXTRA.includes(p.id),
    photosOk: !!p.photosOk,
  };
}

export function ficheScore(p) {
  const st = ficheStatus(p);
  const secs = p.sections || [];
  const recit = words(secs.flatMap((s) => s.paragraphs || []).join(' '));
  const an = secs.flatMap((s) => s.anecdotes || []);
  const notes = an.map((a) => a.note ?? 6);
  const good = notes.filter((n) => n >= 6).length;
  const best = [...notes].sort((a, b) => b - a).slice(0, 10);
  const avg = best.length ? best.reduce((s, n) => s + n, 0) / best.length : 0;
  const legends = p.legends || [];
  const photos = (p.photos || []).length;
  const src = p.sources || [];
  const srcOther = src.some((s) => !/wikip/i.test(s.label || ''));
  const teaser = p.teaser || '';
  const tutoie = /(^|[^\p{L}])(tu|t'|t’|ton|ta|tes|toi)(?=[^\p{L}]|$)/iu.test(teaser);
  const parts = [
    ['Fiche enrichie', st.enriched ? 1.25 : 0, 1.25, st.enriched ? 'livres et recherche de la zone passés' : 'enrichissement de la zone pas encore fait'],
    ['Fiche équilibrée', st.balanced ? 1.25 : 0, 1.25, st.balanced ? 'anecdotes, légendes et récit équilibrés' : 'équilibrage pas encore fait'],
    ['Photos validées', st.photosOk ? 1 : 0, 1, st.photosOk ? 'cochées dans le Studio' : 'à valider dans le Studio (bloc Photos)'],
    ['Bonnes anecdotes', clamp(good / 6), 1, `${good} notées 6 ou plus (6 suffisent)`],
    ['Force des anecdotes', clamp((avg - 6) / 3), 1, best.length ? `note moyenne des ${best.length} meilleures : ${avg.toFixed(1).replace('.', ',')} (viser 9)` : 'aucune anecdote'],
    ['Anecdotes conformes', an.length && good === an.length && an.length <= 15 ? 0.5 : 0, 0.5, `${an.length - good} sous 6, ${an.length} au total (15 au plus)`],
    ['Récit', recit >= 600 ? 1.25 : recit >= 400 ? 0.75 : recit >= 200 ? 0.25 : 0, 1.25, `${recit} mots (viser 600 à 900)`],
    ['Accroche', (teaser ? 0.2 : 0) + (tutoie ? 0.15 : 0) + (sentences(teaser) >= 2 && sentences(teaser) <= 4 ? 0.15 : 0), 0.5, teaser ? `${tutoie ? 'tutoie' : 'ne tutoie pas'}, ${sentences(teaser)} phrase(s) (2 à 3)` : 'pas d\'accroche'],
    ['Légendes', legends.length > 5 ? 0.25 : legends.every((l) => l.truth || l.shared) ? 0.5 : 0.25, 0.5, legends.length ? `${legends.length} (5 au plus), ${legends.filter((l) => !l.truth && !l.shared).length} sans « ce qu'on en sait »` : 'pas de légende (pas obligatoire)'],
    ['Photos', photos >= 6 ? 0.75 : photos >= 3 ? 0.4 : 0, 0.75, `${photos} (viser 6)`],
    ['Image ancienne', (p.archives || []).length ? 0.25 : 0, 0.25, `${(p.archives || []).length} archive(s)`],
    ['Infos pratiques', (p.practical || []).length ? 0.25 : 0, 0.25, `${(p.practical || []).length} rubrique(s)`],
    ['Sources', (src.length >= 5 ? 0.35 : src.length >= 2 ? 0.15 : 0) + (srcOther ? 0.15 : 0), 0.5, `${src.length} (viser 5, dont des livres ou archives)`],
  ].map(([label, pts, max, detail]) => ({ label, pts: Math.round(pts * 100) / 100, max, detail }));
  const total = Math.round(parts.reduce((s, x) => s + x.pts, 0) * 10) / 10;
  return { total, parts, status: st };
}

// Niveau de la note pour le code couleur
export const scoreLevel = (n) => (n >= 8.5 ? 'ok' : n >= 7 ? 'mid' : 'ko');

export const scoreLabel = (n) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });
