// Lieux de guideme.bzh : une fiche par fichier dans ./places/.
import { HERO_OVERRIDES, DROP_OLD_HERO } from './heroOverrides.js';
import { REGIONS } from './meta.js';
import PUBLISHED from './studioPublished.js';

export * from './meta.js';
import pointeDuRaz from './places/pointe-du-raz.js';
import baieDesTrepasses from './places/baie-des-trepasses.js';
import pointeDuVan from './places/pointe-du-van.js';
import audierne from './places/audierne.js';
import menezDregan from './places/menez-dregan.js';
import pointeDuMillier from './places/pointe-du-millier.js';
import reserveCapSizun from './places/reserve-cap-sizun.js';
import pontCroix from './places/pont-croix.js';
import ileDeSein from './places/ile-de-sein.js';
import locronan from './places/locronan.js';
import douarnenez from './places/douarnenez.js';
import phareEckmuhl from './places/phare-eckmuhl.js';
import concarneau from './places/concarneau.js';
import pontAven from './places/pont-aven.js';
import phareArMen from './places/phare-ar-men.js';
import phareTevennec from './places/phare-tevennec.js';
import phareVieille from './places/phare-vieille.js';
import phareSein from './places/phare-sein.js';
import phareKereon from './places/phare-kereon.js';
import phareJument from './places/phare-jument.js';
import phareCreach from './places/phare-creach.js';
import phareStiff from './places/phare-stiff.js';
import phareFour from './places/phare-four.js';
import pharePierresNoires from './places/phare-pierres-noires.js';
import phareIleVierge from './places/phare-ile-vierge.js';
import phareSaintMathieu from './places/phare-saint-mathieu.js';
import pharePetitMinou from './places/phare-petit-minou.js';
import phareTrezien from './places/phare-trezien.js';
import phareBatz from './places/phare-batz.js';
import pharePortzic from './places/phare-portzic.js';
import pharePenfret from './places/phare-penfret.js';
import phareKermorvan from './places/phare-kermorvan.js';
import pointeDeLaTorche from './places/pointe-de-la-torche.js';
import tronoen from './places/tronoen.js';
import portDuGuilvinec from './places/port-du-guilvinec.js';
import rochersSaintGuenole from './places/rochers-saint-guenole.js';
import chateauPontLAbbe from './places/chateau-pont-l-abbe.js';
import languidou from './places/languidou.js';
import usineAGaletsTreguennec from './places/usine-a-galets-treguennec.js';
import sainteMarine from './places/sainte-marine.js';
import quelarn from './places/quelarn.js';
import ileTristan from './places/ile-tristan.js';
import plomarch from './places/plomarch.js';
import alleeCouverteLesconil from './places/allee-couverte-lesconil.js';
import portMusee from './places/port-musee.js';
import diableDuJuch from './places/diable-du-juch.js';
import quimper from './places/quimper.js';
import cathedraleQuimper from './places/cathedrale-quimper.js';
import locmariaQuimper from './places/locmaria-quimper.js';
import menezHom from './places/menez-hom.js';
import sainteAnneLaPalud from './places/sainte-anne-la-palud.js';
import gorgesDuStangala from './places/gorges-du-stangala.js';
import vireCourt from './places/vire-court.js';
import kerdevot from './places/kerdevot.js';
import quilinen from './places/quilinen.js';



// Lieux annoncés, sans fiche pour l'instant
const SOON = [];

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
function withPublished(p) {
  const raw = PUBLISHED[p.id];
  if (!raw) return p;
  // chemins écrits avec l'ancienne adresse (/Guideme/) : ramenés à l'adresse du site (guideme.bzh → /)
  const o = BASE_URL === '/Guideme/' ? raw : JSON.parse(JSON.stringify(raw).replaceAll('"/Guideme/', `"${BASE_URL}`));
  const q = { ...p, ...o };
  if (o.hero) q.hero = fixSrc(o.hero);
  if (o.photos) q.photos = o.photos.map(fixSrc);
  return q;
}

// Studio (/admin) : en mode aperçu (?preview=1), les brouillons du navigateur remplacent les champs des fiches
function withDrafts(list) {
  if (typeof window === 'undefined' || !/[?&]preview=1/.test(window.location.search)) return list;
  let drafts = {};
  try { drafts = JSON.parse(window.localStorage.getItem('guideme:studio:drafts') || '{}'); } catch { /* ignore */ }
  return list.map((p) => (drafts[p.id] ? { ...p, ...drafts[p.id] } : p));
}

// Nouvelle photo principale ; l'ancienne passe en tête des autres photos
function withHero(p) {
  const o = HERO_OVERRIDES[p.id];
  if (!o || !p.hero) return p;
  const [h, ...prev] = Array.isArray(o) ? o : [o];
  // anciennes couvertures conservées, juste après la nouvelle dans le carrousel
  const kept = [...prev.map((x) => ({ src: x.src, caption: x.alt, credit: x.credit, page: x.page })), ...(DROP_OLD_HERO.has(p.id) ? [] : [{ src: p.hero.src, caption: p.hero.alt, credit: p.hero.credit }])];
  const dropped = DROP_OLD_HERO.has(p.id) ? p.hero.src : null;
  return { ...p, hero: h, coverOrdered: Array.isArray(o) && o.length > 1, photos: [...kept, ...(p.photos || []).filter((x) => x.src !== dropped && !kept.some((k) => k.src === x.src))] };
}


export const PLACES = withDrafts([pointeDuRaz, baieDesTrepasses, pointeDuVan, ileDeSein, audierne, menezDregan, pointeDuMillier, reserveCapSizun, pontCroix, douarnenez, locronan, phareEckmuhl, concarneau, pontAven, phareArMen, phareTevennec, phareVieille, phareSein, phareKereon, phareJument, phareCreach, phareStiff, phareFour, pharePierresNoires, phareIleVierge, phareSaintMathieu, pharePetitMinou, phareTrezien, phareBatz, pharePortzic, pharePenfret, phareKermorvan, pointeDeLaTorche, tronoen, portDuGuilvinec, rochersSaintGuenole, chateauPontLAbbe, languidou, usineAGaletsTreguennec, sainteMarine, quelarn, ileTristan, plomarch, alleeCouverteLesconil, portMusee, diableDuJuch, quimper, cathedraleQuimper, locmariaQuimper, menezHom, sainteAnneLaPalud, gorgesDuStangala, vireCourt, kerdevot, quilinen, ...SOON].map(withHero).map(withPublished)).map((p) =>
  p.available ? { ...p, region: REGION_OF[p.id], readingMinutes: readingMinutes(p) } : p,
);

export const getPlace = (id) => PLACES.find((p) => p.id === id);

// Contrôle : chaque lieu a une sous-région
PLACES.forEach((p) => { if (p.available && !p.region) console.warn('Lieu sans sous-région :', p.id); });
