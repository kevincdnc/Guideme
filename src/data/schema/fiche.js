// Schéma des données structurées des fiches GuideMe (v1).
// But : pouvoir trier, filtrer et comparer les lieux entre eux (en priorité les phares), sans toucher
// au texte éditorial (accroche, histoire, anecdotes), qui reste libre.
//
// Principe : on ne structure que ce qu'on veut trier, filtrer, comparer ou réutiliser.
// Ce fichier ne dépend de rien et n'est pas encore utilisé par l'affichage (étape 1).

export const SCHEMA_VERSION = 1;

// ---------------------------------------------------------------------------------------------
// États d'un champ. Une valeur absente fausserait les classements : on distingue toujours
// « pas encore cherché », « cherché mais inconnu » et « ne s'applique pas ».
// ---------------------------------------------------------------------------------------------
export const ETATS = {
  renseigne: 'renseigné',
  'non-renseigne': 'non renseigné (pas encore cherché)',
  inconnu: 'inconnu (cherché, introuvable ou indéterminé)',
  'sans-objet': 'sans objet (ne s\'applique pas à ce lieu)',
};

// Une cellule de donnée :
//   { v: <valeur> }                                  valeur renseignée
//   { v, approx: true }                              valeur approchée (« environ », « près de »)
//   { v, precision: 'jour'|'mois'|'annee'|'siecle' } précision d'une date
//   { v, src: 'S2', note: '…' }                      source précise du champ (id d'une source de la fiche)
//   { etat: 'non-renseigne' | 'inconnu' | 'sans-objet', note? }
// Les dates sont des chaînes ISO tronquées à leur précision : '1902', '1872-05', '1872-05-01'.

// ---------------------------------------------------------------------------------------------
// Types de sources. Une source n'est plus forcément un lien web : livre, archive consultée,
// relevé de terrain (panneau, plaque, photo), entretien.
// ---------------------------------------------------------------------------------------------
export const SOURCE_TYPES = {
  web: { label: 'Page web', champs: ['url', 'editeur', 'titre', 'date'], requis: ['url'] },
  livre: { label: 'Livre ou article', champs: ['auteur', 'titre', 'editeur', 'annee', 'page', 'isbn'], requis: ['titre'] },
  archive: { label: 'Archive', champs: ['fonds', 'cote', 'lieu', 'titre', 'date'], requis: ['lieu'] },
  terrain: { label: 'Relevé de terrain', champs: ['lieu', 'date', 'releve', 'auteur', 'justificatif'], requis: ['lieu', 'date'] },
  entretien: { label: 'Entretien', champs: ['personne', 'role', 'date', 'accord'], requis: ['personne', 'date'] },
};
// justificatif : chemin d'une photo dans sources-terrain/ (non publié sur le site).

// ---------------------------------------------------------------------------------------------
// Socle commun : les mêmes champs pour toutes les fiches, surtout utiles aux filtres.
// ---------------------------------------------------------------------------------------------
export const TYPES_LIEU = ['phare', 'pointe', 'ile', 'plage', 'port', 'ville', 'village', 'prehistoire', 'patrimoine', 'site-naturel'];

export const SOCLE = [
  { key: 'type', label: 'Type de lieu', kind: 'enum', values: TYPES_LIEU, requis: true },
  { key: 'commune', label: 'Commune', kind: 'text', requis: true },
  { key: 'pays', label: 'Pays traditionnel', kind: 'ref', ref: 'regions' },
  { key: 'acces', label: 'Accès', kind: 'enum', values: ['libre', 'payant', 'exterieurs', 'interdit'] },
  { key: 'visite', label: 'Visite de l\'intérieur', kind: 'enum', values: ['toute-annee', 'saison', 'evenement', 'non'] },
  { key: 'pmr', label: 'Accessible en fauteuil', kind: 'enum', values: ['oui', 'partiel', 'non'] },
  { key: 'protections', label: 'Protections et labels', kind: 'list', item: { type: ['mh-classe', 'mh-inscrit', 'site-classe', 'grand-site', 'conservatoire', 'pci'], annee: 'year' } },
];

// ---------------------------------------------------------------------------------------------
// Phares : la fiche technique typée, pour trier et comparer.
// unit : unité de stockage (l'affichage peut convertir, ex. milles → km).
// ---------------------------------------------------------------------------------------------
export const PHARE = [
  { key: 'premierFeu', label: 'Premier feu sur le site', kind: 'date', note: 'Feu, lanterne ou phare antérieur à la tour actuelle ; sinon identique à l\'allumage' },
  { key: 'allumage', label: 'Allumage de la tour actuelle', kind: 'date', requis: true },
  { key: 'constructionDebut', label: 'Début de la construction', kind: 'date' },
  { key: 'constructionFin', label: 'Fin de la construction', kind: 'date' },
  { key: 'hauteurTour', label: 'Hauteur de la tour', kind: 'number', unit: 'm' },
  { key: 'hauteurFeu', label: 'Hauteur du feu au-dessus de la mer', kind: 'number', unit: 'm' },
  { key: 'portee', label: 'Portée (feu principal)', kind: 'number', unit: 'milles' },
  { key: 'feuCouleurs', label: 'Couleurs du feu', kind: 'list', values: ['blanc', 'rouge', 'vert'] },
  { key: 'feuRythme', label: 'Rythme du feu', kind: 'enum', values: ['eclats', 'occultations', 'secteurs', 'fixe'] },
  { key: 'feuGroupe', label: 'Nombre d\'éclats ou d\'occultations par période', kind: 'number' },
  { key: 'feuPeriode', label: 'Période du feu', kind: 'number', unit: 's' },
  { key: 'situation', label: 'Situation', kind: 'enum', values: ['en-mer', 'ilot', 'ile', 'cote'] },
  { key: 'finGardiennage', label: 'Fin du gardiennage', kind: 'date' },
  { key: 'marches', label: 'Nombre de marches', kind: 'number' },
  { key: 'protectionMH', label: 'Monument historique', kind: 'enum', values: ['classe', 'inscrit', 'aucune'] },
  { key: 'protectionAnnee', label: 'Année de protection', kind: 'date' },
  { key: 'materiau', label: 'Matériau principal', kind: 'text' },
  { key: 'frequentation', label: 'Fréquentation annuelle', kind: 'number', unit: 'entrées', note: 'Toujours avec l\'année et la source (note : ce que le chiffre compte)' },
  { key: 'frequentationAnnee', label: 'Année du chiffre de fréquentation', kind: 'date' },
];

export const PAR_TYPE = { phare: PHARE };

// ---------------------------------------------------------------------------------------------
// Validation (au build et dans l'outil d'édition) : retourne la liste des erreurs d'une fiche.
// ---------------------------------------------------------------------------------------------
const isDate = (s) => typeof s === 'string' && /^-?\d{1,6}(-\d{2}(-\d{2})?)?$/.test(s);

function checkCell(def, cell, where, sources) {
  const err = [];
  if (cell == null) return [`${where} : champ absent (utiliser { etat: 'non-renseigne' })`];
  if (cell.etat) {
    if (!ETATS[cell.etat]) err.push(`${where} : état inconnu « ${cell.etat} »`);
    if (cell.etat === 'renseigne' || cell.v !== undefined) err.push(`${where} : une valeur ne peut pas avoir d'état particulier`);
    return err;
  }
  const { v } = cell;
  if (v === undefined) return [`${where} : valeur manquante`];
  if (def.kind === 'number' && typeof v !== 'number') err.push(`${where} : nombre attendu`);
  if (def.kind === 'date' && !isDate(v)) err.push(`${where} : date attendue (AAAA, AAAA-MM ou AAAA-MM-JJ)`);
  if (def.kind === 'enum' && !def.values.includes(v)) err.push(`${where} : valeur hors liste « ${v} »`);
  if (def.kind === 'list' && (!Array.isArray(v) || (def.values && v.some((x) => !def.values.includes(x))))) err.push(`${where} : liste invalide`);
  if (cell.src && !sources.some((s) => s.id === cell.src)) err.push(`${where} : source ${cell.src} introuvable`);
  return err;
}

export function validerFiche(f) {
  const err = [];
  const sources = f.sources || [];
  sources.forEach((s, i) => {
    const t = SOURCE_TYPES[s.type];
    if (!t) { err.push(`sources[${i}] : type inconnu « ${s.type} »`); return; }
    t.requis.forEach((k) => { if (!s[k]) err.push(`sources[${i}] (${s.type}) : « ${k} » manquant`); });
  });
  SOCLE.forEach((d) => err.push(...checkCell(d, f.socle?.[d.key], `socle.${d.key}`, sources)));
  const type = f.socle?.type?.v;
  (PAR_TYPE[type] || []).forEach((d) => err.push(...checkCell(d, f[type]?.[d.key], `${type}.${d.key}`, sources)));
  return err;
}

// Complétude : part des champs renseignés (les « sans objet » comptent comme remplis)
export function completude(f) {
  const type = f.socle?.type?.v;
  const cells = [...SOCLE.map((d) => f.socle?.[d.key]), ...(PAR_TYPE[type] || []).map((d) => f[type]?.[d.key])];
  const ok = cells.filter((c) => c && (c.v !== undefined || c.etat === 'sans-objet')).length;
  return { ok, total: cells.length, manquants: cells.length - ok };
}
