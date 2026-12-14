// Documents de terrain lus pour enrichir le guide (Studio › Enrichissement).
// Les scans restent privés (hors du dépôt, qui est public) : ici, seulement la notice, notre résumé
// et, dans <id>.json, les infos reformulées et l'inventaire des images (page, légende imprimée, éditeur).
// Pour ajouter un document : notice ici + fichier <id>.json (infos, photos), puis l'importer dans DATA.
import biet2020 from './biet-2020.json';
import ptp2026 from './ptp-2026.json';
import qda2012 from './qda-2012.json';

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
    // Note d'enrichissement (sur 5) : ce que le livre a vraiment apporté à guide.me, mêmes critères pour chaque livre.
    rating: {
      score: 2,
      verdict: "Beau livre d'images, peu de faits neufs pour nos fiches : utile surtout pour créer de nouvelles fiches.",
      criteria: [
        ['Faits neufs pour nos fiches', "Une dizaine sur 122 infos qui concernent nos fiches ; le reste y figurait déjà"],
        ['Publié sur le site', "Aucun ajout direct aux fiches ; quelques idées en réserve"],
        ['Matière pour de nouvelles fiches', "Forte : 157 infos sur des lieux sans fiche (Brest, Plougastel, Morlaix, Crozon, Haut-Léon…)"],
        ['Fiabilité', "Légendes de cartes postales : dates et lieux à recouper, peu de sources citées"],
        ['Images utilisables', "294 cartes anciennes, mais pas le scan : retrouver chaque original libre (Commons, Gallica)"],
      ],
    },
    novelty: "Peu de faits neufs sur nos fiches du Cap Sizun, du Pays bigouden et de Penn Sardin (une dizaine), beaucoup de matière pour les lieux à créer (Brest, Plougastel, Morlaix, presqu'île de Crozon, Haut-Léon, Loctudy et Île-Tudy) et pour les thèmes généraux du Finistère. Environ 300 cartes d'époque, dont une cinquantaine illustrent une fiche existante : des pistes pour retrouver un original libre de droits.",
  },
  {
    id: 'ptp-2026',
    type: 'Livre',
    title: 'Phares en tempête',
    author: 'Jean Guichard (photographies et légendes des tempêtes) et Jean-Christophe Fichou (histoire et documents)',
    publisher: 'Éditions Ouest-France, Rennes',
    year: 2026,
    isbn: '978-2-7373-9297-9',
    scanned: '2026-12-14',
    status: 'Lu',
    missing: 'Scan limité aux pages de texte sur les phares du Finistère (et les Triagoz) ; pages de photos non scannées, connues par leurs légendes',
    iconography: 'Photographies de tempête de Jean Guichard (prises en hélicoptère) ; documents d\'archives (Archives nationales F14 17513, plans aquarellés), photo de François Kollar (chantier de la Jument, vers 1906)',
    summary: "Un beau livre de photographies des phares en mer de Bretagne pris dans les tempêtes (dont la célèbre Jument du 21 décembre 1989 et les tempêtes de l'hiver 2013-2014), accompagné d'une histoire précise de chaque phare par l'historien Jean-Christophe Fichou : décisions de la commission des Phares, chantiers, accostages comptés, coûts, ingénieurs, entrepreneurs et derniers gardiens. Pour le Finistère : la Jument, Nividic, le Créac'h, Kéréon, le Four, Saint-Mathieu, les Pierres-Noires, la Vieille, Ar-Men, Sein, Tévennec et l'Île Vierge. Quelques dates divergent de nos fiches ou se contredisent d'une page à l'autre (voir les points « à vérifier »).",
    rating: {
      score: 4,
      verdict: "Très rentable : histoire sourcée aux archives, presque tout concerne nos fiches de phares.",
      criteria: [
        ['Faits neufs pour nos fiches', "Nombreux : 209 infos sur 220 concernent nos fiches, une bonne part absente"],
        ['Publié sur le site', "33 anecdotes dans 12 fiches, fiche du phare de Nividic en cours ; 2 idées en réserve"],
        ['Matière pour de nouvelles fiches', "Limitée : Nividic, les Triagoz (hors Finistère, laissés de côté)"],
        ['Fiabilité', "Bonne : archives citées (Archives nationales, Phares et Balises) ; 16 chiffres à recouper notés en réserve"],
        ['Images utilisables', "Aucune : photos de Jean Guichard sous droits"],
      ],
    },
    novelty: "Beaucoup de matière neuve et sourcée aux archives sur les chantiers et la vie des gardiens : 33 anecdotes ajoutées directement à 11 fiches de phares et à l'île de Sein, 2 mises en réserve (Ar-Men, pointe du Raz), 16 points à vérifier. Un phare sans fiche très documenté : Nividic (Ouessant), avec son téléphérique au-dessus de la mer. Environ 50 photos de tempête inventoriées par leur légende (droits réservés : à ne pas reprendre).",
  },
  {
    id: 'qda-2012',
    type: 'Livre',
    title: "Quimper d'antan",
    author: 'Marie-Christine Biet (texte), Marc Cobac (iconographie)',
    publisher: 'HC Éditions (Hervé Chopin), Paris, coll. « Images d\'antan »',
    year: 2012,
    pages: 96,
    isbn: '978-2-35720-122-4',
    scanned: '2026-12-14',
    status: 'Lu',
    missing: "Livre complet ; p. 48-49 et 51 rephotographiées à part. Beaucoup de petites légendes de cartes floues ou cachées par la main",
    iconography: 'Près de 300 cartes postales anciennes (Collection Villard, G. Anglaret, Coll. E. H.…), années 1900-1930',
    summary: "La même autrice que « Le Finistère d'antan », cette fois sur Quimper et ses environs, en six parties : le quartier de la cathédrale, la Terre-au-Duc, le long de l'Odet, vers Locmaria, les environs (vallée de l'Odet, Bénodet, Sainte-Marine, Loctudy, Beg-Meil) et le quotidien (faïenceries, petits métiers, pêche, marchés, costumes, fêtes, vie religieuse, loisirs). Chaque carte postale est commentée par un court texte d'histoire locale.",
    novelty: "Beaucoup de petite histoire neuve pour la fiche de Quimper (théâtre né d'un legs, Pétain au 118e, décor de Lemordant, Lion-d'Or, Laënnec, Mont-Frugy, crêpe dentelle) et pour Locmaria (fabrication de la faïence). 10 anecdotes ajoutées directement aux fiches de Quimper et de Locmaria, les autres mises en réserve pour ne pas surcharger la fiche de ville. Le livre contient plusieurs erreurs (dates, noms) : 13 contradictions notées « à vérifier ».",
    rating: {
      score: 3,
      verdict: "Bon pour Quimper et Locmaria, mais un livre de cartes postales : faits à recouper, et peu de chose hors de la ville.",
      criteria: [
        ['Faits neufs pour nos fiches', "157 infos neuves sur 271 (55 déjà sur nos fiches), surtout pour Quimper"],
        ['Publié sur le site', "10 anecdotes dans 2 fiches (Quimper 7, Locmaria 3) ; 24 idées et points à vérifier en réserve"],
        ['Matière pour de nouvelles fiches', "Bonne : Bénodet, Loctudy et Kerazan, Fouesnant et Beg-Meil, Lanniron, théâtre, préfecture, Mont-Frugy"],
        ['Fiabilité', "Moyenne : plusieurs erreurs manifestes (Félix Faure en 1908, train en 1860, Le Nôtre au XVIIIe siècle) ; 13 contradictions notées"],
        ['Images utilisables', "Cartes anciennes du domaine public probable, mais pas le scan : retrouver chaque original libre (Commons, Gallica)"],
      ],
    },
  },
];

export const DATA = { 'biet-2020': biet2020, 'ptp-2026': ptp2026, 'qda-2012': qda2012 };

// Pays traditionnel d'une commune sans fiche (pour ranger les lieux à créer). Absent : « Autres pays ».
export const COMMUNE_PAYS = {
  Brest: 'bas-leon', Ouessant: 'ouessant', Molène: 'ouessant', 'Le Conquet': 'bas-leon', Plouzané: 'bas-leon', Plougonvelin: 'bas-leon', Plouarzel: 'bas-leon',
  Ploudalmézeau: 'bas-leon', Lannilis: 'bas-leon', Gouesnou: 'bas-leon', 'Le Relecq-Kerhuon': 'bas-leon', Landerneau: 'bas-leon',
  Lesneven: 'pays-pagan', 'Le Folgoët': 'pays-pagan',
  'Saint-Pol-de-Léon': 'haut-leon', Roscoff: 'haut-leon', Santec: 'haut-leon', Carantec: 'haut-leon', Plouescat: 'haut-leon',
  Sibiril: 'haut-leon', Taulé: 'haut-leon', Landivisiau: 'haut-leon',
  Crozon: 'crozon', 'Camaret-sur-Mer': 'crozon', Landévennec: 'crozon', Roscanvel: 'crozon',
  Loctudy: 'pays-bigouden', 'Le Guilvinec': 'pays-bigouden', Concarneau: 'aven', 'Île-Tudy': 'pays-bigouden', Plozévet: 'pays-bigouden',
  Quimper: 'glazik', 'Quimper (Ergué-Armel)': 'glazik', Plomelin: 'glazik', 'Ergué-Gabéric': 'glazik', Coray: 'glazik', Plogonnec: 'glazik', 'Plonévez-Porzay': 'glazik',
  Névez: 'aven', 'Riec-sur-Bélon': 'aven', Bannalec: 'aven', Trégunc: 'aven', Quimperlé: 'aven',
  Huelgoat: 'poher', Brasparts: 'poher', 'Saint-Rivoal': 'poher', 'Saint-Goazec': 'poher', Pleyben: 'poher', 'Carhaix-Plouguer': 'poher',
};
