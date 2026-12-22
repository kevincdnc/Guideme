// Maillage interne (SEO) : dans les textes d'une fiche, la première mention d'un lieu qui a sa propre
// fiche devient un lien vers sa page. Utilisé par l'app (liens cliquables) et par le prérendu
// (vraies balises <a> dans le HTML statique). Les nouveaux lieux sont pris en compte
// automatiquement via leur shortTitle ; ajouter ici des variantes d'écriture si besoin.
import { PLACES } from './placesLight.js';

// Autres façons d'écrire le nom d'un lieu dans les textes (sensibles à la casse)
const ALIASES = {
  'baie-des-trepasses': ['baie des Trépassés'],
  'ile-de-sein': ['île de Sein'],
  'menez-dregan': ['Menez-Dregan'],
  'phare-vieille': ['phare de la Vieille', 'la Vieille'],
  'phare-ar-men': ['phare d\'Ar-Men', 'Ar-Men', 'Ar Men'],
  'phare-tevennec': ['phare du Tévennec', 'phare de Tévennec', 'Tévennec'],
  'phare-sein': ['grand phare de Sein', 'phare de Sein'],
  'phare-kereon': ['Kéréon'],
  'phare-jument': ['phare de la Jument'],
  'phare-nividic': ['phare de Nividic', 'Nividic'],
  'phare-eckmuhl': ['Eckmühl'],
  'phare-creach': ['phare du Créac\'h', 'Créac\'h'],
  'phare-ile-vierge': ['phare de l\'île Vierge', 'île Vierge'],
  'phare-pierres-noires': ['Pierres Noires'],
  'phare-petit-minou': ['Petit Minou'],
};

// Mentions à ne pas lier : « baie d'Audierne » n'est pas la ville d'Audierne
const NOT_AFTER = /(baies?|pays|caps?|golfes?|anses?) (de |d'|d’|du )$/i;

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let TERMS = null;
function terms() {
  if (TERMS) return TERMS;
  const list = [];
  PLACES.filter((p) => p.available).forEach((p) => {
    // nom court : première lettre insensible à la casse (« Pointe du Raz » / « pointe du Raz »)
    const t = p.shortTitle;
    list.push({ id: p.id, re: `[${t[0].toUpperCase()}${t[0].toLowerCase()}]${esc(t.slice(1))}` , len: t.length });
    (ALIASES[p.id] || []).forEach((a) => list.push({ id: p.id, re: esc(a), len: a.length }));
  });
  list.sort((a, b) => b.len - a.len);
  TERMS = list.map((x) => ({ ...x, rx: new RegExp(`(?<![\\p{L}\\p{N}'’-])${x.re}(?![\\p{L}\\p{N}-])`, 'gu') }));
  return TERMS;
}

// Découpe un texte en morceaux : { text } ou { text, id } (lien).
// `seen` (Set) : lieux déjà liés plus haut dans la fiche (ignorés, puis complétés).
// `only` (Set, facultatif) : seuls ces lieux peuvent être liés dans ce texte.
export function splitLinks(text, selfId, seen = new Set(), only = null) {
  if (!text) return [{ text: '' }];
  const hits = [];
  terms().forEach((t) => {
    if (t.id === selfId || seen.has(t.id) || (only && !only.has(t.id)) || hits.some((h) => h.id === t.id)) return;
    t.rx.lastIndex = 0;
    let m;
    while ((m = t.rx.exec(text))) {
      const a = m.index, b = a + m[0].length;
      if (NOT_AFTER.test(text.slice(Math.max(0, a - 12), a))) continue;
      if (hits.some((h) => a < h.b && b > h.a)) continue;
      hits.push({ a, b, id: t.id });
      break;
    }
  });
  if (!hits.length) return [{ text }];
  hits.sort((x, y) => x.a - y.a);
  const out = [];
  let i = 0;
  hits.forEach((h) => {
    if (h.a > i) out.push({ text: text.slice(i, h.a) });
    out.push({ text: text.slice(h.a, h.b), id: h.id });
    seen.add(h.id);
    i = h.b;
  });
  if (i < text.length) out.push({ text: text.slice(i) });
  return out;
}

// Textes d'une fiche dans l'ordre de lecture du gabarit
export function textsInOrder(place) {
  const story = (place.sections || []).filter((s) => s.paragraphs?.length);
  const anec = (place.sections || []).filter((s) => s.anecdotes && !s.paragraphs);
  return [
    ...(story[0]?.paragraphs || []),
    ...(place.timeline || []).map((t) => t.text),
    ...anec.flatMap((s) => s.anecdotes.map((a) => a.text)),
    ...story.slice(1).filter((s) => !s.fold).flatMap((s) => s.paragraphs),
    ...(place.records || []).map((r) => r.more),
    ...story.slice(1).filter((s) => s.fold).flatMap((s) => s.paragraphs),
    place.funFact?.text,
  ].filter(Boolean);
}

// Plan des liens d'une fiche : texte -> lieux à y lier (chaque lieu une seule fois, à sa 1re mention)
export function planLinks(place) {
  const seen = new Set();
  const plan = new Map();
  textsInOrder(place).forEach((t) => {
    const ids = splitLinks(t, place.id, seen).filter((x) => x.id).map((x) => x.id);
    if (ids.length) plan.set(t, new Set([...(plan.get(t) || []), ...ids]));
  });
  return { plan, ids: [...seen] };
}

// Lieux les plus proches (bloc « À voir autour » de la fiche et du prérendu)
export const km = ([a, b], [c, d]) => {
  const R = 6371, r = Math.PI / 180;
  const x = Math.sin(((d - b) * r) / 2) ** 2 + Math.cos(b * r) * Math.cos(d * r) * Math.sin(((c - a) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};
export function nearbyPlaces(place, n = 4) {
  return PLACES.filter((p) => p.available && p.id !== place.id)
    .map((p) => ({ place: p, km: km(place.coords, p.coords) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}
