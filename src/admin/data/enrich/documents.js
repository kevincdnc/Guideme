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
];

export const DATA = { 'biet-2020': biet2020, 'ptp-2026': ptp2026, 'qda-2012': qda2012, 'dnz-2000': dnz2000, 'gou-2001': gou2001, 'hpb-2002': hpb2002, 'csz-2014': csz2014, 'mps-2003': mps2003, 'rds-1893': rds1893 };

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
