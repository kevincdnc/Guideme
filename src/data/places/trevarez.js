// Fiche : Domaine de Trévarez (Saint-Goazec, Poher)
// Sources lues le 11 décembre 2026 : POP (Mérimée PA00090415, domaine de Trévarez), Département du Finistère
// (le domaine départemental de Trévarez), et Wikipédia (Château de Trévarez, James de Kerjégu, Saint-Goazec,
// Charlotte (pomme de terre)) comme base de départ.
import { C } from './media.js';

export default {
  id: 'trevarez',
  available: true,
  icon: 'church',
  tags: ['histoire', 'nature'],
  title: 'Trévarez, le château de la Belle Époque',
  shortTitle: 'Trévarez',
  commune: 'Saint-Goazec · Poher',
  coords: [-3.80667, 48.15278],
  category: 'Château · Parc · Jardins',
  labels: ['Monument historique', 'Jardin remarquable', 'Patrimoine du XXe siècle'],
  protections: [
    { type: 'mh-inscrit', detail: 'domaine de Trévarez · 2009' },
    { type: 'jardin', detail: 'parc de Trévarez' },
  ],
  teaser:
    "Ascenseurs, chauffage central, eau chaude à tous les étages : en 1907, ce château de brique et de granite, perché au-dessus de l'Aulne, était à la pointe du confort. Bombardé en 1944, il garde ses cicatrices au milieu de 85 hectares de camélias, de rhododendrons et d'hortensias. Pousse la grille et entre dans la Belle Époque.",
  hero: {
    src: `${C}/thumb/8/8f/Ch%C3%A2teau_de_Tr%C3%A9varez_fa%C3%A7ade_Sud,_Saint-Goazec_(29).jpg/1280px-Ch%C3%A2teau_de_Tr%C3%A9varez_fa%C3%A7ade_Sud,_Saint-Goazec_(29).jpg`,
    alt: 'La façade sud du château de Trévarez, en brique et granite, au-dessus de ses jardins',
    credit: 'DomFelga, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1893-1907', label: 'construction du château pour James de Kerjégu', short: 'construction' },
    { value: '85 ha', label: 'de parc et de jardins, labellisés Jardin remarquable', short: 'le parc' },
    { value: '1944', label: 'bombardement allié du château, occupé par les Allemands', short: 'bombardement' },
    { value: '1968', label: 'achat du domaine par le Département du Finistère', short: 'au Département' },
  ],
  records: [
    {
      medal: 'argent',
      scope: 'France',
      title: '3e Monument préféré des Français',
      text: 'En 2024, au concours télévisé du Monument préféré des Français.',
    },
  ],
  funFact: {
    title: 'Un petit train dans les cuisines',
    text: "Sous le château, les cuisines et les réserves occupent 920 m² de sous-sol. Pour livrer sans être vu, un wagonnet roulait sur des rails, sur une centaine de mètres, jusqu'à l'extrémité ouest. Un monte-plats montait ensuite les repas vers l'office : à l'étage, les invités ne devaient rien deviner de l'agitation d'en bas.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Sur la commune de Saint-Goazec, à mi-pente des Montagnes Noires, le château de Trévarez domine la vallée de l'Aulne et Châteauneuf-du-Faou. Il a été construit de 1893 à 1907 pour James de Kerjégu, député et président du conseil général du Finistère, par l'architecte parisien Walter-André Destailleur.",
        "Bombardé en 1944, puis abandonné, le domaine est racheté en 1968 par le Département du Finistère, qui en est toujours propriétaire. Le parc rouvre au public en 1971. Depuis 2006, Trévarez fait partie de l'établissement public Chemins du patrimoine en Finistère, avec l'abbaye de Daoulas, l'abbaye du Relec, le manoir de Kernault et le château de Kerjean.",
        "L'ensemble du domaine, bâti et paysager, est inscrit monument historique depuis le 6 avril 2009. Le château porte aussi le label « Patrimoine du XXe siècle », et son parc de 85 hectares le label « Jardin remarquable ». En 2024, Trévarez a été élu 3e Monument préféré des Français.",
      ],
    },
    {
      id: 'chateau',
      nav: 'Le château',
      title: 'Un château neuf pour une fille',
      paragraphs: [
        "James de Kerjégu naît le 27 février 1846 au vieux manoir de Trévarez, domaine que sa famille, venue de Moncontour, a acheté en 1845. Diplomate à Buenos Aires, Vienne, Belgrade ou Saint-Pétersbourg, il revient gérer ses terres en 1879, devient député de Quimperlé en 1889, puis président du conseil général en 1895. On lui doit aussi l'hôtel de préfecture du Finistère, à Quimper.",
        "Veuf, il décide d'offrir à sa fille Françoise une demeure à la hauteur de son monde. Il fait creuser une plateforme dans la montagne, au pied du Roc'h an Aotrou, et confie le chantier à Walter-André Destailleur. Les travaux durent quatorze ans ; une grande partie est confiée à des entreprises parisiennes, et le canal de Nantes à Brest, tout proche, sert à acheminer les matériaux.",
        "Le château mêle granite de Kersanton et brique, dans un style éclectique, néogothique, avec faux mâchicoulis, pinacles et quatre tours toutes différentes. Selon le ministère de la Culture, il évoque les hôtels particuliers new-yorkais des Vanderbilt. James de Kerjégu meurt le 23 décembre 1908, peu après la fin du chantier.",
      ],
    },
    {
      id: 'confort',
      nav: 'Le confort',
      title: 'Le confort moderne de 1900',
      paragraphs: [
        "Trévarez est équipé de tout ce que la technique offrait alors : charpente métallique, électricité produite par une centrale près des écuries, téléphone, chauffage central, eau chaude courante à tous les étages et deux ascenseurs. Fait rare, les domestiques en profitent aussi : ils ont leur propre ascenseur, qui sert de monte-charge, et des escaliers de service pour ne jamais croiser leurs maîtres.",
        "Le château compte une centaine de pièces et une trentaine de chambres, chacune avec sa salle de bains et son chauffe-serviettes. Au sous-sol, sur 920 m², les cuisines entièrement carrelées voisinent avec deux chaufferies, une boucherie, une glacière, une blanchisserie et trois caves pouvant recevoir 6 000 bouteilles.",
        "La grille en fer forgé de la porte d'honneur, œuvre d'Achille Busson, a été exposée et primée au Grand Palais, à Paris, en 1903. Et le château a été retenu dans la sélection nationale d'architecture envoyée à l'Exposition universelle de 1904.",
      ],
    },
    {
      id: 'guerre',
      nav: '1944',
      title: 'Bombardé en 1944',
      paragraphs: [
        "À la Belle Époque, Françoise et son mari, le marquis Henri de La Ferronnays, reçoivent fastueusement à Trévarez ; on y compte jusqu'à 80 domestiques et l'on y court la chasse à courre jusqu'en 1939. En octobre 1939, le château accueille les collections des musées du Pas-de-Calais, mises à l'abri.",
        "En juillet 1940, l'occupant allemand réquisitionne le château et en fait un lieu de repos pour les sous-mariniers de la Kriegsmarine basés à Brest. À l'été 1944, sur renseignements de la Résistance, l'aviation britannique le bombarde : l'aile ouest est touchée du toit jusqu'aux sous-sols, ainsi que les cuisines à l'est, et le salon d'apparat part en fumée.",
        "Après la mort d'Henri de La Ferronnays, en 1946, les dommages de guerre ne suffisent pas à réparer. Le château éventré est pillé : cheminées, carrelages et tuyaux de cuivre sont arrachés. En 1968, les derniers héritiers vendent les 181 hectares restants au Département. La toiture est refaite en 1993 ; aujourd'hui, seuls le rez-de-chaussée et une partie du premier étage se visitent.",
      ],
    },
    {
      id: 'jardins',
      nav: 'Les jardins',
      title: 'Un parc aux quatre saisons',
      paragraphs: [
        "Le parc a été dessiné avec le paysagiste René-Édouard André. C'est à l'origine un grand parc à l'anglaise, planté d'arbres venus du monde entier, tulipiers de Virginie, cèdres de l'Atlas, séquoias, et ponctué de jardins : un jardin à l'italienne devant la façade ouest, avec le bassin de la Chasse, un jardin régulier dans la cour d'honneur, une carrière romantique et un jardin japonisant aménagé vers 1920.",
        "Abandonné de 1939 à 1968, le parc est replanté depuis, en quatre quartiers, un par saison : les camélias pour l'hiver, les rhododendrons et azalées pour le printemps, les hortensias pour l'été, les érables et les feuillages colorés pour l'automne. Ses collections de camélias, de rhododendrons et d'hortensias ont été plusieurs fois primées ; on y trouve encore quelque 160 camélias centenaires.",
        "Après l'ouragan de 1987, le paysagiste François Brun crée de nouvelles allées dans le bois, un ruisseau sous la cascade et des fontaines contemporaines. L'ancien potager clos a rouvert en 2014, et la grande serre accueille depuis 2015 le Labotanique.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Des chauves-souris au grenier', text: "Le château abandonné est devenu le refuge d'une importante colonie de chauves-souris, de huit espèces différentes. Elles ont gardé un espace réservé à l'entrée des combles. L'hiver, plusieurs centaines de grands rhinolophes se suspendent dans le souterrain des eaux pluviales, long de 150 mètres." },
        { title: 'La pomme de terre Charlotte', text: "La Charlotte, l'une des pommes de terre les plus connues des cuisines françaises, a été créée dans un laboratoire de recherche installé au domaine de Trévarez. Elle a été mise sur le marché en 1981." },
        { title: 'Une ferme-école dès 1847', text: "Bien avant le château, Louis de Kerjégu ouvre à Trévarez une ferme expérimentale en 1847, transférée en 1865 au château voisin de Kervoazec. James de Kerjégu en fera une partie de l'École d'agriculture du Finistère." },
        { title: 'Le marquisat du vice-roi', text: "En 1567, le roi Henri III érige la baronnie dont dépendait Trévarez en marquisat de la Roche, pour Troïlus de Mesgouez. Ce favori de Catherine de Médicis devient en 1578 vice-roi de la Nouvelle-France." },
        { title: 'Une marquise et le général Hoche', text: "Louise du Bot du Grégo, née à Trévarez en 1770, épouse un chef chouan, puis un général républicain. On l'a dite maîtresse et espionne du général Hoche, et même délatrice de son premier mari : rien de tout cela n'a jamais été prouvé." },
        { title: 'L\'eau jusque sous les combles', text: "Pour l'eau courante, le château disposait de grands réservoirs, jusque sous les combles de la tour nord, d'un dédale de tuyauteries et d'un aqueduc souterrain de 100 mètres qui longe la façade." },
        { title: 'Un prix littéraire au château', text: "De 1992 à 1998, le domaine départemental a décerné le prix Trévarez, un prix littéraire breton." },
        { title: 'Un chantier de cinq millions', text: "Le chantier, de 1893 à 1907, coûte près de 5 millions de francs-or, soit environ 15 millions d'euros d'aujourd'hui. Une cinquantaine d'artisans et d'ouvriers y travaillent. Ils sont logés dans les fermes des environs." },
        { title: 'L\'héritage du banquier de Courances', text: "La fortune vient en partie de la famille de la femme de James de Kerjégu. Son beau-père, le baron Samuel de Haber, un riche financier d'origine allemande, possède le château de Courances, près de Fontainebleau. À sa mort, en 1898, il laisse sa fortune à ses petites-filles, dont Françoise. C'est à cette époque que James décide de lui bâtir Trévarez. Le jardin japonais, aménagé vers 1920 pour Françoise, reprend le modèle de celui de Courances." },
        { title: 'Un domaine de 2 600 hectares', text: "Peu avant la Révolution, les terres de Trévarez couvrent 2 600 hectares : 1 200 hectares cultivables, 700 de landes et 700 de bois. Elles s'étendent sur cinq paroisses, Saint-Goazec, Laz et Spézet, mais aussi Roudouallec et Guiscriff, dans l'actuel Morbihan." },
        { title: 'La chapelle des chasseurs', text: "Bien avant le château, le domaine avait sa chapelle, dédiée d'abord à Notre-Dame. Reconstruite en 1699, elle est placée sous le nom de saint Hubert, patron des chasseurs. La fontaine Saint-Hubert, au pied du château, date de 1700. Toutes deux sont protégées depuis 2009, comme la fontaine du Lion et l'ancienne cressonnière du potager." },
        { title: '700 rhododendrons', text: "Le parc abrite la Collection nationale des variétés horticoles de rhododendrons, avec environ 700 variétés, ainsi que des collections agréées de camélias, dont certaines espèces très rares." },
      ],
    },
  ],
  timeline: [
    { year: '1567', text: 'La baronnie devient le marquisat de la Roche, pour Troïlus de Mesgouez.' },
    { year: '1699', text: 'La chapelle du domaine est reconstruite et dédiée à saint Hubert.' },
    { year: '1845', text: 'La famille Monjaret de Kerjégu achète le domaine.' },
    { year: '1846', text: 'Naissance de James de Kerjégu au manoir de Trévarez, le 27 février.' },
    { year: '1893', text: 'Début de la construction du château.' },
    { year: '1903', text: 'La grille de la porte d\'honneur est primée au Grand Palais.' },
    { year: '1907', text: 'Fin du chantier, après quatorze ans de travaux.' },
    { year: '1908', text: 'Mort de James de Kerjégu, le 23 décembre.' },
    { year: '1940', text: 'Réquisition du château par l\'occupant allemand.' },
    { year: '1944', text: 'Bombardement du château par l\'aviation britannique.' },
    { year: '1968', text: 'Le Département du Finistère achète le domaine.' },
    { year: '1971', text: 'Réouverture du parc au public.' },
    { year: '2008', text: 'Le pavillon de chasse de Moniven est inscrit monument historique.' },
    { year: '2009', text: 'Le domaine est inscrit monument historique, le 6 avril.' },
    { year: '2024', text: '3e Monument préféré des Français.' },
  ],
  archives: [
    {
      year: 'déb. XXe s.',
      src: `${C}/thumb/c/cd/._3410,_TREVAREZ,_pr%C3%A8s_Ch%C3%A2teauneuf-du-Faou_-_carte_postale_-_Fa%C3%A7ade_Sud_-_btv1b10105624j.jpg/1280px-._3410,_TREVAREZ,_pr%C3%A8s_Ch%C3%A2teauneuf-du-Faou_-_carte_postale_-_Fa%C3%A7ade_Sud_-_btv1b10105624j.jpg`,
      caption: "La façade sud du château, intacte, sur une carte postale éditée par Émile Hamonic.",
      credit: "Émile Hamonic (éditeur), domaine public, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:._3410,_TREVAREZ,_pr%C3%A8s_Ch%C3%A2teauneuf-du-Faou_-_carte_postale_-_Fa%C3%A7ade_Sud_-_btv1b10105624j.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/8/87/Ch%C3%A2teau_de_Tr%C3%A9varez_aile_Ouest,_Saint-Goazec_(29).jpg/1280px-Ch%C3%A2teau_de_Tr%C3%A9varez_aile_Ouest,_Saint-Goazec_(29).jpg`,
      caption: "L'aile ouest du château, touchée en 1944 du toit jusqu'aux sous-sols.",
      credit: "DomFelga, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Tr%C3%A9varez_aile_Ouest,_Saint-Goazec_(29).jpg',
    },
    {
      src: `${C}/thumb/2/29/Chateau_rose_(33863670278).jpg/1280px-Chateau_rose_(33863670278).jpg`,
      caption: "Le château de Trévarez, en brique et granite, vu depuis le parc.",
      credit: "Avel-Breizh, CC BY-SA 2.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Chateau_rose_(33863670278).jpg',
    },
    {
      src: `${C}/thumb/2/21/050_Vue_de_Ch%C3%A2teauneuf-du-Faou_et_de_la_vall%C3%A9e_de_l%27Aulne_depuis_le_ch%C3%A2teau_de_Tr%C3%A9varez.JPG/1280px-050_Vue_de_Ch%C3%A2teauneuf-du-Faou_et_de_la_vall%C3%A9e_de_l%27Aulne_depuis_le_ch%C3%A2teau_de_Tr%C3%A9varez.JPG`,
      caption: "Châteauneuf-du-Faou et la vallée de l'Aulne, vus depuis le château.",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:050_Vue_de_Ch%C3%A2teauneuf-du-Faou_et_de_la_vall%C3%A9e_de_l%27Aulne_depuis_le_ch%C3%A2teau_de_Tr%C3%A9varez.JPG',
    },
    {
      src: `${C}/thumb/5/56/Pano_Tr%C3%A9varez_nord.jpg/1280px-Pano_Tr%C3%A9varez_nord.jpg`,
      caption: "Vue panoramique depuis la terrasse orientale du château.",
      credit: "Yann Gwilhoù, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Pano_Tr%C3%A9varez_nord.jpg',
    },
    {
      src: `${C}/thumb/3/35/All%C3%A9e_Moniven_Tr%C3%A9varez.jpg/1280px-All%C3%A9e_Moniven_Tr%C3%A9varez.jpg`,
      caption: "L'allée Moniven en fleurs, dans le parc.",
      credit: "EPCC Chemins du patrimoine en Finistère, licence Attribution, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Moniven_Tr%C3%A9varez.jpg',
    },
    {
      src: `${C}/thumb/0/0f/051_Ch%C3%A2teau_de_Tr%C3%A9varez_Magnolia_Star_Wars_en_fleurs.JPG/1280px-051_Ch%C3%A2teau_de_Tr%C3%A9varez_Magnolia_Star_Wars_en_fleurs.JPG`,
      caption: "Un magnolia 'Star Wars' en fleurs dans les jardins du château.",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:051_Ch%C3%A2teau_de_Tr%C3%A9varez_Magnolia_Star_Wars_en_fleurs.JPG',
    },
    {
      src: `${C}/thumb/a/a2/Jardins_de_Tr%C3%A9varez_-_1.jpg/1280px-Jardins_de_Tr%C3%A9varez_-_1.jpg`,
      caption: "Dans les jardins de Trévarez.",
      credit: "Vanaryon, domaine public, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Jardins_de_Tr%C3%A9varez_-_1.jpg',
    },
    {
      src: `${C}/thumb/5/50/Radiateur_Tr%C3%A9varez.JPG/1280px-Radiateur_Tr%C3%A9varez.JPG`,
      caption: "Un radiateur en fonte du château : le chauffage central faisait partie du confort moderne voulu par Kerjégu.",
      credit: "Yann Gwilhoù, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Radiateur_Tr%C3%A9varez.JPG',
    },
  ],
  videos: [],
  practical: [
    { icon: 'pin', title: 'Où', text: "Domaine de Trévarez, route de Laz, à Saint-Goazec, à quelques kilomètres au sud de Châteauneuf-du-Faou." },
    { icon: 'ticket', title: 'Visite', text: "Le domaine est géré par l'établissement Chemins du patrimoine en Finistère. Vérifie les jours d'ouverture et les tarifs avant de venir : ils changent selon les saisons et les expositions." },
    { icon: 'clock', title: 'Quand venir', text: "Chaque saison a sa floraison : les camélias en hiver, les rhododendrons et azalées au printemps, les hortensias en été, les érables à l'automne." },
    { icon: 'info', title: 'À voir aussi', text: "Les écuries, dont la verrière a été restaurée, accueillent des expositions et des festivals ; l'exposition permanente « Bâtir un rêve » raconte le château." },
  ],
  sources: [
    { label: 'POP (Mérimée) : domaine de Trévarez, PA00090415', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090415' },
    { label: 'Département du Finistère : le domaine de Trévarez', url: 'https://www.finistere.fr/points-interets/le-domaine-de-trevarez/' },
    { label: 'Wikipédia : Château de Trévarez', url: 'https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Tr%C3%A9varez' },
    { label: 'Wikipédia : James de Kerjégu', url: 'https://fr.wikipedia.org/wiki/James_de_Kerj%C3%A9gu' },
    { label: 'Wikipédia : Saint-Goazec', url: 'https://fr.wikipedia.org/wiki/Saint-Goazec' },
    { label: 'Wikipédia : Charlotte (pomme de terre)', url: 'https://fr.wikipedia.org/wiki/Charlotte_(pomme_de_terre)' },
  ],
  pois: [
    { name: 'Terrasse orientale du château', coords: [-3.80618, 48.15291] },
  ],
};
