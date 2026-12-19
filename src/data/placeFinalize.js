// Finition d'une fiche (photos principales remplacées, publications du Studio, brouillons en aperçu,
// sous-région, durée de lecture) : commune à la liste complète (places.js) et au chargement d'une
// seule fiche dans l'app (placeLoader.js).
import { withLocalSrc } from '../lib/localSrc.js';
import { HERO_OVERRIDES, DROP_OLD_HERO } from './heroOverrides.js';
import { REGIONS } from './meta.js';
import PUBLISHED from './studioPublished.js';
import { withFeatured } from './featured.js';
import { withSharedLegends } from './legends.js';

// Durée de lecture à voix haute (~150 mots par minute)
function readingMinutes(place) {
  const text = (place.sections || [])
    .flatMap((s) => [s.title, ...(s.paragraphs || []), ...(s.anecdotes || []).flatMap((a) => [a.title, a.text])])
    .concat(place.film?.summary || [])
    .join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 150));
}

const REGION_OF = Object.fromEntries(REGIONS.flatMap((r) => r.ids.map((id) => [id, r.id])));

// Studio (/admin) : modifications publiées (fichier studioPublished.js, écrit par le bouton « Publier »)
const BASE_URL = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/';
const fixSrc = (x) => (x && typeof x.src === 'string' && /^photos\//.test(x.src) ? { ...x, src: BASE_URL + x.src } : x);
export function withPublished(p) {
  const raw = PUBLISHED[p.id];
  if (!raw) return p;
  // chemins écrits avec l'ancienne adresse (/Guideme/) : ramenés à l'adresse du site (guideme.bzh → /)
  const o = BASE_URL === '/Guideme/' ? raw : JSON.parse(JSON.stringify(raw).replaceAll('"/Guideme/', `"${BASE_URL}`));
  const q = { ...p, ...o };
  if (o.hero) q.hero = fixSrc(o.hero);
  if (o.photos) q.photos = o.photos.map(fixSrc);
  if (o.archives) q.archives = o.archives.map(fixSrc);
  if (o.galleryOrder) q.galleryOrder = o.galleryOrder.map((s) => (/^photos\//.test(s) ? BASE_URL + s : s));
  return q;
}

// Studio (/admin) : en mode aperçu (?preview=1), les brouillons du navigateur remplacent les champs des fiches
export function withDrafts(list) {
  if (typeof window === 'undefined' || !/[?&]preview=1/.test(window.location.search)) return list;
  let drafts = {};
  try { drafts = JSON.parse(window.localStorage.getItem('guideme:studio:drafts') || '{}'); } catch { /* ignore */ }
  return list.map((p) => withLocalSrc(drafts[p.id] ? { ...p, ...drafts[p.id] } : p));
}

// Nouvelle photo principale ; l'ancienne passe en tête des autres photos
export function withHero(p) {
  const o = HERO_OVERRIDES[p.id];
  if (!o || !p.hero) return p;
  const [h, ...prev] = Array.isArray(o) ? o : [o];
  // anciennes couvertures conservées, juste après la nouvelle dans le carrousel
  const kept = [...prev.map((x) => ({ src: x.src, caption: x.alt, credit: x.credit, page: x.page })), ...(DROP_OLD_HERO.has(p.id) ? [] : [{ src: p.hero.src, caption: p.hero.alt, credit: p.hero.credit }])];
  const dropped = DROP_OLD_HERO.has(p.id) ? p.hero.src : null;
  return { ...p, hero: h, coverOrdered: Array.isArray(o) && o.length > 1, photos: [...kept, ...(p.photos || []).filter((x) => x.src !== dropped && !kept.some((k) => k.src === x.src))] };
}


// Fiche prête à afficher
// (légendes communes ajoutées ; la légende et l'anecdote les plus populaires passent en tête de leur liste)
export const finalizePlace = (p) => (p.available ? { ...withFeatured(withSharedLegends(p)), region: REGION_OF[p.id], readingMinutes: readingMinutes(p) } : p);
