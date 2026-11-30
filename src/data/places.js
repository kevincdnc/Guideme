// Lieux de guideme.bzh : une fiche par fichier dans ./places/.
import { HERO_OVERRIDES, DROP_OLD_HERO } from './heroOverrides.js';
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

export const FINISTERE_BOUNDS = [
  [-5.2, 47.68], // sud-ouest (Sein, Glénan)
  [-3.38, 48.78], // nord-est (Morlaix, Locquirec)
];

// Catégories (puces de navigation au-dessus des lieux)
export const TAGS = [
  { id: 'nature', type: 'nature', label: 'Site naturel', icon: 'tNature' },
  { id: 'prehistoire', type: 'prehistoire', label: 'Préhistoire', icon: 'tPrehistoire' },
  { id: 'phare', type: 'phare', label: 'Phare', icon: 'tPhare' },
  { id: 'histoire', type: 'histoire', label: 'Patrimoine', icon: 'tPatrimoine' },
  { id: 'legende', type: 'legende', label: 'Légendaire', icon: 'tLegende' }, // sélection des spots les plus extraordinaires (records, histoires hors normes)
  { id: 'plage', type: 'plage', label: 'Plage', icon: 'tPlage' },
  { id: 'port', type: 'port', label: 'Port', icon: 'tPort' },
];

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

// Territoires : deux grands pays historiques (Léon au nord, Cornouaille au sud), chacun découpé en pays
// traditionnels (découpage d'après la carte « Bretagne, pays traditionnels », Geobreizh 2020).
// Un pays sans fiche (ids vide) est prêt mais n'est affiché nulle part. flag : drapeau dans
// public/territoires/<id>.svg (false = pas encore dessiné : on affiche celui du grand pays).
// color : couleur principale du drapeau, pour la zone sur la carte (public/territoires/zones.json).
export const GRANDS_PAYS = [
  { id: 'leon', label: 'Léon', color: '#FFE003', flag: true, pays: [
    { id: 'bas-leon', label: 'Bas Léon', color: '#e0b400', flag: false, ids: ['phare-pierres-noires', 'phare-saint-mathieu', 'phare-kermorvan', 'phare-trezien', 'phare-four', 'phare-petit-minou', 'phare-portzic'] },
    { id: 'ouessant', label: 'Ouessant', color: '#e0b400', flag: false, ids: ['phare-creach', 'phare-stiff', 'phare-jument', 'phare-kereon'] },
    { id: 'pays-pagan', label: 'Pays Pagan', color: '#e0b400', flag: false, ids: ['phare-ile-vierge'] },
    { id: 'haut-leon', label: 'Haut Léon', color: '#e0b400', flag: false, ids: ['phare-batz'] },
  ] },
  // Drapeaux des pays de Cornouaille : format presque carré (sq), coins arrondis compris dans le dessin
  { id: 'cornouaille', label: 'Cornouaille', color: '#2D5FF2', flag: true, pays: [
    { id: 'cap-sizun', label: 'Cap Sizun', color: '#0173BC', flag: true, sq: true, ids: ['pointe-du-raz', 'phare-vieille', 'baie-des-trepasses', 'pointe-du-van', 'phare-tevennec', 'audierne', 'menez-dregan', 'pointe-du-millier', 'reserve-cap-sizun', 'pont-croix', 'ile-de-sein', 'phare-sein', 'phare-ar-men'] },
    { id: 'pays-bigouden', label: 'Pays Bigouden', color: '#E20612', flag: true, sq: true, ids: ['phare-eckmuhl'] },
    { id: 'penn-sardin', label: 'Penn Sardin', color: '#F2B705', flag: true, sq: true, ids: ['douarnenez'] },
    { id: 'porzay', label: 'Porzay', color: '#006AB3', flag: false, ids: ['locronan'] },
    { id: 'aven', label: 'Aven', color: '#F39200', flag: true, sq: true, ids: ['concarneau', 'phare-penfret', 'pont-aven'] },
    { id: 'glazik', label: 'Glazik', color: '#0068B4', flag: true, sq: true, ids: [] },
    { id: 'crozon', label: 'Presqu\'île de Crozon', color: '#2E9B3E', flag: true, sq: true, ids: [] },
  ] },
];
GRANDS_PAYS.forEach((g) => { g.ids = g.pays.flatMap((p) => p.ids); g.pays.forEach((p) => { p.parent = g.id; }); });
export const grandPaysOf = (r) => GRANDS_PAYS.find((g) => g.id === r?.parent);
// Liste à plat des pays traditionnels (fiche, compte, studio)
export const REGIONS = GRANDS_PAYS.flatMap((g) => g.pays);
export const regionOf = (id) => REGIONS.find((r) => r.ids.includes(id));
const REGION_OF = Object.fromEntries(REGIONS.flatMap((r) => r.ids.map((id) => [id, r.id])));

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

// Ordre « exceptionnel → moins exceptionnel » (classement éditorial de la liste des 100, à affiner)
export const RANK = ['pointe-du-raz', 'phare-ile-vierge', 'phare-ar-men', 'phare-jument', 'phare-vieille', 'locronan', 'phare-creach',
  'phare-tevennec', 'phare-eckmuhl', 'phare-kereon', 'concarneau', 'phare-saint-mathieu', 'menez-dregan', 'phare-petit-minou', 'ile-de-sein',
  'pointe-du-van', 'baie-des-trepasses', 'pont-aven', 'phare-kermorvan', 'phare-stiff', 'phare-penfret', 'phare-sein', 'douarnenez',
  'audierne', 'phare-four', 'phare-pierres-noires', 'phare-batz', 'phare-trezien', 'phare-portzic', 'pointe-du-millier'];

export const PLACES = withDrafts([pointeDuRaz, baieDesTrepasses, pointeDuVan, ileDeSein, audierne, menezDregan, pointeDuMillier, reserveCapSizun, pontCroix, douarnenez, locronan, phareEckmuhl, concarneau, pontAven, phareArMen, phareTevennec, phareVieille, phareSein, phareKereon, phareJument, phareCreach, phareStiff, phareFour, pharePierresNoires, phareIleVierge, phareSaintMathieu, pharePetitMinou, phareTrezien, phareBatz, pharePortzic, pharePenfret, phareKermorvan, ...SOON].map(withHero)).map((p) =>
  p.available ? { ...p, region: REGION_OF[p.id], readingMinutes: readingMinutes(p) } : p,
);

export const getPlace = (id) => PLACES.find((p) => p.id === id);

// Contrôle : chaque lieu a une sous-région
PLACES.forEach((p) => { if (p.available && !p.region) console.warn('Lieu sans sous-région :', p.id); });
