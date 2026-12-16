// Fiche : Pont-Croix
// Sources lues le 30 novembre 2026 : notices Mérimée (église, Marquisat), diocèse de Quimper (notice de
// l'église), Tourisme Bretagne, office de tourisme du Cap Sizun, The Connexion (Best Tourism Village),
// et Wikipédia (Pont-Croix, Église Notre-Dame-de-Roscudon) comme base de départ.
import { C } from './media.js';

export default {
  id: 'pont-croix',
  available: true,
  icon: 'town',
  tags: ['ville', 'histoire'],
  title: 'Pont-Croix, la petite cité aux ruelles pavées',
  shortTitle: 'Pont-Croix',
  commune: 'Pont-Croix',
  coords: [-4.4872, 48.041],
  category: 'Petite cité de caractère',
  labels: ['Petite Cité de Caractère', 'Best Tourism Village 2025'],
  protections: [{ type: 'mh-classe', detail: '1862' }, { type: 'pcc' }],
  teaser:
    "Une flèche de pierre si belle qu'elle a servi de modèle à la cathédrale de Quimper, des ruelles pavées qui dégringolent vers le Goyen et un village couronné par l'ONU en 2025, une première en France. Pose ta voiture et suis les rues Chères.",
  hero: {
    src: `${C}/thumb/d/de/Exterior_of_Coll%C3%A9giale_Notre-Dame-de-Roscudon_%2801%29.jpg/1280px-Exterior_of_Coll%C3%A9giale_Notre-Dame-de-Roscudon_%2801%29.jpg`,
    alt: 'La collégiale Notre-Dame-de-Roscudon, son porche sud et sa flèche',
    credit: 'Chris06, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '2025', label: 'premier village de France élu Best Tourism Village', short: 'Best Tourism Village' },
    { value: 'XIIIe s.', label: 'fondation de Notre-Dame-de-Roscudon', short: 'la collégiale' },
    { value: '1862', label: 'classement de l\'église aux monuments historiques', short: 'classée MH' },
  ],
  funFact: {
    title: 'Un bateau de pêche dans le chœur',
    text: "Lève les yeux dans le chœur de Notre-Dame-de-Roscudon : sur la sablière, la poutre sculptée qui court en haut du mur, un bateau de pêche est taillé en bas-relief.",
  },
  records: [
    { medal: 'or', scope: 'France', title: 'Le premier village de France élu « Best Tourism Village »', text: 'Par ONU Tourisme, en octobre 2025, parmi 52 villages du monde.', more: "En 2025, ONU Tourisme a distingué 52 villages dans le monde pour leur tourisme durable, la qualité de vie de leurs habitants et leur patrimoine. Pont-Croix, 1 635 habitants, est le premier village de France à recevoir ce titre, créé en 2021. La distinction salue aussi le travail mené dans le cadre de la démarche Petites Cités de Caractère." },
    { medal: 'bronze', scope: 'Bretagne', title: 'La flèche qui a servi de modèle à la cathédrale de Quimper', text: 'Pour achever les flèches de Saint-Corentin, au XIXe siècle.', more: "La flèche de Notre-Dame-de-Roscudon, avec sa double galerie et ses clochetons d'angle, a servi de modèle à l'architecte diocésain Joseph Bigot pour terminer, au XIXe siècle, les flèches restées inachevées de la cathédrale Saint-Corentin de Quimper." },
  ],
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au fond de la ria du Goyen, à quelques kilomètres d'Audierne, Pont-Croix est née d'une motte féodale puis d'un château, bâtis sur un promontoire au-dessus de la rivière. Aujourd'hui, on voit d'abord la flèche de Notre-Dame-de-Roscudon, qui domine les maisons de granit serrées autour d'elle.",
        "Petite Cité de Caractère de Bretagne, la ville a gardé de belles demeures du XVe au XIXe siècle, des ruelles pavées et des escaliers qui descendent jusqu'au pont et à l'ancien port. En 2025, elle est devenue le premier village de France élu « Best Tourism Village » par ONU Tourisme.",
        "La flèche de Roscudon, élevée vers 1450, culmine à 67 mètres ; elle a servi de modèle aux flèches de la cathédrale de Quimper, construites entre 1854 et 1856. L'église est classée monument historique depuis 1862.",
      ],
    },
    {
      id: 'roscudon',
      nav: 'La collégiale',
      title: 'Notre-Dame-de-Roscudon, une église qui a fait école',
      paragraphs: [
        "Fondée au XIIIe siècle par les seigneurs de Pont-Croix (dès la seconde moitié du XIIe siècle selon le chanoine Abgrall, en 1894), l'église a gardé de cette époque sa longue nef et le début du chœur ; le reste a été remanié aux XVe et XVIe siècles. Son maître d'œuvre connaissait bien les cathédrales anglaises : colonnes cantonnées de fines colonnettes, moulures en sifflet… Ce style, peut-être né à la chapelle de Languidou, s'est diffusé dans le pays bigouden et le Cap Sizun sous le nom d'« école de Pont-Croix ».",
        "Vers 1450, Jean de Rosmadec et sa femme Jeanne Thomelin font élever le clocher sur la croisée du transept. Sa flèche, avec sa double galerie et ses clochetons, servira de modèle à l'architecte diocésain Joseph Bigot pour achever au XIXe siècle les flèches de la cathédrale de Quimper. Abattue par la tempête de 1987, elle a été restaurée dans les années qui ont suivi. Au sud, le grand porche du tournant des XIVe et XVe siècles, démonté et remonté en 1691, est orné d'une grande rose et de quatre-feuilles.",
        "À l'intérieur, cherche la Cène en bois doré, un haut-relief inspiré d'une gravure de Hendrick Goltzius datée de 1585, la chaire sculptée par Jacques Calvarin en 1724, et les vitraux contemporains de Jean-Jacques Gruber, posés en 1977 et 1978. L'église est classée monument historique depuis 1862.",
      ],
    },
    {
      id: 'siege',
      nav: 'Le siège',
      title: 'Le siège du clocher, au temps de la Ligue',
      paragraphs: [
        "Pendant les guerres de la Ligue, à la fin du XVIe siècle, Guy Éder de La Fontenelle, surnommé le « brigand de la Cornouaille », ravage la région. Pont-Croix n'a pas de remparts : les habitants du Cap Sizun choisissent de se retrancher dans l'église Notre-Dame-de-Roscudon, où ils mettent leurs biens à l'abri. Le chanoine Moreau, témoin de l'époque, a raconté la suite.",
        "La Fontenelle force les barricades et l'église le jour même. Les derniers défenseurs, parmi lesquels le capitaine de La Villerouault et le recteur Jean Le Cosquer, natif de Pont-Croix, se réfugient dans la tour : on n'y accède que par un escalier si étroit que les assaillants montent un à un, repoussés à coups de grosses pierres. Faute de canon, La Fontenelle fait brûler du genêt vert dans l'escalier pour les enfumer, sans succès. Il propose alors de parlementer et jure de laisser partir les assiégés vies et biens saufs. Une fois la tour ouverte, il ne tient pas parole : ses hommes pillent le trésor entassé dans l'église.",
      ],
    },
    {
      id: 'ruelles',
      nav: 'Les ruelles',
      title: 'Des rues Chères au vieux port',
      paragraphs: [
        "La rue des Courtils et ses gloriettes, puis la Grande et la Petite rue Chère, avec leurs escaliers aux marches pavées, descendent vers le pont sur le Goyen, flanqué d'un des plus anciens moulins à marée de Bretagne. En bas, le vieux port abrité était autrefois accessible aux navires de haute mer : du XIVe au XIXe siècle, il a fait la richesse du commerce local.",
        "Près de l'église, le Marquisat est l'ancien logis des seigneurs de Pont-Croix, construit au XVe siècle. Il doit son nom à la marquise de Pont-Croix, Madame de Forcalquier, qui le possédait à la fin du XVIIIe siècle. Inscrit monument historique en 1993, il abrite aujourd'hui le musée du patrimoine.",
      ],
    },
    {
      id: 'artistes',
      nav: 'Les artistes',
      fold: true,
      title: 'Peintres, poètes et artisans',
      paragraphs: [
        "Dès la seconde moitié du XIXe siècle, la petite cité séduit peintres et écrivains. Un foyer artistique se forme autour de l'hôtel des Voyageurs : Paul de Lassence, Lionel Floch, Max Jacob ou Henri Matisse y ont séjourné.",
        "Sur l'autre rive, le quartier de Kéridreuff a eu sa fabrique de tapisseries et sa conserverie. Aujourd'hui, ébénistes, sculpteurs sur bois, potiers, maîtres verriers et peintres animent les ateliers du centre ancien.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le séminaire sauvé par Stéphane Bern', text: "Le petit séminaire, installé au XIXe siècle dans l'ancien couvent des Ursulines, a été racheté par la commune en 2015. Soutenue par la Mission Patrimoine, sa rénovation, 1,7 million d'euros, s'est achevée en 2024 et a été inaugurée par Stéphane Bern. On y trouve désormais des logements, un cabinet médical et un centre musical et culturel.", note: 5, theme: 'patrimoine' },
        { title: 'Une « collégiale » qui n\'en est pas une', text: "Tout le monde l'appelle la collégiale. Pourtant, Notre-Dame-de-Roscudon n'a jamais abrité de chapitre de chanoines ni porté ce titre avant la Révolution : le nom apparaît sous la plume d'érudits locaux au XIXe siècle. C'était à l'origine une simple trève, une dépendance de la paroisse de Beuzec-Cap-Sizun.", note: 7, theme: 'patrimoine' },
        { title: 'Une date cachée derrière la chaire', text: "Derrière la chaire, une inscription en minuscules gothiques porte « …ANNO MCCII », l'an 1202 : un indice de l'ancienneté de l'église, que les historiens datent du XIIIe siècle.", note: 6, theme: 'patrimoine' },
        { title: 'Le donateur dans le vitrail', text: "Vers 1290, Sinquin de Pont-Croix fit agrandir l'église. Une enquête de 1403 rapporte que son portrait, offrant l'édifice à la Vierge, figurait dans la grande verrière du chœur.", note: 5, theme: 'patrimoine' },
        { title: 'Un port pour la haute mer', text: "Aux grandes marées, les bateaux remontaient le Goyen jusqu'à Pont-Croix. Du XIVe au XIXe siècle, ce port à l'abri des tempêtes faisait vivre le commerce de la cité.", note: 3, theme: 'vie-autrefois' },
        { title: "La déesse aux étoiles", text: "Après les grosses pluies de l'hiver 1903-1904, la terre du camp gallo-romain de Kervénénec se tasse et les objets enfouis remontent. Un labour met au jour une statuette en terre cuite de 185 millimètres : une déesse au diadème d'étoiles, avec le mot « DIVA » dans les cheveux, un collier de sept étoiles et neuf petites étoiles sur son socle.", note: 7, theme: 'patrimoine' },
        { title: "Une chambre révélée par une charrette", text: "Le 28 novembre 1883, le sol s'effondre sous une charrette dans un champ à 300 mètres au nord de l'église. Des enfants agrandissent le trou et se glissent jusqu'à trois mètres de profondeur, dans une chambre ronde de 1,85 mètre creusée dans la roche, sous une voûte en calotte. On y trouve des tessons gallo-romains.", note: 8, theme: 'patrimoine', une: true },
        { title: "Un feu pour l’eau du baptême", text: "Au fond du bas-côté sud de Notre-Dame-de-Roscudon, un foyer construit au XVe siècle servait à chauffer l'eau baptismale, ou du moins celle avec laquelle le prêtre, le parrain et la marraine se lavaient les mains après le baptême.", note: 7, theme: 'patrimoine' },
        { title: "Saint Joseph et les pommes", text: "Dans le vitrail Renaissance de la chapelle du Rosaire, la Fuite en Égypte montre saint Joseph tendant son chapeau pour recevoir les pommes jaunes et rouges que les anges lui jettent du haut d'un arbre.", note: 7, theme: 'patrimoine' },
        { title: "Voter jusqu’à onze heures du soir", text: "En février 1790, les citoyens de Pont-Croix élisent leur première municipalité. À onze heures du soir, un seul candidat a obtenu la majorité : comme la plupart des électeurs sont des ouvriers et des journaliers qui doivent travailler le lendemain, le second tour est renvoyé à plus tard.", note: 7, theme: 'vie-autrefois', une: true },
        { title: "L’école en chaussettes", text: "En 1790, l'école partage le bâtiment de l'hôpital. Pour ne pas déranger les malades, les enfants portent leurs sabots à la main en entrant, en sortant, et même en classe quand ils doivent quitter leur place.", note: 8, theme: 'vie-autrefois' },
        { title: "Des cochons muselés", text: "Parmi les premiers arrêtés de la municipalité révolutionnaire : défense de laisser errer les bêtes, obligation de balayer devant sa porte, et ordre de museler les cochons et de leur mettre au cou un bâton d'un pied de chaque côté.", note: 7, theme: 'insolite' },
        { title: "Porzh al Listri, le port des navires", text: "Le premier débarcadère du port de Pont-Croix était l'anse de Porzh al Listri, entre le pont de Keridreuff et les quais de Pennanguer. En breton, porzh veut dire « port » ou « anse », et al listri « les navires, les vaisseaux » : le nom est attesté dès le XVe siècle, sous la forme Porz an listri. Les navires marchands, qui commerçaient par exemple avec l'Espagne, y remontaient l'estuaire et y déchargeaient à marée basse, car c'était un port d'échouage. Le long de la rive droite, d'anciens « magasins », greniers, celliers et entrepôts, en gardent la trace.", note: 6, theme: 'langue' },
        { title: "Ar Pont, tout simplement", text: "En breton, la ville s'appelle Pontekroaz, mais les bretonnants disent aussi simplement Ar Pont, « le pont ». Les formes anciennes, Pontecrois en 1306 ou Pontem Crucis, « le pont de la Croix », en 1309, gardent le souvenir de la Sainte Croix : selon l'Office public de la langue bretonne, le site aurait été placé sous sa protection par les Templiers, qui avaient une aumônerie à Lochrist.", note: 4, theme: 'langue' },
        { title: "Une modiste en deuil sur le monument aux morts", text: "Le monument aux morts de Pont-Croix, sculpté par René Quillivic, porte les noms de 87 soldats morts pendant la Première Guerre mondiale. La Bretonne qu'il représente serait Marianne Olivier, dite Marianne-an-Tocar, une modiste qui avait perdu son mari et deux de ses enfants pendant la guerre. Serge Duigou et Jean-Michel Le Boulanger parlent, eux, de « Tante Marianne fri butun » (fri : nez, butun : tabac), une mère qui avait perdu trois fils. Au pied du monument, l'inscription est en breton, la langue maternelle de tous les poilus de la ville : « Hor gwad d'ar vro », « notre sang au pays », suivie de « notre âme à Dieu » (traduit du breton, d'après Wikipédia).", note: 9, theme: 'personnages', une: true },
        { title: "Roskudon, la colline du ramier ?", text: "En breton, l'église s'appelle Iliz Itron-Varia Roskudon, « l'église Notre-Dame de Roscudon », un nom déjà écrit en 1540. Selon l'Office public de la langue bretonne, roz désigne la colline, le coteau où elle a été bâtie. Kudon veut dire « pigeon ramier », mais c'est aussi un nom de famille.", note: 4, theme: 'langue' },
        { title: "Pourquoi les rues sont « Chères »", text: "En breton, on dit Ru Cher Vihan et Ru Cher Vras, la petite et la grande rue Chère. Selon l'historien R. Gargadennec (1964), cité par l'Office public de la langue bretonne, elles menaient à l'ancien château. Leur nom viendrait de leur forte pente : « chère » aurait eu en vieux français le sens de « choir », tomber.", note: 6, theme: 'langue' },
        { title: "La fontaine qui soignait les yeux", text: "Au nord-est de la ville, au bout de la Venelle Noire, la fontaine de la Vierge, Feunteun ar Werc'hez en breton, était réputée guérir les maux de vue. En 1792, on la démolit pour récupérer ses pierres et bâtir la fontaine de la Croix. En 1857, une habitante obtient du maire le droit de quêter pour la rebâtir : elle est inaugurée l'année suivante.", note: 7, theme: 'croyances' },
        { title: "La plus imposante de son école", text: "En 1909, l'architecte Charles Chaussepied étudie l'« école de Pont-Croix », dont il suit les églises de Pont-l'Abbé à Châteaulin. Pour lui, l'intérieur de Notre-Dame-de-Roscudon en est « l'œuvre la plus imposante » : huit travées dans la nef, quatre dans le chœur. Rien de roman ne se voit plus à l'extérieur, et les quatre piliers de la croisée ont été renforcés pour porter le clocher.", note: 5, theme: 'patrimoine' },
        { title: "534 soldats contre le séminaire", text: "Le 29 janvier 1907, après la loi de séparation des Églises et de l'État, 534 soldats et gendarmes, menés par le préfet, enfoncent les portes du petit séminaire. Ils expulsent professeurs, élèves et parents, qui ont passé la nuit à prier. Le séminaire, replié à Quimper, ne rouvre à Pont-Croix qu'en 1919.", note: 8, theme: 'croyances' },
        { title: "Un hôpital dans le séminaire", text: "Pendant la Première Guerre mondiale, le séminaire abrite l'hôpital complémentaire n° 37. Huit soldats venus d'ailleurs y meurent. Ils reposent dans le carré militaire du cimetière.", note: 5, theme: 'guerres' },
        { title: "L'incendie de 2006", text: "Dans la nuit du 27 octobre 2006, un incendie ravage plus de la moitié des bâtiments de l'ancien petit séminaire.", note: 4, theme: 'drames-mer' },
        { title: "Deux avocats guillotinés", text: "Olivier Jean Morvan et Guillaume Herpeu, avocats de Pont-Croix et membres du directoire du département, sont accusés de fédéralisme. Ils sont guillotinés à Brest le 22 mai 1794.", note: 7, theme: 'guerres' },
        { title: "Un roman qui fâche", text: "En 1931, le manuscrit du Cavalier de la mer, de Jeanne Nabert, reçoit le prix du premier roman ; le livre paraît chez Plon en 1932. Derrière la ville de « Bourg-le-Cap », on reconnaît Pont-Croix et sa bourgeoisie. Le livre est mal reçu en ville. En 1933, l'autrice doit faire face à un procès.", note: 8, theme: 'personnages' },
        { title: "Ville de cinéma", text: "Pont-Croix a servi de décor à La Merveilleuse Visite de Marcel Carné (1974), à Vos gueules, les mouettes ! de Robert Dhéry (1974) et au film allemand Frau Ella (2013).", note: 5, theme: 'insolite' },
      ],
    },
  ],
  timeline: [
    { year: 'XIIIe s.', text: 'Les seigneurs de Pont-Croix fondent Notre-Dame-de-Roscudon.' },
    { year: 'v. 1450', text: 'Jean de Rosmadec fait élever le clocher et sa flèche.' },
    { year: '1652', text: 'Installation des Ursulines, dont le couvent deviendra le petit séminaire.' },
    { year: '1862', text: 'L\'église est classée monument historique.' },
    { year: "1907", text: "Le 29 janvier, expulsion du petit séminaire par 534 soldats et gendarmes." },
    { year: '1987', text: 'La tempête abat la flèche de l\'église, restaurée ensuite.' },
    { year: '1993', text: 'Le Marquisat est inscrit monument historique.' },
    { year: "2006", text: "Incendie de l'ancien petit séminaire, dans la nuit du 27 octobre." },
    { year: '2024', text: 'Fin de la rénovation du petit séminaire, inaugurée par Stéphane Bern.' },
    { year: '2025', text: 'Premier village de France élu « Best Tourism Village » par ONU Tourisme.' },
  ],
  archives: [
    {
      src: `${C}/thumb/1/17/Pont-Croix_vu_de_Keridreuff_vers_1910.jpg/1280px-Pont-Croix_vu_de_Keridreuff_vers_1910.jpg`,
      year: 'v. 1910',
      caption: 'Pont-Croix vu de Kéridreuff, au premier plan la ria du Goyen.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Pont-Croix_vu_de_Keridreuff_vers_1910.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/9/92/Exterior_of_Coll%C3%A9giale_Notre-Dame-de-Roscudon_%2803%29.jpg/1280px-Exterior_of_Coll%C3%A9giale_Notre-Dame-de-Roscudon_%2803%29.jpg`,
      caption: 'La flèche de Notre-Dame-de-Roscudon, modèle de celles de la cathédrale de Quimper.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Exterior_of_Coll%C3%A9giale_Notre-Dame-de-Roscudon_(03).jpg',
    },
    {
      src: `${C}/thumb/2/2f/Pont-Croix_rive_gauche_Goyen.jpg/1280px-Pont-Croix_rive_gauche_Goyen.jpg`,
      caption: 'Pont-Croix vu de la rive gauche du Goyen.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pont-Croix_rive_gauche_Goyen.jpg',
    },
    {
      src: `${C}/thumb/2/29/Pont-Croix_Grande_Rue_Ch%C3%A8re_%281%29.JPG/1280px-Pont-Croix_Grande_Rue_Ch%C3%A8re_%281%29.JPG`,
      caption: 'La Grande rue Chère, pavée, descend vers le Goyen.',
      credit: 'Ji-Elle, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pont-Croix_Grande_Rue_Ch%C3%A8re_(1).JPG',
    },
    {
      src: `${C}/thumb/d/d7/Pont-Croix_Petite_Rue_Ch%C3%A8re.JPG/1280px-Pont-Croix_Petite_Rue_Ch%C3%A8re.JPG`,
      caption: 'La Petite rue Chère et ses marches pavées.',
      credit: 'Ji-Elle, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pont-Croix_Petite_Rue_Ch%C3%A8re.JPG',
    },
    {
      src: `${C}/thumb/e/ed/Pont-Croix_-_petit_s%C3%A9minaire_01.jpg/1280px-Pont-Croix_-_petit_s%C3%A9minaire_01.jpg`,
      caption: 'Le petit séminaire, rénové et inauguré en 2024.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pont-Croix_-_petit_s%C3%A9minaire_01.jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'car', title: 'Accès', text: 'En amont d\'Audierne, au fond de la ria du Goyen. La visite se fait à pied : les rues Chères sont en pente et pavées.' },
    { icon: 'hike', title: 'À voir', text: 'Notre-Dame-de-Roscudon, le Marquisat (musée du patrimoine), les rues Chères, le pont et le moulin à marée, les balades au bord du Goyen.' },
    { icon: 'ticket', title: 'Village médiéval Pont-Croix 1358', text: "Un archéosite où l'association La Maisnie de Tyvarlen reconstitue un village du XIVe siècle, en bâtissant chaque année une nouvelle maison avec les techniques de l'époque. Animations médiévales en été ; billets en vente à l'office de tourisme." },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      "kind": "Tradition",
      "title": "Le camp brûlé des Templiers",
      "paragraphs": [
        "À Kervénénec, sur l'ancienne route d'Audierne, les labours remontaient sans cesse des briques, des tuiles, des poteries et du verre irisé. Pour les gens du pays, c'étaient les restes d'un établissement des Templiers, détruit par le feu.",
        "La preuve, disait-on, était dans le nom même de deux champs : Toul-Tan, « le trou du feu »."
      ],
      "truth": "Pour Le Carguet, le site est en réalité un établissement romain considérable, attribué à tort aux Templiers. Le nom Toul-Tan, note-t-il, « peut justifier » la tradition de l'incendie. Et c'est précisément à Toul-Tan qu'un labour fit sortir de terre, en 1904, une statuette de déesse couverte d'étoiles.",
      "teller": "Tradition locale notée par Hyacinthe Le Carguet (1883 et 1904)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1883, p. 33-51",
        "url": "https://documents.cap-sizun.com/117-notes-archeologiques-sur-le-cap-sizun-avec-indication-des-endroits-a-explorer.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Le pont Physique",
      "paragraphs": [
        "Entre Audierne et Pont-Croix, le pont de Suguensou a longtemps été surnommé « pont Physique ». Le nom vient de l'abbé Roland Guizouarn, professeur de physique au petit séminaire, le « père Physique ». Il y menait les séminaristes en promenade le dimanche.",
        "On racontait que des jeteurs de sort hantaient l'endroit. Des paysans qui revenaient de la foire de Pont-Croix y auraient été jetés dans le fossé et volés par une force surnaturelle."
      ],
      "truth": "Croyance populaire rapportée par Serge Duigou et Jean Failler (2013). Seule l'origine du surnom est attestée.",
      "teller": "Serge Duigou et Jean Failler, La Cornouaille dans tous ses états (2013)",
      "source": {
        "label": "Wikipédia : Pont-Croix",
        "url": "https://fr.wikipedia.org/wiki/Pont-Croix"
      }
    },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Cap Sizun Tourisme : le Goyen, bras de mer, bras de vie (Porz an Listri)", url: "https://www.capsizuntourisme.fr/le-goyen-bras-de-mer-bras-de-vie" },
    { label: "Office public de la langue bretonne : les noms de lieux de Pont-Croix, Pontekroaz (Porzh al Listri)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3426&path=d0%2F3426_903_Anviou-lec-h-Pontekroaz.pdf" },
    { label: "Cap Sizun Tourisme : Pont-Croix, Petite Cité de Caractère (village médiéval Pont-Croix 1358)", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/incontournables/pont-croix-petite-cite-de-caracterer" },
    { label: "H. Le Carguet : La statuette votive gallo-romaine de Kervénénec en Pont-Croix, Bulletin de la Société archéologique du Finistère (1904)", url: 'https://documents.cap-sizun.com/139-la-statuette-votive-gallo-romaine-de-kervenenec-en-pont-croix.html' },
    { label: "J.-M. Abgrall : Exploration d'une chambre souterraine à Pont-Croix, Bulletin de la Société archéologique du Finistère (1884)", url: 'https://documents.cap-sizun.com/118-exploration-d-une-chambre-souterraine-a-pont-croix.html' },
    { label: "J.-M. Abgrall : Église de Pont-Croix, Bulletin de la Société archéologique du Finistère (1894)", url: 'https://documents.cap-sizun.com/129-eglise-de-pont-croix.html' },
    { label: "J.-M. Pilven : La vie municipale à Pont-Croix (1790-1791), Bulletin de la Société archéologique du Finistère (1906)", url: 'https://documents.cap-sizun.com/143-la-vie-municipale-a-pont-croix-1790-1791.html' },
    { label: "Infobretagne : Notre-Dame-de-Roscudon (récit du chanoine Moreau)", url: "https://www.infobretagne.com/pont-croix-eglise-notre-dame-roscudon.htm" },
    { label: 'Wikipédia : Pont-Croix', url: 'https://fr.wikipedia.org/wiki/Pont-Croix' },
    { label: 'Wikipédia : Église Notre-Dame-de-Roscudon', url: 'https://fr.wikipedia.org/wiki/%C3%89glise_Notre-Dame-de-Roscudon' },
    { label: 'POP (Mérimée) : église Notre-Dame de Roscudon', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090294' },
    { label: 'POP (Mérimée) : maison dite le Marquisat', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00125342' },
    { label: 'Diocèse de Quimper et Léon : notice de l\'église Notre-Dame de Roscudon', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/PONTCROI.pdf' },
    { label: 'Tourisme Bretagne : Pont-Croix', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/quimper-cornouaille/pont-croix/' },
    { label: 'Tourisme Bretagne : Pont-Croix labellisée Best Tourism Village par ONU Tourism', url: 'https://www.tourismebretagne.com/preparer-mon-sejour/actualites/pont-croix-labellisee-best-tourism-village-par-onu-tourism/' },
    { label: 'The Connexion : Exploring Pont-Croix, officially named as France\'s best tourism village', url: 'https://www.connexionfrance.com/magazine/exploring-pont-croix-officially-named-as-frances-best-tourism-village/764868' },
    { label: 'Office de tourisme Cap Sizun – Pointe du Raz : Pont-Croix', url: 'https://www.capsizuntourisme.fr/en/discover/must-see-sites/pont-croix' },
    { label: "Ch. Chaussepied : Étude sur l'architecture romane du Finistère, école régionale de Pont-Croix, Bulletin de la Société archéologique du Finistère (1909)", url: "https://documents.cap-sizun.com/149-etude-sur-l-architecture-romane-du-finistere-ecole-regionale-de-pont-croix.html" },
  ],
  pois: [],
};
