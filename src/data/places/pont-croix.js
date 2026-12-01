// Fiche : Pont-Croix
// Sources lues le 30 novembre 2026 : notices Mérimée (église, Marquisat), diocèse de Quimper (notice de
// l'église), Tourisme Bretagne, office de tourisme du Cap Sizun, The Connexion (Best Tourism Village),
// et Wikipédia (Pont-Croix, Église Notre-Dame-de-Roscudon) comme base de départ.
import { C } from './media.js';

export default {
  id: 'pont-croix',
  available: true,
  icon: 'church',
  tags: ['histoire'],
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
    { medal: 'argent', scope: 'Bretagne', title: 'La flèche qui a servi de modèle à la cathédrale de Quimper', text: 'Pour achever les flèches de Saint-Corentin, au XIXe siècle.', more: "La flèche de Notre-Dame-de-Roscudon, avec sa double galerie et ses clochetons d'angle, a servi de modèle à l'architecte diocésain Joseph Bigot pour terminer, au XIXe siècle, les flèches restées inachevées de la cathédrale Saint-Corentin de Quimper." },
  ],
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au fond de la ria du Goyen, à quelques kilomètres d'Audierne, Pont-Croix est née d'une motte féodale puis d'un château, bâtis sur un promontoire au-dessus de la rivière. Aujourd'hui, on voit d'abord la flèche de Notre-Dame-de-Roscudon, qui domine les maisons de granit serrées autour d'elle.",
        "Petite Cité de Caractère de Bretagne, la ville a gardé de belles demeures du XVe au XIXe siècle, des ruelles pavées et des escaliers qui descendent jusqu'au pont et à l'ancien port. En 2025, elle est devenue le premier village de France élu « Best Tourism Village » par ONU Tourisme.",
        "La flèche de Roscudon, élevée vers 1450, culmine à 67 mètres ; elle a servi de modèle aux flèches de la cathédrale de Quimper, construites entre 1854 et 1856. L'église est classée monument historique dès 1851.",
      ],
    },
    {
      id: 'roscudon',
      nav: 'La collégiale',
      title: 'Notre-Dame-de-Roscudon, une église qui a fait école',
      paragraphs: [
        "Fondée au XIIIe siècle par les seigneurs de Pont-Croix, l'église a gardé de cette époque sa longue nef et le début du chœur ; le reste a été remanié aux XVe et XVIe siècles. Son maître d'œuvre connaissait bien les cathédrales anglaises : colonnes cantonnées de fines colonnettes, moulures en sifflet… Ce style, peut-être né à la chapelle de Languidou, s'est diffusé dans le pays bigouden et le Cap Sizun sous le nom d'« école de Pont-Croix ».",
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
        { title: 'Le séminaire sauvé par Stéphane Bern', text: "Le petit séminaire, installé au XIXe siècle dans l'ancien couvent des Ursulines, a été racheté par la commune en 2015. Soutenue par la Mission Patrimoine, sa rénovation, 1,7 million d'euros, s'est achevée en 2024 et a été inaugurée par Stéphane Bern. On y trouve désormais des logements, un cabinet médical et un centre musical et culturel." },
        { title: 'Une « collégiale » qui n\'en est pas une', text: "Tout le monde l'appelle la collégiale. Pourtant, Notre-Dame-de-Roscudon n'a jamais abrité de chapitre de chanoines ni porté ce titre avant la Révolution : le nom apparaît sous la plume d'érudits locaux au XIXe siècle. C'était à l'origine une simple trève, une dépendance de la paroisse de Beuzec-Cap-Sizun." },
        { title: 'Une date cachée derrière la chaire', text: "Derrière la chaire, une inscription en minuscules gothiques porte « …ANNO MCCII », l'an 1202 : un indice de l'ancienneté de l'église, que les historiens datent du XIIIe siècle." },
        { title: 'Le donateur dans le vitrail', text: "Vers 1290, Sinquin de Pont-Croix fit agrandir l'église. Une enquête de 1403 rapporte que son portrait, offrant l'édifice à la Vierge, figurait dans la grande verrière du chœur." },
        { title: 'Un port pour la haute mer', text: "Aux grandes marées, les bateaux remontaient le Goyen jusqu'à Pont-Croix. Du XIVe au XIXe siècle, ce port à l'abri des tempêtes faisait vivre le commerce de la cité." },
      ],
    },
  ],
  timeline: [
    { year: 'XIIIe s.', text: 'Les seigneurs de Pont-Croix fondent Notre-Dame-de-Roscudon.' },
    { year: 'v. 1450', text: 'Jean de Rosmadec fait élever le clocher et sa flèche.' },
    { year: '1652', text: 'Installation des Ursulines, dont le couvent deviendra le petit séminaire.' },
    { year: '1862', text: 'L\'église est classée monument historique.' },
    { year: '1987', text: 'La tempête abat la flèche de l\'église, restaurée ensuite.' },
    { year: '1993', text: 'Le Marquisat est inscrit monument historique.' },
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
  ],
  sources: [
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
  ],
  pois: [],
};
