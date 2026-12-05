// Fiche : Cathédrale Saint-Corentin de Quimper
// Sources lues le 5 décembre 2026 : notice Mérimée PA00090326 (POP), notice du diocèse de Quimper et Léon
// (répertoire des églises), fiche inventaire de Finistère Tourisme, office de tourisme de Quimper Cornouaille
// (page cathédrale, circuit « Histoires et légendes » rédigé par Lionel Jacq, dossier de presse 2025, programmes
// de visites 2026), DRAC Bretagne (chemin de croix, 2025), Ina « L'Ouest en mémoire » (1998, 1999), Infobretagne
// (chronologie d'Alexandre Thomas et R.-F. Le Men, notice architecturale, guide diocésain), et Wikipédia comme
// base de départ.
import { C } from './media.js';

export default {
  id: 'cathedrale-quimper',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: 'La cathédrale Saint-Corentin de Quimper',
  shortTitle: 'Cathédrale Saint-Corentin',
  commune: 'Quimper · Glazik',
  coords: [-4.102168, 47.995602],
  category: 'Cathédrale gothique',
  labels: ['Monument historique', 'Basilique mineure'],
  protections: [{ type: 'mh-classe', detail: '1862' }],
  teaser:
    "Un chœur qui penche, un roi à cheval perché entre deux flèches, et des flèches payées sou après sou par tout un diocèse. Pendant trois siècles, Quimper a bâti sa cathédrale, puis lui a rendu ses couleurs du XVe siècle. Pousse la porte et lève les yeux.",
  hero: {
    src: `${C}/thumb/e/e7/Cath%C3%A9drale_Saint-Corentin_de_Quimper-1518.jpg/1280px-Cath%C3%A9drale_Saint-Corentin_de_Quimper-1518.jpg`,
    alt: 'La façade et les deux flèches de la cathédrale Saint-Corentin, vues du nord-ouest',
    credit: 'Raimond Spekking, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1239', label: "l'évêque Rainaud décide de rebâtir la cathédrale", short: 'début du chantier' },
    { value: '1856', label: 'achèvement des deux flèches de Joseph Bigot', short: 'les flèches' },
    { value: '92 m', label: "longueur de l'édifice, pour plus de 75 m de hauteur aux flèches", short: 'dimensions' },
  ],
  funFact: {
    title: 'Un sou par fidèle',
    text: "Les deux flèches ont été payées par tout le diocèse : pendant cinq ans, Mgr Graveran a demandé à chacun de ses fidèles le « sou de Saint-Corentin ». Les travaux ont commencé le 1er mai 1854 et les échafaudages sont tombés le 10 août 1856.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au cœur de la vieille ville, la cathédrale Saint-Corentin est dédiée au premier évêque de Quimper. Commencée en 1239 à la place d'une église romane, elle n'a été achevée qu'au milieu du XIXe siècle, avec ses deux flèches.",
        "Elle mesure environ 92 mètres de long et ses flèches dépassent 75 mètres. Entre les deux tours, la statue équestre du roi Gradlon rappelle la légende de la fondation de la ville : le roi aurait donné son château, au confluent, à l'ermite Corentin.",
        "Classée monument historique dès 1862, propriété de l'État, elle a été élevée au rang de basilique en 1870. Une grande restauration, menée de la fin des années 1980 à 2008, lui a rendu les couleurs de ses voûtes. La ville qui l'entoure et le quartier de Locmaria, berceau de Quimper, ont leurs propres fiches.",
      ],
    },
    {
      id: 'chantier',
      nav: 'Le chantier',
      title: 'Trois siècles de chantier',
      paragraphs: [
        "En 1239, l'évêque Rainaud décide de reconstruire sa cathédrale. Le chœur gothique est commencé en 1240 et consacré en 1287, mais ses voûtes ne sont posées qu'entre 1408 et 1416, sous l'évêque Gatien de Monceaux. En 1417, le peintre Jestin les décore, et Jean Sohier garnit les fenêtres de vitraux.",
        "Le 26 juillet 1424, jour de la Sainte-Anne, l'évêque Bertrand de Rosmadec pose la première pierre des tours, avec le chevalier Jean de Langueouez qui représente le duc Jean V. La nef est terminée vers 1460, le croisillon nord entre 1475 et 1486, et les voûtes de la nef entre 1487 et 1493. Au portail nord, dit de la Chandeleur, Pierre Le Goaraguer et son fils Guillaume sculptent entre 1475 et 1479 un modèle que copieront de nombreuses églises de Cornouaille.",
        "En entrant, regarde l'axe de l'église : la nef et le chœur ne sont pas alignés. Le diocèse y voit un effet de la nature du sol, et l'office de tourisme rappelle les autres hypothèses : un chœur qui suivrait l'inclinaison de la tête du Christ en croix, une ancienne chapelle à intégrer, ou une nef éloignée de l'Odet pour la poser sur un terrain stable. Les mesures données varient selon les auteurs.",
      ],
    },
    {
      id: 'fleches',
      nav: 'Les flèches',
      title: 'Des éteignoirs aux flèches de 1856',
      paragraphs: [
        "Pendant quatre siècles, les deux tours de la façade, terminées vers 1442, ne portent que des toits bas en forme d'éteignoirs. Au-dessus de la croisée du transept s'élevait en revanche une flèche en charpente couverte de plomb, construite vers 1468. Frappée par la foudre en février 1620, elle a entièrement brûlé et n'a jamais été rebâtie.",
        "Au XIXe siècle, Mgr Graveran lance la souscription du « sou de Saint-Corentin ». L'architecte diocésain Joseph Bigot dessine les flèches en s'inspirant de celle de Notre-Dame-de-Roscudon, à Pont-Croix. Le maître tailleur de pierre Corentin Quéré et le maître maçon Le Nestour conduisent le chantier, du 1er mai 1854 au 10 août 1856.",
        "Dès les flèches terminées, la statue équestre de Gradlon retrouve sa place entre les tours. Elle est inaugurée en octobre 1858 devant une foule nombreuse, avec des délégations venues d'Irlande et du pays de Galles. Selon l'historien Alexandre Thomas, on y « renouvela une antique cérémonie en offrant à boire au roi ».",
      ],
    },
    {
      id: 'couleurs',
      nav: 'Couleurs et trésors',
      title: 'Voûtes peintes, vitraux et trésors',
      paragraphs: [
        "La restauration commencée en 1989 a rendu à l'intérieur l'aspect qu'il avait à la fin du XVe siècle : murs passés à la chaux, nervures des voûtes soulignées d'ocre jaune et d'ocre rouge. Les restaurateurs ont retiré au scalpel trois ou quatre couches de badigeon, puis repeint avec des ocres mêlées de chaux et d'eau. Les 17 cahiers de dessins laissés au XVIIIe siècle par le chanoine de Boisbilly ont aidé à retrouver le décor d'avant la Révolution.",
        "Les verrières hautes du chœur ont été posées au XVe siècle par les maîtres verriers Jean Sohier puis Gilles Le Sodec ; au XIXe siècle, les ateliers Lusson, Steinheil, Hirsch et Lobin restaurent ou complètent l'ensemble. Le peintre Yan' Dargent décore les chapelles de fresques entre 1870 et 1883. La chaire, sculptée en 1679 et 1680 par Jean Michelet et Olivier Daniel, raconte la vie de saint Corentin.",
        "Dans le tournant sud du chœur, cherche la petite statue sombre de Santig Du, « le petit saint noir » en breton : c'est Jean Discalceat, un franciscain mort de la peste en 1349 en soignant les malades. On le prie pour le beau temps et les objets perdus, et des anonymes déposent encore du pain sous sa statue pour les pauvres.",
      ],
    },
    {
      id: 'restaurations',
      nav: 'Les restaurations',
      fold: true,
      title: 'Démolitions, saccages et restaurations',
      paragraphs: [
        "De 1620 à 1680, des boutiques et des maisons appartenant au chapitre s'adossent à tout le flanc nord de la cathédrale. Elles ne sont démolies qu'au XIXe siècle, sous l'épiscopat de Mgr Graveran ; l'élégant ossuaire disparaît avec elles, et seuls quelques fragments ont rejoint le musée.",
        "Le 12 décembre 1793, jour de la fête de saint Corentin, les révolutionnaires renversent les statues des évêques, brisent autels et stalles et brûlent statues et tableaux au pied du mont Frugy. Le culte est rétabli en septembre 1795, à la demande de quatre-vingt-dix fidèles.",
        "La grande campagne récente a traité le chœur, inauguré en décembre 1993, puis la nef et le transept, achevés en 1999, les tours et les flèches, inaugurées en décembre 2007, et enfin le portail ouest, rendu au public le 12 décembre 2008. En 2025, l'État a restauré et remis en place les quatorze stations du chemin de croix, déposées dans les années 1990.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le démon de 1620', text: "Quand la foudre frappe la flèche de plomb en février 1620, les esprits s'enflamment aussi. Des récits sont imprimés à Quimper, à Rennes et à Paris sous le titre « La Vision publique d'un horrible et très épouvantable démon sur l'Église cathédrale de Quimper-Corentin ». Dans les combles, au-dessus de la croisée, les poutres qui portaient la flèche gardent encore les traces de l'incendie." },
        { title: 'Le laser sur le granit', text: "Lors de la restauration achevée en 1999, l'architecte en chef Daniel Lefèvre explique à FR3 que l'on a utilisé ici, pour la première fois, le rayon laser pour nettoyer le granit du porche. Le nettoyage a révélé des traces de rouge sur la robe d'un ange : le portail était peint au XVe siècle." },
        { title: 'Des voûtes de 1417', text: "La plus belle surprise des restaurateurs : sous les badigeons, les ocres posés par le peintre Jestin en 1417 étaient toujours là. Ils ont été retrouvés et complétés au pinceau, millimètre par millimètre." },
        { title: 'Les flèches avant la statue', text: "Sur les gravures publiées avant 1854, la façade se termine par deux tours trapues sans flèches. Le roi Gradlon n'a retrouvé son perchoir qu'après l'achèvement des flèches, en 1858." },
        { title: "Un chemin de croix de 120 kilos par station", text: "Installées vers 1870, les quatorze stations du chemin de croix sont des plâtres moulés d'après le sculpteur Jean Constanciel. Chacune pèse près de 120 kilos. Leur restauration, en 2025, a coûté 70 000 euros, entièrement payés par l'État." },
        { title: 'Le pain de Santig Du', text: "Sous la statue de Santig Du, on trouve parfois une miche de pain. Autrefois, les paysans le priaient pour avoir du beau temps à la récolte et le remerciaient avec le fruit de leur travail : du pain, ensuite distribué aux pauvres." },
        { title: 'Des orgues anglaises', text: "Entre 1643 et 1646, le facteur anglais Robert Dallam construit les orgues de la cathédrale. Aristide Cavaillé-Coll y intervient à son tour en 1848." },
        { title: "Le bras de saint Corentin", text: "En 1886, le reliquaire du bras de saint Corentin est installé dans la chapelle qui lui est dédiée. Le pardon de la cathédrale a lieu le dimanche qui suit la Saint-Corentin, fêtée le 12 décembre." },
        { title: "Un quatrain au pied du Frugy", text: "En décembre 1793, les statues de la cathédrale brûlent au pied du mont Frugy, devant une statue de la Liberté dont le socle porte ce quatrain : « Périssent les tyrans, périssent les despotes, crèvent les ci-devants, vivent les sans-culottes ! »" },
        { title: 'Iliz-Veur, la grande église', text: "En breton, une cathédrale se dit iliz-veur, mot à mot « la grande église » (traduit du breton par GuideMe). C'est le nom que la ville a donné au spectacle d'images projeté sur la façade de Saint-Corentin pour les fêtes de fin d'année 2017." },
        { title: "La galerie qui a fait des émules", text: "La galerie couverte qui couronne les tours de la façade a été imitée à Locronan, au Folgoët, à Pont-Croix, à Quimperlé et dans plusieurs églises de Cornouaille, jusqu'au Sacré-Cœur de Douarnenez." },
      ],
    },
  ],
  timeline: [
    { year: '1239', text: "L'évêque Rainaud décide de reconstruire la cathédrale." },
    { year: '1287', text: 'Consécration du chœur gothique, commencé en 1240.' },
    { year: '1424', text: 'Bertrand de Rosmadec pose la première pierre des tours, le 26 juillet.' },
    { year: '1493', text: 'Fin du voûtement de la nef.' },
    { year: '1620', text: 'La foudre détruit la flèche centrale en plomb.' },
    { year: '1793', text: 'Le 12 décembre, la cathédrale est saccagée par les révolutionnaires.' },
    { year: '1856', text: 'Les flèches de Joseph Bigot sont achevées le 10 août.' },
    { year: '1862', text: 'Classement au titre des monuments historiques.' },
    { year: '1870', text: 'Le pape Pie IX élève la cathédrale au rang de basilique.' },
    { year: '2008', text: "Fin de la grande restauration, avec l'inauguration du portail ouest." },
  ],
  archives: [
    {
      src: `${C}/7/76/Cath%C3%A9drale_de_Quimper_vers_1740.png`,
      year: 'v. 1740',
      caption: 'La cathédrale vers 1740 : les tours ne portent pas encore de flèches.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_Quimper_vers_1740.png',
    },
    {
      src: `${C}/9/9f/Janin_-_La_Bretagne%2C_1844_-_p588.jpg`,
      year: '1844',
      caption: 'La cathédrale gravée par Alfred Guesdon pour « La Bretagne » de Jules Janin, dix ans avant les flèches.',
      credit: 'Alfred Guesdon, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Janin_-_La_Bretagne,_1844_-_p588.jpg',
    },
    {
      src: `${C}/thumb/f/f0/La_nef_et_le_ch%C5%93ur_de_la_cath%C3%A9drale_Saint-Corentin_-_A66798.jpg/1280px-La_nef_et_le_ch%C5%93ur_de_la_cath%C3%A9drale_Saint-Corentin_-_A66798.jpg`,
      year: 'v. 1912',
      caption: "La nef et le chœur en autochrome, pour les Archives de la Planète d'Albert Kahn.",
      credit: 'Stéphane Passet, musée Albert-Kahn, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:La_nef_et_le_ch%C5%93ur_de_la_cath%C3%A9drale_Saint-Corentin_-_A66798.jpg',
    },
    {
      src: `${C}/thumb/f/f3/Les_fl%C3%A8ches_de_la_cath%C3%A9drale_Saint-Corentin_-_A20397.jpg/1280px-Les_fl%C3%A8ches_de_la_cath%C3%A9drale_Saint-Corentin_-_A20397.jpg`,
      year: '1920',
      caption: 'Les flèches photographiées en couleurs le 9 mars 1920.',
      credit: 'Georges Chevalier, musée Albert-Kahn, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Les_fl%C3%A8ches_de_la_cath%C3%A9drale_Saint-Corentin_-_A20397.jpg',
    },
    {
      src: `${C}/6/60/Statue_du_roi_Gralon_-_carte_postale_-_btv1b10106836z.jpg`,
      year: 'déb. XXe s.',
      caption: 'La statue du roi Gradlon entre les tours, sur une carte postale Villard.',
      credit: 'Éditions Villard, domaine public (bibliothèque numérique Yroise)',
      page: 'https://commons.wikimedia.org/wiki/File:Statue_du_roi_Gralon_-_carte_postale_-_btv1b10106836z.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/b/b3/Quimper_-_Cath%C3%A9drale_Saint-Corentin_-_Portail_-_PA00090326_-_0001.jpg/1280px-Quimper_-_Cath%C3%A9drale_Saint-Corentin_-_Portail_-_PA00090326_-_0001.jpg`,
      caption: 'Le portail occidental, nettoyé et restauré en 2008.',
      credit: 'Thesupermat, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_-_Cath%C3%A9drale_Saint-Corentin_-_Portail_-_PA00090326_-_0001.jpg',
    },
    {
      src: `${C}/thumb/3/3b/Quimper_-_D%C3%A9tail_de_la_cath%C3%A9drale_-_012.jpg/1280px-Quimper_-_D%C3%A9tail_de_la_cath%C3%A9drale_-_012.jpg`,
      caption: 'Le roi Gradlon à cheval, entre les deux flèches.',
      credit: 'Thesupermat, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_-_D%C3%A9tail_de_la_cath%C3%A9drale_-_012.jpg',
    },
    {
      src: `${C}/thumb/d/d1/Cath%C3%A9drale_Saint-Corentin_-_int%C3%A9rieur_-_nef.jpg/1280px-Cath%C3%A9drale_Saint-Corentin_-_int%C3%A9rieur_-_nef.jpg`,
      caption: 'La nef du XVe siècle et ses voûtes aux nervures colorées.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Corentin_-_int%C3%A9rieur_-_nef.jpg',
    },
    {
      src: `${C}/a/ac/Quimper_%2829%29_Cath%C3%A9drale_Saint-Corentin_Int%C3%A9rieur_05.JPG`,
      caption: 'Le triforium du chœur, la partie la plus ancienne de la cathédrale gothique.',
      credit: 'GO69, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_(29)_Cath%C3%A9drale_Saint-Corentin_Int%C3%A9rieur_05.JPG',
    },
    {
      src: `${C}/thumb/1/1f/Quimper_Cath%C3%A9drale_Saint-Corentin_Int%C3%A9rieure_Vitrail_01.jpg/1280px-Quimper_Cath%C3%A9drale_Saint-Corentin_Int%C3%A9rieure_Vitrail_01.jpg`,
      caption: "Un des vitraux de la cathédrale.",
      credit: 'Zairon, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_Cath%C3%A9drale_Saint-Corentin_Int%C3%A9rieure_Vitrail_01.jpg',
    },
    {
      src: `${C}/thumb/c/c1/Quimper_8_Cath%C3%A9drale_Santik_Du_Saint_Jean_Discaleat.jpg/1280px-Quimper_8_Cath%C3%A9drale_Santik_Du_Saint_Jean_Discaleat.jpg`,
      caption: 'Santig Du, « le petit saint noir », dans le tournant sud du chœur.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_8_Cath%C3%A9drale_Santik_Du_Saint_Jean_Discaleat.jpg',
    },
    {
      src: `${C}/thumb/a/ad/Mgr_Bertrand_de_Rosmadec_tombeau_cath%C3%A9drale_Quimper.jpg/1280px-Mgr_Bertrand_de_Rosmadec_tombeau_cath%C3%A9drale_Quimper.jpg`,
      caption: "Le tombeau de Bertrand de Rosmadec, l'évêque qui lança la nef et les tours.",
      credit: 'Hervé Queinnec (archives diocésaines de Quimper), CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Mgr_Bertrand_de_Rosmadec_tombeau_cath%C3%A9drale_Quimper.jpg',
    },
  ],
  videos: [
    {
      title: 'La cathédrale restaurée (1999)',
      caption: "Archive de FR3 (Ina) : après dix ans de travaux, la cathédrale retrouve ses couleurs du XVe siècle.",
      embed: 'https://fresques.ina.fr/ouest-en-memoire/export/player/Region00248',
      page: 'https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00248/la-cathedrale-saint-corentin-a-quimper.html',
      poster: 'https://fresques.ina.fr/ouest-en-memoire/media/imagette/512x384/Region00248',
    },
  ],
  practical: [
    { icon: 'church', title: 'Horaires', text: "Ouverte tous les jours, en général de 8h30 à 12h et de 13h30 à 18h30 en semaine, et jusqu'à 19h30 le dimanche après-midi. Pas de visite pendant les offices." },
    { icon: 'hike', title: 'Montée de la flèche sud', text: "Avec un guide de la ville, une fois par mois en saison basse (le dernier dimanche) et plus souvent l'été : un peu plus de 200 marches, 45 minutes, à partir de 8 ans, groupes limités et sans gros sac. Payant, sur réservation en ligne sur quimper.bzh." },
    { icon: 'users', title: 'Visites guidées', text: "En été, les guides du service Ville d'art et d'histoire proposent une visite de la cathédrale, de la façade à la restitution des couleurs, avec rendez-vous sous le porche. Les guides de l'association SPREV accueillent aussi les visiteurs en juillet et en août." },
    { icon: 'clock', title: 'Pardon', text: 'Le pardon de Saint-Corentin a lieu le dimanche qui suit le 12 décembre.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: 'Le poisson de saint Corentin',
      paragraphs: [
        "Au temps du roi Gradlon, Corentin vivait en ermite sur l'actuelle commune de Plomodiern. Il se nourrissait d'un seul petit poisson : chaque jour, il en coupait une tranche pour son repas et le remettait dans l'eau, où il redevenait aussitôt entier.",
        "Un jour, Gradlon s'égare en chassant dans la grande forêt du Porzay et arrive, affamé, avec toute sa troupe, à l'ermitage. Avec son seul petit poisson, Corentin nourrit le roi et tous ses hommes. Ébloui, Gradlon lui donne son château, au confluent, et le fait premier évêque de la Cornouaille.",
      ],
      truth: "Le récit vient de la vie latine de saint Corentin, rédigée au Moyen Âge, et des Vies des saints de Bretagne du dominicain Albert Le Grand (1637). On ne sait presque rien du Corentin historique, considéré comme le premier évêque de Quimper. Le poisson est devenu son emblème : tu le verras sur les vitraux, et le guide diocésain y lit un symbole de l'eucharistie. Un vitrail de 1856, dans la chapelle Saint-Pierre, montre aussi Mgr Graveran offrant les flèches à saint Corentin.",
      teller: "Vie latine de saint Corentin ; Albert Le Grand (1637) ; texte de Lionel Jacq pour l'office de tourisme",
      source: { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes » (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    },
    {
      kind: 'Légende',
      title: 'Le Christ qui saigna trois gouttes',
      paragraphs: [
        "Avant de partir pour la croisade, un chevalier confia sa fortune à un ami. À son retour, l'ami nia avoir jamais rien reçu. Le chevalier l'amena devant le crucifix du chevet de la cathédrale pour lui faire jurer qu'il disait vrai.",
        "Au moment du faux serment, le Christ versa trois gouttes de sang. On montre encore le linge taché de ce sang, conservé avec la tête romane du Christ, décapitée à la Révolution.",
      ],
      truth: "La légende est rapportée par le guide de visite du diocèse. Aucune autre source ne la date. Le crucifix et sa tête de Christ romane ont bien souffert des saccages de 1793.",
      teller: 'Tradition rapportée par le guide diocésain de la cathédrale',
      source: { label: 'Infobretagne : la cathédrale Saint-Corentin (guide diocésain)', url: 'https://www.infobretagne.com/quimper-cathedrale-corentin.htm' },
    },
    {
      kind: 'Tradition',
      title: 'Santig Du, tombé de la charrette',
      paragraphs: [
        "Le 12 décembre 1793, jour de la fête de saint Corentin, on charge sur des charrettes les statues de la cathédrale pour les brûler. En chemin, une statue de Santig Du, le petit saint noir, tombe sur le pavé.",
        "Une matrone quimpéroise la ramasse et la cache chez elle. C'est cette statue du XVIIe siècle que l'on voit aujourd'hui dans le tournant sud du chœur.",
      ],
      truth: "Le saccage du 12 décembre 1793 est bien attesté : les statues et les tableaux ont brûlé au pied du mont Frugy. Le sauvetage de la statue de Santig Du relève de la tradition locale. Le personnage est historique : Jean Discalceat, franciscain du couvent de Quimper, mort de la peste en 1349.",
      teller: "Tradition quimpéroise, rapportée par Lionel Jacq pour l'office de tourisme",
      source: { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes » (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    },
  ],
  sources: [
    { label: 'POP (Mérimée) : cathédrale Saint-Corentin, PA00090326', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090326' },
    { label: 'Diocèse de Quimper et Léon : notice des églises de Quimper (PDF)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/Quimper.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : la cathédrale Saint-Corentin', url: 'https://www.quimper-tourisme.bzh/cathedrale-saint-corentin/' },
    { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes », textes de Lionel Jacq (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : dossier de presse 2025 (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2025/02/DP-2025-ot-quimper-cornouaille-pour-numerique-compressed.pdf' },
    { label: 'Ville de Quimper : programme des visites guidées, octobre 2026 à mars 2027 (PDF, office de tourisme)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/09/programme-visites-guidees-quimper-octobre-2026-mars-2027_compressed.pdf' },
    { label: 'DRAC Bretagne : la cathédrale de Quimper a retrouvé son chemin de croix (2025)', url: 'https://www.culture.gouv.fr/regions/drac-bretagne/Actualites/la-cathedrale-de-quimper-a-retrouve-son-chemin-de-croix' },
    { label: "Ina, L'Ouest en mémoire : la cathédrale Saint-Corentin à Quimper (FR3, 1999)", url: 'https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00248/la-cathedrale-saint-corentin-a-quimper.html' },
    { label: "Infobretagne : construction de la cathédrale (chronologie de R.-F. Le Men et texte d'Alexandre Thomas)", url: 'https://www.infobretagne.com/quimper-cathedrale-construction.htm' },
    { label: 'Infobretagne : la cathédrale Saint-Corentin (guide diocésain)', url: 'https://www.infobretagne.com/quimper-cathedrale-corentin.htm' },
    { label: "Infobretagne : l'église cathédrale de Quimper (description et dimensions)", url: 'https://www.infobretagne.com/quimper-eglise-cathedrale.htm' },
    { label: 'Wikipédia : Cathédrale Saint-Corentin de Quimper', url: 'https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Corentin_de_Quimper' },
  ],
  pois: [],
};
