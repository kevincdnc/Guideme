// Documents de terrain lus pour enrichir le guide (Studio › Enrichissement).
// Les scans restent privés (hors du dépôt, qui est public) : ici, seulement la notice, notre résumé
// et, dans <id>.json, les infos reformulées et l'inventaire des images (page, légende imprimée, éditeur).
// Pour ajouter un document : notice ici + fichier <id>.json (infos, photos), puis l'importer dans DATA.
import biet2020 from './biet-2020.json';

export const DOCUMENTS = [
  {
    id: 'biet-2020',
    type: 'Livre',
    title: "Le Finistère d'antan",
    author: 'Marie-Christine Biet',
    publisher: 'HC Éditions (Hervé Chopin), Bordeaux, coll. « Images d\'antan »',
    year: 2020,
    pages: 128,
    isbn: '978-2-35720-966-4',
    scanned: '2026-12-11',
    status: 'Lu',
    missing: 'p. 44-45 absentes du scan',
    iconography: 'Collections privées et Musée de la carte postale de Baud (Cartolis)',
    summary: "Un album de plus de 300 cartes postales anciennes (années 1900-1930) qui fait revivre le Finistère de la Belle Époque, en huit chapitres : la mer et ses ressources, la terre, fabriques et petits métiers, transports, les grandes villes (Brest, Quimper, Concarneau, Morlaix), vie quotidienne, foi et pardons, loisirs et débuts du tourisme. Le texte est court et de vulgarisation, sans notes ni sources détaillées : quelques dates et attributions sont fausses (voir les infos « à vérifier »). Sa vraie valeur, ce sont les images et leurs légendes imprimées (éditeur, numéro, lieu exact).",
    novelty: "Peu de faits neufs sur nos fiches du Cap Sizun, du Pays bigouden et de Penn Sardin (une dizaine), beaucoup de matière pour les lieux à créer (Brest, Plougastel, Morlaix, presqu'île de Crozon, Haut-Léon, Loctudy et Île-Tudy) et pour les thèmes généraux du Finistère. Environ 300 cartes d'époque, dont une cinquantaine illustrent une fiche existante : des pistes pour retrouver un original libre de droits.",
  },
];

export const DATA = { 'biet-2020': biet2020 };

// Pays traditionnel d'une commune sans fiche (pour ranger les lieux à créer). Absent : « Autres pays ».
export const COMMUNE_PAYS = {
  Brest: 'bas-leon', 'Le Conquet': 'bas-leon', Plouzané: 'bas-leon', Plougonvelin: 'bas-leon', Plouarzel: 'bas-leon',
  Ploudalmézeau: 'bas-leon', Lannilis: 'bas-leon', Gouesnou: 'bas-leon', 'Le Relecq-Kerhuon': 'bas-leon', Landerneau: 'bas-leon',
  Lesneven: 'pays-pagan', 'Le Folgoët': 'pays-pagan',
  'Saint-Pol-de-Léon': 'haut-leon', Roscoff: 'haut-leon', Santec: 'haut-leon', Carantec: 'haut-leon', Plouescat: 'haut-leon',
  Sibiril: 'haut-leon', Taulé: 'haut-leon', Landivisiau: 'haut-leon',
  Crozon: 'crozon', 'Camaret-sur-Mer': 'crozon', Landévennec: 'crozon', Roscanvel: 'crozon',
  Loctudy: 'pays-bigouden', 'Île-Tudy': 'pays-bigouden', Plozévet: 'pays-bigouden',
  Quimper: 'glazik', 'Ergué-Gabéric': 'glazik', Coray: 'glazik', Plogonnec: 'glazik', 'Plonévez-Porzay': 'glazik',
  Névez: 'aven', 'Riec-sur-Bélon': 'aven', Bannalec: 'aven', Trégunc: 'aven', Quimperlé: 'aven',
  Huelgoat: 'poher', Brasparts: 'poher', 'Saint-Rivoal': 'poher', 'Saint-Goazec': 'poher', Pleyben: 'poher', 'Carhaix-Plouguer': 'poher',
};
