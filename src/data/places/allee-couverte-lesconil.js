// Fiche : Allée couverte de Lesconil, dite Ty ar C'horriged (Poullan-sur-Mer, Pays de Douarnenez)
// Attention : il s'agit du hameau de Lesconil à Poullan-sur-Mer, pas du port de Plobannalec-Lesconil (Pays bigouden).
// Sources lues le 5 décembre 2026 : notices Mérimée (POP) PA00090312, PA00090315 et PA00090313, notice de l'Inventaire
// IA00006113 (Kerbannalec), Bulletin de la Société archéologique du Finistère 1923 (chanoine Abgrall, « Souvenirs
// d'explorations », p. 172-174, et procès-verbaux) et 1884 (Bigot, statistique monumentale), infobretagne (Poullan,
// d'après H. Pérennès), guide de l'office de tourisme du Pays de Douarnenez, et Wikipédia (Allée couverte de Lesconil,
// Poullan-sur-Mer, bibliographie : P. du Châtellier 1895, A. Burl 1987, G. Guénin 1936) comme base de départ.
// Veille du 5 décembre 2026 : Office public de la langue bretonne (noms de lieux de Poullan-sur-Mer, 2005).
import { C } from './media.js';

export default {
  id: 'allee-couverte-lesconil',
  available: true,
  icon: 'fire',
  tags: ['prehistoire'],
  title: "L'allée couverte de Lesconil, la maison des korrigans",
  shortTitle: 'Allée couverte de Lesconil',
  commune: 'Poullan-sur-Mer · Penn Sardin',
  coords: [-4.3795, 48.0919],
  category: 'Site préhistorique',
  protections: [{ type: 'mh-classe', detail: '1922' }],
  teaser:
    "Des dalles de granit penchées l'une contre l'autre comme les deux pans d'un toit, sans une seule pierre posée à plat : voilà la maison des korrigans. Les fermiers de Lesconil ne s'en souciaient guère, jusqu'à ce qu'un abbé curieux y découvre, en 1881, des vases vieux de plus de quatre mille ans. Baisse la tête et entre chez les lutins.",
  hero: {
    src: `${C}/thumb/7/79/All%C3%A9e_couverte_de_Lesconil_01.jpg/1280px-All%C3%A9e_couverte_de_Lesconil_01.jpg`,
    alt: "L'allée couverte de Lesconil : deux rangées de grandes dalles de granit inclinées qui se rejoignent au sommet",
    credit: 'Rémih, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '12,50 m', label: 'de long, selon les relevés de Paul du Châtellier', short: 'longueur' },
    { value: '60°', label: "l'inclinaison des dalles, qui s'appuient l'une sur l'autre", short: 'arc-boutée' },
    { value: '1922', label: 'classement monument historique, demandé dès 1884', short: 'classée MH' },
  ],
  funFact: {
    title: 'Un toit sans couvercle',
    text: "Dans une allée couverte classique, de grandes tables de pierre posées à plat couvrent la chambre. Ici, il n'y en a aucune : les dalles des deux côtés sont inclinées d'environ 60 degrés et se touchent par le sommet, comme un toit pointu. Les archéologues parlent d'allée « arc-boutée ».",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au lieu-dit Lesconil, à environ trois kilomètres à l'est du bourg de Poullan-sur-Mer et à 300 mètres au sud du village de Tréota, se cache une tombe collective du Néolithique. Rien à voir avec Lesconil en Pays bigouden : ce Lesconil-là est un hameau de la campagne de Douarnenez, et c'était déjà au XVIIIe siècle l'une des sept frairies, ou quartiers, de la paroisse de Poullan.",
        "Le monument est une allée couverte d'un type rare : ses grandes dalles de granit ne sont pas dressées à la verticale, mais penchées l'une vers l'autre jusqu'à se toucher, formant un long toit en pointe. De chaque côté, une rangée de blocs plantés dans le sol servait de contreforts pour empêcher les pieds des dalles de glisser. À l'origine, un amas de pierres et de terre, le cairn, recouvrait le tout et donnait au monument l'allure d'une grotte artificielle. Le panneau installé sur place invite à repérer, autour de l'allée, les pierres obliques qui retenaient ce cairn.",
        "Décrite pour la première fois par l'abbé Jean-Marie Abgrall, qui la fouilla en 1881 avec Paul du Châtellier, elle a été classée monument historique par arrêté du 18 mars 1922, avec une bande de terrain de deux mètres autour. Elle appartient aujourd'hui à l'État.",
      ],
    },
    {
      id: 'architecture',
      nav: 'Le monument',
      title: "Une allée en forme de toit",
      paragraphs: [
        "En 1881, l'abbé Abgrall mesure le monument : huit dalles de chaque côté, qui sortent de terre de 2 mètres à 2,60 mètres, larges de 1,15 mètre pour la plus étroite à 2,50 mètres pour la plus grande. Avec leur pied enfoncé dans le sol, chaque pierre mesure en moyenne 3,50 mètres. Entre les pieds des deux rangées, il y a 1,20 mètre, et l'ensemble s'étire sur 12 mètres. À 1,10 mètre de chaque rangée, il note dix gros blocs fichés en terre qui font office de contreforts.",
        "Paul du Châtellier publie en 1895 un plan plus détaillé : une allée de 12,50 mètres de long, d'une largeur moyenne de 2,15 mètres et de 2,40 mètres de hauteur sous le « toit », fermée au nord-est par une petite cellule au fond. Une ceinture de vingt-sept pierres l'entoure. Le Bulletin de la Société archéologique du Finistère donnait lui aussi 12,50 mètres dès 1884, avec une entrée de 1,40 mètre de haut sur 0,80 mètre de large.",
        "Abgrall, qui avait pourtant fouillé bien des dolmens, lui trouvait « un caractère absolument étrange », différent des autres mégalithes du pays. Le dolmen arc-bouté de Parc-ar-C'horq, dans la même commune, appartient à la même famille. L'allée se dresse sur un point haut, bien visible de loin : selon le panneau du site, cette « maison des morts » a peut-être aussi été un repère pour la vie sociale et politique des habitants, une hypothèse que rien ne permet de confirmer.",
      ],
    },
    {
      id: 'fouilles',
      nav: 'Les fouilles',
      title: 'Trois jours de fouilles en août 1881',
      paragraphs: [
        "À la mi-juillet 1881, l'abbé Abgrall tombe sur le monument, alors masqué par un bouquet d'arbres et encombré de broussailles. Il risque un petit sondage à une extrémité et trouve, presque en surface, un vase tourné rempli d'os brûlés, de fabrication romaine : bien plus récent que le monument, il prouve que la tombe a été réutilisée des millénaires après sa construction.",
        "Il appelle alors Paul du Châtellier, le grand préhistorien finistérien. La fouille dure trois jours, les 20, 22 et 23 août 1881. Sous la terre fine, le fond de la chambre est une couche d'argile jaune bien tassée d'environ 25 centimètres, avec d'épaisses couches de cendres. Les fouilleurs y recueillent deux vases entiers, des fragments de poterie, une hache polie en diorite, une petite hache en fibrolite et une pierre à concasser le blé.",
        "Selon Aubrey Burl, les deux vases appartiennent au Campaniforme, une culture de la toute fin du Néolithique, au IIIe millénaire avant notre ère. La notice des monuments historiques, plus prudente, date l'allée du Néolithique ; le panneau du site la place au Néolithique final, entre 3 500 et 2 000 ans avant notre ère. Il signale aussi, parmi les objets retrouvés, des pièces de l'âge du Bronze, à côté de celles du Néolithique et de l'époque gallo-romaine : le monument a servi bien après sa construction.",
      ],
    },
    {
      id: 'alentours',
      nav: 'Autour',
      fold: true,
      title: 'Une campagne semée de pierres levées',
      paragraphs: [
        "Poullan est riche en mégalithes. À quelques centaines de mètres au nord, le menhir de Tréota a été classé monument historique le 6 mars 1923, le même jour que le dolmen arc-bouté de Parc-ar-C'horq. Les circuits de randonnée de la commune mènent aussi au dolmen et au menhir de Lésaff, près de la chapelle Notre-Dame-de-Kérinec, elle-même classée en 1914.",
        "En 1884, le Bulletin de la Société archéologique signalait encore à Poullan un menhir de 5,40 mètres à Lestrouan, quatre menhirs d'environ 4,50 mètres à Kergaven et un dolmen sur un tertre que les gens du coin appelaient, lui aussi, Ti-ar-Goriket. Plus tôt, en 1835, le chevalier de Fréminville signalait sur la route de Douarnenez à Poullan un grand menhir, puis deux autres très proches, de 6 et 15 pieds, soit environ 2 et 5 mètres. Vers 1843, Marteville note un menhir de 5,50 mètres entre Tréboul et Poullan. Les tumulus de Kerviny, fouillés à la fin du XIXe siècle puis en 1971, ont livré des haches, une épée et un poignard de l'âge du bronze.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "« J'ai été le premier »", text: "En 1923, l'abbé Abgrall, devenu chanoine, se souvient : « Je puis dire que j'ai été le premier à découvrir ce monument, ou du moins à le signaler. » Les rares passants ne le remarquaient pas, et si les fermiers l'appelaient ty-corriket, « nul n'y attachait grande importance ».", note: 7, theme: 'personnages' },
        { title: 'Un locataire romain', text: "Le premier objet sorti de la tombe n'était pas préhistorique : c'était un vase fabriqué au tour, rempli de restes incinérés, de facture romaine. Quelqu'un, à l'époque gallo-romaine, avait choisi ce très vieux tombeau pour y déposer ses cendres.", note: 8, theme: 'patrimoine', une: true },
        { title: 'Trente-huit ans de patience', text: "Paul du Châtellier demande le classement du monument dès 1884, trois ans après la fouille. Il faut attendre 1922, et l'insistance du commandant Alfred Devoir et du docteur Louis Capitan, pour l'obtenir. Abgrall ironise sur la « puissance des magnats » qui veillaient alors sur les mégalithes de France, Anatole de Barthélemy et Gabriel de Mortillet.", note: 7, theme: 'patrimoine' },
        { title: 'Une pierre pour le grain', text: "Parmi les objets trouvés en 1881 figure une pierre à concasser le blé : un rappel que les bâtisseurs de ces tombes étaient d'abord des agriculteurs.", note: 4, theme: 'vie-autrefois' },
        { title: 'Lutins, nains ou fées ?', text: "Le nom change selon les témoins : ty-corriket, « maison des nains ou des lutins », pour les fermiers d'Abgrall ; « galerie dite des fées » pour le Bulletin de 1884 ; Ty-ar-Boudiged, « maison des fées », selon d'autres témoignages. Mais ce sont toujours les petits êtres de la lande qui en sont propriétaires.", note: 5, theme: 'langue' },
        { title: 'Le nom officiel des korrigans', text: "Pour fixer le nom breton du monument, l'Office public de la langue bretonne a tranché : Ti ar C'horriked, « la maison des korrigans ». C'est la forme donnée par le chanoine Pérennès, prêtre brittophone de la région, et la plus conforme à la grammaire bretonne, même si l'enquête orale a recueilli « Ti ar Gourriked ».", note: 4, theme: 'langue' },
        { title: 'La cour du noble guerrier', text: "Selon l'Office public de la langue bretonne, Leskonil réunit lez, « la cour seigneuriale », et le nom d'homme Konel, formé de kon, « chien, loup, guerrier », et de hael, « noble, généreux ». Le nom est noté Lisconnel en 1635 et ne prend sa forme actuelle qu'en 1829. Poullan, Poullann en breton, est quant à elle une ancienne paroisse primitive : ploe, « paroisse », associé à lann, « l'ermitage, le monastère ».", note: 5, theme: 'langue' },
        { title: 'Des korrigans dans tout le Finistère', text: "Lesconil n'est pas la seule « maison des korrigans ». À Beuzec-Cap-Sizun, l'allée couverte de Kerbannalec porte le même nom de Ty ar C'horriket, attesté par les cartes postales du début du XXe siècle, et celle de Pors Poulhan, à Plouhinec, s'appelle Menez Korriged.", note: 4, theme: 'langue' },
        { title: 'Deux classements le même jour', text: "Le 6 mars 1923, deux autres mégalithes de Poullan sont classés : le menhir de Tréota et le dolmen arc-bouté de Parc-ar-C'horq. La Société archéologique remercie pour cela « le zèle et l'initiative » de son membre M. Monot, de Pont-l'Abbé.", note: 3, theme: 'patrimoine' },
        { title: 'Cinq cents tumulus à l\'horizon', text: "Le baron Halna du Fretay, qui fouilla les tumulus de Poullan à la fin du XIXe siècle, résumait sa méthode ainsi : « J'arrive, fouille, trouve, prends et m'en vais. » En 1888, raconte Le Carguet, il comptait encore cinq cents tumulus depuis le haut du dolmen de Kervini, à Poullan.", note: 8, theme: 'personnages', une: true },
        { title: "Exposée à Paris en 1900", text: "En 1900, l'École d'anthropologie et la sous-commission des monuments mégalithiques montent à Paris une exposition de plans, de dessins, de photographies et de moulages sur la préhistoire de la France. Dans son catalogue, le docteur Louis Capitan cite l'allée de Lesconil, « près Douarnenez », « formé[e] de dalles obliques appuyées l'une contre l'autre par leurs sommets formant toit et sans dalles de recouvrement ». Le même Capitan appuiera son classement vingt ans plus tard.", note: 3, theme: 'patrimoine' },
        { title: 'Des cousines bretonnes', text: "En 1966, en étudiant l'allée couverte de Prajou-Menhir, à Trébeurden, l'archéologue Jean L'Helgouach cite Lesconil parmi quelques monuments bretons qui partagent un même trait d'architecture : La Brousse à Plénée-Jugon et Liscuis II et III à Laniscat, dans les Côtes-d'Armor, et Men-Meur au Guilvinec, en pays bigouden.", note: 3, theme: 'patrimoine' },
        { title: 'Ne pas confondre', text: "Il existe deux Lesconil dans le sud du Finistère : le port de pêche de Plobannalec-Lesconil, en Pays bigouden, et ce hameau de Poullan-sur-Mer, près de Douarnenez. Les mégalithes de Quélarn, eux, sont du côté bigouden.", note: 3, theme: 'langue' },
        { title: "La croix du chemin", text: "Sur la route de Tréboul, là où part le chemin qui devient sentier vers Lestrivin et Lesconil, se dresse Croaz Lestrivin, la croix de Lestrivin. De cette vieille croix de granit, il ne restait que la partie haute. Elle a été restaurée lors de la mission de 1874.", note: 3, theme: 'patrimoine' },
        { title: "Des loups autour des tombes", text: "Le 23 janvier 1795, l'instituteur de Poullan, Jean-Louis Ollivier, se plaint d'avoir perdu des élèves. Les cultivateurs gardent leurs enfants pour surveiller le bétail, car il y a « beaucoup de loups dans ce païs ». Les loups ont même dévoré plusieurs bêtes du métayer de Kernenargant.", note: 6, theme: 'vie-autrefois', une: true },
        { title: "Une écriture en trompe-l'œil", text: "En 1909, le Bulletin de la Société archéologique du Finistère rapporte que les fouilles de Paul du Châtellier dans l'allée de Lesconil ont aussi livré une pointe de flèche grossière en ardoise et un éclat d'ardoise très mince. Sur cet éclat, deux lignes droites et des signes gravés « donnent l'illusion d'une écriture », mais l'auteur ne va pas plus loin. Les deux objets entrent alors au musée de Kernuz.", note: 7, theme: 'patrimoine' },
      ],
    },
  ],
  timeline: [
    { year: 'Néolithique', text: "Construction de l'allée couverte arc-boutée, une sépulture collective." },
    { year: 'IIIe mill. av. J.-C.', text: 'Dépôt de vases attribués au Campaniforme (selon A. Burl).' },
    { year: 'Époque romaine', text: 'Un vase rempli de restes incinérés est déposé dans la tombe.' },
    { year: "1874", text: "La croix de Lestrivin, sur le chemin de Lesconil, est restaurée pendant une mission." },
    { year: '1881', text: "Juillet : l'abbé Abgrall repère le monument. Les 20, 22 et 23 août, fouille avec Paul du Châtellier." },
    { year: '1884', text: 'Du Châtellier demande le classement ; le Bulletin de la SAF décrit la « galerie des fées ».' },
    { year: '1895', text: 'Paul du Châtellier publie le plan détaillé du monument.' },
    { year: '1900', text: "L'allée est citée dans le catalogue de l'exposition préhistorique de l'École d'anthropologie, à Paris (L. Capitan)." },
    { year: '1922', text: "Classement monument historique, le 18 mars." },
    { year: '1923', text: "Le menhir de Tréota et le dolmen de Parc-ar-C'horq, à Poullan, sont classés à leur tour." },
  ],
  archives: [
    {
      src: `${C}/thumb/a/a4/All%C3%A9e_couverte_Lesconil.jpg/1280px-All%C3%A9e_couverte_Lesconil.jpg`,
      year: 'v. 1900',
      caption: "L'allée couverte de Lesconil, « Ty-ar-c'horriged », sur une carte postale.",
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_couverte_Lesconil.jpg',
    },
    {
      src: `${C}/2/2a/Lesconil-en-Poulan_1895.png`,
      year: '1895',
      caption: "Le plan dressé par Paul du Châtellier : la galerie, sa ceinture de pierres et l'emplacement des objets trouvés.",
      credit: 'Paul du Châtellier, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Lesconil-en-Poulan_1895.png',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/7/7b/005_Poullan-sur-Mer_Lesconil_All%C3%A9e_couverte.jpg/1280px-005_Poullan-sur-Mer_Lesconil_All%C3%A9e_couverte.jpg`,
      caption: "Vue de l'intérieur : les dalles se rejoignent au-dessus de ta tête.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:005_Poullan-sur-Mer_Lesconil_All%C3%A9e_couverte.jpg',
    },
    {
      src: `${C}/thumb/6/61/All%C3%A9e_couverte_de_Lesconil_02.jpg/1280px-All%C3%A9e_couverte_de_Lesconil_02.jpg`,
      caption: "Les deux rangées de dalles penchées, en forme de toit.",
      credit: 'Rémih, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_couverte_de_Lesconil_02.jpg',
    },
    {
      src: `${C}/thumb/e/e9/Lesconil001.JPG/1280px-Lesconil001.JPG`,
      caption: "L'allée Ty ar C'horriged dans son écrin de verdure.",
      credit: 'Raphodon, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Lesconil001.JPG',
    },
    {
      src: `${C}/thumb/1/1d/All%C3%A9e_couverte_de_Lesconil_%28nord%29.jpg/1280px-All%C3%A9e_couverte_de_Lesconil_%28nord%29.jpg`,
      caption: "L'extrémité nord du monument.",
      credit: 'Piero, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_couverte_de_Lesconil_(nord).jpg',
    },
    {
      src: `${C}/thumb/7/75/Poullann_%2829%29_Ty_ar_c%27horriged_01.JPG/1280px-Poullann_%2829%29_Ty_ar_c%27horriged_01.JPG`,
      caption: 'Les grandes dalles de granit, appuyées les unes contre les autres.',
      credit: 'GO69, CC BY-SA 3.0',
      page: "https://commons.wikimedia.org/wiki/File:Poullann_(29)_Ty_ar_c'horriged_01.JPG",
    },
  ],
  videos: [],
  // tags « En bref » de la section Y aller (tone : free = vert, paid = jaune)
  visit: { tags: [{ label: 'Entrée gratuite', tone: 'free' }] },
  practical: [
    { icon: 'car', title: 'Accès', text: "Au lieu-dit Lesconil, à environ 3 km à l'est du bourg de Poullan-sur-Mer, sur la route de Douarnenez. Attention : ne programme pas Lesconil en Pays bigouden !" },
    { icon: 'hike', title: 'À pied', text: "Les circuits de randonnée de Poullan relient plusieurs mégalithes : l'allée de Lesconil, le menhir de Tréota tout proche, le dolmen et le menhir de Lésaff près de la chapelle de Kérinec. L'allée est aussi l'étape 13 du circuit « Étapes du Sacré en Pays de Douarnenez » (Ehanoù sakr e Bro Douarnenez, « étapes sacrées en pays de Douarnenez »), signalée par un panneau sur place." },
    { icon: 'clock', title: 'Visite', text: 'Site en plein air, sans horaires ni billetterie. Vérifie l\'accès sur place : le monument est entouré de terrains agricoles.' },
    { icon: 'users', title: 'Balade contée', text: "Pour les groupes, l'office de tourisme du Pays de Douarnenez propose une balade contée d'environ 1 heure sur les légendes du pays (korrigans, ville d'Ys, roi Marc'h) ; l'allée couverte de Lesconil est l'un des lieux possibles. 6 € par personne en 2023, sur réservation au 02 98 92 13 35." },
    { icon: 'warn', title: 'Respect du site', text: "Monument classé et fragile : ne grimpe pas sur les dalles, ne déplace aucune pierre et reste sur les chemins." },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Croyance',
      title: 'La maison des korrigans',
      paragraphs: [
        "Pour les fermiers de Lesconil, ces grandes pierres penchées n'étaient pas l'œuvre des hommes. On les appelait ty-corriket, la maison des nains ou des lutins : les korrigans, petits êtres de la lande, y avaient leur demeure. D'autres parlaient d'une galerie des fées.",
        "Le folklore raconte aussi que les korrigans se servaient des dalles du dolmen comme de palets pour leurs parties nocturnes. Voilà pourquoi, disait-on, tant de pierres traînent dans les champs des alentours.",
      ],
      truth: "Les fouilles de 1881 ont montré qu'il s'agit d'une sépulture collective du Néolithique, réutilisée à l'époque romaine. Le nom de « maison des korrigans » est attesté par l'abbé Abgrall dès 1881 ; l'histoire des palets a été recueillie par Georges Guénin en 1936. Le nom n'est pas propre à Poullan : dès 1794, Jacques Cambry note que les habitants de Pont-l'Abbé appellent les dolmens ti Gauriquet, et en 1835 le chevalier de Fréminville relève Ti-Chorriquet, « la maison des nains », près de Penmarc'h.",
      teller: "Fermiers de Lesconil, d'après le chanoine Abgrall (1881-1923) ; Georges Guénin, Le Folklore préhistorique de la Bretagne (1936)",
      source: {
        label: "Bulletin de la Société archéologique du Finistère, 1923, p. 172-174 (chanoine Abgrall, Souvenirs d'explorations)",
        url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1923.html',
      },
    },
  ],
  sources: [
    { label: "Panneau d'information sur place, circuit « Étapes du Sacré en Pays de Douarnenez », étape 13 (relevé en décembre 2026)" },
    { label: "Office public de la langue bretonne : noms de lieux de Poullan-sur-Mer, étude normative (2005), notices Leskonil, Poullann, Ti ar C'horriked", url: 'https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=3441&path=b4%2F3441_901_Poullann-2005.pdf' },
    { label: "POP (Mérimée) : allée couverte de Lesconil dite Ty-arc'horriquet, PA00090312", url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090312' },
    { label: 'POP (Mérimée) : menhir de Tréota, PA00090315', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090315' },
    { label: 'POP (Mérimée) : chapelle Notre-Dame-de-Kérinec et abords, PA00090313', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090313' },
    { label: "Inventaire du patrimoine (POP) : allée couverte dite Ty ar C'horriket, Kerbannalec (Beuzec-Cap-Sizun)", url: 'https://pop.culture.gouv.fr/notice/merimee/IA00006113' },
    { label: "Chanoine J.-M. Abgrall : Souvenirs d'explorations, Bulletin de la Société archéologique du Finistère, 1923, p. 172-174 ; procès-verbaux (classements de 1923) et H. Le Carguet (Halna du Fretay)", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1923.html' },
    { label: 'Bigot : Notice de statistique monumentale, monuments celtiques (Poullan), Bulletin de la Société archéologique du Finistère, 1884, p. 150-153', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1884.html' },
    { label: "L. Capitan, « Exposition de l'École d'anthropologie et de la sous-commission des monuments mégalithiques, catalogue raisonné et descriptif », Bulletins et mémoires de la Société d'anthropologie de Paris, 1900, p. 295-319 (Persée)", url: 'https://www.persee.fr/doc/bmsap_0301-8644_1900_num_1_1_5901' },
    { label: "J. L'Helgouach, « Fouilles de l'allée couverte de Prajou-Menhir en Trébeurden », Bulletin de la Société préhistorique française, Études et travaux, 63-2, 1966, p. 311-342 (Persée)", url: 'https://www.persee.fr/doc/bspf_0249-7638_1966_hos_63_2_4072' },
    { label: 'Infobretagne : Poullan-sur-Mer (frairies, mégalithes, d\'après le chanoine H. Pérennès)', url: 'https://www.infobretagne.com/poullan-sur-mer.htm' },
    { label: "Office de tourisme du Pays de Douarnenez : guide d'appel (Poullan-sur-Mer, circuits et mégalithes)", url: 'https://cdt29.media.tourinsoft.eu/upload/Guide-d-appel.pdf' },
    { label: 'Wikipédia : Allée couverte de Lesconil (bibliographie : P. du Châtellier 1895, A. Burl 1987, G. Guénin 1936)', url: 'https://fr.wikipedia.org/wiki/All%C3%A9e_couverte_de_Lesconil' },
    { label: 'Wikipédia : Poullan-sur-Mer (mégalithes, tumulus de Kerviny)', url: 'https://fr.wikipedia.org/wiki/Poullan-sur-Mer' },
    { label: "Wikimedia Commons : catégorie Ty ar c'horriged", url: "https://commons.wikimedia.org/wiki/Category:Ty_ar_c'horriged" },
    { label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. III, p. 52 (ti Gauriquet)", url: 'https://archive.org/details/voyagedanslefini03camb' },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 118 (Ti-Chorriquet)", url: 'https://archive.org/details/bub_gb_8k4bAAAAYAAJ' },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 69-70 (menhirs entre Douarnenez et Poullan)", url: 'https://archive.org/details/bub_gb_8k4bAAAAYAAJ' },
    { label: "A. Marteville et P. Varin, Dictionnaire historique et géographique de la province de Bretagne (d'après Ogée), Rennes, Molliex, 1843-1853, t. II, article Poullan (menhir entre Tréboul et Poullan)", url: 'https://archive.org/details/bub_gb_QKQPAAAAQAAJ' },
    { label: "Bulletin de la Société archéologique du Finistère, 1909, p. 286 (ardoises de l'allée de Lesconil, collection du Châtellier)", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1909.html' },
    { label: "Office de tourisme du Pays de Douarnenez : catalogue groupes 2023 (visites guidées, tarifs groupes, services du Port-musée)", url: 'https://www.port-musee.org/wp-content/uploads/2024/04/Catalogue-groupes-2023.pdf' },
  ],
  pois: [
    { name: 'Menhir de Tréota', coords: [-4.38535, 48.09785] },
  ],
};
