// Fiche : Le diable du Juch, église Notre-Dame du Juch (Le Juch, Pays de Douarnenez)
// Sources lues le 5 décembre 2026 : notices Mérimée PA00090014 et Palissy PM29000374 à PM29000379 (POP), notice
// de l'église par le diocèse de Quimper et Léon, livret « Patrimoine religieux » de la Ville de Douarnenez, guides de
// l'office de tourisme du Pays de Douarnenez (guide groupes 2018, guide d'appel, Discovering Douarnenez Bay),
// infobretagne (Le Juch, d'après les chanoines Peyron et Abgrall, 1914), G. Le Moigne, « La baronnie du Juch »,
// Bulletin de la Société archéologique du Finistère, 1997, et Wikipédia (Le Juch : L. Le Guennec 1930, H. Friant,
// Bleiz Nevet, L'Ouest-Éclair) comme base de départ.
// Non accessible : le livret découverte du Juch (douarnenez-tourisme.com, fichier retiré, erreur 410).
// Veille du 5 décembre 2026 : Office public de la langue bretonne (noms de lieux du Juch, 2005).
import { C } from './media.js';

export default {
  id: 'diable-du-juch',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: 'Le diable du Juch, le démon qui chiquait le tabac des marins',
  shortTitle: 'Le diable du Juch',
  commune: 'Le Juch · Penn Sardin',
  coords: [-4.2557, 48.0664],
  category: 'Église classée',
  protections: [{ type: 'mh-classe', detail: 'église et croix · 1916' }],
  teaser:
    "Dans l'église du Juch, un démon cornu grimace sous les pieds de saint Michel. Les marins de Douarnenez venaient lui glisser leurs vieilles chiques et leurs mégots entre les crocs pour conjurer le mauvais sort. Pousse la porte et va saluer le plus célèbre diable de Cornouaille.",
  hero: {
    src: `${C}/thumb/9/9b/Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_15.jpg/1280px-Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_15.jpg`,
    alt: "La façade sud de l'église Notre-Dame du Juch, avec son clocher à balustrades et son porche",
    credit: 'Fab5669, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XVIIe s.', label: 'le groupe sculpté de saint Michel et du diable', short: 'le diable' },
    { value: '1668', label: 'date inscrite sur le chevet de l\'église', short: 'le chevet' },
    { value: '1916', label: "classement de l'église et de sa croix aux monuments historiques", short: 'classée MH' },
  ],
  funFact: {
    title: 'Un diable fumeur malgré lui',
    text: "Au XXe siècle, les marins de Douarnenez et de Pouldavid venaient au Juch déposer leurs chiques usagées et leurs bouts de cigarettes entre les mâchoires du diable, pour éloigner le mauvais sort avant de partir en mer. En 1930, Louis Le Guennec notait qu'ils veillaient à ce qu'il en ait toujours « une ample provision ».",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le Juch, Ar Yeuc'h en breton, est un ancien bourg féodal perché entre la vallée du Névet et la montagne de Locronan, à sept kilomètres de Douarnenez. Son nom viendrait d'un mot qui désigne un perchoir, une motte : celle où les puissants seigneurs du Juch avaient bâti leur château, dont il ne reste que des vestiges.",
        "Au pied de la butte, l'église Notre-Dame, dédiée aussi à saint Maudez, mêle un porche de la fin du XVe ou du début du XVIe siècle, un chevet daté de 1668 et un clocher élancé à double balustrade. Elle est classée monument historique depuis le 15 janvier 1916, avec la croix de granit de son enclos.",
        "À l'intérieur, tout le monde vient voir le « diable du Juch », Diaoul ar Yeuc'h : un démon mi-homme mi-bête, en bois polychrome du XVIIe siècle, terrassé par un saint Michel en armure. Mais l'église garde aussi des trésors classés : une maîtresse-vitre du XVIe siècle, deux niches à volets peints et une belle orfèvrerie.",
      ],
    },
    {
      id: 'diable',
      nav: 'Le diable',
      title: 'Le diable et les marins',
      paragraphs: [
        "Le groupe sculpté représente saint Michel triomphant du démon, une image très répandue dans les églises bretonnes. Ce qui fait la célébrité de celui du Juch, c'est sa victime : un diable cornu, hideux et grimaçant, que l'on appelle dans toutes les paroisses voisines le Diable du Juch, notaient déjà les chanoines Peyron et Abgrall en 1914.",
        "Au XXe siècle, il attire les curieux et surtout les marins de Douarnenez. Dans un geste superstitieux, ceux-ci lui glissent entre les mâchoires leurs vieilles chiques de tabac et leurs mégots, pour conjurer le mauvais sort avant de prendre la mer. L'historien Louis Le Guennec s'en amuse en 1930 : la pratique « n'ajoutait rien aux charmes déjà minimes du pauvre diable ».",
        "Le Guennec raconte aussi qu'un recteur, lassé de ces offrandes, aurait fini par supprimer le diable et le remplacer par un autre ange déchu « d'aspect si cocassement bénévole » que les fidèles, déconcertés, auraient renoncé à lui offrir du tabac. Les notices actuelles datent pourtant le groupe exposé du XVIIe siècle : les sources consultées ne disent pas clairement si le diable que tu vois est l'original ou son remplaçant.",
      ],
    },
    {
      id: 'eglise',
      nav: "L'église",
      title: "Une église de seigneurs et de pèlerins",
      paragraphs: [
        "L'édifice a été profondément remanié aux XVIIe et XVIIIe siècles, et ses murs se lisent comme un registre : noms de recteurs, de curés et de fabriciens gravés avec les dates de 1652 sur le porche, 1668 et 1702 dans le chœur, 1720 sur la porte, 1730 sur une tourelle. Le porche, voûté d'ogives, porte à sa clef le lion des seigneurs du Juch. À l'intérieur, la nef sombre, haute et lambrissée, cache un ancien système de vases acoustiques au-dessus des piliers.",
        "Dans le chœur, deux niches gothiques à volets peints abritent la Vierge et l'ange Gabriel, sculptés au XVIe siècle : une Annonciation, classée en 1906. Les volets racontent la vie de la Vierge et l'enfance du Christ, dans un style proche des primitifs flamands. La maîtresse-vitre du XVIe siècle, classée elle aussi en 1906, montre la Crucifixion ; une donatrice à genoux y porte une robe aux armes du Juch, un lion d'argent sur fond d'azur, et de Pont-l'Abbé.",
        "Près du porche, un vitrail de 1884 représente curieusement Clovis en armure. Le maître-autel et les autels latéraux sont du XVIIIe siècle, la chaire de 1858. Le trésor compte deux calices du XVIIe siècle, dont un de l'orfèvre quimpérois Jacques Hamon, un ciboire en argent et une châsse-reliquaire de l'orfèvre quimpérois Joseph Bernard, tous classés en 1955. La châsse renferme un petit os de saint Maudez.",
      ],
    },
    {
      id: 'pardons',
      nav: 'Les pardons',
      title: 'Notre-Dame du Juch, la protectrice des marins',
      paragraphs: [
        "Longtemps simple trève de Ploaré, Le Juch n'est devenu paroisse qu'en 1844. Pourtant, son église attirait les foules : en 1637 déjà, le clergé de Ploaré montait au Juch le lundi de Pâques pour le pardon. En 1856, le recteur Jossin écrit que le jeune marin de Douarnenez appelé au service de l'État ne quitte pas son foyer sans venir saluer Notre-Dame du Juch.",
        "Au début du XXe siècle, le village vit au rythme de trois pardons : le lundi de Pâques, premier pardon de la contrée, celui de la mi-août, Pardonn an anter Eost, et celui de saint Maudez au seuil de l'hiver. Hervé Friant, enfant du Juch, se souvient des trains bondés de Douarnenistes qui déferlaient sur le bourg. En 1913, L'Ouest-Éclair compte 5 000 personnes au pardon.",
      ],
    },
    {
      id: 'seigneurs',
      nav: 'Les seigneurs',
      fold: true,
      title: 'Les sires du Juch, une grande famille de Cornouaille',
      paragraphs: [
        "La famille du Juch apparaît avec Hervé Ier, présent en 1203 à l'assemblée de Vannes qui rejette les prétentions de Jean sans Terre sur la Bretagne. Ses descendants partent en croisade, et en 1294, au Livre des osts du duc, le seigneur du Juch doit un chevalier et deux écuyers : il fait jeu égal avec Névet et précède Pont-Croix.",
        "Partisans de Charles de Blois, puis hommes de confiance des ducs Jean IV et Jean V, les sires du Juch deviennent capitaines de Concarneau, de Quimper ou de Brest, chambellans et diplomates. Un Hervé du Juch meurt en Espagne en 1369, dans les troupes de Du Guesclin. Leurs devises : « Bien sûr » et « La non pareille ».",
        "En 1501, l'héritière Marie du Juch épouse Tanguy du Chastel, et la baronnie passe à d'autres familles. En 1638, quand le marquis de Rosmadec en prend possession, le château n'est plus qu'un amas de « vieilles mazures et ruynes ». En 1971, le dégagement de son puits, profond d'une trentaine de mètres, a livré de nombreuses poteries du Moyen Âge.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Des volets vendus en douce', text: "À l'origine, chaque niche de l'Annonciation avait trois volets peints. Vers 1845 ou 1850, le recteur en vendit deux à un marchand ou à un amateur, ce qui provoqua les protestations des paroissiens. Il manque depuis quatre scènes et deux personnages." },
        { title: 'Le blé qui pousse en une nuit', text: "Sur un volet, cherche la légende du semeur : pendant la fuite en Égypte, la Vierge demande à un paysan de ne pas la trahir. Son blé mûrit aussitôt. Quand les soldats d'Hérode demandent s'il a vu passer une femme et son bébé, il répond, sans mentir, qu'elle est passée quand il semait son blé." },
        { title: "L'huile de l'ange Gabriel", text: "Une banderole dans l'église rappelle que le 21 août 1642, le père Maunoir obtint ici le don des guérisons en remplissant la fiole de Michel Le Nobletz avec l'huile de la lampe qui brûlait devant l'ange Gabriel. Les deux missionnaires auraient opéré des guérisons avec cette huile." },
        { title: 'Trois tours à genoux', text: "En 1856, le recteur Jossin raconte avoir vu un vieux matelot de Douarnenez, Guillaume Billon, faire trois fois le tour de la nef à genoux nus, les larmes aux yeux. Entre Alger et Marseille, la foudre était tombée sur son navire chargé de soufre : seuls deux hommes sur huit avaient survécu." },
        { title: 'La procession contre le choléra', text: "En 1849, le choléra a déjà fait seize victimes au bourg du Juch. Le peuple réclame une procession, cierge à la main et bannière de la Vierge en tête. Le recteur rapporte que l'épidémie disparut aussitôt, ce que les habitants tinrent pour un miracle." },
        { title: 'Six cents francs pour Ploaré', text: "En 1840, les habitants supplient l'évêque de faire du Juch une paroisse. Leur argument : non seulement Ploaré ne les aide pas, mais leur marguillier envoie chaque année plus de six cents francs à la fabrique de l'église-mère. Ils obtiennent gain de cause en 1844." },
        { title: 'Un gâteau pour le seigneur', text: "Dans les comptes de 1761, le trésorier de la trève note avoir payé « pour un gâteau au seigneur de Keratry, le 15 Août, comme de droit et de coutume », la somme de dix sols." },
        { title: 'Le vin clairet des barons', text: "Le puits du château a livré des pichets à bec venus de Saintonge, fabriqués entre 1250 et 1350. De quoi faire dire aux archéologues Pierre-Roland Giot et Jean-Laurent Monnier que les barons du Juch « devaient apprécier le vin clairet »." },
        { title: 'Des reliques venues de Rome', text: "La châsse d'argent renferme, avec un petit os de saint Maudez, des reliques de saint Fortunat et de saint Bénilde, rapportées de Rome par Clet de Jauréguy, recteur de Plouzané, et authentifiées par l'évêque de Quimper en juin 1690." },
        { title: 'Douarnenez, annexe de Ploaré', text: "Le décret sur les paroisses du district de Pont-Croix, présenté à l'Assemblée le 11 septembre 1791, garde Ploaré comme paroisse et lui donne deux succursales, c'est-à-dire deux églises annexes : Le Juch et Douarnenez." },
        { title: 'Un curé caché à Kernuz', text: "En 1790, Jean Kerneau, curé de la trève du Juch, refuse de prêter serment à la Constitution civile du clergé. Il se cache au château de Kernuz, à Treffiagat, sa paroisse natale. Arrêté le 5 juin 1793, il est envoyé sur les pontons de Rochefort, des navires-prisons, et libéré en avril 1795. Il devient ensuite recteur de Treffiagat, puis de Pont-l'Abbé." },
        { title: 'Le bulletin Kanned ar Yeuch', text: "Au début du XXe siècle, le recteur publie un bulletin paroissial en breton, Kanned ar Yeuch. En 1913, il s'y plaint des « vauriens de la ville », casquette sur la tête et cigarette au bec, qui crient sur le chemin de la procession. Plus triste encore, selon lui : les jeunes du pays qui délaissent leur pardon pour aller voir les termaji, les « forains », de Quimper." },
        { title: "Les Diables du Juc'h", text: "Le club de football du village, créé en 1966, s'appelle les Diables du Juc'h, en hommage à la statue de l'église. En 2020, il a atteint le 4e tour de la Coupe de France." },
        { title: 'Pourquoi un J ?', text: "En breton, on dit Ar Yeuc'h, avec un son « y ». Selon l'Office public de la langue bretonne, le mot est parent de yoc'h, « le tas, le monceau », et viendrait d'un vieux celtique *iukko- désignant la place forte perchée au-dessus d'un ruisseau. Le J français serait né d'une erreur de lecture : dans les actes médiévaux (Jugum en 1254, Juch en 1373), le j se prononçait « y ». Le c'h final, que le français ne sait pas dire, est devenu un « k »." },
        { title: 'Le baron à cheval', text: "Près de l'église, une statue équestre représente le baron du Juch. Elle est l'œuvre d'Hervé Goaer, sculpteur du village, en 1952 ; on lui doit aussi le groupe de sainte Anne et de la Vierge dans l'église, en 1941." },
      ],
    },
  ],
  timeline: [
    { year: '1203', text: "Hervé du Juch, premier seigneur connu, siège à l'assemblée de Vannes." },
    { year: '1249', text: "Selon la tradition, le sire du Juch invoque Notre-Dame du Juch à Damiette." },
    { year: 'XVIe s.', text: "Porche, niches de l'Annonciation et maîtresse-vitre de la Crucifixion." },
    { year: '1595', text: "Selon l'historien Jean Baudry (1920), les troupes du ligueur La Fontenelle massacrent 1 500 paysans dans la lande du Juch." },
    { year: '1638', text: 'Le marquis de Rosmadec prend possession d\'un château en ruine.' },
    { year: '1668', text: "Date inscrite sur le chevet ; l'église est agrandie au XVIIe siècle." },
    { year: 'XVIIe s.', text: 'Sculpture du groupe de saint Michel terrassant le diable.' },
    { year: '1791', text: 'Le Juch et Douarnenez deviennent des succursales de la paroisse de Ploaré.' },
    { year: '1844', text: 'La trève du Juch devient une paroisse indépendante de Ploaré.' },
    { year: '1884', text: 'Ouverture de la ligne de chemin de fer Quimper-Douarnenez, avec une gare au Juch (fermée en 1988).' },
    { year: '1916', text: "Classement de l'église et de la croix de l'enclos aux monuments historiques." },
    { year: '1930', text: "Louis Le Guennec décrit les chiques offertes au diable par les marins." },
    { year: '2016-2019', text: "Restauration de la charpente et de la voûte de l'église." },
  ],
  archives: [
    {
      src: `${C}/b/b8/Pardon_du_Juch.jpg`,
      year: 'v. 1910',
      caption: 'Le pardon du Juch : la sortie de la procession, sur une carte postale.',
      credit: 'Neurdein, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Pardon_du_Juch.jpg',
    },
    {
      src: `${C}/f/fd/Louis_Le_Guennec_Ch%C3%A2teau_Juch.jpg`,
      year: '1928',
      caption: 'Les ruines du château du Juch, dessinées par Louis Le Guennec pour la revue Feiz ha Breiz.',
      credit: 'Louis Le Guennec, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Louis_Le_Guennec_Ch%C3%A2teau_Juch.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/0/08/261_Le_Juch_Eglise_paroissiale.jpg/1280px-261_Le_Juch_Eglise_paroissiale.jpg`,
      caption: 'Le diable du Juch, terrassé par saint Michel.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:261_Le_Juch_Eglise_paroissiale.jpg',
    },
    {
      src: `${C}/thumb/a/a1/257_Le_Juch_Eglise_paroissiale.jpg/1280px-257_Le_Juch_Eglise_paroissiale.jpg`,
      caption: "La nef, haute et sombre, sous sa voûte lambrissée.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:257_Le_Juch_Eglise_paroissiale.jpg',
    },
    {
      src: `${C}/thumb/9/9c/266_Le_Juch_Eglise_paroissiale.jpg/1280px-266_Le_Juch_Eglise_paroissiale.jpg`,
      caption: 'Notre-Dame du Juch, entourée des ex-votos des fidèles.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:266_Le_Juch_Eglise_paroissiale.jpg',
    },
    {
      src: `${C}/thumb/3/3c/269_Le_Juch_Eglise_paroissiale.jpg/1280px-269_Le_Juch_Eglise_paroissiale.jpg`,
      caption: "La banderole qui rappelle le don des guérisons reçu par le père Maunoir en 1642.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:269_Le_Juch_Eglise_paroissiale.jpg',
    },
    {
      src: `${C}/thumb/2/26/Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_12.jpg/1280px-Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_12.jpg`,
      caption: 'Le porche sud, la partie la plus ancienne de l\'église.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_12.jpg',
    },
    {
      src: `${C}/thumb/a/ab/Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_18.jpg/1280px-Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_18.jpg`,
      caption: 'Le chevet à pans coupés, daté de 1668.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Juch_-_%C3%A9glise_Notre-Dame-et-Saint-Maudez_18.jpg',
    },
    {
      src: `${C}/thumb/b/b6/Le_Juch_-_statue_du_baron_du_Juch.jpg/1280px-Le_Juch_-_statue_du_baron_du_Juch.jpg`,
      caption: 'La statue équestre du baron du Juch, par Hervé Goaer (1952).',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Juch_-_statue_du_baron_du_Juch.jpg',
    },
    {
      src: `${C}/thumb/1/17/Pardon_du_JUCH_%28Finist%C3%A8re%29_%2851553825584%29.jpg/1280px-Pardon_du_JUCH_%28Finist%C3%A8re%29_%2851553825584%29.jpg`,
      caption: 'Au pardon du Juch, les fidèles passent sous les reliques.',
      credit: 'Claude Lacourarie, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Pardon_du_JUCH_(Finist%C3%A8re)_(51553825584).jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'car', title: 'Accès', text: "Le Juch est à 7 km de Douarnenez, entre Douarnenez et Quimper. L'église est au cœur du bourg, place de l'Église." },
    { icon: 'route', title: 'À vélo ou à pied', text: "La voie verte aménagée sur l'ancienne voie ferrée relie Douarnenez au Juch, puis continue vers Quimper. Le bois du Névet, tout proche, offre de belles balades." },
    { icon: 'church', title: 'Ouverture', text: "Pour les horaires d'ouverture de l'église, renseigne-toi auprès de l'office de tourisme du Pays de Douarnenez avant de venir. L'office propose aussi des visites commentées du bourg." },
    { icon: 'warn', title: 'Respect du lieu', text: "L'église est un lieu de culte : pas de chique ni de mégot pour le diable, la tradition appartient au passé !" },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources citées)
  legends: [
    {
      kind: 'Légende',
      title: 'La cloche portée par le diable',
      paragraphs: [
        "L'église du Juch était l'une des plus belles qu'on puisse voir, mais son clocher n'avait pas de cloche, à peine un modeste grelot. Hervé du Juch, gentilhomme riche de rentes, partit avec son meilleur char et ses meilleurs chevaux chercher la cloche neuve de saint Maudez. Au retour, son char s'embourba dans les marais de l'Ellez, au pied des monts d'Arrée.",
        "Un homme à la longue barbe, au visage effrayant et aux pieds de corne, s'approcha : « Pour vous porter secours, je vous porterai votre cloche, du marais jusqu'à votre église. En dédommagement, je vous demande seulement d'avoir un jour mon image. » Seul au milieu des marais, Hervé finit par accepter. Le diable chargea la cloche sur ses épaules. Dans le chemin creux près de la carrière du Roc'hou, il s'arrêta pour souffler, et ses sabots s'enfoncèrent dans la pierre. Le lendemain matin, le bedeau trouva la cloche déjà installée dans le clocher.",
        "Hervé tint parole : il fit sculpter la statue promise par le meilleur sculpteur du pays, qui prit pour modèle un vieux meunier. Sur le conseil du recteur, on la plaça sous les pieds de saint Michel. Depuis, les gens accoururent en foule voir le diable du Juch.",
      ],
      truth: "La pierre aux empreintes, sur le chemin du Juch, a bel et bien existé : selon le même conteur, les carriers du Roc'hou l'ont fait sauter à la dynamite pour élargir la route. Le groupe de l'église est un saint Michel terrassant le démon du XVIIe siècle, un thème courant dans l'art religieux breton.",
      teller: "Bleiz Nevet (l'abbé Germain Horellou, 1864-1923, de Kerlaz), récit traduit du breton",
      source: {
        label: "Wikipédia : Le Juch, section Légendes (d'après Bleiz Nevet)",
        url: 'https://fr.wikipedia.org/wiki/Le_Juch',
      },
    },
    {
      kind: 'Tradition',
      title: '« Nostre-Dame du Juch, à nostre ayde ! »',
      paragraphs: [
        "En 1249, l'armée de saint Louis débarque devant Damiette, en Égypte. La tradition raconte que le lendemain, au cœur de la bataille, le sire du Juch, qui commandait un corps de croisés bretons, lança vers le ciel ce cri : « Nostre-Dame du Juch, à nostre ayde ! »",
        "C'est pour cela, dit-on, que l'église du village a pour patronne Notre-Dame.",
      ],
      truth: "L'historien Gérard Le Moigne juge probable qu'Hervé II du Juch ait participé à cette croisade, car en 1254 c'est sa femme Havoise qui gère la seigneurie. Mais le cri lui-même relève de la tradition populaire.",
      teller: 'Tradition populaire, rapportée par les chanoines Peyron et Abgrall (1914)',
      source: {
        label: 'G. Le Moigne : La baronnie du Juch, Bulletin de la Société archéologique du Finistère, 1997, p. 375-402',
        url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1997.html',
      },
    },
    {
      kind: 'Légende',
      title: 'La Non Pareille',
      paragraphs: [
        "Pendant que le seigneur du Juch guerroyait en Terre sainte, sa femme s'enferma dans la plus haute tour du donjon. Sept ans durant, elle refusa de parler à âme qui vive.",
        "Sa réclusion ne prit fin que le jour où le chevalier, revenu de Palestine, sonna du cor devant le pont-levis. Pour honorer une vertu si rare, les sires du Juch prirent pour cri « La Non Pareille ».",
      ],
      truth: "Le cri « La non pareille » figure bien parmi les devises de la famille du Juch, avec « Bien sûr ». L'histoire de la châtelaine recluse, elle, n'est connue que par la tradition.",
      teller: 'Louis Le Guennec, Vieux souvenirs bas-bretons (1930)',
      source: {
        label: "Wikipédia : Le Juch (citation de Louis Le Guennec, 1930) ; devises d'après Pol Potier de Courcy, via infobretagne",
        url: 'https://www.infobretagne.com/juch.htm',
      },
    },
  ],
  sources: [
    { label: "Office public de la langue bretonne : noms de lieux du Juch, étude normative (2005), notice Ar Yeuc'h", url: 'https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=3437&path=e6%2F3437_739_Ar-Yeuc-h-2005.pdf' },
    { label: 'POP (Mérimée) : église Notre-Dame du Juch, PA00090014', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090014' },
    { label: "POP (Palissy) : groupe sculpté de la Vierge et l'ange Gabriel, PM29000374", url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000374' },
    { label: 'POP (Palissy) : verrière de la Crucifixion, PM29000375', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000375' },
    { label: 'POP (Palissy) : calice et patène de Jacques Hamon, PM29000376', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000376' },
    { label: 'POP (Palissy) : calice et patène, PM29000377', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000377' },
    { label: 'POP (Palissy) : ciboire, PM29000378', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000378' },
    { label: 'POP (Palissy) : châsse-reliquaire de Joseph Bernard, PM29000379', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000379' },
    { label: 'Diocèse de Quimper et Léon : notice de l\'église Notre-Dame du Juch', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/JUCH.pdf' },
    { label: 'Ville de Douarnenez : livret « Patrimoine religieux » (église Notre-Dame du Juch, le Diable du Juch)', url: 'https://www.douarnenez.bzh/wp-content/uploads/2022/06/Livret-patrimoine-religieux-version-web.pdf' },
    { label: "Office de tourisme du Pays de Douarnenez : guide groupes 2018 (Le Juch, l'ancienne motte féodale)", url: 'https://www.port-musee.org/wp-content/uploads/2018/04/Guide-groupe-Pays-Douarnenez-2018BD.pdf' },
    { label: "Office de tourisme du Pays de Douarnenez : guide d'appel (voie verte, Le Juch)", url: 'https://cdt29.media.tourinsoft.eu/upload/Guide-d-appel.pdf' },
    { label: 'Office de tourisme du Pays de Douarnenez : Discovering Douarnenez Bay', url: 'https://cdt29.media.tourinsoft.eu/upload/Discovering-Douarnenez-Bay.pdf' },
    { label: 'Infobretagne : Le Juch (histoire, patrimoine, noblesse, d\'après Peyron et Abgrall, 1914)', url: 'https://www.infobretagne.com/juch.htm' },
    { label: 'G. Le Moigne : La baronnie du Juch, Bulletin de la Société archéologique du Finistère, t. CXXVI, 1997, p. 375-402', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1997.html' },
    { label: 'Archives parlementaires : décret concernant les paroisses du district de Pont-Croix, séance du 11 septembre 1791 (Persée)', url: 'https://www.persee.fr/doc/arcpa_0000-0000_1888_num_30_1_12479_t1_0560_0000_4' },
    { label: 'Wikipédia : Le Juch, sections Révolution française et XIXe siècle (d\'après Peyron et Abgrall, J. Baudry, Kanned ar Yeuch)', url: 'https://fr.wikipedia.org/wiki/Le_Juch#Révolution_française' },
    { label: 'Wikipédia : Le Juch (L. Le Guennec, H. Friant, Bleiz Nevet, L\'Ouest-Éclair)', url: 'https://fr.wikipedia.org/wiki/Le_Juch' },
    { label: 'Wikimedia Commons : église Notre-Dame-et-Saint-Maudez du Juch', url: 'https://commons.wikimedia.org/wiki/Category:%C3%89glise_Notre-Dame-et-Saint-Maudez_du_Juch' },
  ],
  pois: [],
};
