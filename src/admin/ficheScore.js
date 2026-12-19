// Note de qualité d'une fiche, sur 10, pour un lecteur (Studio et `npm run fiches:bilan`).
// Barème fixe, pour suivre les progrès d'une fiche à l'autre et dans le temps :
//   récit 2 · anecdotes notées 6 ou plus 2 · anecdotes conformes (toutes ≥ 6, 15 au plus) 1 ·
//   légendes avec « ce qu'on en sait » 1 · photos 1,5 · image ancienne 0,5 · infos pratiques 1 · sources 1.
// La note mesure la complétude ; la qualité d'écriture se juge à la relecture.

const words = (s) => (s || '').split(/\s+/).filter(Boolean).length;

export function ficheScore(p) {
  const secs = p.sections || [];
  const recit = words(secs.flatMap((s) => s.paragraphs || []).join(' '));
  const an = secs.flatMap((s) => s.anecdotes || []);
  const good = an.filter((a) => (a.note ?? 6) >= 6).length;
  const legends = p.legends || [];
  const photos = (p.photos || []).length;
  const parts = [
    ['Récit', recit >= 600 ? 2 : recit >= 400 ? 1 : recit >= 200 ? 0.5 : 0, 2, `${recit} mots (viser 600 à 900)`],
    ['Bonnes anecdotes', good >= 6 ? 2 : good >= 3 ? 1 : good >= 1 ? 0.5 : 0, 2, `${good} notées 6 ou plus (6 suffisent, 15 au plus)`],
    ['Anecdotes conformes', an.length && good === an.length && an.length <= 15 ? 1 : 0, 1, `${an.length - good} sous 6, ${an.length} au total (15 au plus)`],
    ['Légendes expliquées', legends.every((l) => l.truth) ? 1 : 0.5, 1, legends.length ? `${legends.filter((l) => !l.truth).length} sans « ce qu'on en sait »` : 'pas de légende'],
    ['Photos', photos >= 6 ? 1.5 : photos >= 3 ? 0.75 : 0, 1.5, `${photos} (viser 6)`],
    ['Image ancienne', (p.archives || []).length ? 0.5 : 0, 0.5, `${(p.archives || []).length} archive(s)`],
    ['Infos pratiques', (p.practical || []).length ? 1 : 0, 1, `${(p.practical || []).length} rubrique(s)`],
    ['Sources', (p.sources || []).length >= 5 ? 1 : (p.sources || []).length >= 2 ? 0.5 : 0, 1, `${(p.sources || []).length} (viser 5)`],
  ].map(([label, pts, max, detail]) => ({ label, pts, max, detail }));
  const total = Math.round(parts.reduce((s, x) => s + x.pts, 0) * 10) / 10;
  return { total, parts };
}

export const scoreLabel = (n) => n.toLocaleString('fr-FR', { maximumFractionDigits: 1 });
