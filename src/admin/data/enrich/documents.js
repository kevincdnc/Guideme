// Documents de terrain lus pour enrichir le guide (Studio › Enrichissement).
// Les scans restent privés (hors du dépôt, qui est public) : ici, seulement la notice, notre résumé
// et, dans <id>.json, les infos reformulées et l'inventaire des images (page, légende imprimée, éditeur).
// Pour ajouter un document : notice ici + fichier <id>.json (infos, photos), puis l'importer dans DATA.
// Couverture : `cover` = URL d'un catalogue (jamais d'image dans le dépôt) ; sans elle, le Studio la cherche par l'ISBN.
import biet2020 from './biet-2020.json';
import ptp2026 from './ptp-2026.json';
import qda2012 from './qda-2012.json';
import dnz2000 from './dnz-2000.json';
import gou2001 from './gou-2001.json';
import hpb2002 from './hpb-2002.json';
import csz2014 from './csz-2014.json';
import mps2003 from './mps-2003.json';
import rds1893 from './rds-1893.json';
import cap2005 from './cap-2005.json';
import lcgBsaf from './lcg-bsaf.json';
import cambry1799 from './cambry-1799.json';
import frem1835 from './frem-1835.json';
import flaubert1847 from './flaubert-1847.json';

import b_ardouin_1895 from './ardouin-1895.json';
import b_blackburn_1880 from './blackburn-1880.json';
import b_jephson_1859 from './jephson-1859.json';
import b_joanne_1881 from './joanne-1881.json';
import b_macquoid_1877 from './macquoid-1877.json';
import b_marteville_1843 from './marteville-1843.json';
import b_palliser_1869 from './palliser-1869.json';
import b_phares_1838 from './phares-1838.json';
import b_souvestre_1836 from './souvestre-1836.json';
import b_souvestre_1845 from './souvestre-1845.json';
import b_carmarthen_1694 from './carmarthen-1694.json';
import b_ducamp_1882 from './ducamp-1882.json';
import b_joanne_1908 from './joanne-1908.json';
import b_laborderie_1888 from './laborderie-1888.json';
import b_lebraz_1902 from './lebraz-1902.json';
import b_legrand_1636 from './legrand-1636.json';
import b_lemen_1876 from './lemen-1876.json';
import b_levot_1864 from './levot-1864.json';
import b_moreau_1857 from './moreau-1857.json';
import b_ogee_1778 from './ogee-1778.json';
import b_sebillot_1904 from './sebillot-1904.json';
import b_abgrall_1904 from './abgrall-1904.json';
import b_hare_1895 from './hare-1895.json';
import b_juncker_1835 from './juncker-1835.json';
import b_saf_1878_1902 from './saf-1878-1902.json';
import b_trollope_1840 from './trollope-1840.json';
import b_saf_1891 from './saf-1891.json';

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
    cover: 'https://multimedia.fnac.com/multimedia/images_produits/grandes110/4/2/2/9782357201224.gif', // affichée depuis le catalogue des médiathèques de Quimper, jamais copiée ici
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
  {
    id: 'dnz-2000',
    type: 'Livre',
    title: 'Douarnenez de 1800 à nos jours',
    author: 'Jean-Michel Le Boulanger (préface de Paul Claval, postface de Michel Mazéas)',
    publisher: 'Presses universitaires de Rennes, coll. « Histoire »',
    year: 2000,
    pages: 511,
    isbn: '978-2-86847-515-2',
    cover: 'https://media.electre-ng.com/images/image-id/d6245a3d9fdefff01c5c981b8eb4c54b644b3c964303bb410197d6aacc8bbaa4.jpg', // affichée depuis le catalogue des médiathèques de Quimper, jamais copiée ici
    url: 'https://books.openedition.org/pur/11283',
    scanned: '2026-12-14',
    status: 'Lu',
    missing: "Livre complet, lu en ligne en accès libre (OpenEdition Books). Pas de numéros de page imprimés : la référence est le chapitre et le paragraphe (§)",
    iconography: 'Cartes et tableaux de l\'auteur ; illustrations « tous droits réservés » (non reprises)',
    summary: "La thèse de géographie historique d'un historien douarneniste sur l'identité de sa ville, de 1800 à 2000 : naissance et âge d'or des conserveries, Douarnenez ville industrielle, grande crise de la sardine, grèves (1905, 1924-1925) et « ville rouge », port de pêche et ses crises (guerre de la bolinche, langoustiers « mauritaniens », Comité de survie de 1993), déclin démographique, puis l'image de la ville chez les écrivains et les peintres et la naissance du Port-Musée. Texte universitaire très documenté (archives, presse, témoins).",
    rating: {
      score: 4,
      verdict: "Une mine pour Douarnenez et ses quartiers : histoire sociale sourcée, des dizaines d'anecdotes prêtes, mais presque tout pour une seule ville.",
      criteria: [
        ['Faits neufs pour nos fiches', "482 infos neuves sur 534 (36 déjà sur nos fiches), surtout pour Douarnenez, le Port-Musée, l'île Tristan et le Plomarc'h"],
        ['Publié sur le site', "Rien encore : 186 idées rédigées en réserve (173 anecdotes, 13 points à vérifier), à trier"],
        ['Matière pour de nouvelles fiches', "Bonne : Tréboul (gare, communaux, station balnéaire), Ploaré, Pouldavid"],
        ['Fiabilité', "Très bonne : thèse universitaire fondée sur les archives ; 16 écarts avec nos fiches notés (grève de 1924, usine Pereire, conserverie de 1853…)"],
        ['Images utilisables', "Aucune : illustrations sous droits"],
      ],
    },
    novelty: "Beaucoup de matière neuve et sourcée sur Douarnenez : la sardine et les conserveurs (Pereire, Chancerelle, Béziers), les grèves de 1905 et 1924-1925 avec leurs personnages, la carrière de l'île Tristan arrêtée en 1938, le grand port refusé en 1927, la guerre de la bolinche (1951-1958), la crise du Port-Musée. 186 idées en réserve, dont des points à vérifier qui contredisent nos fiches. Le livre se lit gratuitement en ligne.",
  },
  {
    id: 'gou-2001',
    type: 'Livre',
    title: 'Goulien, commune bretonne du cap Sizun. Entre XIXe siècle et IIIe millénaire',
    author: 'Christian Pelras',
    publisher: 'Presses universitaires de Rennes, coll. « Mémoire commune »',
    year: 2001,
    pages: 486,
    isbn: '978-2-86847-649-4',
    cover: 'https://media.electre-ng.com/images/image-id/9d30d00d17410ebcc581b81a3a4525d58fe8ec55b35ae297905641b39b2fcd3f.jpg', // affichée depuis le catalogue des médiathèques de Quimper, jamais copiée ici
    url: 'https://books.openedition.org/pur/44283',
    scanned: '2026-12-14',
    status: 'Lu',
    missing: "Livre complet, lu en ligne en accès libre (OpenEdition Books). Pas de numéros de page imprimés : la référence est le chapitre et le paragraphe (§)",
    iconography: 'Cartes, plans et photos de l\'auteur ; illustrations « tous droits réservés » (non reprises)',
    summary: "La thèse d'ethnologie d'un chercheur du Musée de l'Homme installé à Goulien en 1962-1964 (dans le cadre des grandes enquêtes de Plozévet), rééditée avec son enquête de retour en l'an 2000. Première partie (la commune vers 1963) : le pays et les hommes, l'agriculture, le goémon et la pêche, la maison et la vie quotidienne, les traditions, croyances et légendes, la société. Deuxième partie : ce qui a changé en quarante ans (remembrement, fin des petites fermes, éoliennes, langue bretonne, religion, Plogoff 1980).",
    rating: {
      score: 3,
      verdict: "Exceptionnel sur la vie d'autrefois et les croyances du Cap Sizun, mais centré sur une commune qui n'a pas encore de fiche.",
      criteria: [
        ['Faits neufs pour nos fiches', "616 infos neuves sur 623, mais 546 concernent Goulien (sans fiche) ; le reste pour la réserve du Cap Sizun, Audierne, Pont-Croix, la pointe du Raz"],
        ['Publié sur le site', "Rien encore : 47 idées en réserve, dont 2 légendes (la sirène de Michel Goudédranche, l'enterrement fantôme de la route de Pont-Croix)"],
        ['Matière pour de nouvelles fiches', "Très forte : de quoi écrire une fiche Goulien complète (chapelle de Lannourec, pardon et cloche de saint Goulven, moitiés du village), et des pistes pour Cléden, Primelin (saint Tugen), Beuzec"],
        ['Fiabilité', "Très bonne : enquête de terrain d'un ethnologue ; les récits d'habitants sont des témoignages (marqués « tradition » ou « à vérifier »)"],
        ['Images utilisables', "Aucune : illustrations sous droits"],
      ],
    },
    novelty: "Une plongée rare dans le Cap Sizun des années 1960 : lits clos et drustilh, farz et four à pain, louée des domestiques à Pont-Croix, remembrement, goémon, inventaires de 1906, combats d'août 1944, sorciers et guérisseuses, Ankou, feux de la Saint-Jean, puis Plogoff 1980 vu de Goulien. Une contradiction avec nos fiches : Kastell ar Roc'h, camp de l'âge du fer pour Pelras. Le livre se lit gratuitement en ligne.",
  },
  {
    id: 'hpb-2002',
    type: 'Livre',
    title: 'Histoire du Pays bigouden',
    author: 'Serge Duigou et Jean-Michel Le Boulanger (avec Pierre-Jean Berrou, Annick Fleitour, Bernard Tanguy, Françoise Rousseau, Jakez Cornou, Jean-Claude Bodéré ; préface de François Bourgeon, postface de Jean-Pierre Abraham)',
    publisher: 'Éditions Palantines, Plomelin',
    year: 2002,
    pages: 224,
    isbn: '2-911434-23-4',
    cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqX2UcmHIY-Un6raGdDk2VnGpSHtPnPRvRSthn_cpBGQ&s', // adresse en ligne fournie, jamais copiée ici
    scanned: '2026-12-15',
    status: 'Lu',
    missing: "Livre complet photographié (114 doubles pages). Quelques bords de page coupés ou masqués par un doigt (p. 52, 56, 60, 62, 72-73, 93, 161), signalés dans les infos",
    iconography: 'Très illustré : photos anciennes et actuelles, tableaux, cartes postales, documents d\'archives (crédits p. 224, tous droits réservés)',
    summary: "La grande histoire illustrée du Pays bigouden, de la préhistoire (Menez Dregan, la Torche) à l'an 2000, en quatorze chapitres : Moyen Âge et barons du Pont, âge d'or de Penmarc'h au XVIe siècle, Bonnets rouges, XVIIIe siècle et Révolution, industries de la mer (soude, conserveries), voyageurs et peintres, broderie et coiffe, agriculture, pêche et Abris du marin, guerres du XXe siècle et Résistance, puis l'avenir du pays.",
    novelty: "Beaucoup de matière neuve et précise, surtout pour Pont-l'Abbé, Le Guilvinec et la Torche : grèves (brodeuses en 1905, sardinières en 1926, marins en 1927), choléra de 1885, Résistance et fusillés de 1944, entrepreneurs du XIXe siècle. 9 éléments publiés directement dans 5 fiches (6 anecdotes nouvelles, 3 anecdotes complétées), 95 idées et points à vérifier en réserve. 30 écarts avec nos fiches notés « à vérifier » (dates des Abris du marin, grève de 1926, coiffe, Zola à Sainte-Marine…).",
    rating: {
      score: 4,
      verdict: "La référence pour le Pays bigouden : écrite par deux historiens du pays, précise et datée, avec de quoi nourrir toutes nos fiches bigoudènes et en créer de nouvelles.",
      criteria: [
        ['Faits neufs pour nos fiches', "529 infos neuves sur 628 (69 déjà sur nos fiches), dont 213 jugées fortes"],
        ['Publié sur le site', "9 éléments dans 5 fiches : château de Pont-l'Abbé 3, Le Guilvinec 2, la Torche 2, Saint-Guénolé 1, Menez Dregan 1 ; 95 idées en réserve"],
        ['Matière pour de nouvelles fiches', "Très forte : Penmarc'h et Kérity, Loctudy, Lesconil, Plozévet, Île-Tudy, Saint-Urnel, Kerazan"],
        ['Fiabilité', "Très bonne : historiens locaux, faits datés et sourcés ; 30 écarts avec nos fiches notés en réserve"],
        ['Images utilisables', "Aucune : illustrations sous droits"],
      ],
    },
  },
  {
    id: 'csz-2014',
    type: 'Livre',
    title: "Le Cap Sizun, d'Audierne à l'île de Sein",
    author: 'Henri Peuziat',
    publisher: 'Éditions Sutton, Saint-Avertin, coll. « Mémoire en images »',
    year: 2014,
    pages: 128,
    isbn: '978-2-8138-0805-9',
    cover: 'https://media.electre-ng.com/images/image-id/41345158d040bf4fb5bb4de5d43fe4935f24409903888128a8637937e4094dec.jpg', // affichée depuis le catalogue des médiathèques de Quimper, jamais copiée ici
    scanned: '2026-12-15',
    status: 'Lu',
    missing: "Livre complet photographié (68 doubles pages, quelques doublons). Plusieurs titres et numéros de cartes illisibles ou coupés",
    iconography: "Environ 230 cartes postales anciennes et photos commentées : éditeurs ND Phot., LL, ELD, Collection Villard (avant 1930), puis Éditions Jean, Réma, Jack, Gaby (après-guerre). Pas de crédit par carte ; « droits réservés pour les ayants droit non identifiés »",
    summary: "Un parcours en cartes postales anciennes d'Audierne à l'île de Sein : Poulgoazec et les rives du Goyen, le vieil Audierne (port, conserveries, Youtar, mât Fenoux, viviers, sauvetage), portraits et souvenirs (« Paroles de grand-père »), langoustiers et thoniers, Sainte-Évette, Esquibien, Primelin et Saint-Tugen, Plogoff, la pointe du Raz, les phares et l'île de Sein, puis les hôtels, les fêtes et la publicité d'autrefois. Chaque carte a un court commentaire d'un enfant du pays.",
    novelty: "Surtout de la petite histoire d'Audierne (hôtels, usines, viviers, noms de bateaux, banquet du Youtar en 1894) : 1 anecdote publiée directement (Audierne), 49 idées et points à vérifier en réserve. Son vrai intérêt : un inventaire de 188 illustrations, dont une soixantaine de cartes postales suggérées pour illustrer le récit de nos fiches (Audierne, pointe du Raz, Ar-Men, Tévennec, Sein, Pont-Croix).",
    rating: {
      score: 2,
      verdict: "Un beau livre de cartes postales, précieux pour choisir des images anciennes, mais léger en faits neufs hors d'Audierne.",
      criteria: [
        ['Faits neufs pour nos fiches', "168 infos neuves sur 193 (17 déjà sur nos fiches), dont 58 jugées fortes, surtout pour Audierne"],
        ['Publié sur le site', "1 anecdote (Audierne : le banquet qui retarda le train) ; 49 idées en réserve"],
        ['Matière pour de nouvelles fiches', "Moyenne : Sainte-Évette, Esquibien, Primelin et Saint-Tugen, Plogoff, Poulgoazec"],
        ['Fiabilité', "Moyenne : souvenirs et commentaires d'un passionné, peu sourcés ; 8 écarts avec nos fiches notés (Tévennec, Grand Site, mât Fenoux…)"],
        ['Images utilisables', "Pas le scan : retrouver les originaux. Les cartes d'avant 1930 (ND, LL, ELD, Villard) sont probablement libres ; celles d'après-guerre (Jean, Réma, Jack) sont sous droits"],
      ],
    },
  },
  {
    id: 'mps-2003',
    type: 'Livre',
    title: 'Les derniers marins-paysans du cap Sizun',
    author: "Jean Kerloc'h, avec Cécile Trémédet",
    publisher: "Keltia Graphic, Spézet, coll. « La Plume à l'oreille »",
    year: 2003,
    isbn: '2-913953-63-8',
    scanned: '2026-12-15',
    status: 'Lu',
    missing: "Livre complet photographié (43 doubles pages, un doublon, p. 64 blanche). Pages 74 à 76 floues mais lues",
    iconography: "Aucune illustration intérieure",
    summary: "Le témoignage d'un marin-paysan de Cléden-Cap-Sizun, des années 1920 aux années 1960 : la ferme et la mer, les petits ports du Cap (le Vorlen, Brézellec, Pors Loubous), la vie à bord des cotres langoustiers, les lieux de pêche, le matériel, l'appât, les retours de pêche, puis l'inventaire des langoustiers et canots côtiers du Cap avec leur histoire.",
    novelty: "Des souvenirs de première main, datés et nommés, surtout autour du port du Vorlen (pointe du Van) : 6 anecdotes publiées directement (pointe du Van, baie des Trépassés, Tévennec), 28 idées en réserve.",
    rating: {
      score: 3,
      verdict: "Un témoignage vivant et précis sur la pêche à la langouste au Cap Sizun, très riche pour la pointe du Van, plus mince ailleurs.",
      criteria: [
        ['Faits neufs pour nos fiches', "140 infos neuves sur 141, dont 47 jugées fortes, surtout pour la pointe du Van et le Vorlen"],
        ['Publié sur le site', "6 anecdotes (pointe du Van : le Va toujours en 1946, la route du Vorlen, Augustine de Trouguer ; baie des Trépassés : le Bretagne, les araignées de mer ; Tévennec : l'aviateur de 1943) ; 28 idées en réserve"],
        ['Matière pour de nouvelles fiches', "Forte pour un lieu Cléden-Cap-Sizun et ses ports (Vorlen, Brézellec, Pors Loubous)"],
        ['Fiabilité', "Bonne pour les souvenirs datés de l'auteur ; récits rapportés et chiffres (prises, tonnages) à prendre avec prudence"],
        ['Images utilisables', "Aucune : livre sans illustrations"],
      ],
    },
  },
  {
    id: 'rds-1893',
    type: 'Livre',
    title: "Raz de Sein. Petite histoire de l'île de Sein",
    author: 'Lucien Boulain (mort en 1919 : texte dans le domaine public)',
    publisher: 'PyréMonde / Princi Negue, 2007 (réédition du texte de 1893)',
    year: 1893,
    isbn: '2846185042',
    scanned: '2026-12-16',
    status: 'Lu',
    missing: "Livre photographié en 48 doubles pages ; plusieurs pages floues lues à l'image",
    iconography: "Illustrations de la réédition non réutilisables",
    summary: "Monographie de l'île de Sein écrite en 1893 : légendes (Is, Dahut, la messe sous le raz), submersions et « affaissement du sol », construction et ravitaillement d'Ar-Men, sauvetages, vie quotidienne, costume et mentalité des Îliens.",
    novelty: "Un regard de 1893 : la maison trouvée sous le sable en 1868, la révolte contre le phare, la crosse de saint Corentin, le pain cuit sous le goémon. 8 anecdotes publiées sur l'île de Sein, 2 sur Ar-Men, 1 sur les bateaux de pierre (pointe du Millier), 1 légende, la version bretonne d'Is à Douarnenez ; 7 idées en réserve.",
    rating: {
      score: 3,
      verdict: "Un témoin précieux de l'île à la fin du XIXe siècle, à lire avec le recul de son époque.",
      criteria: [
        ['Faits neufs pour nos fiches', "25 infos relevées, dont 15 fortes, surtout pour l'île de Sein et Ar-Men"],
        ['Publié sur le site', "Île de Sein : 8 nouvelles anecdotes, 4 enrichies, 1 légende, 2 dates ; Ar-Men : 2 anecdotes (dont le coût comparé aux autres phares) et 1 complément ; pointe du Millier : les bateaux de pierre ; Douarnenez : version bretonne de la légende d'Is"],
        ['Matière pour de nouvelles fiches', "Faible : tout concerne des lieux déjà en fiche"],
        ['Fiabilité', "Bonne pour ce que l'auteur a vu ; ouï-dire et jugements d'époque attribués à Boulain"],
        ['Images utilisables', "Aucune : celles de la réédition ne sont pas libres"],
      ],
    },
  },
  {
    id: 'cap-2005',
    type: 'Livre',
    title: "Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein",
    author: 'Serge Duigou et Jean-Michel Le Boulanger (avec Pierre-Jean Berrou, Annick Fleitour, Pierre Portais, Sylvie Blottière, Bruno Cariou, Paul Cornec, Noël Le Hénaff, Jean-Yves Monnat, Josick Peuziat, Jean-François Simon, Bernard Tanguy, Bernard Thomas)',
    publisher: 'Éditions Palantines, coll. « Histoire et géographie contemporaine »',
    year: 2005,
    scanned: '2026-12-16',
    status: 'Lu',
    missing: "Pages 14 à 17 et deux des pages 94 à 97 (dossier « La maison rurale ») non photographiées ; quelques légendes en partie illisibles (p. 55, 177, 183, 195)",
    iconography: "231 illustrations inventoriées (légendes seulement), toutes sous droits : crédits p. 238",
    summary: "Histoire complète du Cap Sizun en dix chapitres : territoire et identité, préhistoire, Moyen Âge et prospérité maritime, XVIIe-XVIIIe siècles, XIXe siècle, essor touristique et artistes, île de Sein, drames du XXe siècle, lutte de Plogoff, invention de la pointe du Raz jusqu'au Grand Site.",
    novelty: "Le livre le plus complet sur le Cap : 680 infos, dont 201 fortes ; 123 anecdotes proposées en réserve (île de Sein, Audierne, pointe du Raz, Pont-Croix surtout, mais aussi les phares), 27 reformulations et 25 points à vérifier. Rien n'est publié directement : la sélection se fera à l'équilibrage des fiches.",
    rating: {
      score: 4,
      verdict: "La référence sur le Cap Sizun : sérieux, sourcé, riche en personnages et en faits datés ; il nourrit toutes les fiches du secteur.",
      criteria: [
        ['Faits neufs pour nos fiches', "581 infos nouvelles sur 680, dont 201 jugées fortes"],
        ['Publié sur le site', "Rien pour l'instant : 179 propositions en réserve (123 anecdotes, 4 légendes, 27 reformulations, 25 « À vérifier »), à trier lors de l'équilibrage"],
        ['Matière pour de nouvelles fiches', "Forte : Plogoff (la lutte contre la centrale), Confort-Meilars, Saint-Tugen, Primelin, Esquibien, Plouhinec, Beuzec, Lescoff"],
        ['Fiabilité', "Très bonne : historiens reconnus, dates précises ; 30 écarts avec nos fiches, notés « À vérifier »"],
        ['Images utilisables', "Aucune du livre (sous droits) ; les crédits indiquent où chercher les originaux (Le Droff, Roger-Viollet, collections Le Gall…)"],
      ],
    },
  },
  {
    id: 'lcg-bsaf',
    type: 'Articles',
    title: "Articles sur le Cap Sizun et le Pays bigouden (Bulletin de la Société archéologique du Finistère)",
    author: 'Hyacinthe Le Carguet',
    publisher: 'Bulletin de la Société archéologique du Finistère, Quimper (auteur mort en 1924 : textes dans le domaine public ; bulletins en téléchargement libre)',
    url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1899.html',
    year: '1883-1923',
    scanned: '2026-12-16',
    status: 'Lu',
    missing: "Texte issu de la reconnaissance automatique des bulletins (coquilles) ; 34 articles lus sur environ 45 (laissés de côté : impôts, cadastre, chronique de Saint-Tugen, anthropologie)",
    iconography: "Gravures et plans des bulletins anciens, dans le domaine public (à reprendre depuis les PDF de la SAF si besoin)",
    summary: "L'érudit du Cap Sizun, vice-président de la Société archéologique du Finistère : fouilles de mégalithes (Menez Dregan, Kerollou, Feunteunigou), registres paroissiaux d'Audierne et de Sein, peste de Lescoff, chapelle et cloche de Saint-They, ville d'Is, coiffes et usages bigoudens. Faits d'archives solides ; interprétations de son époque (druides, culte du soleil, étymologies) à prendre avec recul, et rien n'est repris de l'anthropologie raciale de certains articles.",
    novelty: "Faits d'archives neufs (registres de Sein et d'Audierne, rôle du vingtième de 1751, coiffe bigoudène décrite en 1900) et traditions recueillies sur place ; ajoutés aux fiches île de Sein, Audierne, Pont-Croix, Menez Dregan, pointe du Millier, Réserve du Cap Sizun, Pont-l'Abbé, et aux fiches du Raz, du Van et des Trépassés.",
    rating: {
      score: 4,
      verdict: "Une mine de faits d'archives et de traditions du Cap, à lire avec le recul de son époque.",
      criteria: [
        ['Faits neufs pour nos fiches', "Plusieurs dizaines de faits datés tirés des registres et des fouilles"],
        ['Publié sur le site', "Récits complétés, nouvelles anecdotes et légendes sur une dizaine de fiches ; le reste en réserve"],
        ['Matière pour de nouvelles fiches', "Forte : Saint-Tugen, Esquibien, Lescoff, Saint-They, Languivoa"],
        ['Fiabilité', "Bonne pour les archives ; interprétations et étymologies datées, attribuées à Le Carguet"],
        ['Images utilisables', "Gravures des bulletins anciens, libres de droits"],
      ],
    },
  },
  {
    id: 'cambry-1799',
    type: 'Livre',
    title: 'Voyage dans le Finistère, ou État de ce département en 1794 et 1795',
    author: 'Jacques Cambry',
    publisher: 'Paris, an VII (3 tomes) ; réédition annotée par Émile Souvestre, Brest, 1836 (domaine public)',
    year: 1799,
    url: 'https://archive.org/details/voyagedanslefini02camb',
    scanned: '2026-12-16',
    status: 'Lu',
    missing: 'Texte reconnu automatiquement sur archive.org (coquilles) ; seuls les passages sur le Cap Sizun et le Pays bigouden ont été lus',
    summary: "Le plus ancien état des lieux du Finistère, rédigé par le commissaire du département en l'an II : population, cultures, pêche, costumes, monuments, routes, district par district.",
    novelty: "L'état des lieux de 1794 : île de Sein (344 habitants, un seul arbre), Audierne et Pont-Croix au sortir de l'Ancien Régime, le raz et la baie des Trépassés, Penmarc'h ruiné. Cambry est celtomane et parfois méprisant : ses constats de témoin sont repris, ses théories attribuées, ses jugements écartés.",
    rating: {
      score: 4,
      verdict: "Le témoin le plus ancien : irremplaçable pour l'état des lieux de 1794, à lire avec recul.",
      criteria: [
        ['Faits neufs pour nos fiches', 'Constats datés de 1794 sur une dizaine de fiches'],
        ['Publié sur le site', 'Récits et anecdotes complétés ; le reste en réserve'],
        ['Fiabilité', "Bonne pour ce qu'il a vu ; théories druidiques et exagérations attribuées"],
        ['Images utilisables', "Gravures de l'édition de 1836, libres de droits"],
      ],
    },
  },
  {
    id: 'frem-1835',
    type: 'Livre',
    title: 'Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille)',
    author: 'Chevalier de Fréminville',
    publisher: 'Brest, 1835 (domaine public)',
    year: 1835,
    url: 'https://archive.org/details/bub_gb_8k4bAAAAYAAJ',
    scanned: '2026-12-16',
    status: 'Lu',
    missing: 'Texte reconnu automatiquement sur archive.org (très abîmé par endroits)',
    summary: 'Inventaire des monuments anciens de Cornouaille vus vers 1830 : mégalithes, églises, châteaux, avec des textes anciens (dont le chanoine Moreau, vers 1600).',
    novelty: "Des monuments décrits tels qu'ils étaient vers 1830, dont certains disparus depuis (allée couverte de Poulhan, chemin d'Ahès, ruines de Trouguer). Interprétations druidiques dépassées, toujours attribuées.",
    rating: {
      score: 3,
      verdict: 'Un antiquaire précieux pour les monuments disparus, aux interprétations datées.',
      criteria: [
        ['Faits neufs pour nos fiches', 'Descriptions de monuments vers 1830'],
        ['Publié sur le site', "Compléments de récits et d'anecdotes ; le reste en réserve"],
        ['Fiabilité', 'Descriptions fiables ; dates et druides à prendre avec recul'],
        ['Images utilisables', "Planches de l'ouvrage, libres de droits"],
      ],
    },
  },
  {
    id: 'flaubert-1847',
    type: 'Livre',
    title: 'Par les champs et par les grèves (Bretagne)',
    author: 'Gustave Flaubert (voyage de 1847 avec Maxime Du Camp)',
    publisher: 'Texte publié en 1886, domaine public (Wikisource)',
    year: 1847,
    url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne',
    scanned: '2026-12-16',
    status: 'Lu',
    missing: 'Texte complet sur Wikisource',
    summary: "Le voyage à pied de Flaubert et Du Camp en Bretagne en 1847 : Quimper, Pont-l'Abbé, Penmarc'h, Audierne, la pointe du Raz, Douarnenez, Crozon.",
    novelty: "Le regard d'un grand écrivain sur nos lieux en 1847 : citations courtes dans les récits et les anecdotes (pointe du Raz, baie des Trépassés, Audierne, Pont-Croix, Pays bigouden). Pas une source d'histoire.",
    rating: {
      score: 3,
      verdict: 'Des phrases fortes et des choses vues en 1847, à citer avec parcimonie.',
      criteria: [
        ['Faits neufs pour nos fiches', 'Peu de faits, surtout des impressions datées'],
        ['Publié sur le site', 'Citations dans quelques récits et anecdotes'],
        ['Fiabilité', "Témoin direct ; jugements d'écrivain, jamais repris comme faits"],
        ['Images utilisables', 'Aucune'],
      ],
    },
  },
  {
    "id": "ardouin-1895",
    "type": "Livre",
    "title": "Voyage en France, 4e série : Les îles de l'Atlantique, I",
    "author": "Victor-Eugène Ardouin-Dumazet (1852-1940)",
    "publisher": "Paris et Nancy, Berger-Levrault (domaine public)",
    "year": 1895,
    "url": "https://archive.org/details/voyageenfrance04ardouoft",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Pont-Aven et Quimperlé hors du volume.",
    "summary": "Chapitre X (p. 193-214) sur les Glénan et Penfret, chapitre XI (p. 215-225) sur Concarneau, vus en 1894.",
    "novelty": "Seule description détaillée des Glénan habitées au XIXe s. : 37 habitants à Penfret, gardiens faisant l'école, cabane des pêcheurs, cimetière du Loc'h ; usines de Concarneau.",
    "rating": {
      "score": 5,
      "verdict": "La meilleure source pour Penfret et les Glénan.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Penfret, Glénan, Concarneau"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Journaliste précis, chiffres datés"
        ],
        [
          "Images utilisables",
          "Non (pas de gravures dans ce volume)"
        ]
      ]
    }
  },
  {
    "id": "blackburn-1880",
    "type": "Livre",
    "title": "Breton Folk: an artistic tour in Brittany",
    "author": "Henry Blackburn (1830-1897), ill. Randolph Caldecott (1846-1886)",
    "publisher": "Londres, Sampson Low, Marston, Searle & Rivington (domaine public)",
    "year": 1880,
    "url": "https://archive.org/details/cu31924028156440",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Rien sur Penfret ni les Glénan.",
    "summary": "Récit d'un voyage d'artistes en 1879 ; le chapitre IX (p. 123-142) suit Concarneau, Pont-Aven et Quimperlé, avec les croquis de Caldecott.",
    "novelty": "La vie de la colonie de peintres de Pont-Aven vue de l'intérieur (pension Gloanec, modèles payés), et le Concarneau sardinier avant Gauguin.",
    "rating": {
      "score": 4,
      "verdict": "Témoin anglais vivant et illustré, idéal pour Pont-Aven.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Pont-Aven et Concarneau"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage de voyageur, à attribuer"
        ],
        [
          "Images utilisables",
          "Oui : dessins de Caldecott (mort en 1886)"
        ]
      ]
    }
  },
  {
    "id": "jephson-1859",
    "type": "Livre",
    "title": "A Narrative of a Walking Tour in Brittany",
    "author": "Rev. John Mounteney Jephson (1819-1865), photographies de Lovell Reeve",
    "publisher": "Londres, Lovell Reeve (domaine public)",
    "year": 1859,
    "url": "https://archive.org/details/narrativeofwalki00jeph",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Penfret, Glénan, peu sur Concarneau.",
    "summary": "Marche à pied faite en 1858 ; passages sur Quimperlé, Pont-Aven, Rustéphan et les luttes bretonnes.",
    "novelty": "Parmi les plus anciennes photographies stéréoscopiques du pays (dont Sainte-Croix avant 1862), légende de Rustéphan.",
    "rating": {
      "score": 3,
      "verdict": "Ancien et rare, mais peu de faits neufs.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Moyen"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage de voyageur, à attribuer"
        ],
        [
          "Images utilisables",
          "Oui : stéréographies de 1858 (à retrouver dans l'exemplaire)"
        ]
      ]
    }
  },
  {
    "id": "joanne-1881",
    "type": "Livre",
    "title": "Géographie du département du Finistère",
    "author": "Adolphe Joanne (1813-1881)",
    "publisher": "Paris, Hachette (domaine public)",
    "year": 1881,
    "url": "https://archive.org/details/gographiedufinis00joan",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Peu de détails sur Penfret et les Glénan.",
    "summary": "Manuel de géographie avec dictionnaire des communes et gravures.",
    "novelty": "Chiffres de la pêche à Concarneau (650 barques, 3 250 marins), viviers Coste, mégalithes de Trégunc et Pont-Aven, Sainte-Croix avant restauration.",
    "rating": {
      "score": 3,
      "verdict": "Bon recoupement chiffré, gravures utiles.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Moyen"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Ouvrage de référence de l'époque"
        ],
        [
          "Images utilisables",
          "Oui : gravures de Concarneau et Quimperlé (Sainte-Croix avant 1862)"
        ]
      ]
    }
  },
  {
    "id": "macquoid-1877",
    "type": "Livre",
    "title": "Through Brittany",
    "author": "Katharine S. Macquoid (1824-1917), ill. Thomas R. Macquoid (1820-1912)",
    "publisher": "Londres, Chatto & Windus (domaine public)",
    "year": 1877,
    "url": "https://archive.org/details/throughbrittany00macqgoog",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Glénan et Penfret absents.",
    "summary": "Voyage de 1876 dans le Finistère ; chapitres XV et XVII sur Concarneau, Pont-Aven et Quimperlé.",
    "novelty": "Fêtes et pardons (feux de la Saint-Jean, pardon de Pont-Aven), costumes, vie quotidienne à Concarneau et Quimperlé.",
    "rating": {
      "score": 4,
      "verdict": "Riche en scènes de vie, bien écrit.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Pont-Aven, moyen ailleurs"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage de voyageuse, à attribuer"
        ],
        [
          "Images utilisables",
          "Oui : gravures de T. R. Macquoid"
        ]
      ]
    }
  },
  {
    "id": "marteville-1843",
    "type": "Livre",
    "title": "Dictionnaire historique et géographique de la province de Bretagne, nouvelle édition, t. II",
    "author": "Jean Ogée (1728-1789), revu par A. Marteville et P. Varin",
    "publisher": "Rennes, Molliex (domaine public)",
    "year": 1843,
    "url": "https://archive.org/details/bub_gb_HTHRAAAAMAAJ",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Le t. I (Concarneau, Fouesnant, Clohars) n'a pas été trouvé dans une copie lisible ; Penfret absent.",
    "summary": "Grand dictionnaire des paroisses bretonnes ; articles Quimperlé (très long), Pontaven, Nizon, Rosporden, Riec.",
    "novelty": "Histoire détaillée de Quimperlé (Louis d'Espagne 1342, tombe perdue de Jean de Montfort, Abbaye noire / blanche, crypte, Claude Lancelot, pardon des oiseaux en 1843), château de Rustéphan et du Hénan.",
    "rating": {
      "score": 5,
      "verdict": "Indispensable pour Quimperlé.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Quimperlé, moyen pour Pont-Aven"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Compilation sérieuse ; Ogée reprend parfois des traditions"
        ],
        [
          "Images utilisables",
          "Non"
        ]
      ]
    }
  },
  {
    "id": "palliser-1869",
    "type": "Livre",
    "title": "Brittany & its byways",
    "author": "Mrs Bury Palliser (Fanny Marryat, 1805-1878)",
    "publisher": "Londres, John Murray (domaine public)",
    "year": 1869,
    "url": "https://archive.org/details/brittanyitsbywa01pallgoog",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Glénan, Penfret.",
    "summary": "Voyage de 1868 ; passages sur Concarneau (presses à sardines), Pont-Aven et Quimperlé (crypte de Sainte-Croix).",
    "novelty": "Le rite des cheveux arrachés dans la crypte de Sainte-Croix, les ateliers de salaison de Concarneau.",
    "rating": {
      "score": 3,
      "verdict": "Utile pour recouper Cambry.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Moyen"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage de voyageuse, à attribuer"
        ],
        [
          "Images utilisables",
          "Quelques gravures, peu sur l'Aven"
        ]
      ]
    }
  },
  {
    "id": "phares-1838",
    "type": "Livre",
    "title": "Description sommaire des phares et fanaux ; Situation des travaux (Ponts et Chaussées)",
    "author": "Administration des Ponts et Chaussées (Commission des phares)",
    "publisher": "Paris, Imprimerie royale / impériale (domaine public)",
    "year": 1838,
    "url": "https://archive.org/details/ENPC02_OUV_8_6636_C389_1838",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Les rapports 1835-1837 sur la construction n'ont pas été tous lus.",
    "summary": "Documents officiels : coûts, dimensions, date d'allumage et caractéristiques du phare de Penfret ; éditions 1838, 1844 et 1861, plus l'avis aux navigateurs repris par l'Army and Navy Chronicle (1838).",
    "novelty": "Coût réel de Penfret (58 102,50 F en 1844, contre 42 000 F dans la fiche), allumage le 1er octobre 1838, feux du port de Concarneau.",
    "rating": {
      "score": 5,
      "verdict": "Source officielle : corrige le funFact de Penfret.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Penfret"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Très haute (documents administratifs)"
        ],
        [
          "Images utilisables",
          "Non"
        ]
      ]
    }
  },
  {
    "id": "souvestre-1836",
    "type": "Livre",
    "title": "Voyage dans le Finistère, par Cambry, nouvelle édition annotée par É. Souvestre",
    "author": "Jacques Cambry (1749-1807), notes d'Émile Souvestre (1806-1854)",
    "publisher": "Brest, Come fils aîné et Bonetbeau (domaine public)",
    "year": 1836,
    "url": "https://archive.org/details/bub_gb_Rm32310wpkIC",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "OCR très dégradé, la plupart des notes illisibles.",
    "summary": "Réédition de Cambry avec des notes qui comparent l'état des lieux en 1836.",
    "novelty": "Le Concarneau de 1836 : quais faits, ruines d'église gothique, citerne de la Ville Close.",
    "rating": {
      "score": 2,
      "verdict": "Utile en complément de Cambry, OCR médiocre.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Faible"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Notes d'un auteur sérieux, à attribuer"
        ],
        [
          "Images utilisables",
          "Non"
        ]
      ]
    }
  },
  {
    "id": "souvestre-1845",
    "type": "Livre",
    "title": "Le Foyer breton",
    "author": "Émile Souvestre (1806-1854)",
    "publisher": "Paris, Coquebert ; éd. lue : Michel Lévy, 1858 (domaine public)",
    "year": 1844,
    "url": "https://archive.org/details/lefoyerbretoncon00souv",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Penfret, Quimperlé.",
    "summary": "Contes populaires recueillis ou réécrits par Souvestre, dont plusieurs situés vers l'Aven et les Glénan.",
    "novelty": "La Groac'h de l'île du Loc'h, les quatre dons (Pont-Aven), traditions de marins.",
    "rating": {
      "score": 4,
      "verdict": "Légendes : à publier comme telles.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Fort pour Glénan et Pont-Aven (légendes)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Contes littérarisés : légende, pas fait"
        ],
        [
          "Images utilisables",
          "Vignettes de l'édition illustrée (à vérifier)"
        ]
      ]
    }
  },
  {
    "id": "carmarthen-1694",
    "type": "Livre",
    "title": "A Journal of the Brest-Expedition",
    "author": "Peregrine Osborne, marquis de Carmarthen (1659-1729)",
    "publisher": "Londres, 1694 ; domaine public",
    "year": "1694",
    "url": "https://archive.org/details/journalofbrestex00leed_0",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Le plan gravé n'est pas lisible dans le texte OCR ; à récupérer en image.",
    "summary": "Journal de bord du contre-amiral anglais qui commandait l'escadre chargée d'appuyer le débarquement de Camaret en juin 1694, publié à Londres la même année.",
    "novelty": "Le seul récit de témoin oculaire côté anglais : brouillard, cavalerie française, murs épais du fort, désordre du débarquement, matelots cachés dans la cale.",
    "rating": {
      "score": 5,
      "verdict": "Source de premier ordre pour la bataille de Camaret, vue de l'autre camp.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une dizaine pour la tour Vauban"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoin direct, mais partial (il excuse l'échec) ; dates à l'ancien style"
        ],
        [
          "Images utilisables",
          "Plan gravé de 1694"
        ]
      ]
    }
  },
  {
    "id": "ducamp-1882",
    "type": "Livre",
    "title": "Souvenirs littéraires, tome I",
    "author": "Maxime Du Camp (1822-1894)",
    "publisher": "Hachette, Paris, 1882 ; domaine public",
    "year": "1882",
    "url": "https://archive.org/details/souvenirslittr01ducauoft",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Le chapitre VIII de « Par les champs et par les grèves » (Crozon, Morgat), écrit par Du Camp, reste introuvable en ligne (voir pistes.md).",
    "summary": "Mémoires de l'ami et compagnon de voyage de Flaubert ; quelques pages sur la Bretagne de 1847.",
    "novelty": "Une anecdote : le gendarme de Crozon et le peintre des grottes de Morgat.",
    "rating": {
      "score": 2,
      "verdict": "Une seule anecdote.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Un"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Souvenir tardif"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "joanne-1908",
    "type": "Livre",
    "title": "Itinéraire général de la France : Bretagne",
    "author": "Paul Joanne (1847-1922)",
    "publisher": "Hachette, Paris, 1908 (Guides Joanne) ; domaine public",
    "year": "1908",
    "url": "https://archive.org/details/itinerairegenera00joan",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Rien d'important pour la presqu'île.",
    "summary": "Le guide de voyage de référence de la Belle Époque : itinéraires, prix, curiosités, noms des grottes et des rochers.",
    "novelty": "Noms disparus des grottes (Roméo, Éléphants, Fée, Kaolin, Temple grec, percée des Korrigans), visite à dos d'homme, état de Lagatjar en 1908, Tibidy « où l'on mourait comme mouches ».",
    "rating": {
      "score": 4,
      "verdict": "Très bon pour la vie touristique vers 1900 et les noms de lieux.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une quinzaine, sur toutes les fiches"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne pour ce qui est observé ; reprend des chiffres anciens sans les vérifier"
        ],
        [
          "Images utilisables",
          "Cartes du guide (à vérifier)"
        ]
      ]
    }
  },
  {
    "id": "laborderie-1888",
    "type": "Livre",
    "title": "Cartulaire de l'abbaye de Landévenec",
    "author": "Arthur de La Borderie (1827-1901), éditeur",
    "publisher": "Société archéologique du Finistère, Rennes, 1888 ; domaine public",
    "year": "1888",
    "url": "https://archive.org/details/cartulairedelabb00abba",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Lecture ciblée (Vie de Gurdisten, livre II ; chartes VII à XIV) ; les autres chartes et l'index ne sont pas dépouillés.",
    "summary": "Édition savante du cartulaire de Landévennec (XIe siècle), avec la grande Vie de saint Guénolé écrite par l'abbé Gurdisten vers 870.",
    "novelty": "Le vallon « comme un paradis » tourné vers le levant, l'interdiction aux femmes, la plus ancienne mention de Morgat (« Morcat ») et de Crozon (« plueu Crauthon »).",
    "rating": {
      "score": 4,
      "verdict": "Source primaire précieuse, en latin ; à utiliser avec prudence pour les chartes de Gradlon.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Plusieurs pour Landévennec, un fort pour Morgat"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Texte ancien fiable ; contenu des chartes en partie légendaire"
        ],
        [
          "Images utilisables",
          "Planches de l'album de 1888 (non vues)"
        ]
      ]
    }
  },
  {
    "id": "lebraz-1902",
    "type": "Livre",
    "title": "La Légende de la mort chez les Bretons armoricains (éd. 1902, rééd. 1923)",
    "author": "Anatole Le Braz (1859-1926)",
    "publisher": "H. Champion, Paris, 1902 (rééd. 1923) ; domaine public",
    "year": "1902",
    "url": "https://archive.org/details/lalgendedelamo01lebruoft",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Les récits d'Argol (conteur Pierre Le Goff) ne touchent pas nos fiches.",
    "summary": "Le grand recueil des croyances bretonnes sur la mort, fait de récits notés auprès de conteurs.",
    "novelty": "Les âmes des noyés qui séjournent huit jours dans la grotte de l'Autel à Morgat.",
    "rating": {
      "score": 3,
      "verdict": "Une seule trouvaille forte, mais très belle pour Morgat.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Un fort pour Morgat"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Récits populaires fidèlement notés"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "legrand-1636",
    "type": "Livre",
    "title": "Les Vies des saints de la Bretagne Armorique (éd. annotée de 1901)",
    "author": "Albert Le Grand (v. 1599-1641) ; notes A.-M. Thomas, J.-M. Abgrall, P. Peyron",
    "publisher": "J. Salaün, Quimper, 1901 (1re éd. Nantes, 1636) ; domaine public",
    "year": "1636",
    "url": "https://archive.org/details/lesviesdessaints01legr",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Passage sur la défaite des Danois « en la Place d'Argol » (section Notre-Dame) non relu.",
    "summary": "Le grand légendier breton du XVIIe siècle, réédité en 1901 avec des notes d'archéologues quimpérois. La vie de saint Guénolé est suivie de notes sur les monuments de Landévennec.",
    "novelty": "La fontaine de saint Guénolé dans le cloître, le tombeau de Gradlon vu vers 1636, les trois voleurs, les mesures d'Abgrall en 1901.",
    "rating": {
      "score": 4,
      "verdict": "Riche pour Landévennec, à manier comme récit hagiographique.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une dizaine pour Landévennec"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Légendaire pour la vie du saint ; bonne pour ce que Le Grand a vu et pour les notes de 1901"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "lemen-1876",
    "type": "Article",
    "title": "Statistique monumentale du Finistère (époque celtique), Bulletin de la Société archéologique du Finistère, t. IV",
    "author": "René-François Le Men (1824-1880)",
    "publisher": "Société archéologique du Finistère, Quimper, 1876-1877 ; domaine public",
    "year": "1876",
    "url": "https://archive.org/details/bulletindelasoc04finigoog",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Les autres volumes du Bulletin téléchargés n'ont été survolés que par mots-clés (voir bilan).",
    "summary": "Inventaire, commune par commune, des monuments préhistoriques du Finistère, par l'archiviste départemental, avec mesures et renseignements locaux.",
    "novelty": "Mesures précises (Landaoudec, Rostudel, Montourgard), la hache trouvée sous un menhir en 1855, la tradition du triple cercueil de Run-Bily, la correction du « tombeau d'Artus ».",
    "rating": {
      "score": 4,
      "verdict": "Bon complément archéologique à Fréminville, plus rigoureux.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Moyen : surtout des lieux sans fiche"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "levot-1864",
    "type": "Livre",
    "title": "Histoire de la ville et du port de Brest, tome II",
    "author": "Prosper Levot (1801-1878)",
    "publisher": "Brest et Paris, 1864 ; domaine public",
    "year": "1864",
    "url": "https://archive.org/details/histoiredelavil00levogoog",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Tomes III et IV (XVIIIe-XIXe siècles) non dépouillés pour la presqu'île.",
    "summary": "Histoire du port de Brest par son bibliothécaire, nourrie des lettres de Vauban et des archives de la Marine. Le tome II raconte le siège du fort des Espagnols (1594) et la bataille de Camaret (1694).",
    "novelty": "Les lettres de Vauban (« tour dorée qui languit », paysans peu obéissants, fort pas encore fermé), les noms des défenseurs, le brouillard et la cavalerie de Cervon.",
    "rating": {
      "score": 5,
      "verdict": "Indispensable pour la tour Vauban et la pointe des Espagnols.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une quinzaine, surtout Camaret"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne : cite ses archives"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "moreau-1857",
    "type": "Livre",
    "title": "Histoire de ce qui s'est passé en Bretagne durant les guerres de la Ligue, et particulièrement dans le diocèse de Cornouaille",
    "author": "Jean Moreau (v. 1552-1617), chanoine de Quimper ; notes de Le Bastard de Mesmeur",
    "publisher": "L. Prud'homme, Saint-Brieuc, 1857 (2e éd.) ; domaine public",
    "year": "1857",
    "url": "https://archive.org/details/histoiredecequis00more",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Rien d'autre sur la presqu'île.",
    "summary": "Chronique de la Ligue en Cornouaille par un chanoine de Quimper qui a vécu les événements. Deux chapitres sur le siège du fort espagnol de Roscanvel en 1594.",
    "novelty": "Le récit vécu du siège : pluie, tranchées noyées, mort du Liscoët, Romégou « mort ou vif », canon entendu de Quimper, tombe commune des deux chefs à Brest.",
    "rating": {
      "score": 4,
      "verdict": "Excellent pour une future fiche « pointe des Espagnols » ; rien pour nos sept fiches actuelles.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une dizaine, tous pour la pointe des Espagnols (sans fiche)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Contemporain des faits, partisan de la Ligue ; chiffres parfois grossis"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "ogee-1778",
    "type": "Livre",
    "title": "Dictionnaire historique et géographique de la province de Bretagne",
    "author": "Jean-Baptiste Ogée (1728-1789)",
    "publisher": "Vatar, Nantes, 1778-1780 ; domaine public",
    "year": "1778",
    "url": "https://archive.org/details/dictionnairehist01og",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Tome IV (Roscanvel, Telgruc) non téléchargé ; seuls les tomes I et II ont été lus.",
    "summary": "Le grand dictionnaire des paroisses bretonnes de la fin de l'Ancien Régime : population, revenus, seigneuries, faits d'histoire.",
    "novelty": "Permet de corriger la légende des « six cents menhirs » attribuée à Ogée ; chiffres de 1778, travail des femmes à Camaret, services pour Gradlon chaque 5 janvier, cheval du Liscoët.",
    "rating": {
      "score": 4,
      "verdict": "Utile pour les chiffres anciens et pour vérifier une légende de la fiche Lagatjar.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Une dizaine"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Moyenne : quelques erreurs de date (16 juin 1694)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "sebillot-1904",
    "type": "Livre",
    "title": "Le Folk-lore de France, t. II : La mer et les eaux douces",
    "author": "Paul Sébillot (1843-1918)",
    "publisher": "E. Guilmoto, Paris, 1905 ; domaine public",
    "year": "1905",
    "url": "https://archive.org/details/lefolkloredefran02sbuoft",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "Les tomes I et III n'ont presque rien sur la presqu'île.",
    "summary": "La grande somme des traditions populaires françaises ; le tome II réunit les légendes de la mer, des grottes et des rochers.",
    "novelty": "Korrigans contre géants à Dinan, Mary Morgan, Hok-Bras et la rade, et surtout le constat qu'on ne connaissait presque aucune légende des grottes de Morgat en 1883.",
    "rating": {
      "score": 3,
      "verdict": "Utile pour situer les légendes et en dire l'origine.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Peu, mais utiles pour les légendes"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne : cite toujours ses sources"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    }
  },
  {
    "id": "abgrall-1904",
    "title": "Architecture bretonne : étude des monuments du diocèse de Quimper",
    "author": "Jean-Marie Abgrall (1846-1926), chanoine",
    "publisher": "A. de Kerangal, Quimper, 1904 ; domaine public",
    "year": 1904,
    "url": "https://archive.org/details/architecturebre00abgrgoog",
    "missing": "Pagination approximative (OCR). Illustrations non vérifiées.",
    "summary": "Synthèse sur l'architecture religieuse du Finistère : clochers, porches, ossuaires, calvaires, avec de nombreuses dates et inscriptions.",
    "novelty": "Rivalité Pleyben / Saint-Thégonnec racontée par Abgrall, inscriptions Dismas et Gismas, croix de Plonévez cachée sous les os.",
    "rating": {
      "score": 4,
      "verdict": "Très utile pour Pleyben et les églises autour du mont.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Plusieurs, surtout pour Pleyben"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (spécialiste, lectures d'inscriptions)"
        ],
        [
          "Images utilisables",
          "Dessins possibles, non vérifiés"
        ]
      ]
    },
    "scanned": "2026-12-18",
    "status": "Lu",
    "type": "Livre"
  },
  {
    "id": "hare-1895",
    "title": "North-Western France (Normandy and Brittany)",
    "author": "Augustus J. C. Hare (1834-1903)",
    "publisher": "George Allen, Londres, 1895 ; domaine public",
    "year": 1895,
    "url": "https://archive.org/details/northwesternfran00hareuoft",
    "missing": "Seules les pages sur Huelgoat et Saint-Herbot (p. 271-273) concernent le Poher ; Pleyben non traité.",
    "summary": "Guide de voyage anglais de la fin du XIXe siècle, avec citations françaises et quelques dessins.",
    "novelty": "Revenu des queues de vaches à Saint-Herbot ; tombeau du Géant ; accès à Huelgoat en omnibus.",
    "rating": {
      "score": 2,
      "verdict": "Guide utile pour deux ou trois détails sur Saint-Herbot.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Peu, surtout pour Saint-Herbot"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Correcte pour un guide ; chiffres de seconde main"
        ],
        [
          "Images utilisables",
          "Dessin de l'ossuaire de Saint-Herbot (gravure du livre, à vérifier)"
        ]
      ]
    },
    "scanned": "2026-12-18",
    "status": "Lu",
    "type": "Livre"
  },
  {
    "id": "juncker-1835",
    "title": "Mémoire sur les machines à colonne d'eau de la mine de Huelgoat (avec le rapport d'Arago à l'Académie des sciences)",
    "author": "Charles-Frédéric Juncker (1795-1868), ingénieur des mines",
    "publisher": "Annales des mines, 3e série, t. VIII, Carilian-Goeury, Paris, 1835 ; domaine public",
    "year": 1835,
    "url": "https://archive.org/details/bub_gb_Z_mPujtkpZQC",
    "missing": "Planches techniques non vues (OCR seul).",
    "summary": "Mémoire technique de l'ingénieur qui a conçu les grandes machines à colonne d'eau de Huelgoat, avec le rapport élogieux d'Arago.",
    "novelty": "Chiffres précis sur la crise de 1816, la profondeur (230 m), les débits et les constructeurs de la machine.",
    "rating": {
      "score": 4,
      "verdict": "Source technique de première main pour la mine de Huelgoat.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Plusieurs, très précis"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Très bonne (auteur ingénieur, rapport de l'Académie)"
        ],
        [
          "Images utilisables",
          "Planches possibles, non vérifiées"
        ]
      ]
    },
    "scanned": "2026-12-18",
    "status": "Lu",
    "type": "Livre"
  },
  {
    "id": "saf-1878-1902",
    "title": "Bulletin de la Société archéologique du Finistère, années 1878, 1886 et 1902",
    "author": "Société archéologique du Finistère (note de l'abbé Causer lue à la séance du 30 mars 1878, sans doute présentée par R.-F. Le Men, à confirmer)",
    "publisher": "Société archéologique du Finistère, Quimper ; domaine public (auteurs morts avant 1956)",
    "year": 1878,
    "url": "https://archive.org/details/bulletindelasoc01finigoog",
    "missing": "Auteur de la communication de 1878 à confirmer. Les tomes 1886 et 1902 n'ont été que sondés. Un tome téléchargé est revenu vide (bulletindelasoc00finigoog).",
    "summary": "Bulletins de la société savante du Finistère : communications sur les révoltes de 1675 et de 1792 dans le Poher, archives de Trévarez, classement de Saint-Herbot.",
    "novelty": "Début de la révolte de 1675 à Pleyben ; émeute de 1792 à Saint-Goazec avec tirs vers Trévarez ; archives du marquisat à Trévarez en 1886.",
    "rating": {
      "score": 3,
      "verdict": "Quelques pépites d'histoire locale, à recouper.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quelques-uns, forts pour Trévarez et Pleyben"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Moyenne : note de recteur, à recouper"
        ],
        [
          "Images utilisables",
          "Non"
        ]
      ]
    },
    "scanned": "2026-12-18",
    "status": "Lu",
    "type": "Livre"
  },
  {
    "id": "trollope-1840",
    "title": "A Summer in Brittany (2 vol.)",
    "author": "Thomas Adolphus Trollope (1810-1892), éd. Frances Trollope",
    "publisher": "Henry Colburn, Londres, 1840 ; domaine public",
    "year": 1840,
    "url": "https://archive.org/details/asummerinbritta02trolgoog",
    "missing": "Vol. II lu (ch. XXXII-XXXVI, Berrien, Huelgoat, monts d'Arrée, Brasparts, Pleyben). Vol. I non exploité pour le Poher (Morbihan, Quimper). Gravures sur bois non vérifiées.",
    "summary": "Récit d'un voyage de 1839 en Bretagne par un Anglais curieux : séjour à Huelgoat (mines, lutrin, camp d'Artus, roches), Saint-Herbot, Brennilis, Loqueffret, mont Saint-Michel et pardon de Pleyben.",
    "novelty": "Seul témoin à décrire de l'intérieur la mine de Huelgoat en 1839 (descente, salaires des laveuses, machine de Juncker) ; tentative d'achat du lutrin ; compte des 122 personnages du calvaire.",
    "rating": {
      "score": 5,
      "verdict": "Excellent pour Huelgoat et Pleyben : un témoin vivant, précis et drôle.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Nombreux (mine, lutrin, pardon de Pleyben)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage direct, ton parfois moqueur ; chiffres de la mine sans doute donnés par la direction"
        ],
        [
          "Images utilisables",
          "Non vérifié"
        ]
      ]
    },
    "scanned": "2026-12-18",
    "status": "Lu",
    "type": "Livre"
  },
  {
    "id": "saf-1891",
    "type": "Livre",
    "title": "Bulletin de la Société archéologique du Finistère, t. XVIII",
    "author": "Société archéologique du Finistère ; articles de Jules Trévédy (1831-1908) et monographie de Guengat",
    "publisher": "Imprimerie Ch. Cotonnec, Quimper, 1891 ; domaine public",
    "year": "1891",
    "url": "https://societe-archeologique.du-finistere.org/bulletin/annee_1891.html",
    "scanned": "2026-12-18",
    "status": "Lu",
    "missing": "L'auteur de la monographie de Guengat n'a pas été identifié dans l'OCR. Bulletins SAF 1883-1923 survolés pour Le Juch (généalogies seulement).",
    "summary": "Procès-verbaux des séances et article de Trévédy « Pêcheries et sécheries de Léon et de Cornouaille ».",
    "novelty": "La pierre sculptée de la tête du roi Marc'h retrouvée à Plomarc'h en 1891 et donnée au musée ; Douarnenez formé de trois hameaux ; droits du baron de Névet sur Port-Rhu.",
    "rating": {
      "score": 5,
      "verdict": "La meilleure trouvaille pour Plomarc'h et le port-musée.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "7 infos"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne : sociétaires et archives seigneuriales"
        ],
        [
          "Images utilisables",
          "Non"
        ]
      ]
    }
  },
];

export const DATA = { 'biet-2020': biet2020, 'ptp-2026': ptp2026, 'qda-2012': qda2012, 'dnz-2000': dnz2000, 'gou-2001': gou2001, 'hpb-2002': hpb2002, 'csz-2014': csz2014, 'mps-2003': mps2003, 'rds-1893': rds1893, 'cap-2005': cap2005, 'lcg-bsaf': lcgBsaf, 'cambry-1799': cambry1799, 'frem-1835': frem1835, 'flaubert-1847': flaubert1847, 'ardouin-1895': b_ardouin_1895, 'blackburn-1880': b_blackburn_1880, 'jephson-1859': b_jephson_1859, 'joanne-1881': b_joanne_1881, 'macquoid-1877': b_macquoid_1877, 'marteville-1843': b_marteville_1843, 'palliser-1869': b_palliser_1869, 'phares-1838': b_phares_1838, 'souvestre-1836': b_souvestre_1836, 'souvestre-1845': b_souvestre_1845, 'carmarthen-1694': b_carmarthen_1694, 'ducamp-1882': b_ducamp_1882, 'joanne-1908': b_joanne_1908, 'laborderie-1888': b_laborderie_1888, 'lebraz-1902': b_lebraz_1902, 'legrand-1636': b_legrand_1636, 'lemen-1876': b_lemen_1876, 'levot-1864': b_levot_1864, 'moreau-1857': b_moreau_1857, 'ogee-1778': b_ogee_1778, 'sebillot-1904': b_sebillot_1904, 'abgrall-1904': b_abgrall_1904, 'hare-1895': b_hare_1895, 'juncker-1835': b_juncker_1835, 'saf-1878-1902': b_saf_1878_1902, 'trollope-1840': b_trollope_1840, 'saf-1891': b_saf_1891 };

// Pays traditionnel d'une commune sans fiche (pour ranger les lieux à créer). Absent : « Autres pays ».
export const COMMUNE_PAYS = {
  Brest: 'bas-leon', Ouessant: 'ouessant', Molène: 'ouessant', 'Le Conquet': 'bas-leon', Plouzané: 'bas-leon', Plougonvelin: 'bas-leon', Plouarzel: 'bas-leon',
  Ploudalmézeau: 'bas-leon', Lannilis: 'bas-leon', Gouesnou: 'bas-leon', 'Le Relecq-Kerhuon': 'bas-leon', Landerneau: 'bas-leon',
  Lesneven: 'pays-pagan', 'Le Folgoët': 'pays-pagan',
  'Saint-Pol-de-Léon': 'haut-leon', Roscoff: 'haut-leon', Santec: 'haut-leon', Carantec: 'haut-leon', Plouescat: 'haut-leon',
  Sibiril: 'haut-leon', Taulé: 'haut-leon', Landivisiau: 'haut-leon',
  Crozon: 'crozon', 'Camaret-sur-Mer': 'crozon', Landévennec: 'crozon', Roscanvel: 'crozon',
  Loctudy: 'pays-bigouden', 'Le Guilvinec': 'pays-bigouden', Concarneau: 'aven', 'Île-Tudy': 'pays-bigouden', Plozévet: 'pays-bigouden',
  "Pont-l'Abbé": 'pays-bigouden', "Penmarc'h": 'pays-bigouden', Plomeur: 'pays-bigouden', Pouldreuzic: 'pays-bigouden', Combrit: 'pays-bigouden', Plovan: 'pays-bigouden', Treffiagat: 'pays-bigouden', Lesconil: 'pays-bigouden', 'Plonéour-Lanvern': 'pays-bigouden', 'Saint-Jean-Trolimon': 'pays-bigouden', Peumerit: 'pays-bigouden', Tréguennec: 'pays-bigouden', Plobannalec: 'pays-bigouden', 'Plobannalec-Lesconil': 'pays-bigouden', Tréogat: 'pays-bigouden', Tréméoc: 'pays-bigouden', Landudec: 'pays-bigouden', 'Plogastel-Saint-Germain': 'pays-bigouden', 'Pays bigouden': 'pays-bigouden',
  Goulien: 'cap-sizun', 'Cléden-Cap-Sizun': 'cap-sizun', 'Beuzec-Cap-Sizun': 'cap-sizun', Primelin: 'cap-sizun', Esquibien: 'cap-sizun', Plogoff: 'cap-sizun', Plouhinec: 'cap-sizun', 'Confort-Meilars': 'cap-sizun', Audierne: 'cap-sizun',
  Douarnenez: 'penn-sardin', Pouldergat: 'penn-sardin',
  Quimper: 'glazik', 'Quimper (Ergué-Armel)': 'glazik', Plomelin: 'glazik', 'Ergué-Gabéric': 'glazik', Coray: 'glazik', Plogonnec: 'glazik', 'Plonévez-Porzay': 'glazik',
  Névez: 'aven', 'Riec-sur-Bélon': 'aven', Bannalec: 'aven', Trégunc: 'aven', Quimperlé: 'aven',
  Huelgoat: 'poher', Brasparts: 'poher', 'Saint-Rivoal': 'poher', 'Saint-Goazec': 'poher', Pleyben: 'poher', 'Carhaix-Plouguer': 'poher',
};
