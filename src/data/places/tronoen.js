// Fiche : Chapelle et calvaire Notre-Dame de Tronoën, Saint-Jean-Trolimon
// Sources lues le 4 décembre 2026 : notices Mérimée (POP) du calvaire et de la chapelle, notice du diocèse de Quimper
// (d'après R. Couffon), inventaire des croix de la Société archéologique du Finistère (Y.-P. Castel), infobretagne
// (Saint-Jean-Trolimon), Conservatoire du littoral, Tourisme Bretagne, calendrier des messes du diocèse 2025,
// et Wikipédia (Calvaire et chapelle de Tronoën) comme base de départ.
import { C } from './media.js';

export default {
  id: 'tronoen',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: 'Notre-Dame de Tronoën, la Bible sculptée des dunes',
  shortTitle: 'Tronoën',
  commune: 'Saint-Jean-Trolimon · Pays bigouden',
  coords: [-4.328328, 47.856037],
  category: 'Chapelle · Calvaire monumental',
  protections: [
    { type: 'mh-classe', detail: 'calvaire · 1894' },
    { type: 'mh-classe', detail: 'chapelle · 1907' },
  ],
  teaser:
    "Au milieu des dunes, face à la baie d'Audierne, un calvaire sculpté vers 1450 raconte toute la vie du Christ sur deux frises de granite. Cherche la Vierge couchée la poitrine nue, le soldat qui tire la langue et les anges qui recueillent le sang. Fais le tour du calvaire, et laisse-toi conter l'histoire.",
  hero: {
    src: `${C}/thumb/c/c7/Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_01.jpg/1280px-Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_01.jpg`,
    alt: 'Le calvaire de Tronoën vu du sud-est, devant la chapelle',
    credit: 'Fab5669, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'v. 1450', label: 'date du calvaire selon René Couffon, l\'un des plus anciens de Bretagne', short: 'calvaire' },
    { value: '1894', label: 'calvaire classé monument historique, la chapelle en 1907', short: 'classé MH' },
    { value: '5,35 m', label: 'longueur de la table monolithe du maître-autel en granite', short: 'autel' },
  ],
  funFact: {
    title: 'Le mouton de la voûte',
    text: "Lève les yeux dans la chapelle : à la retombée d'une voûte, un sculpteur a glissé une tête de mouton. Près de la porte du chœur, un autre visage, surnommé « le guetteur », surveille les visiteurs.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "À Saint-Jean-Trolimon, à un peu plus d'un kilomètre de la mer, la chapelle Notre-Dame de Tronoën se dresse seule au milieu des dunes de la baie d'Audierne. On la surnomme parfois la « cathédrale des dunes ». Elle date pour l'essentiel du XVe siècle, et le calvaire qui l'accompagne est l'un des plus anciens calvaires monumentaux de Bretagne.",
        "Daté vers 1450-1460 par l'historien René Couffon d'après les costumes des personnages, et vers 1450-1470 selon d'autres auteurs, le calvaire déroule sur deux frises superposées l'enfance du Christ, sa vie publique, sa Passion et sa Résurrection. La plupart des scènes sont taillées dans un granite local à gros grain, quelques-unes dans la pierre de Kersanton.",
        "Le calvaire est classé monument historique depuis le 13 juin 1894, la chapelle depuis le 27 août 1907. Le lieu est habité depuis bien plus longtemps : au nord de la chapelle, des fouilles ont révélé un sanctuaire gaulois puis un temple gallo-romain.",
      ],
    },
    {
      id: 'calvaire',
      nav: 'Lire le calvaire',
      title: 'Lire le calvaire, scène après scène',
      paragraphs: [
        "Le socle mesure 4,50 m sur 3,15 m. Au-dessus d'un banc, deux frises font le tour du massif ; au sommet se dressent la croix du Christ et celles des deux larrons. Commence la lecture côté est, puis tourne autour du monument. Les personnages, sculptés par groupes de deux ou trois dans chaque bloc, portent les vêtements de la noblesse et de la bourgeoisie du milieu du XVe siècle.",
        "Côté enfance, observe l'Annonciation, avec un prie-Dieu où l'on compte huit livres d'heures, puis la Nativité : la Vierge, couchée la poitrine nue sur un lit d'osier, et Joseph endormi. Les rois mages, la Visitation et la Nativité sont taillés dans le Kersanton, plus fin. Plus loin, Jésus « à douze ans » tient un globe parmi les docteurs, et le Baptême du Christ est représenté deux fois.",
        "Côté Passion, cherche la Cène à six convives, le Christ aux outrages avec un soldat grimaçant qui tire la langue, et les larrons portant eux-mêmes leur croix. Au-dessus, quatre anges recueillent le sang du Christ, et un moine est agenouillé au pied du bon larron. Après la Résurrection, ne manque pas la descente aux enfers : le Christ délivre les âmes de la gueule d'un monstre. La Mise au tombeau, en revanche, est absente.",
      ],
    },
    {
      id: 'pierre',
      nav: 'Granite et Kersanton',
      title: 'Granite et Kersanton, deux pierres face au vent',
      paragraphs: [
        "Le calvaire est un ouvrage composite. Sa partie la plus ancienne, en granite à gros grain, est attribuée par l'historien Malo-Renault à un atelier de Scaër, celui qui a sculpté le calvaire de Kerbreudeur à Saint-Hernin. Les scènes en Kersanton, une pierre sombre et fine extraite près de la rade de Brest, permettent des détails plus délicats.",
        "Exposé depuis plus de cinq siècles aux vents chargés de sel et de sable de la baie d'Audierne, le granite s'est usé : bien des visages sont aujourd'hui émoussés. Le Kersanton a beaucoup mieux résisté aux intempéries, ce qui explique la netteté des rois mages ou de la Visitation à côté des scènes voisines.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      fold: true,
      title: 'Une chapelle voûtée de pierre',
      paragraphs: [
        "Commencée au second quart du XVe siècle, la chapelle est l'un des très rares édifices de Bretagne entièrement voûtés de pierre. Son clocher, au centre, est encadré de deux clochetons. Il n'y a pas de porte à l'ouest ; on entre par le porche sud, dont les huit niches sont vides. La rose du chevet s'inspire de celle de l'église des Carmes de Pont-l'Abbé, les barons du Pont ayant soutenu la construction.",
        "À l'intérieur, le maître-autel en granite repose sur une table monolithe de 5,35 m. Remarque l'Annonciation de la fin du XVe siècle et la statue de saint Maudez : autrefois, les fidèles prenaient un peu de terre au pied de son pilier, réputée guérir les malades. À une centaine de mètres, la fontaine de Tronoën a été restaurée en 2000.",
        "Le pardon de Tronoën a lieu le troisième dimanche de septembre, avec une messe à 10 h 30. La chapelle accueille aussi un pardon des surfeurs, au cours duquel les planches sont bénies.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Sur les traces de Vénus', text: "Selon la tradition reprise par le diocèse, la chapelle a été bâtie sur un très ancien lieu de culte de Vénus. Le Conservatoire du littoral confirme qu'au nord de la chapelle se trouvaient un sanctuaire gaulois puis un temple gallo-romain." },
        { title: 'Des centaines de Vénus dans un champ', text: "En juin 1876, les fils et le gendre de la veuve Garrec, fermière de Tronoën, tombent dans leurs cultures sur un long mur bien bâti. À son pied : des poteries, des armes en fer, des bronzes et les débris de plusieurs centaines de figurines en terre cuite blanche. Presque toutes représentent Vénus sortant de l'eau, tordant sa chevelure, ou une déesse-mère assise allaitant un ou deux enfants. Pour l'archéologue René-François Le Men, ce sont des ex-voto déposés dans un petit temple." },
        { title: 'Trois siècles de monnaies romaines', text: "Les mêmes fouilles de 1876 livrent plus de cent monnaies romaines, presque toutes en bronze, qui vont d'Auguste à Constantin le Jeune, soit de l'an 27 avant J.-C. à 340 après J.-C. On trouve aussi une tête de statuette en bronze couronnée de laurier, séparée de son corps à coups de marteau : une mutilation volontaire, comme celle des figurines." },
        { title: 'Des rois mages à la mode de Charles VII', text: "Pour dater le calvaire, René Couffon a examiné les costumes des personnages : les rois mages sont habillés exactement comme ceux d'une verrière de Lantic, dans les Côtes-d'Armor. C'est la mode de la cour de Charles VII, au milieu du XVe siècle." },
        { title: 'Un Christ debout dans la crèche', text: "Dans la Nativité, l'Enfant Jésus est représenté debout, une rareté. Juste à côté, Joseph s'est endormi." },
        { title: 'Le soldat qui tire la langue', text: "Dans les scènes de la Passion, un soldat grimaçant tire la langue au Christ. Les sculpteurs du XVe siècle ne manquaient pas d'humour, même au cœur du drame." },
        { title: 'Deux baptêmes pour un', text: "Le Baptême du Christ apparaît deux fois sur le calvaire, une particularité que relèvent tous les spécialistes." },
        { title: 'Un ange coiffeur', text: "Dans l'inventaire des croix du Finistère, Yves-Pascal Castel signale, parmi les scènes, un ange occupé à écarter la chevelure d'un personnage. Cherche-le en faisant le tour." },
        { title: 'La terre de saint Maudez', text: "Les fidèles prélevaient de la terre au pied du pilier de saint Maudez, réputée salutaire aux malades. La fontaine voisine, elle aussi dédiée à saint Maudez, passait pour soigner les piqûres." },
        { title: 'Un décor de cinéma', text: "Le site a servi de décor à plusieurs films, dont Les Naufrageurs (1958), Doucement les basses (1970) et Vos gueules, les mouettes ! (1974)." },
        { title: 'Les peintres à Tronoën', text: "Dès 1846, le calvaire est dessiné par Auguste Mayer et gravé par Victor Petit. En 1912, Germain David-Nillet le peint ; son tableau est aujourd'hui conservé au musée des Beaux-Arts de Nantes." },
        { title: 'Des surfeurs au pardon', text: "Chaque année, à deux pas des vagues de la Torche, un pardon des surfeurs fait bénir les planches devant la chapelle. Un rendez-vous filmé par France 3 Bretagne." },
        { title: 'Un calvaire illuminé', text: "L'association des sept calvaires monumentaux de Bretagne a organisé des illuminations nocturnes du calvaire, qui ont réuni environ 12 000 personnes." },
      ],
    },
  ],
  timeline: [
    { year: 'Antiquité', text: 'Un sanctuaire gaulois puis un temple gallo-romain occupent le site, au nord de la future chapelle.' },
    { year: 'v. 1425-1450', text: 'Construction de la chapelle voûtée, avec le soutien des barons du Pont.' },
    { year: 'v. 1450-1470', text: 'Sculpture du calvaire (vers 1450-1460 selon René Couffon).' },
    { year: '1846', text: 'Le calvaire dessiné par Auguste Mayer et gravé par Victor Petit.' },
    { year: '1876', text: 'Des fouilles dans les champs de Tronoën révèlent des centaines de figurines de Vénus et plus de cent monnaies romaines.' },
    { year: '1894', text: 'Classement du calvaire au titre des monuments historiques, le 13 juin.' },
    { year: '1907', text: 'Classement de la chapelle, le 27 août.' },
    { year: '1958', text: 'Tournage du film Les Naufrageurs.' },
    { year: '2000', text: 'Restauration de la fontaine de Tronoën.' },
  ],
  archives: [
    {
      src: `${C}/thumb/4/4d/Calvaire_de_Trono%C3%ABn_%281846%29.png/1280px-Calvaire_de_Trono%C3%ABn_%281846%29.png`,
      year: '1846',
      caption: 'Le calvaire de Tronoën dessiné par Auguste Mayer et gravé par Victor Petit.',
      credit: 'Auguste Mayer et Victor Petit, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_de_Trono%C3%ABn_(1846).png',
    },
    {
      src: `${C}/0/03/Calvaire_de_Trono%C3%ABn_%28Morbihan%29.jpg`,
      year: '1912',
      caption: 'Le calvaire peint par Germain David-Nillet (musée des Beaux-Arts de Nantes).',
      credit: 'Germain David-Nillet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_de_Trono%C3%ABn_(Morbihan).jpg',
    },
    {
      src: `${C}/a/ab/Chapelle_et_Calvaire_de_Trono%C3%ABn_02.jpg`,
      year: 'Début du XXe siècle',
      caption: 'La chapelle et le calvaire sur une plaque stéréoscopique ancienne.',
      credit: 'Gaston Bouzanquet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_et_Calvaire_de_Trono%C3%ABn_02.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/8/89/Tronoen-chapelle-calvaire.jpg/1280px-Tronoen-chapelle-calvaire.jpg`,
      caption: 'La chapelle et son calvaire au milieu des dunes.',
      credit: 'Manuel Viet, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tronoen-chapelle-calvaire.jpg',
    },
    {
      src: `${C}/thumb/1/11/Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_15.jpg/1280px-Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_15.jpg`,
      caption: 'La Nativité, sculptée dans le Kersanton : la Vierge couchée et Joseph endormi.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_15.jpg',
    },
    {
      src: `${C}/thumb/9/97/Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_09.jpg/1280px-Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_09.jpg`,
      caption: 'L\'Agonie au jardin des Oliviers.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_09.jpg',
    },
    {
      src: `${C}/b/b3/Tronoen_Hoellenfahrt.jpg`,
      caption: 'La descente aux enfers : le Christ délivre les âmes de la gueule d\'un monstre.',
      credit: 'Manfred Escherig, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tronoen_Hoellenfahrt.jpg',
    },
    {
      src: `${C}/thumb/8/80/Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_28.jpg/1280px-Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_28.jpg`,
      caption: 'La Résurrection.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_28.jpg',
    },
    {
      src: `${C}/thumb/f/f5/Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_12.jpg/1280px-Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_12.jpg`,
      caption: 'L\'apparition du Christ à Marie-Madeleine.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Saint-Jean-Trolimon_-_calvaire_Notre-Dame_de_Trono%C3%ABn_12.jpg',
    },
    {
      src: `${C}/5/5b/Tronoen_Pieta02.jpg`,
      caption: 'La Pietà, au sommet du calvaire.',
      credit: 'Manfred Escherig, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tronoen_Pieta02.jpg',
    },
    {
      src: `${C}/thumb/b/b8/2020_Interior_of_Chapelle_Notre-Dame_de_Trono%C3%ABn_%2801%29.jpg/1280px-2020_Interior_of_Chapelle_Notre-Dame_de_Trono%C3%ABn_%2801%29.jpg`,
      caption: 'L\'intérieur de la chapelle et ses voûtes de pierre.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2020_Interior_of_Chapelle_Notre-Dame_de_Trono%C3%ABn_(01).jpg',
    },
  ],
  videos: [
    {
      title: 'Saint-Jean-Trolimon : le pardon des surfeurs',
      caption: 'Reportage de France 3 Bretagne sur le pardon des surfeurs et la bénédiction des planches à Tronoën.',
      embed: 'https://www.youtube-nocookie.com/embed/g_kKXi58a4c',
      page: 'https://www.youtube.com/watch?v=g_kKXi58a4c',
      poster: 'https://i.ytimg.com/vi/g_kKXi58a4c/hqdefault.jpg',
      credit: 'France TV - ICI Bretagne, chaîne YouTube',
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: 'Depuis Pont-l\'Abbé, prends la direction de Plomeur puis suis les panneaux vers Saint-Jean-Trolimon et Tronoën. Parking près de la chapelle, rue de Tronoën.' },
    { icon: 'hike', title: 'À pied', text: 'La plage de Tronoën est toute proche, et le GR34 longe le cordon dunaire. À marée basse, tu peux rejoindre la pointe de la Torche par la grève.' },
    { icon: 'clock', title: 'Visite', text: 'Le calvaire se visite librement toute l\'année. La chapelle est surtout ouverte en été : vérifie les horaires auprès de l\'office de tourisme avant de venir.' },
    { icon: 'users', title: 'Pardon', text: 'Pardon de Tronoën le troisième dimanche de septembre, avec une messe à 10 h 30 (21 septembre en 2025).' },
    { icon: 'warn', title: 'Respect du lieu', text: 'Ne grimpe pas sur le socle du calvaire : le granite, usé par le sel et le vent, est fragile.' },
  ],
  sources: [
    { label: "R.-F. Le Men : Tronoën et ses antiquités, Bulletin de la Société archéologique du Finistère (1878)", url: 'https://societe-archeologique.du-finistere.org/bulletin_article/saf1878_0131_0165.html' },
    { label: 'POP (Mérimée) : calvaire de Tronoën, classement du 13 juin 1894', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090421' },
    { label: 'POP (Mérimée) : chapelle Notre-Dame-de-Tronoën, classement du 27 août 1907', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090420' },
    { label: 'Diocèse de Quimper et Léon : notice de Saint-Jean-Trolimon et de Tronoën (d\'après R. Couffon)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/SAINTJTR.pdf' },
    { label: 'Société archéologique du Finistère : inventaire des croix de Saint-Jean-Trolimon (Y.-P. Castel)', url: 'https://societe-archeologique.du-finistere.org/croix/saint_jean_trolimon.html' },
    { label: 'Infobretagne : Saint-Jean-Trolimon, chapelle et calvaire de Tronoën', url: 'https://www.infobretagne.com/saint-jean-trolimon.htm' },
    { label: 'Conservatoire du littoral : site de la baie d\'Audierne (sanctuaire gaulois et temple gallo-romain)', url: 'https://www.conservatoire-du-littoral.fr/siteLittoral/156/28-baie-d-audierne-29_finistere.htm' },
    { label: 'Tourisme Bretagne : plage de Tronoën', url: 'https://www.tourismebretagne.com/preparer-mon-sejour/bouger-visiter/toutes-les-activites/plage-de-tronoen-saint-jean-trolimon-fr-1981494/' },
    { label: 'Diocèse de Quimper et Léon : calendrier des messes 2025 (pardon de Tronoën)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2020/07/3-2025-livret-calendrier-des-messes-jas-au-19-06-25.pdf' },
    { label: 'Wikipédia : Calvaire et chapelle de Tronoën', url: 'https://fr.wikipedia.org/wiki/Calvaire_et_chapelle_de_Trono%C3%ABn' },
  ],
  pois: [
    { name: 'Plage de Tronoën', coords: [-4.3446, 47.8530] },
  ],
};
