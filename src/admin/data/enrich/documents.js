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
import b_lemen_1870 from './lemen-1870.json';
import b_loth_1890 from './loth-1890.json';
import b_luzel_1868 from './luzel-1868.json';
import b_luzel_1874 from './luzel-1874.json';
import b_luzel_1881 from './luzel-1881.json';
import b_sauve_1878 from './sauve-1878.json';
import b_sauve_1881 from './sauve-1881.json';
import b_villemarque_1867 from './villemarque-1867.json';
import b_coste_1861 from './coste-1861.json';
import b_delaporte_1913 from './delaporte-1913.json';
import b_delioux_1837 from './delioux-1837.json';
import b_enpc_phares_1837 from './enpc-phares-1837.json';
import b_geffroy_1903 from './geffroy-1903.json';
import b_guillemart_1868 from './guillemart-1868.json';
import b_legoffic_ame_bretonne from './legoffic-ame-bretonne.json';
import b_saf_1892_1934 from './saf-1892-1934.json';
import b_sailing_1877 from './sailing-1877.json';
import b_vallaux_1920 from './vallaux-1920.json';
import b2_chasse_1921 from './chasse-1921.json';
import b2_menpes_1905 from './menpes-1905.json';
import b2_simmons_1922 from './simmons-1922.json';
import b2_infobretagne_textes from './infobretagne-textes.json';
import b2_bsaf_articles_2026 from './bsaf-articles-2026.json';
import b2_lebraz_1894 from './lebraz-1894.json';
import b2_boulain_1895 from './boulain-1895.json';
import b2_chevrillon_1920 from './chevrillon-1920.json';
import b2_deguignet_1905 from './deguignet-1905.json';
import b2_legrand_1901 from './legrand-1901.json';
import b2_cambry_souvestre_1836 from './cambry-souvestre-1836.json';
import b2_baudry_1920 from './baudry-1920.json';
import b2_revues_savantes_2026 from './revues-savantes-2026.json';
import b2_wheeler_1957 from './wheeler-1957.json';
import b2_daubuisson_1806 from './daubuisson-1806.json';
import b2_delaporte_1905 from './delaporte-1905.json';
import b2_lebraz_1923 from './lebraz-1923.json';
import b2_bertin_2001 from './bertin-2001.json';
import b3_mdv_1995 from './mdv-1995.json';
import b3_gal_2005 from './gal-2005.json';
import b3_lbz_2005 from './lbz-2005.json';
import b3_glen_2010 from './glen-2010.json';

export const DOCUMENTS = [
  {
    id: 'biet-2020',
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
    origin: 'scan', // livre scanné et envoyé par l'équipe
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
  {
    "id": "lemen-1870",
    "title": "Traditions et superstitions de la Basse-Bretagne (Revue celtique, t. I)",
    "author": "René-François Le Men (1824-1880), archiviste du Finistère",
    "publisher": "Paris, Vieweg, Revue celtique t. I, 1870-1872 (domaine public)",
    "year": "1870",
    "url": "https://archive.org/details/revueceltiqu01pari",
    "missing": "Article lu sur ses passages géographiques (p. 226-243 et 414-435) ; texte en français avec termes et vers bretons.",
    "summary": "Croyances recueillies par l'archiviste du Finistère : nains, géants, lutins, âmes conjurées, diable, épidémies. Plusieurs légendes situées à Saint-Herbot, Brasparts, Pont-Aven, Crozon, Morgat, Locunolé et en baie de Douarnenez.",
    "novelty": "Le géant de Saint-Herbot et sa cascade ; le soulier de Gargantua à Pont-Aven ; Dahut sirène des tempêtes d'« Al Lenn » ; le bedeau de Brasparts ; l'homme du choléra à Morgat ; le Pont du Diable de Locunolé.",
    "rating": {
      "score": 4,
      "verdict": "Riche, daté et localisé : plusieurs anecdotes fortes avec trace sur place.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Nombreux (Poher, Aven, Crozon, Douarnenez)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne pour la collecte ; les explications savantes de Le Men sont datées"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "loth-1890",
    "title": "Chrestomathie bretonne (armoricain, gallois, cornique), première partie",
    "author": "Joseph Loth (1847-1934)",
    "publisher": "Paris, Bouillon, 1890 (domaine public)",
    "year": "1890",
    "url": "https://archive.org/details/chrestomathiebre00loth",
    "missing": "Lecture ciblée du glossaire des noms anciens par noms de nos lieux.",
    "summary": "Recueil savant des plus anciens textes et noms bretons, avec un glossaire des noms de personnes et de lieux des cartulaires (Landévennec, Quimperlé, Quimper).",
    "novelty": "Analyses de formes anciennes : Bratberth (Brasparts), Rachenes (Raguenez), Morcat, aven / Abona, Plo-elre (Ploaré), l'île de la Dent sur l'Aulne.",
    "rating": {
      "score": 3,
      "verdict": "Utile pour les noms anciens et leur sens, peu pour les anecdotes.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quelques formes anciennes"
        ],
        [
          "Publié sur le site",
          "À intégrer (encadrés « Ce que disent les noms »)"
        ],
        [
          "Fiabilité",
          "Bonne (philologue), datée sur certains points"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "luzel-1868",
    "title": "Gwerziou Breiz-Izel, chants populaires de la Basse-Bretagne, tome I",
    "author": "François-Marie Luzel (1821-1895)",
    "publisher": "Lorient, Corfmat, 1868 (domaine public)",
    "year": "1868",
    "url": "https://archive.org/details/gwerzioubreiziz01luzegoog",
    "missing": "Lecture ciblée par noms de lieux. Recueil surtout trégorrois : très peu de chants situés dans nos 4 territoires.",
    "summary": "Premier tome des gwerziou de Luzel (Trégor surtout). Utile ici pour sa critique des pastiches circulant sous le nom de chants anciens, dont des vers sur La Fontenelle.",
    "novelty": "La mise en garde de Luzel sur les faux chants de La Fontenelle.",
    "rating": {
      "score": 2,
      "verdict": "Peu de lieux de nos territoires, mais une mise en garde utile.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Très peu"
        ],
        [
          "Publié sur le site",
          "À intégrer (en note)"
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
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "luzel-1874",
    "title": "Gwerziou Breiz-Izel, chants populaires de la Basse-Bretagne, tome II",
    "author": "François-Marie Luzel (1821-1895)",
    "publisher": "Lorient, Corfmat, 1874 (domaine public)",
    "year": "1874",
    "url": "https://archive.org/details/gwerzioubreiziz02luzegoog",
    "missing": "Lecture ciblée par noms de lieux ; seules les gwerziou de La Fontenelle (p. 54-66) concernent nos territoires.",
    "summary": "Gwerziou bretonnes recueillies de la bouche des chanteurs, texte breton et traduction ligne à ligne, avec le nom des chanteurs. Trois versions de « Fontenella » (l'enlèvement de l'héritière de Coadélan, le voyage à Paris, l'exécution).",
    "novelty": "La version populaire non retouchée de la complainte de La Fontenelle : l'anneau envoyé à l'héritière, la veuve qui arrive en robe à fleurs sans savoir, sa plainte au roi.",
    "rating": {
      "score": 4,
      "verdict": "Source populaire fiable (Luzel ne retouche pas) et très parlante pour l'île Tristan.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Plusieurs, sur La Fontenelle (île Tristan)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne pour le chant ; les faits historiques du chant restent légendaires"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "luzel-1881",
    "title": "Légendes chrétiennes de la Basse-Bretagne (2 tomes)",
    "author": "François-Marie Luzel (1821-1895)",
    "publisher": "Paris, Maisonneuve et Cie, 1881 (domaine public)",
    "year": "1881",
    "url": "https://archive.org/details/lgendeschrtienne01luze",
    "missing": "Recueil traduit en français (les originaux bretons ne sont pas publiés). Lecture ciblée par noms de lieux.",
    "summary": "Contes et légendes religieuses recueillis en breton et traduits par Luzel, avec notes sur les dévotions populaires.",
    "novelty": "Les crins et queues de bêtes offerts à saint Herbot, près du Huelgoat.",
    "rating": {
      "score": 2,
      "verdict": "Peu de lieux de nos territoires ; une pratique de dévotion utile pour le Poher.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Un (Saint-Herbot)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (observateur direct)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "sauve-1878",
    "title": "Proverbes et dictons de la Basse-Bretagne",
    "author": "Léopold-François Sauvé (1837-1892)",
    "publisher": "Paris, Champion, 1878 (domaine public)",
    "year": "1878",
    "url": "https://archive.org/details/proverbesetdict00sauvgoog",
    "missing": "Lecture complète des dictons de lieux (n° 939-1000) et recherche des noms de nos territoires dans le reste. Paru d'abord en partie dans la Revue celtique, t. III.",
    "summary": "Mille proverbes bretons avec traduction en regard et notes ; un chapitre entier de dictons et sobriquets de paroisses.",
    "novelty": "« Têtes de sardine » pour Concarneau en 1878 ; le recteur pêcheur de Douarnenez, maçon de Pleyben, meunier de Pont-Aven ; « aplanir Brasparts » ; le beurre de saint Herbot ; Is et Paris.",
    "rating": {
      "score": 4,
      "verdict": "Petits textes bretons sûrs, faciles à citer en accroche ou en anecdote, avec leur traduction.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Plusieurs dictons inédits pour 7 fiches"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (collecte orale datée, traduction de l'auteur)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "sauve-1881",
    "title": "Formulettes et traditions diverses de la Basse-Bretagne (Revue celtique, t. V)",
    "author": "Léopold-François Sauvé (1837-1892)",
    "publisher": "Paris, Vieweg, Revue celtique t. V, 1881-1883 (domaine public)",
    "year": "1881",
    "url": "https://archive.org/details/revueceltiqu05pari",
    "missing": "Lecture ciblée (noms de lieux) de l'article, p. 157 et suivantes du tome V.",
    "summary": "Comptines, formulettes, jurons et joutes verbales en breton, avec traduction et lieu de collecte (Douarnenez, Ploaré, Le Huelgoat, Braspartz, Châteaulin...).",
    "novelty": "La joute entre pêcheurs de Douarnenez et de Crozon (Kraoun) ; une comptine notée au Huelgoat.",
    "rating": {
      "score": 3,
      "verdict": "Petits textes vivants et datés, d'usage ponctuel.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quelques-uns (Douarnenez, Huelgoat)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (lieu de collecte indiqué)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "villemarque-1867",
    "title": "Barzaz Breiz, chants populaires de la Bretagne (6e édition, augmentée)",
    "author": "Théodore Hersart de La Villemarqué (1815-1895)",
    "publisher": "Paris, Didier et Cie, 1867 (domaine public)",
    "year": "1867",
    "url": "https://archive.org/details/barzazbreizchan00villgoog",
    "missing": "Lecture ciblée (recherche des noms de lieux des 4 territoires dans tout l'OCR) ; les chants sans lien géographique n'ont pas été lus. Pages approximatives (OCR Google).",
    "summary": "Recueil bilingue breton-français de chants populaires, avec arguments et notes historiques. Pour nos territoires : La Fontenelle et l'héritière de Coadélan (île Tristan), Rustéfan, Ar Rannou et la dame du Plessix-Nizon (Pont-Aven), Silvestik entre Pouldergat et Ploaré (Douarnenez), Camaret dans le Combat de Saint-Cast, la révolte de Plouyé (Poher), saint Ronan au bois du Névet.",
    "novelty": "La source chantée de la « mèche de cheveux » de La Fontenelle ; le linteau au calice des Flécher à Nizon ; le souvenir de Camaret chanté par les Bas-Bretons ; le breton des vers déjà cités sur la ville d'Is.",
    "rating": {
      "score": 3,
      "verdict": "Riche en breton et en lieux, mais fiabilité discutée : tout est à présenter comme chant publié par La Villemarqué.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quelques-uns (île Tristan, Pont-Aven, Camaret, Poher)"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Faible à moyenne : chants retouchés ; notes historiques à recouper"
        ],
        [
          "Images utilisables",
          "Aucune (pas d'illustrations exploitables)"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "coste-1861",
    "title": "Voyage d'exploration sur le littoral de la France et de l'Italie (2e édition)",
    "author": "Victor Coste (1807-1873)",
    "publisher": "Paris, Imprimerie impériale (domaine public)",
    "year": 1861,
    "url": "https://archive.org/details/voyagedexplorati00cost",
    "missing": "Planches non examinées ; prix unitaire de la rogue mal lu par l'OCR.",
    "summary": "Rapports du professeur Coste au ministre et à l'Empereur sur la pisciculture marine. L'appendice traite longuement de Concarneau : misère des sardiniers face au prix de la rogue, appât de capelan du docteur Balestrier, viviers du pilote Guillou, expériences sur la reproduction du homard et de la langouste, construction du vivier-laboratoire en 1861.",
    "novelty": "Chiffres de la pêche sardinière vers 1859, appât Balestrier, salaire égal des femmes en conserverie, propositions de taille minimale du homard : tout est neuf pour la fiche Concarneau, qui ne cite que la date de 1859.",
    "rating": {
      "score": 4,
      "verdict": "Source de première main sur les débuts de la station de Concarneau et l'économie sardinière.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Six faits neufs, dont deux forts"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Élevée : rapports officiels de l'auteur lui-même"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "delaporte-1913",
    "title": "« Le marquisat de La Roche-Helgomarc'h, Laz et Botiguigneau », Bulletin de la Société archéologique du Finistère, t. XL",
    "author": "Raymond Delaporte",
    "publisher": "Quimper, Société archéologique du Finistère (domaine public sous réserve, voir « missing »)",
    "year": 1913,
    "url": "https://societe-archeologique.du-finistere.org/bulletin/annee_1913.html",
    "missing": "Date de décès de Raymond Delaporte non vérifiée : s'assurer qu'il est mort avant 1956 avant toute citation longue. Les faits eux-mêmes restent utilisables.",
    "summary": "Monographie du marquisat dont Trévaré (Trévarez) était la résidence : noms anciens, manoir, chapelle Saint-Hubert, création du marquisat en 1576, Troïlus de Mesgouez, affaire Pontcallec, marquise embastillée en 1765, derniers seigneurs.",
    "novelty": "La fiche Trévarez n'a presque rien avant le château de 1893-1907 : toute l'histoire du domaine d'Ancien Régime est neuve. Corrige la date du marquisat (1576, et non 1567).",
    "rating": {
      "score": 5,
      "verdict": "La meilleure trouvaille de la passe pour Trévarez.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quinze faits neufs, plusieurs forts"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Élevée : fondée sur les aveux et archives"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "delioux-1837",
    "title": "Essai sur le choléra-morbus observé à Camaret (thèse de médecine)",
    "author": "Delioux de Savignac (médecin de la Marine)",
    "publisher": "Montpellier, thèse soutenue le 1er avril 1837 (domaine public)",
    "year": 1837,
    "url": "https://archive.org/details/b22358407",
    "missing": "Pagination non lisible dans l'OCR : renvois par partie de la thèse. Aucun nom de malade repris.",
    "summary": "Thèse d'un médecin de marine témoin de l'épidémie de choléra de 1834 à Camaret : topographie du port, mode de vie des sardiniers, panique et rumeurs d'empoisonnement.",
    "novelty": "Description rare du Camaret de 1834 (le « nautique », le marais, les villages du haut), bilan de l'épidémie.",
    "rating": {
      "score": 4,
      "verdict": "Témoignage direct, précis, sans équivalent pour Camaret au XIXe siècle.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Six faits neufs"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne : témoin médical, chiffres arrondis"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "enpc-phares-1837",
    "title": "Phares et fanaux allumés ou en construction sur les côtes de France (état au 1er janvier 1837)",
    "author": "Administration des Ponts et Chaussées",
    "publisher": "Paris, Imprimerie royale (domaine public)",
    "year": 1837,
    "url": "https://archive.org/details/ENPC02_OUV_8_6636_C389_1837",
    "missing": "L'édition 1836 ne mentionne pas Penfret ; l'édition 1839 n'a pas pu être téléchargée.",
    "summary": "Liste officielle des phares de France. Une ligne sur Penfret, alors en chantier.",
    "novelty": "Emplacement et calendrier prévu du phare de Penfret.",
    "rating": {
      "score": 2,
      "verdict": "Une seule information, mais de première main.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Un fait"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Élevée (document officiel)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "geffroy-1903",
    "title": "« La Bretagne », Le Tour du monde, nouvelle série, 1902-1904 (chapitres 14, 15, 17 et 24)",
    "author": "Gustave Geffroy (1855-1926)",
    "publisher": "Paris, Hachette (domaine public)",
    "year": "1903-1904",
    "url": "https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/15",
    "missing": "Chapitre 16 (Crozon) déjà exploité dans les fiches ; chapitre 25 (Fouesnant, pays bigouden, Quimper) hors des quatre territoires. Photographies de Paul Gruyer (mort en 1930) : domaine public, à rechercher sur Wikimedia Commons.",
    "summary": "Récit de voyage illustré. Ch. 14 : Montagnes Noires, Châteauneuf, Pleyben. Ch. 15 : Douarnenez, la pêche, la misère. Ch. 17 : monts d'Arrée, Saint-Michel, Huelgoat. Ch. 24 : Quimperlé, Pont-Aven, Concarneau, Glénan.",
    "novelty": "Sardines vendues comme engrais en 1888, petits guides de la Roche tremblante, usine électrique du moulin, coucher de la mariée à Pont-Aven, école de pêche dans la ville close.",
    "rating": {
      "score": 3,
      "verdict": "Témoignage vivant, beaucoup de description mais une dizaine d'anecdotes nettes.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Treize faits"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Témoignage d'écrivain : attribuer"
        ],
        [
          "Images utilisables",
          "Photos de Paul Gruyer (Wikimedia Commons à vérifier)"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "guillemart-1868",
    "title": "Relation de l'épidémie de choléra de Lanvéoc en 1866 (thèse de médecine)",
    "author": "J.-B. Guillemart",
    "publisher": "Montpellier, thèse de médecine (domaine public)",
    "year": 1868,
    "url": "https://archive.org/details/BIUSante_TMON1868x015",
    "missing": "Observations individuelles (initiales des malades) volontairement non reprises.",
    "summary": "Thèse sur l'épidémie de choléra de 1866 à Lanvéoc, presqu'île de Crozon : origine brestoise, population, habitat, bilan.",
    "novelty": "Portrait de Lanvéoc en 1866 et bilan de l'épidémie. Pas de fiche Lanvéoc : à garder pour une future fiche ou pour la presqu'île.",
    "rating": {
      "score": 2,
      "verdict": "Intéressant mais sans fiche d'accueil pour l'instant.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quatre faits"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (témoin médical)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "legoffic-ame-bretonne",
    "title": "L'Âme bretonne, 1re à 4e séries",
    "author": "Charles Le Goffic (1863-1932)",
    "publisher": "Paris, Honoré et Édouard Champion (domaine public)",
    "year": "1902-1910",
    "url": "https://archive.org/details/lmebretonne02legouoft",
    "missing": "Sur la côte et Les Bigoudens non lus ; OCR moyenne (chiffres de consommation d'alcool illisibles pour Douarnenez, non repris).",
    "summary": "Recueils d'essais sur la Bretagne. Peu de passages sur nos quatre territoires : la crise de la pêche vers 1908, quelques croyances (Huelgoat), les calvaires.",
    "novelty": "Échec de la reconversion des pêcheurs concarnois dans les mines en 1908 ; « ravageurs de la mer » ; pain de Noël pour les bêtes au Huelgoat.",
    "rating": {
      "score": 2,
      "verdict": "Quelques pépites, beaucoup de pages hors sujet.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Sept faits, un fort"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne pour les faits datés, à attribuer pour les croyances"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "saf-1892-1934",
    "title": "Bulletin de la Société archéologique du Finistère, années 1892, 1903, 1909, 1910, 1925, 1929, 1931, 1934 (procès-verbaux et notes)",
    "author": "Société archéologique du Finistère (divers : Peyron, Le Guennec, A. Martin, Le Saout, Favé…)",
    "publisher": "Quimper (domaine public pour les auteurs morts avant 1956)",
    "year": "1892-1934",
    "url": "https://societe-archeologique.du-finistere.org/bulletin/annee_1910.html",
    "missing": "Pages des procès-verbaux en chiffres romains. Non lus : 1890 (noce de pierre, Brasparts), 1892 p. 55-71 (Abgrall, Pleyben), 1896 p. 62-75 (tumulus de Lesconil), 1908 (Vallaux), 1911 et 1915 (Le Juch), 1933. Pour 1931 et 1934, les auteurs des notes sont à vérifier (décès avant 1956).",
    "summary": "Dépouillement ciblé de huit années du bulletin (PDF intégraux du site de la Société) pour les fiches pauvres : Trévarez, Pen-Hir, Plomarc'h, Le Juch, Lesconil, tour Vauban.",
    "novelty": "Tombeaux Bonté à Saint-Goazec, école d'agriculture de 1848, classements de 1910, état de la tour Vauban en 1910, origine discutée de la tête du roi Marc'h, ardoise gravée de Lesconil.",
    "rating": {
      "score": 4,
      "verdict": "Riche pour les fiches prioritaires, à condition de vérifier ce qui reste sur place.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Quatorze faits, dont sept forts"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Élevée (procès-verbaux de séance)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "sailing-1877",
    "title": "Sailing directions for the Bay of Biscay (côtes de France et d'Espagne)",
    "author": "Imray, Laurie, Norie & Wilson (éditeurs)",
    "publisher": "Londres (domaine public)",
    "year": 1877,
    "url": "https://archive.org/details/sailingdirectio00ltdgoog",
    "missing": "Édition Walker 1858 (sailingdirectio00walkgoog) parcourue : rien de neuf sauf une phrase sur la baie de Douarnenez. Instructions de l'Amirauté 1891 non téléchargeables.",
    "summary": "Instructions nautiques anglaises pour le golfe de Gascogne. La section Brest-Lorient décrit Pen-Hir et les Tas de Pois, Camaret, Douarnenez et Tristan, les Glénan et le phare de Penfret, Concarneau, l'Aven et Quimperlé.",
    "novelty": "Caractéristiques du phare de Penfret en 1877 et son rôle d'amer ; nom anglais « Point des Pezeaux » ; chaîne de Camaret ; commerce de Quimperlé.",
    "rating": {
      "score": 3,
      "verdict": "Utile pour les phares et les amers, sec pour le reste.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Onze faits, surtout techniques"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Élevée (instructions nautiques)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "vallaux-1920",
    "title": "« Pour la Chapelle des Bergers », Bulletin de la Société archéologique du Finistère, t. XLVII",
    "author": "Camille Vallaux (1870-1945)",
    "publisher": "Quimper, Société archéologique du Finistère (domaine public)",
    "year": 1920,
    "url": "https://societe-archeologique.du-finistere.org/bulletin/annee_1920.html",
    "missing": "Articles de Vallaux de 1905 (toponymie) et 1908 (Brasparts et Saint-Rivoal) non lus.",
    "summary": "Plaidoyer d'un géographe pour sauver la chapelle du Mont Saint-Michel de Brasparts, avec son histoire (1672-1677) et le monde disparu des bergers des monts d'Arrée.",
    "novelty": "Menace de destruction en 1920, consécration de 1677, vie pastorale et pardon, fin des communs en 1850.",
    "rating": {
      "score": 4,
      "verdict": "Belle matière humaine pour la fiche du Mont Saint-Michel.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Huit faits neufs"
        ],
        [
          "Publié sur le site",
          "À intégrer"
        ],
        [
          "Fiabilité",
          "Bonne (géographe, sources citées)"
        ],
        [
          "Images utilisables",
          "Aucune"
        ]
      ]
    },
    "type": "Livre",
    "scanned": "2026-12-18",
    "status": "Lu"
  },
  {
    "id": "chasse-1921",
    "type": "Livre",
    "title": "Gauguin et le groupe de Pont-Aven : documents inédits",
    "author": "Charles Chassé",
    "publisher": "Paris, H. Floury",
    "year": 1921,
    "url": "https://archive.org/details/gauguinetlegroup00chasuoft",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Enquête d'un professeur et critique breton qui a interrogé vers 1919-1921 les témoins encore vivants (Sérusier, Monfreid, Mme Satre, Émile Bernard par écrit). Source de première main, mais faite de souvenirs recueillis trente ans après : à attribuer, Chassé signale lui-même ce qu'il n'a pas pu vérifier.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 8 infos pour pont-aven. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "menpes-1905",
    "type": "Livre",
    "title": "Brittany",
    "author": "Mortimer Menpes (images) et Dorothy Menpes (texte)",
    "publisher": "Londres, Adam & Charles Black",
    "year": 1905,
    "url": "https://archive.org/details/brittany00menp",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Livre illustré d'un peintre australo-britannique ; le chapitre sur Pont-Aven rapporte les souvenirs de ses parents, qui y vécurent trois ans vers 1880, et ceux de Dorothy enfant. Témoignage vivant mais de seconde main pour les débuts de la colonie : toujours attribuer.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 2 infos pour pont-aven. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "simmons-1922",
    "type": "Livre",
    "title": "From seven to seventy: memories of a painter and a Yankee",
    "author": "Edward Simmons",
    "publisher": "New York et Londres, Harper & Brothers",
    "year": 1922,
    "url": "https://archive.org/details/fromseventoseven00simm",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Mémoires d'un peintre américain qui vécut à Concarneau de 1881 à 1886 (ch. VI, p. 141-150). Témoignage direct sur la colonie d'artistes de Concarneau, écrit quarante ans plus tard : à attribuer.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 3 infos pour concarneau. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "infobretagne-textes",
    "type": "Revue",
    "title": "Textes anciens reproduits par infobretagne.com (Glénan, Concarneau)",
    "author": "Archives du diocèse de Quimper et de Léon ; Julien Trévédy ; marins de Concarneau (1789)",
    "publisher": "infobretagne.com (transcriptions)",
    "url": "https://www.infobretagne.com/",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Transcriptions en ligne de textes anciens : notice diocésaine sur l'ancienne paroisse des Glénan, Essai sur l'histoire de Concarneau de Trévédy (1908), cahier de doléances des marins de Concarneau (1789). Transcription non vérifiée sur l'original.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 8 infos pour archipel-glenan, concarneau. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "bsaf-articles-2026",
    "type": "Revue",
    "title": "Articles du Bulletin de la Société archéologique du Finistère (1875-2014)",
    "author": "Auteurs divers (Abgrall, Le Men, Trévédy, Halna du Fretay, Favé, Bernard, Waquet, Vallaux, Castel…)",
    "publisher": "Quimper, Société archéologique du Finistère (bulletins en ligne sur le site de la Société et sur archive.org)",
    "url": "https://societe-archeologique.du-finistere.org/",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Recueil des articles du Bulletin lus lors de la seconde passe en ligne (décembre 2026) : chaque info indique l'auteur, l'article, le tome et la page. Articles savants, souvent fondés sur des archives ; les datations archéologiques du XIXe siècle sont parfois dépassées.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 57 infos pour allee-couverte-lesconil, archipel-glenan, cathedrale-quimper, diable-du-juch, douarnenez, enclos-pleyben, kerdevot, locmaria-quimper, locronan, menez-hom, mont-saint-michel-de-brasparts, phare-penfret, plomarch, port-musee, quilinen, quimper, quimperle. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "lebraz-1894",
    "type": "Livre",
    "title": "Au pays des pardons",
    "author": "Anatole Le Braz",
    "publisher": "Calmann-Lévy, Paris",
    "year": 1894,
    "url": "https://fr.wikisource.org/wiki/Au_pays_des_pardons,_1894/La_Troménie_de_saint_Ronan",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Récits des grands pardons de Basse-Bretagne vus par Le Braz au début des années 1890. Les chapitres « La Troménie de saint Ronan » et « Sainte Anne de la Palude » mêlent observation directe et traditions recueillies sur place.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 9 infos pour locronan, menez-hom, sainte-anne-la-palud. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "boulain-1895",
    "type": "Livre",
    "title": "Souvenirs de la Basse-Cornouaille, 2e livraison : La Fontenelle, vie du partisan ligueur",
    "author": "A. Boulain",
    "publisher": "Quimper",
    "year": 1895,
    "url": "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_2/15",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Chronique historique de la Cornouaille au temps de la Ligue, nourrie d'archives. Elle donne quelques détails sur Locronan et ses tailleurs de pierre.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 2 infos pour locronan, menez-hom. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "chevrillon-1920",
    "type": "Livre",
    "title": "Au pays breton (Revue des Deux Mondes, 1920-1922)",
    "author": "André Chevrillon",
    "publisher": "Paris, Revue des Deux Mondes (texte sur fr.wikisource.org)",
    "year": 1920,
    "url": "https://fr.wikisource.org/wiki/Au_Pays_breton/01",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Récit littéraire de promenades en bateau sur l'Odet vers 1919, avec les récits d'un vieux batelier. Impressions d'écrivain : utile pour des témoignages datés, à attribuer.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 3 infos pour sainte-anne-la-palud, vire-court. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "deguignet-1905",
    "type": "Livre",
    "title": "Mémoires d'un paysan bas-breton",
    "author": "Jean-Marie Déguignet",
    "publisher": "Revue de Paris (1904-1905)",
    "year": 1905,
    "url": "https://fr.wikisource.org/wiki/Mémoires_d’un_paysan_bas-breton/Mon_enfance",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Souvenirs d'un paysan d'Ergué-Gabéric né en 1834, au regard très critique. Il raconte un recours à Notre-Dame de Kerdévot pendant une maladie de son enfance.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 1 info pour kerdevot. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "legrand-1901",
    "type": "Livre",
    "title": "Les Vies des saints de la Bretagne Armorique (5e édition)",
    "author": "Albert Le Grand (1636), annoté par le chanoine A.-M. Thomas, J.-M. Abgrall et P. Peyron",
    "publisher": "Quimper, J. Salaün ; Rennes, J. Plihon et L. Hommay",
    "year": 1901,
    "url": "https://archive.org/stream/lesviesdessaints01legr/lesviesdessaints01legr_djvu.txt",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Texte d'Albert Le Grand (hagiographie de 1636, merveilleux à attribuer) et surtout annotations de 1901 signées A.-M. T., très documentées sur les reliques, statues et usages de la cathédrale de Quimper (archives, procès-verbaux, témoignages).",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 9 infos pour cathedrale-quimper, quimper. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "cambry-souvestre-1836",
    "type": "Livre",
    "title": "Voyage dans le Finistère (nouvelle édition, avec la « Topographie pittoresque et historique »)",
    "author": "Jacques Cambry, éd. annotée et augmentée par Émile Souvestre",
    "publisher": "Brest, Come fils aîné et Bonetbeau fils",
    "year": 1836,
    "url": "https://archive.org/details/bub_gb_Rm32310wpkIC",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Réédition de Cambry qui insère des extraits de son « Catalogue des objets échappés au vandalisme » (1795) sur la cathédrale et Locmaria, et ajoute un itinéraire de Souvestre (rives de l'Odet). OCR médiocre, pagination approximative.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 4 infos pour cathedrale-quimper, locmaria-quimper, vire-court. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "baudry-1920",
    "type": "Livre",
    "title": "La Fontenelle le Ligueur et le brigandage en Basse-Bretagne pendant la Ligue (1574-1602)",
    "author": "Jean Baudry",
    "publisher": "Nantes, Librairie ancienne et moderne ; Hennebont, Normand",
    "year": 1920,
    "url": "https://archive.org/details/lafontenelleleli00baud",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Monographie de 470 pages sur Guy Eder de La Fontenelle, construite sur les archives (Ille-et-Vilaine, Côtes-du-Nord, Dom Morice, registres du Parlement) et sur le chanoine Moreau. Très documentée et pièces citées en note, mais l'auteur prend parfois un ton romanesque (portrait de Marie Le Chevoir) : ne retenir que les faits appuyés sur un document.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 9 infos pour diable-du-juch, ile-tristan. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "revues-savantes-2026",
    "type": "Revue",
    "title": "Articles de revues savantes (Gallia, Annales de Bretagne, Congrès des sociétés savantes)",
    "author": "Auteurs divers (Sanquer, Galliou, Fagnen, Chauris)",
    "publisher": "Persée et revues en ligne",
    "url": "https://www.persee.fr/",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Articles modernes de référence ; plusieurs n'ont été lus qu'en extrait (PDF refusés) : à relire en entier avant publication.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 4 infos pour ile-tristan, trevarez. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "wheeler-1957",
    "type": "Livre",
    "title": "Hill-Forts of Northern France (Reports of the Research Committee of the Society of Antiquaries of London, n° XIX)",
    "author": "Sir Mortimer Wheeler et Katharine M. Richardson",
    "publisher": "Society of Antiquaries of London / Oxford University Press ; en accès libre (OAPEN) sur archive.org",
    "year": 1957,
    "url": "https://archive.org/details/oapen-20.500.12657-27679",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Le rapport scientifique des fouilles franco-britanniques de 1938-1939, avec un chapitre entier sur le camp d'Artus (p. 23-38 : plan, coupes du rempart, portes, mobilier, monnaie). C'est la source de première main sur le site : très fiable pour les observations, l'interprétation historique (lien avec la campagne de César de 56 av. J.-C.) est présentée par les auteurs eux-mêmes comme une hypothèse.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 6 infos pour huelgoat. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "daubuisson-1806",
    "type": "Livre",
    "title": "« De la mine de plomb de Poullaouen, en Bretagne, et de son exploitation », Journal des mines, t. XX, n° 119 (novembre 1806)",
    "author": "Jean-François d'Aubuisson de Voisins (« J. F. Daubuisson »), ingénieur des mines",
    "publisher": "Conseil des mines, Paris",
    "year": 1806,
    "url": "https://archive.org/details/journaldesmines07minegoog",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Mémoire technique d'un ingénieur des mines venu sur place, informé par le directeur Blavon-Duchesne : historique de la concession Poullaouen-Huelgoat, effectifs, production, machines. Source sérieuse et précise ; la mine du Huelgoat y est seulement esquissée (l'auteur renvoie à un mémoire à part, non trouvé en ligne).",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 3 infos pour huelgoat. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "delaporte-1905",
    "type": "Livre",
    "title": "La sénéchaussée de Châteauneuf-du-Faou, Huelgoat et Landeleau et les juridictions seigneuriales du ressort (thèse de doctorat en droit, Caen)",
    "author": "Raymond Delaporte",
    "publisher": "Thèse, Caen ; microfilm numérisé sur archive.org",
    "year": 1905,
    "url": "https://archive.org/details/lasnchaussedecha00dela",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Étude d'histoire du droit fondée sur les archives des juridictions (Archives du Finistère, registres d'audience). Fiable, mais surtout institutionnelle ; quelques ordonnances de police citées en note donnent des faits concrets. OCR de mauvaise qualité, citations à relire sur le scan.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 1 info pour huelgoat. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "lebraz-1923",
    "type": "Livre",
    "title": "La Légende de la mort chez les Bretons armoricains, nouvelle édition (t. I, introduction ; t. II, « Conjurations et conjurés »)",
    "author": "Anatole Le Braz",
    "publisher": "Honoré Champion, Paris",
    "year": 1923,
    "url": "https://archive.org/details/lalgendedelamo01lebruoft",
    "scanned": "2026-12-19",
    "status": "Lu",
    "summary": "Édition revue du recueil de 1902, déjà exploité par le projet ; seul un passage de l'introduction (p. LXIX) sur les lieux de collecte n'avait pas été relevé. Témoignage d'auteur, à attribuer.",
    "novelty": "Seconde passe de recherche en ligne (décembre 2026) : 1 info pour mont-saint-michel-de-brasparts. À trier lors de l'équilibrage : rien n'est encore sur les fiches."
  },
  {
    "id": "bertin-2001",
    "origin": "scan",
    "type": "Livre",
    "title": "Penn Sardin. Deux siècles de pêche à la sardine",
    "author": "François Bertin (préface de Michel Mazéas, maire honoraire de Douarnenez)",
    "publisher": "Éditions Ouest-France (Édilarge), Rennes",
    "year": 2001,
    "pages": 128,
    "isbn": "2-7373-2781-4",
    "scanned": "2026-12-19",
    "status": "Lu",
    "iconography": "Cartes postales anciennes (collections J.-P. Barbier, Ronan Dantec, Villard), peintures (Cheffer, Krøyer…), gravures de L'Illustration et du Petit Journal",
    "summary": "Une histoire illustrée de la pêche à la sardine en Bretagne, du XIXe siècle aux années 1920 : la rogue et la pêche au filet droit, la vie des équipages, la vente au port, puis les « femmes de la sardine » (presses, conserveries, coiffe, chants, salaires), les crises de 1902-1909, les émeutes contre les sertisseuses et la grève de 1924. Surtout Douarnenez et Concarneau. Texte de vulgarisation, riche en citations de presse d'époque, avec quelques coquilles de dates (à recouper).",
    "rating": {
      "score": 3,
      "verdict": "Bon livre de vie quotidienne : beaucoup de détails concrets sur les sardiniers et les penn sardin, moins d'histoire datée.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Environ 150 infos neuves, surtout pour Douarnenez (75) et Concarneau (21)"
        ],
        [
          "Publié sur le site",
          "7 anecdotes ajoutées (Douarnenez 5, Concarneau 1, Port-musée 1) ; le reste en attente dans le Studio"
        ],
        [
          "Matière pour de nouvelles fiches",
          "Faible : thèmes généraux sur la sardine en Bretagne (106 infos)"
        ],
        [
          "Fiabilité",
          "Correcte ; quelques coquilles de dates et chiffres qui se contredisent d'une page à l'autre (4 points à vérifier)"
        ],
        [
          "Images utilisables",
          "230 images inventoriées, sous droits ou de collections privées : retrouver les originaux libres"
        ]
      ]
    },
    "novelty": "7 anecdotes publiées : les voiles noires, le filet des veuves, la bourse aux sardines, la soupe de balai (Douarnenez), le 14 juillet 1902 des briseurs de machines, l'émeute de juillet 1909 à Concarneau, les 15 000 barils de rogue du Port-Rhu. 4 points à vérifier (heures d'affilée, salaire de 1925, partage de la pêche, date du premier Abri du marin)."
  },
  {
    "id": "mdv-1995",
    "origin": "scan",
    "type": "Livre",
    "title": "Le pays de Douarnenez de la fin du Moyen Âge à nos jours",
    "author": "Ouvrage collectif : actes du colloque de Douarnenez (juin 1993), avec Jean Tanguy, Yves Tanneau, Bernard Tanguy, Jean-Louis Le Floch, Alain Le Doaré, Anne-Dénès Martin, Denise Delouche, Bernard Cadoret, Jean-Michel Le Boulanger, Claude Geslin, Josick Peuziat, Claudine Le Moigne, Jean-Pierre Philippe",
    "publisher": "Mémoire de la Ville (n° 25) et Centre de recherche bretonne et celtique (UBO, Brest), Douarnenez",
    "year": 1995,
    "pages": 151,
    "scanned": "2026-12-19",
    "status": "Lu",
    "missing": "p. 82 à 89 non photographiées (fin de l'article de Denise Delouche sur les peintres) ; quelques bords de colonnes coupés",
    "iconography": "Cartes postales anciennes (processions, bénédiction de la mer, pardon du Juch), cartes anciennes (Blaeu, Idrisi, portulan de 1312), graphiques, tableau d'Alex Masson en couverture",
    "summary": "Les actes d'un colloque d'historiens sur le pays de Douarnenez, du XVIe siècle à nos jours, en 14 articles : les toiles à voiles de Locronan, les actes notariés, l'île Tristan et son prieuré (aveu de 1541), les paroisses du XIXe siècle, la confrérie Notre-Dame de la Mer, les femmes et l'argent, les peintres, la pêche à la sardine et ses conflits, l'industrie de la conserve, le congrès syndical de 1903, la rivière de Pouldavid et le Port-Rhu, l'identité douarneniste, les chantiers navals et Telenn Mor. Texte savant, sourcé et annoté, en très petits caractères.",
    "rating": {
      "score": 4,
      "verdict": "Le livre le plus riche lu pour Douarnenez : des faits précis et sourcés, et une vraie matière pour l'île Tristan, le Port-Musée et Locronan.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "Environ 375 infos neuves, surtout pour Douarnenez (277), le Port-Musée (47), l'île Tristan (36) et Locronan (20)"
        ],
        [
          "Publié sur le site",
          "8 anecdotes ajoutées (Douarnenez 3, Port-Musée 2, île Tristan, Plomarc'h, Locronan) ; le reste en attente dans le Studio"
        ],
        [
          "Matière pour de nouvelles fiches",
          "Moyenne : Tréboul, Pouldavid, Ploaré, chapelles Saint-Jean et Sainte-Hélène (111 infos)"
        ],
        [
          "Fiabilité",
          "Forte : historiens et archives citées ; 14 écarts avec nos fiches à trancher"
        ],
        [
          "Images utilisables",
          "38 images inventoriées, surtout des cartes postales : retrouver les originaux libres"
        ]
      ]
    },
    "novelty": "8 anecdotes publiées : les émeutes contre la senne, la dame au cercueil de plomb, les gars de la médaille (Douarnenez), la moitié de chaque marsouin (île Tristan), Jules Breton au lavoir (Plomarc'h), le chantier bolchevique et les neuf « mauritaniens » (Port-Musée), des voiles pour l'Armada ? (Locronan). 14 écarts avec nos fiches en cours de vérification."
  },
  {
    "id": "gal-2005",
    "origin": "scan",
    "type": "Livre",
    "title": "L'Armorique romaine",
    "author": "Patrick Galliou",
    "publisher": "Éditions Armeline, Brest (nouvelle édition revue et augmentée ; 1re édition 1983)",
    "year": 2005,
    "pages": 415,
    "scanned": "2026-12-19",
    "status": "Lu",
    "missing": "Lu de façon ciblée (livre de 415 p.) : chapitre VII entier (p. 158-187), index, et les pages qui citent nos fiches. Manque la p. 318-319 (Tronoën, possible répression romaine).",
    "iconography": "Plans de fouilles (cuves des Plomarc'h, du Ris, de Lanévry, du Resto), carte des usines de salaison, photo de la base inscrite du Ris : figures sous droit d'auteur, repères seulement",
    "summary": "La synthèse de référence sur la Bretagne romaine, par l'archéologue qui a fouillé ou publié la plupart des sites du Finistère. Le chapitre sur la mer décrit la pêche, les coquillages, le sel gaulois, et surtout les usines de salaison et de garum de la baie de Douarnenez (Plomarc'h, Ris), de Plonévez-Porzay, de Crozon et du Pays bigouden.",
    "rating": {
      "score": 4,
      "verdict": "La meilleure source pour l'époque romaine, notre point faible ; très précise mais savante, à reformuler.",
      "criteria": [
        ["Faits neufs pour nos fiches", "183 infos lues, dont 133 neuves, surtout pour Plomarc'h, Douarnenez, Locmaria-Quimper et Pont-Croix"],
        ["Publié sur le site", "8 anecdotes nouvelles (Plomarc'h 2, Douarnenez 4, Pont-Croix, Sainte-Anne-la-Palud), 6 enrichies (Plomarc'h 2, Douarnenez, Pont-Croix, Tronoën, Ménez-Hom) et 2 passages du récit de Plomarc'h"],
        [
          "Matière pour de nouvelles fiches",
          "Moyenne : sites de salaison de Telgruc, Kerlaz, Plomodiern, Kerobestin (Combrit)"
        ],
        [
          "Fiabilité",
          "Très forte : archéologue spécialiste ; confirme la fin des Plomarc'h vers 270-285"
        ],
        [
          "Images utilisables",
          "Aucune directement (figures du livre) : à retrouver sur Wikimedia Commons"
        ]
      ]
    },
    "novelty": "Publié : un toit au-dessus des cuves, du garum pour les légions, le premier Douarneniste connu enrichi (Neptune Hippius, 1948), les sardines de 4 cm (Plomarc'h) ; des thermes décorés de coquillages (Douarnenez) ; trois usines romaines au bord de la baie (Sainte-Anne-la-Palud). Écarts : 22 cuves aux Plomarc'h, 750 m³, trésor de Morgat 275-276, Mesperleuch à Plouhinec ou Treffiagat."
  },
  {
    "id": "lbz-2005",
    "origin": "scan",
    "type": "Livre",
    "title": "Le pays de Pont-Aven, de Concarneau à Quimperlé",
    "author": "Gildas Le Bozec (texte), Michel Thersiquel (photos)",
    "publisher": "Éditions Ouest-France, Rennes",
    "year": 2005,
    "pages": 120,
    "scanned": "2026-12-19",
    "status": "Lu",
    "missing": "Livre lu en entier (p. 8 à 117).",
    "iconography": "Photos de Michel Thersiquel, sous droit d'auteur : repères seulement (75 légendes relevées)",
    "summary": "Beau livre de photos sur le pays de l'Aven : Trégunc et Névez (min zao, Trévignon), la Laïta et la forêt de Carnoët, Pont-Aven et ses peintres, Concarneau et la Ville Close, Quimperlé. Texte poétique, avec des faits concrets sur le port de Pont-Aven, les légendes de Carnoët et les détails à voir sur place.",
    "rating": {
      "score": 3,
      "verdict": "Agréable et bien ancré sur place, mais plus poétique que précis : quelques bons détails, et des écarts à vérifier.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "178 infos lues, dont 131 neuves, surtout Pont-Aven (Névez, Trégunc), Concarneau et Quimperlé ; rien sur les Glénan"
        ],
        [
          "Publié sur le site",
          "8 anecdotes nouvelles (Pont-Aven 3, Concarneau 3, Quimperlé 2)"
        ],
        [
          "Matière pour de nouvelles fiches",
          "Bonne : Trégunc (Trévignon, Men Dogan, min zao), Le Pouldu, Doëlan, Riec"
        ],
        [
          "Fiabilité",
          "Moyenne : livre d'auteur sans notes ; 12 écarts avec nos fiches, mis en réserve"
        ],
        [
          "Images utilisables",
          "Aucune directement (photos sous droits) : à retrouver sur Wikimedia Commons"
        ]
      ]
    },
    "novelty": "Publié : des maisons en pierres debout, du granit pour lest, la mare au vin (Pont-Aven) ; des murs imbibés de saumure, le temps passe comme l'ombre, la fontaine des vents (Concarneau) ; le sonneur de la rue Dom-Morice, Glenmor (Quimperlé). Écarts : Conomor, Pont du Diable, palets, Furic, remparts, musée de la Pêche, Matilin an Dall."
  },
  {
    "id": "glen-2010",
    "origin": "scan",
    "type": "Livre",
    "title": "Les Glénan, histoire d'un archipel",
    "author": "Louis-Pierre Le Maître (avec Michel Bescond, Nathalie Delliou, Sandrine Derrien-Courtel, Michel Guéguen, Maïwenn Le Borgne et Michel Le Goffic)",
    "publisher": "Éditions Palantines, coll. « Histoire et géographie contemporaine »",
    "year": 2010,
    "pages": 144,
    "isbn": "978-2-35678-020-1",
    "scanned": "2026-12-19",
    "status": "Lu",
    "missing": "Livre lu en entier (1re éd. 2005, rééd. 2010) ; quelques pages de photos non scannées, sans texte.",
    "iconography": "Nombreuses photos anciennes et aériennes, plans d'archives : sous droits ou à retrouver aux Archives départementales (70 légendes relevées)",
    "summary": "L'histoire complète de l'archipel par un enseignant de Concarneau dont les grands-parents gardaient les phares : noms des îles, corsaires et Anglais, fort Cigogne, sècheries et soude, la paroisse Notre-Dame-des-Îles de l'abbé du Marhallac'h, les phares et le sauvetage, les États libres de 1926, le Centre nautique des Glénans, le narcisse et le maërl.",
    "rating": {
      "score": 5,
      "verdict": "La référence sur les Glénan : très riche, sourcée aux archives, pleine d'anecdotes vivantes.",
      "criteria": [
        [
          "Faits neufs pour nos fiches",
          "259 infos lues, dont 205 neuves, presque toutes pour les Glénan (quelques-unes pour Concarneau)"
        ],
        [
          "Publié sur le site",
          "5 anecdotes nouvelles (États libres de 1926, la fillette du phare des Moutons, la fausse armée de Rochard, la procession en barques, le Vaurien) et une date ajoutée à la frise"
        ],
        [
          "Matière pour de nouvelles fiches",
          "Bonne : phare de l'île aux Moutons, île du Loc'h, Penfret, réserve de Saint-Nicolas"
        ],
        [
          "Fiabilité",
          "Très forte : 25 écarts avec la fiche, recoupés sur le web ; le livre avait raison dans 8 cas, la fiche dans 4, 3 se complètent ; 7 points restent à trancher (réserve)"
        ],
        [
          "Images utilisables",
          "Aucune directement : à retrouver sur Wikimedia Commons ou aux Archives"
        ]
      ]
    },
    "novelty": "Publié : les États libres des Glénan, une fillette pour garder le feu, la fausse armée de Rochard, la procession en barques, le Vaurien. Corrigé grâce au recoupement : fort Cigogne déclassé en 1889, La Vénus (et non La Royale), Kerjean en 1648, Viannay en 1946, Drénec en 1952, nom « Les Glénans » (pas 2013), chapelle du Loc'h, pâturage du narcisse, Alja, plus grande île (le Loc'h), Pont-Aven 1809, rocher des Moutons. À trancher : incendie de Penfret, Pangalos Siosif, pardon 1988/1989, décret de 1863, annexe de la mairie, dolmen de Brunec."
  }
];

export const DATA = { 'biet-2020': biet2020, 'ptp-2026': ptp2026, 'qda-2012': qda2012, 'dnz-2000': dnz2000, 'gou-2001': gou2001, 'hpb-2002': hpb2002, 'csz-2014': csz2014, 'mps-2003': mps2003, 'rds-1893': rds1893, 'cap-2005': cap2005, 'lcg-bsaf': lcgBsaf, 'cambry-1799': cambry1799, 'frem-1835': frem1835, 'flaubert-1847': flaubert1847, 'ardouin-1895': b_ardouin_1895, 'blackburn-1880': b_blackburn_1880, 'jephson-1859': b_jephson_1859, 'joanne-1881': b_joanne_1881, 'macquoid-1877': b_macquoid_1877, 'marteville-1843': b_marteville_1843, 'palliser-1869': b_palliser_1869, 'phares-1838': b_phares_1838, 'souvestre-1836': b_souvestre_1836, 'souvestre-1845': b_souvestre_1845, 'carmarthen-1694': b_carmarthen_1694, 'ducamp-1882': b_ducamp_1882, 'joanne-1908': b_joanne_1908, 'laborderie-1888': b_laborderie_1888, 'lebraz-1902': b_lebraz_1902, 'legrand-1636': b_legrand_1636, 'lemen-1876': b_lemen_1876, 'levot-1864': b_levot_1864, 'moreau-1857': b_moreau_1857, 'ogee-1778': b_ogee_1778, 'sebillot-1904': b_sebillot_1904, 'abgrall-1904': b_abgrall_1904, 'hare-1895': b_hare_1895, 'juncker-1835': b_juncker_1835, 'saf-1878-1902': b_saf_1878_1902, 'trollope-1840': b_trollope_1840, 'saf-1891': b_saf_1891, 'lemen-1870': b_lemen_1870, 'loth-1890': b_loth_1890, 'luzel-1868': b_luzel_1868, 'luzel-1874': b_luzel_1874, 'luzel-1881': b_luzel_1881, 'sauve-1878': b_sauve_1878, 'sauve-1881': b_sauve_1881, 'villemarque-1867': b_villemarque_1867, 'coste-1861': b_coste_1861, 'delaporte-1913': b_delaporte_1913, 'delioux-1837': b_delioux_1837, 'enpc-phares-1837': b_enpc_phares_1837, 'geffroy-1903': b_geffroy_1903, 'guillemart-1868': b_guillemart_1868, 'legoffic-ame-bretonne': b_legoffic_ame_bretonne, 'saf-1892-1934': b_saf_1892_1934, 'sailing-1877': b_sailing_1877, 'vallaux-1920': b_vallaux_1920, 'chasse-1921': b2_chasse_1921, 'menpes-1905': b2_menpes_1905, 'simmons-1922': b2_simmons_1922, 'infobretagne-textes': b2_infobretagne_textes, 'bsaf-articles-2026': b2_bsaf_articles_2026, 'lebraz-1894': b2_lebraz_1894, 'boulain-1895': b2_boulain_1895, 'chevrillon-1920': b2_chevrillon_1920, 'deguignet-1905': b2_deguignet_1905, 'legrand-1901': b2_legrand_1901, 'cambry-souvestre-1836': b2_cambry_souvestre_1836, 'baudry-1920': b2_baudry_1920, 'revues-savantes-2026': b2_revues_savantes_2026, 'wheeler-1957': b2_wheeler_1957, 'daubuisson-1806': b2_daubuisson_1806, 'delaporte-1905': b2_delaporte_1905, 'lebraz-1923': b2_lebraz_1923, 'bertin-2001': b2_bertin_2001, 'mdv-1995': b3_mdv_1995, 'gal-2005': b3_gal_2005, 'lbz-2005': b3_lbz_2005, 'glen-2010': b3_glen_2010 };

// Pays traditionnel d'une commune sans fiche (pour ranger les lieux à créer). Absent : « Autres pays ».
export const COMMUNE_PAYS = {
  Brest: 'bas-leon', Ouessant: 'ouessant', Molène: 'ouessant', 'Le Conquet': 'bas-leon', Plouzané: 'bas-leon', Plougonvelin: 'bas-leon', Plouarzel: 'bas-leon',
  Ploudalmézeau: 'bas-leon', Lannilis: 'bas-leon', Gouesnou: 'bas-leon', 'Le Relecq-Kerhuon': 'bas-leon', Landerneau: 'bas-leon',
  Lesneven: 'pays-pagan', 'Le Folgoët': 'pays-pagan',
  'Saint-Pol-de-Léon': 'haut-leon', Roscoff: 'haut-leon', Santec: 'haut-leon', Carantec: 'haut-leon', Plouescat: 'haut-leon',
  Sibiril: 'haut-leon', Taulé: 'haut-leon', Landivisiau: 'haut-leon',
  Crozon: 'crozon', 'Camaret-sur-Mer': 'crozon', Landévennec: 'crozon', Roscanvel: 'crozon',
  Loctudy: 'pays-bigouden', 'Le Guilvinec': 'pays-bigouden', Concarneau: 'pays-de-l-aven', 'Île-Tudy': 'pays-bigouden', Plozévet: 'pays-bigouden',
  "Pont-l'Abbé": 'pays-bigouden', "Penmarc'h": 'pays-bigouden', Plomeur: 'pays-bigouden', Pouldreuzic: 'pays-bigouden', Combrit: 'pays-bigouden', Plovan: 'pays-bigouden', Treffiagat: 'pays-bigouden', Lesconil: 'pays-bigouden', 'Plonéour-Lanvern': 'pays-bigouden', 'Saint-Jean-Trolimon': 'pays-bigouden', Peumerit: 'pays-bigouden', Tréguennec: 'pays-bigouden', Plobannalec: 'pays-bigouden', 'Plobannalec-Lesconil': 'pays-bigouden', Tréogat: 'pays-bigouden', Tréméoc: 'pays-bigouden', Landudec: 'pays-bigouden', 'Plogastel-Saint-Germain': 'pays-bigouden', 'Pays bigouden': 'pays-bigouden',
  Goulien: 'cap-sizun', 'Cléden-Cap-Sizun': 'cap-sizun', 'Beuzec-Cap-Sizun': 'cap-sizun', Primelin: 'cap-sizun', Esquibien: 'cap-sizun', Plogoff: 'cap-sizun', Plouhinec: 'cap-sizun', 'Confort-Meilars': 'cap-sizun', Audierne: 'cap-sizun',
  Douarnenez: 'penn-sardin', Pouldergat: 'penn-sardin',
  Quimper: 'pays-glazik', 'Quimper (Ergué-Armel)': 'pays-glazik', Plomelin: 'pays-glazik', 'Ergué-Gabéric': 'pays-glazik', Coray: 'pays-glazik', Plogonnec: 'pays-glazik', 'Plonévez-Porzay': 'pays-glazik',
  Névez: 'pays-de-l-aven', 'Riec-sur-Bélon': 'pays-de-l-aven', Bannalec: 'pays-de-l-aven', Trégunc: 'pays-de-l-aven', Quimperlé: 'pays-de-l-aven',
  Huelgoat: 'poher', Brasparts: 'poher', 'Saint-Rivoal': 'poher', 'Saint-Goazec': 'poher', Pleyben: 'poher', 'Carhaix-Plouguer': 'poher',
};
