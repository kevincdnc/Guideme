// Fiche : Enclos paroissial de Pleyben (Pleyben, ancien diocèse de Cornouaille)
// Sources lues le 11 décembre 2026 : POP (Mérimée PA00090166, église Saint-Germain, calvaire et ossuaire),
// diocèse de Quimper et Léon (notice de Pleyben, d'après Couffon et le Congrès archéologique de 1914),
// Infobretagne (Pleyben : pardon de saint Germain), et Wikipédia (Enclos paroissial de Pleyben, Pleyben)
// comme base de départ.
import { C } from './media.js';

export default {
  id: 'enclos-pleyben',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: 'L\'enclos de Pleyben, le grand calvaire',
  shortTitle: 'Enclos de Pleyben',
  commune: 'Pleyben · Pleiben',
  coords: [-3.96972, 48.22722],
  category: 'Enclos paroissial · Calvaire · Église',
  labels: ['Monument historique', 'Parc naturel régional d\'Armorique'],
  protections: [
    { type: 'mh-classe', detail: 'église Saint-Germain · 1846' },
    { type: 'mh-classe', detail: 'calvaire · 1875' },
    { type: 'mh-classe', detail: 'ossuaire · 1914' },
  ],
  teaser:
    "Sur la place de Pleyben, un calvaire massif comme un arc de triomphe raconte toute la vie du Christ en une trentaine de scènes sculptées. Derrière lui, un clocher Renaissance de 47 mètres et un ossuaire du XVIe siècle complètent l'un des grands enclos de Bretagne. Fais le tour du calvaire et lis la pierre.",
  hero: {
    src: `${C}/thumb/8/8f/Kloz_iliz_Pleiben.jpg/1280px-Kloz_iliz_Pleiben.jpg`,
    alt: 'L\'enclos paroissial de Pleyben : le grand calvaire devant l\'église Saint-Germain et son clocher-porche',
    credit: 'Yann Gwilhoù, CC BY-SA 3.0, Wikimedia Commons',
  },
  facts: [
    { value: '1555', label: 'début du calvaire, selon l\'inscription de la statue de saint Germain', short: 'le calvaire' },
    { value: '~30', label: 'scènes de l\'Évangile sculptées sur deux registres', short: 'scènes' },
    { value: '47,5 m', label: 'hauteur du clocher Saint-Germain', short: 'clocher' },
    { value: '1725', label: 'porte triomphale, « Porz ar Maro »', short: 'porte' },
  ],
  records: [
    {
      medal: 'bronze',
      scope: 'Bretagne',
      title: 'Le clocher-porche copié par Saint-Thégonnec',
      text: 'Élevé à partir de 1588, il a servi de modèle à son voisin du Léon.',
      more: "Selon la notice du diocèse de Quimper, qui reprend l'étude du Congrès archéologique de 1914, les paroissiens de Pleyben accolent vers 1588-1591 « le magnifique clocher-porche qui devait faire la célébrité de Pleyben, et que Saint-Thégonnec s'empressa de copier dix ans plus tard ».",
    },
  ],
  funFact: {
    title: 'Des Bretons d\'Henri III au temps de Louis XIV',
    text: "Regarde bien les costumes des personnages du calvaire : soldats, bourreaux et saintes femmes sont habillés à la mode de la fin du XVIe siècle, celle des règnes d'Henri III et d'Henri IV. Pourtant, une partie des scènes a été sculptée en 1650, à l'aube du règne de Louis XIV.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Pleyben, Pleiben en breton, se trouve entre les monts d'Arrée et les Montagnes Noires, au-dessus de la vallée de l'Aulne, dans le Parc naturel régional d'Armorique. C'est une paroisse primitive, Plebs Yben, et l'une des plus vastes de l'ancien diocèse de Cornouaille, dont dépendaient au Moyen Âge Brasparts, Le Cloître-Pleyben, Lannédern, Lennon ou Saint-Ségal. Avec Le Cloître-Pleyben et Lennon, elle formait le pays Bidar.",
        "Au cœur du bourg, place Charles-de-Gaulle, l'enclos paroissial réunit l'église Saint-Germain, le grand calvaire, l'ossuaire, la porte triomphale et la croix du sel. L'église est classée monument historique sur la liste de 1846, le calvaire en 1875 et l'ossuaire par arrêté du 21 décembre 1914.",
        "L'enclos s'est construit sur deux siècles, du XVIe au début du XVIIIe : l'église dans le style gothique tardif puis Renaissance, le calvaire de 1555 à 1650, la sacristie en 1719 et la porte triomphale en 1725.",
      ],
    },
    {
      id: 'calvaire',
      nav: 'Le calvaire',
      title: 'Le grand calvaire de la Passion',
      paragraphs: [
        "Le calvaire est commencé en 1555 : une inscription au bas de la chape de la statue de saint Germain, aujourd'hui placée sur la tour de l'église, dit « EN LHONNEVR DE DIEV ET (NOTRE) DA(ME) ET MONSIEVR S GERMAIN CESTE CROIX FVST COMENCE 1555 ». Il est donc à peine plus jeune que celui de Plougonven, daté de 1554.",
        "En 1650, l'atelier de l'architecte brestois Julien Ozanne y ajoute plusieurs scènes, dont l'Entrée à Jérusalem, la Cène et le Lavement des pieds ; on lit sous la Cène « FAIST A BREST PAR M IV OZANE ARCHETECTE », et sous le Lavement des pieds « TV MIHI LAVAS PEDES 1650 ». Accolé à l'origine au porche, le calvaire gênait l'entrée : de 1738 à 1741, il est déplacé d'une trentaine de mètres vers le sud et posé sur un haut massif à quatre arcades.",
        "Une trentaine de scènes se déroulent sur deux registres, de l'Annonciation à la Résurrection, en passant par la Nativité, la Fuite en Égypte, l'Arrestation, la Flagellation, le Portement de croix et la Mise au tombeau. Au sommet, le Christ en croix est entouré d'anges qui recueillent son sang, entre les deux larrons qui portent leurs noms, Gismas et Dismas. La plupart des statues sont en kersanton ; certaines, taillées dans un grès plus fragile, sont délicates à conserver.",
      ],
    },
    {
      id: 'eglise',
      nav: 'L\'église',
      title: 'Saint-Germain et ses deux clochers',
      paragraphs: [
        "L'église Saint-Germain, dédiée à saint Germain d'Auxerre, est pour l'essentiel du XVIe siècle : des inscriptions portent les dates de 1564, 1571 et 1583. Elle a deux clochers. À l'ouest, le clocher gothique de Sainte-Catherine est coiffé d'une flèche de 32 mètres et relié à sa tourelle d'escalier par une galerie aérienne. Au sud, le grand clocher Saint-Germain, Renaissance, monte à 47,5 mètres : sa coupole octogonale flanquée de quatre clochetons porte une lanterne.",
        "Le clocher-porche est commencé en 1588 ; sa frise porte 1591. Les guerres de la Ligue interrompent le chantier, repris en 1633. En 1699, la foudre fait tomber le couronnement du clocher sur le bras sud du transept, reconstruit au début du XVIIIe siècle ; la sacristie de 1719, avec sa coupole centrale et ses quatre demi-coupoles, s'inspire de la chapelle du château de Villers-Cotterêts.",
        "À l'intérieur, la charpente lambrissée est l'une des plus remarquables de Bretagne : sablières sculptées de 1571, avec une scène de labour et un joueur de biniou, et une foule de clefs pendantes. Le retable du maître-autel date de 1667 ; celui du Rosaire, de la fin du XVIIe siècle, est l'œuvre de Jean Cévaër, de Pleyben, et de Jean Le Séven, du Cloître-Pleyben. La verrière du chevet figure une grande Crucifixion ; le buffet d'orgue, sculpté par le Morlaisien Michel Madé, abritait l'instrument de Thomas Dallam (1688-1692).",
      ],
    },
    {
      id: 'ossuaire',
      nav: 'Ossuaire et porte',
      fold: true,
      title: 'L\'ossuaire et la porte des morts',
      paragraphs: [
        "L'ossuaire, de plan rectangulaire, date du XVIe siècle : ses baies jumelles sont surmontées d'accolades ornées de choux frisés et de fleurons. On y entassait les ossements retirés du cimetière. Restauré en 1733, il devient en 1736 la chapelle des Trépassés, puis une école primaire en 1827 et, en 1850, un bureau de poste et de mairie. Il abrite aujourd'hui une petite exposition, dont une Vierge allaitante du XVIe siècle retrouvée en 1988 lors de travaux près de l'église.",
        "La porte triomphale, Porz ar Maro, « la porte de la mort », porte l'inscription « H. NOVEL. FAVENNEC. FABRIQVE. 1725 ». Avec le mur de l'enclos, elle séparait le cimetière, le monde des morts, de celui des vivants. Une Pietà entourée de deux anges occupe sa niche, et une Crucifixion la couronne.",
        "Presque au milieu du placître se dresse la croix du sel, Croaz an Holen. Elle était autrefois hors de l'enclos, à l'est de l'arc : les paludiers de Guérande s'y retrouvaient pour vendre leur sel, qu'ils débitaient sur les marches de la croix.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Une fosse au pied du calvaire', text: "Le 26 juillet 1693, au retour d'une procession de mission à Lothey, de l'autre côté de l'Aulne, le bac de Trésiguidy coule. Les registres paroissiaux ont gardé les noms et les âges des victimes : presque toutes étaient des enfants ou des jeunes gens. Soixante et une victimes de Pleyben sont enterrées dans une grande fosse au pied du calvaire, qui se trouvait alors près du porche sud." },
        { title: 'Une rixe et six autels', text: "En 1531, une rixe avec effusion de sang souille l'église : le délégué de l'évêque de Quimper doit consacrer à nouveau six autels." },
        { title: 'Calices vendus pour la rançon', text: "Pendant les guerres de la Ligue, en 1590, des notables de Pleyben sont emmenés en otages, certains jusque dans le repaire du brigand La Fontenelle. Pour payer rançons et amendes, les paroissiens doivent vendre les calices et les croix d'argent dont ils étaient si fiers, et le chantier du clocher s'arrête." },
        { title: 'Le reniement de saint Pierre', text: "Sur le calvaire, saint Pierre agenouillé devant un rocher pleure son reniement. Cette scène est unique parmi les sept grands calvaires de Bretagne. Le coq, perché au sommet de la butte, avait disparu : il a été replacé en 2025." },
        { title: 'Le calvaire en couleurs', text: "Les calvaires étaient peints : on retrouve des traces de couleur dans les plis des vêtements. Pendant l'été 2010, l'association des sept calvaires monumentaux de Bretagne a redonné ses couleurs à celui de Pleyben par projection vidéo." },
        { title: 'Une cloche de 1667', text: "Une cloche de l'église porte l'inscription « SANCTA MARIA VIRGO MATER DEI MONSTRA TE ESSE MATREM PAROCHIAE DE PLEIBEN », signée : « HERVE MA FAICT EN LAN 1667 ». Léonard Hervé était marchand fondeur à Nantes." },
        { title: 'Le président sous la pluie', text: "Le 8 août 1896, le président Félix Faure traverse le pays de Carhaix à Châteaulin. Malgré une pluie battante, les paysans attendent à tous les carrefours, et de jeunes cavaliers l'escortent de quatre kilomètres en quatre kilomètres." },
        { title: 'Le grand pardon de saint Germain', text: "Le grand pardon de Saint-Germain se tient le premier dimanche d'août, une date qui renvoie à saint Germain d'Auxerre, fêté le 30 juillet. Les comptes des fabriciens de 1632 à 1640 en décrivaient déjà la célébration." },
      ],
    },
  ],
  timeline: [
    { year: 'VIe s.', text: 'Fondation de la paroisse primitive de Plebs Yben.' },
    { year: '1555', text: 'Début du calvaire, d\'après l\'inscription de la statue de saint Germain.' },
    { year: '1564', text: 'Les transepts de l\'église sont élevés pour le recteur Alain Kergadalen.' },
    { year: '1588', text: 'Début du clocher-porche Saint-Germain.' },
    { year: '1650', text: 'L\'atelier Ozanne ajoute la Cène et le Lavement des pieds au calvaire.' },
    { year: '1693', text: 'Naufrage du bac de Trésiguidy, le 26 juillet.' },
    { year: '1719', text: 'Construction de la sacristie à coupoles.' },
    { year: '1725', text: 'Porte triomphale, « Porz ar Maro ».' },
    { year: '1738', text: 'Le calvaire est déplacé d\'une trentaine de mètres vers le sud.' },
    { year: '1846', text: 'L\'église est classée monument historique.' },
    { year: '1875', text: 'Le calvaire est classé.' },
    { year: '1914', text: 'L\'ossuaire est classé, le 21 décembre.' },
    { year: '2015', text: 'Fin de la dernière restauration du calvaire, en juillet.' },
  ],
  archives: [
    {
      year: 'av. 1905',
      src: `${C}/thumb/b/bf/Paul_Gruyer,_Calvaire_de_Pleyben,_avant_1905.jpg/1280px-Paul_Gruyer,_Calvaire_de_Pleyben,_avant_1905.jpg`,
      caption: "Le calvaire photographié par Paul Gruyer, avant 1905.",
      credit: "Paul Gruyer, domaine public, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Paul_Gruyer,_Calvaire_de_Pleyben,_avant_1905.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/3/3b/Enclos_paroissial_de_Pleyben_(29)_-_01.jpg/1280px-Enclos_paroissial_de_Pleyben_(29)_-_01.jpg`,
      caption: "L'enclos paroissial de Pleyben, côté sud.",
      credit: "Thérèse Gaigé, CC0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Enclos_paroissial_de_Pleyben_(29)_-_01.jpg',
    },
    {
      src: `${C}/thumb/c/c5/Calvaire_et_clocher_Saint-Germain_-_Pleyben.JPG/1280px-Calvaire_et_clocher_Saint-Germain_-_Pleyben.JPG`,
      caption: "Le grand calvaire et le clocher Saint-Germain, haut de 47,5 mètres.",
      credit: "Kergourlay, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_et_clocher_Saint-Germain_-_Pleyben.JPG',
    },
    {
      src: `${C}/thumb/6/65/Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_05.jpg/1280px-Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_05.jpg`,
      caption: "La Visitation, l'une des scènes de la vie de la Vierge sur le calvaire.",
      credit: "Thérèse Gaigé, CC0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_05.jpg',
    },
    {
      src: `${C}/thumb/d/d5/Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_12.jpg/1280px-Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_12.jpg`,
      caption: "L'Entrée à Jérusalem, l'une des scènes ajoutées en 1650 par l'atelier Ozanne.",
      credit: "Thérèse Gaigé, CC0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_de_l%27enclos_paroissial_(Pleyben,_29)_-_12.jpg',
    },
    {
      src: `${C}/thumb/5/55/243.Pleyben.Calvaire.La_C%C3%A8ne.JPG/1280px-243.Pleyben.Calvaire.La_C%C3%A8ne.JPG`,
      caption: "La Cène, signée « FAIST A BREST PAR M IV OZANE ARCHETECTE ».",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:243.Pleyben.Calvaire.La_C%C3%A8ne.JPG',
    },
    {
      src: `${C}/thumb/0/0b/Ossuaire_de_l%27enclos_paroissial_de_Pleyben_(29)_-_01.jpg/1280px-Ossuaire_de_l%27enclos_paroissial_de_Pleyben_(29)_-_01.jpg`,
      caption: "L'ossuaire du XVIe siècle et ses baies jumelles.",
      credit: "Thérèse Gaigé, CC0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Ossuaire_de_l%27enclos_paroissial_de_Pleyben_(29)_-_01.jpg',
    },
    {
      src: `${C}/thumb/5/50/%C3%89glise_Int%C3%A9rieur_2015_08_17.JPG/1280px-%C3%89glise_Int%C3%A9rieur_2015_08_17.JPG`,
      caption: "L'intérieur de l'église Saint-Germain.",
      credit: "Pixelyoshi, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Int%C3%A9rieur_2015_08_17.JPG',
    },
    {
      src: `${C}/thumb/0/09/Pleyben_Vierge_allaitante_XVIe_si%C3%A8cle.JPG/1280px-Pleyben_Vierge_allaitante_XVIe_si%C3%A8cle.JPG`,
      caption: "La Vierge allaitante du XVIe siècle, retrouvée sous terre en 1988.",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Pleyben_Vierge_allaitante_XVIe_si%C3%A8cle.JPG',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Chanson',
      title: 'Le chien de Verouri et le bac de Trésiguidy',
      paragraphs: [
        "Une complainte en breton, chantée dans les foires et les marchés, a fait connaître le naufrage de 1693 à plusieurs lieues à la ronde. Elle accuse le passeur d'avoir embarqué trop de monde : le seigneur de Trésiguidy, du haut de son château qui dominait l'Aulne, lui aurait crié de prendre garde.",
        "Selon la gwerz, tous ne se seraient pas noyés. Le chien de Verouri, une ferme voisine, accouru au-devant de son maître, l'aurait vu disparaître dans l'eau et s'y serait jeté. Il aurait d'abord ramené deux personnes à la berge, puis, à la troisième plongée, son maître. Après quoi on n'aurait jamais pu lui faire continuer le sauvetage.",
      ],
      quote: { text: 'Pevar-ugent nemet tri / Oa beuet a bak Treguidi', lang: 'br', translation: 'Quatre-vingt moins trois furent noyés dans la barque de Trésiguidy.' },
      truth: "Le naufrage du 26 juillet 1693 est un fait : les registres paroissiaux de Pleyben donnent 61 victimes de la paroisse. Le total de 77 noyés, le cri du seigneur et le chien sauveteur ne sont connus que par la complainte.",
      teller: 'Gwerz populaire',
      source: { label: 'Wikipédia : Pleyben (le drame de Trésiguidy)', url: 'https://fr.wikipedia.org/wiki/Pleyben' },
    },
    {
      kind: 'Hypothèse',
      title: 'La Vierge allaitante enterrée',
      paragraphs: [
        "En 1988, lors de travaux près de l'église, on a déterré une statue de la Vierge couronnée, le sein nu, qui allaite l'Enfant Jésus. Elle date du troisième quart du XVIe siècle et elle est aujourd'hui exposée dans l'ossuaire.",
        "Pourquoi était-elle sous terre ? On a avancé qu'elle aurait été enfouie parce qu'on la jugeait trop réaliste, à une époque où l'Église se méfiait de ces images.",
      ],
      truth: "Rien ne dit comment ni quand la statue a été enterrée : la notice qui la décrit dit seulement qu'il « n'est pas exclu » qu'elle l'ait été à cause de son aspect jugé trop réaliste.",
      teller: 'Hypothèse rapportée par Wikipédia',
      source: { label: 'Wikipédia : Enclos paroissial de Pleyben', url: 'https://fr.wikipedia.org/wiki/Enclos_paroissial_de_Pleyben' },
    },
  ],
  practical: [
    { icon: 'pin', title: 'Où', text: "Place Charles-de-Gaulle, au centre de Pleyben, au carrefour de la RN 164 (Châteaulin-Carhaix) et de la D785 (Quimper-Morlaix)." },
    { icon: 'clock', title: 'Visite', text: "L'enclos et le calvaire se découvrent librement de la place. Pour l'intérieur de l'église et l'ossuaire, vérifie les horaires d'ouverture avant de venir." },
    { icon: 'info', title: 'Lire le calvaire', text: "La lecture commence à l'angle sud-ouest par la frise inférieure, dans le sens inverse des aiguilles d'une montre, puis continue au registre supérieur. Prends le temps d'en faire deux fois le tour." },
    { icon: 'users', title: 'Respect du lieu', text: "L'église est un lieu de culte : visite-la en silence, hors des offices." },
  ],
  sources: [
    { label: 'POP (Mérimée) : église Saint-Germain, calvaire et ossuaire de Pleyben, PA00090166', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090166' },
    { label: 'Diocèse de Quimper et Léon : notice de Pleyben', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/PLEYBEN.pdf' },
    { label: 'Infobretagne : Pleyben', url: 'https://www.infobretagne.com/pleyben.htm' },
    { label: 'Wikipédia : Enclos paroissial de Pleyben', url: 'https://fr.wikipedia.org/wiki/Enclos_paroissial_de_Pleyben' },
    { label: 'Wikipédia : Pleyben', url: 'https://fr.wikipedia.org/wiki/Pleyben' },
  ],
  pois: [
    { name: 'Calvaire de Pleyben', coords: [-3.96972, 48.22722] },
  ],
};
