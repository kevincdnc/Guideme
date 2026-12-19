import { TAGS } from '../data/placesLight.js';

// Libellés de la liste des pépites selon les filtres (« 12 phares à découvrir », « pépites dans le Léon »…)
// et recherche sans accents.
export const TAG_BY_ID = Object.fromEntries(TAGS.map((t) => [t.id, t]));
// « 30 spots à découvrir », « 18 phares à découvrir »… selon le filtre choisi
const COUNT_WORDS = {
  nature: ['site naturel', 'sites naturels'], phare: ['phare', 'phares'], histoire: ['lieu de patrimoine', 'lieux de patrimoine'],
  legende: ['pépite légendaire', 'pépites légendaires'], plage: ['plage', 'plages'], port: ['port', 'ports'],
  prehistoire: ['site préhistorique', 'sites préhistoriques'], ville: ['ville ou village', 'villes et villages'],
};
// Territoire : « dans le Léon », « en Cornouaille » (on dit « en Cornouaille »)…
const ZONE_IN = {
  leon: 'dans le Léon', cornouaille: 'en Cornouaille', 'bas-leon': 'dans le Bas Léon', ouessant: 'à Ouessant', 'pays-pagan': 'en Pays Pagan',
  'haut-leon': 'dans le Haut Léon', 'cap-sizun': 'dans le Cap Sizun', 'pays-bigouden': 'en Pays Bigouden', 'penn-sardin': 'en Penn Sardin',
  'pays-de-l-aven': "dans le Pays de l'Aven", 'pays-glazik': 'en Pays Glazik', crozon: "dans la presqu'île de Crozon", poher: 'dans le Poher',
};
// Distinction : « 3 Grands Sites de France »
const PROT_WORDS = {
  mh: ['monument historique', 'monuments historiques'], 'grand-site': ['Grand Site de France', 'Grands Sites de France'], 'site-classe': ['site classé', 'sites classés'],
  conservatoire: ['site du Conservatoire du littoral', 'sites du Conservatoire du littoral'], natura2000: ['site Natura 2000', 'sites Natura 2000'],
  pcc: ['Petite Cité de Caractère', 'Petites Cités de Caractère'], pci: ['lieu du patrimoine immatériel', 'lieux du patrimoine immatériel'],
  liberation: ['Compagnon de la Libération', 'Compagnons de la Libération'],
};
// Sous-titre de la liste selon les filtres : « 3 Grands Sites de France », « 12 pépites dans le Léon »…
export function listLabel({ tag, types, prots, zone, n, query }) {
  const many = n > 1;
  const where = zone && ZONE_IN[zone] ? ` ${ZONE_IN[zone]}` : '';
  if (query?.trim() || tag === 'visited' || tag === 'wanted') return countLabel(tag, n, query);
  if (prots.length === 1 && !types.length) { const w = PROT_WORDS[prots[0]] || ['pépite distinguée', 'pépites distinguées']; return `${many ? w[1] : w[0]}${where}`; }
  if (prots.length > 1 && !types.length) return `${many ? 'pépites distinguées' : 'pépite distinguée'}${where}`;
  if (types.length === 1) return `${countLabel(types[0], n)}${where}`;
  if (types.length > 1 || prots.length) return `${many ? 'pépites' : 'pépite'} à découvrir${where}`;
  return `${many ? 'pépites' : 'pépite'}${where}`;
}
// États vides : mêmes phrases partout (recherche, filtres, to-do, visites)
export function emptyText({ tag, query }) {
  if (query?.trim()) return "Rien à l'horizon ! Essaie une autre recherche.";
  if (tag === 'wanted') return "Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir.";
  if (tag === 'visited') return 'Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées.';
  return 'Aucune pépite par ici. Modifie tes filtres pour poursuivre l\'exploration.';
}
// Sujet de phrase pour chaque territoire (« Le Cap Sizun », « La Cornouaille », « Ouessant »…)
export const ZONE_SUBJECT = { leon: 'Le Léon', cornouaille: 'La Cornouaille', 'bas-leon': 'Le Bas Léon', ouessant: 'Ouessant', 'pays-pagan': 'Le Pays Pagan',
  'haut-leon': 'Le Haut Léon', 'cap-sizun': 'Le Cap Sizun', 'pays-bigouden': 'Le Pays Bigouden', 'penn-sardin': 'Le Penn Sardin', 'pays-de-l-aven': "Le Pays de l'Aven", 'pays-glazik': 'Le Pays Glazik', crozon: "La presqu'île de Crozon", poher: 'Le Poher' };
export function countLabel(tag, n, query) {
  const many = n > 1;
  if (query?.trim()) return many ? 'pépites trouvées' : 'pépite trouvée';
  if (tag === 'visited') return many ? 'pépites visitées' : 'pépite visitée';
  if (tag === 'wanted') return many ? 'pépites dans ta to-do list' : 'pépite dans ta to-do list';
  const w = COUNT_WORDS[tag] || ['pépite', 'pépites'];
  return tag ? `${many ? w[1] : w[0]} à découvrir` : (many ? 'pépites' : 'pépite');
}

// Recherche sans accents ni majuscules : nom, commune, catégorie et tags
export const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const searchText = (p) => norm([p.title, p.shortTitle, p.commune, p.category, ...(p.tags || []).map((id) => TAG_BY_ID[id]?.label)].join(' '));

// « du Cap Sizun », « de la Cornouaille », « du Pays de l'Aven », « d'Ouessant » (liens de territoire : guideme.bzh/<id>/)
export function zoneDe(id) {
  const s = ZONE_SUBJECT[id];
  if (!s) return '';
  if (s.startsWith('Le ')) return `du ${s.slice(3)}`;
  if (s.startsWith('La ')) return `de la ${s.slice(3)}`;
  if (s.startsWith("L'")) return `de l'${s.slice(2)}`;
  return /^[AEIOUYÉÈ]/.test(s) ? `d'${s}` : `de ${s}`;
}
export const conquestTitle = (id) => `À la conquête ${zoneDe(id)}`;
