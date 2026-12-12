// Fiche : Gorges du Stangala (Ergué-Gabéric, Quimper, Briec) : la vallée encaissée de l'Odet en amont de Quimper
// Sources lues le 5 décembre 2026 : DREAL Bretagne (liste des sites classés du Finistère, éperon du Griffonès) ;
// Conseil départemental / Tout commence en Finistère (brochure des espaces naturels départementaux 2025-2026) ;
// office de tourisme de Quimper Cornouaille (livret « Circuits Odet », page Ergué-Gabéric, livret du sentier de Stang Luzigou) ;
// Unidivers (M. Tanguy, 2023) ; Cleveland Museum of Art (Ch. Guilloux, 1896) ; Wikipédia (Stangala) comme base de départ.
import { C } from './media.js';

export default {
  id: 'gorges-du-stangala',
  available: true,
  icon: 'cliff',
  tags: ['nature'],
  title: "Les gorges du Stangala, le torrent secret de Quimper",
  shortTitle: 'Gorges du Stangala',
  commune: 'Ergué-Gabéric et Quimper · Glazik',
  coords: [-4.05127, 48.03238],
  category: 'Site naturel · Randonnée',
  protections: [{ type: 'site-classe', detail: 'Éperon du Griffonès · 1929' }],
  teaser:
    "À deux pas de Quimper, l'Odet se fait torrent et se faufile sur cinq kilomètres entre des pentes boisées et des chaos de granit. Ici, un griffon dormirait dans la pierre, et saint Alar aurait franchi le vallon d'un seul bond. Suis le sentier jusqu'à l'éperon du Griffonès.",
  hero: {
    src: `${C}/thumb/1/1b/Stangala_01.jpg/1280px-Stangala_01.jpg`,
    alt: "L'Odet dans les gorges du Stangala, un matin d'automne",
    credit: 'Yann Gwilhoù, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '5 km', label: "de gorges, où l'Odet suit deux lignes de failles", short: 'gorges' },
    { value: '45°', label: 'de pente, et parfois davantage, sur les versants', short: 'pentes' },
    { value: '1929', label: "classement de l'éperon du Griffonès parmi les sites", short: 'classement' },
  ],
  funFact: {
    title: 'Des perles au café',
    text: "Les moules d'eau douce de l'Odet, les mulettes, donnent parfois des perles. Jusqu'à la fin du XXe siècle, des hommes venaient en proposer aux clients des principaux cafés de Quimper.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le Stangala est la vallée de l'Odet en amont de Quimper. La rivière y creuse un défilé encaissé et boisé, parsemé de gros blocs de granit, qui sépare Ergué-Gabéric, sur la rive gauche, de Quimper (l'ancienne commune de Kerfeunteun) sur la rive droite ; le site s'étend aussi sur Briec.",
        "L'éperon rocheux du Griffonès, au-dessus des gorges, est classé parmi les sites naturels depuis le 6 juillet 1929. Le Département du Finistère est propriétaire du site depuis 1990 dans le cadre de sa mission de protection des espaces naturels : il entretient sentiers, passerelles et panneaux avec les communes, et l'Office national des forêts gère les bois.",
        "C'est l'un des grands lieux de promenade des Quimpérois. Le GR 38 suit la vallée, deux passerelles franchissent l'Odet, et les sentiers descendent du plateau jusqu'à la rivière. En hiver, les eaux vives attirent les kayakistes.",
      ],
    },
    {
      id: 'gorges',
      nav: 'Les gorges',
      title: 'Un torrent aux portes de Quimper',
      paragraphs: [
        "Sur environ cinq kilomètres, l'Odet suit deux lignes de failles qui se croisent à angle droit : la rivière coule d'abord d'est en ouest, puis du nord au sud. Les versants dépassent par endroits 45 degrés. Le géographe André Guilcher y voyait une « rupture de pente tectonico-structurale » : les gorges s'ouvrent dans la roche dure de la bande de Locronan, près de son contact avec les schistes, et un soulèvement du sol a obligé la rivière à s'y entailler.",
        "Le fond de la vallée est un chaos de blocs granitiques qui permettent de passer à gué quand les eaux sont basses. En hiver, le courant devient tumultueux : classé en II ou III, et parfois plus, il accueille des compétitions de kayak, dont la plus importante s'appelle la « Descente du Stangala ».",
        "Les pentes, aujourd'hui couvertes de bois, étaient autrefois des landes. Elles abritent des espèces protégées, comme l'osmonde royale, une grande fougère des lieux humides, et l'escargot de Quimper, un petit escargot protégé des sous-bois humides.",
      ],
    },
    {
      id: 'hommes',
      nav: 'Moulins et papier',
      title: 'Meuniers, sabotiers et papetiers',
      paragraphs: [
        "Le silence du Stangala est récent. Pendant des siècles, ses rives ont vécu au rythme des fermes, des moulins, des carrières, de la pêche et du bois : sabotiers, carriers, charbonniers et meuniers y travaillaient. Le moulin du Poul, près de la passerelle de Meilh Poull, s'appelait autrefois moulin de Griffonès.",
        "Tout près, à Odet, commence en 1822 l'histoire des papeteries Bolloré. Un long bief creusé au flanc de la vallée, entre Stang Luzigou et Coat Piriou, amenait l'eau à la roue du moulin à papier. Il est aujourd'hui asséché, mais le chemin qui le longe offre une jolie promenade ombragée.",
        "En 1928, un projet de barrage pour une centrale hydroélectrique est déposé, puis refusé. L'année suivante, l'éperon du Griffonès est classé. En 1976, Louis Le Cunff écrit : « Ce n'est même pas une rivière, mais une sorte de torrent qui gazouille dans un fouillis de verdure, au milieu d'un splendide éboulement de pierres. »",
      ],
    },
    {
      id: 'artistes',
      nav: 'Peintres et écrivains',
      title: 'Un paysage de peintres et de poètes',
      fold: true,
      paragraphs: [
        "Au XIXe siècle, les peintres aimaient ce paysage romantique, vu de la rive droite. En 1896, Charles Guilloux, modeste employé de la Bibliothèque nationale et peintre autodidacte proche des symbolistes, peint la « Vallée du Stangala, près de Quimper ». La toile est aujourd'hui au musée d'art de Cleveland, aux États-Unis.",
        "Le poète Adolphe Paban chante le Stangala dans ses recueils de 1894 et de 1899. Le Quimpérois Max Jacob l'évoque dans « Le Roi de Béotie » (1921) puis dans ses « Méditations », écrites en 1943.",
        "Jean-Marie Déguignet, paysan né tout près et auteur des célèbres « Mémoires d'un paysan bas-breton », avait passé son enfance au bord de ces gorges. Vers 1870, revenu de la guerre du Mexique, il songe à s'y installer en ermite. C'est lui qui a recueilli l'histoire de Toull ar Veleien, le « trou des curés ».",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le vallon de saint Alar', text: "Stangala se décompose en stang, l'étang ou le vallon en breton, et Alar, le saint patron d'Ergué-Armel, honoré à Ergué-Gabéric sous le nom de saint Alour. À Brest, le vallon du Stang-Alar porte exactement le même nom." },
        { title: 'Une tête de dragon', text: "Le manoir qui domine le Stangala tient son nom d'un rocher voisin en forme de tête de dragon, appelé Beg ar Grip. De là viendrait aussi le griffon de la légende du Griffonès." },
        { title: 'Le trou des curés', text: "Sous la Révolution, des prêtres réfractaires se seraient cachés dans un recoin difficile d'accès, dans le prolongement du belvédère du Griffonès. D'où son nom breton : Toull ar Veleien, « le trou des prêtres »." },
        { title: 'Le barrage qui ne s\'est pas fait', text: "En 1928, un projet de barrage pour une centrale hydraulique est déposé sur l'Odet. Il est refusé, et l'éperon du Griffonès est classé dès l'année suivante : la nature a été préservée." },
        { title: 'Un tableau à Cleveland', text: "Une belle vue ancienne du Stangala n'est pas en Bretagne : la toile de Charles Guilloux (1896) appartient au musée d'art de Cleveland, dans l'Ohio, qui en a placé la reproduction dans le domaine public." },
        { title: 'Le moulin de la mare', text: "Le nom de Meilh Poull associe meilh, « moulin », et poull, « mare » ou « trou d'eau » (traduit du breton par GuideMe). La passerelle de Meilh Poull mène au moulin du Poul, l'ancien moulin de Griffonès." },
                { title: 'Papier à cigarettes et papier bible', text: "Les papeteries d'Odet, alimentées par l'eau de la rivière, se sont d'abord spécialisées dans le papier à cigarettes et le papier bible. Autour de l'usine sont nés une cité ouvrière, toujours visible à Keranna, des écoles et une chapelle." },
        { title: 'Un ermite manqué', text: "Au retour du Mexique, vers 1870, Jean-Marie Déguignet rêve de finir ses jours en ermite dans les gorges de son enfance. Il n'en fera rien, mais ses mémoires, publiés à la fin du XXe siècle, ont fait connaître ce coin de Cornouaille bien au-delà de Quimper." },
        { title: 'Un chapelier de Locmaria', text: "Le moulin à papier d'Odet est inauguré le 18 février 1822. Il est bâti par Nicolas Le Marié, fils d'un manufacturier de Morlaix, avec l'aide de son beau-frère Jean-Guillaume Bolloré, qui tenait une fabrique de chapeaux à Locmaria. On y compte 35 hommes et 37 femmes en 1849, puis environ 105 employés en 1857. En 1948, l'usine produit jusqu'à 1 800 tonnes de papier. Elle s'arrête en juillet 1983." },
        { title: 'Le seigneur de Kerfors a existé', text: "Le manoir de Kerfors, cité dans la légende du griffon, a bien existé à Ergué-Gabéric. Il appartenait aux XVe et XVIe siècles à la famille de Kerfors et a été démoli au XVIIIe siècle. Jean-François de La Marche, dernier évêque de Léon, y est né en 1729." },
        { title: 'Le clocher des chasseurs', text: "Sur le plateau, non loin de la pointe du Griffonès, la chapelle Saint-Guénolé du Quélennec a été bâtie au XVIe siècle par les seigneurs de Kerfors. Son clocher élancé se voit de loin : il servait de point de ralliement aux chasseurs. La foudre l'a abattu en 1910 ou 1911, et il a été restauré en 2000. Jean-Marie Déguignet est né dans ce village." },
        { title: 'Au milieu des abeilles', text: "Dans ses mémoires, Jean-Marie Déguignet décrit le Stangala comme un « désert sauvagement merveilleux », où il aurait voulu vivre en ermite « au milieu de mes amies les abeilles ». Il ajoute : « c'est encore là que je passe les meilleurs moments de ma vie à regarder les eaux de l'Odet bondir de rocher en rocher »." },
        { title: 'Les rossignols du Stangala', text: "En 1948, des jeunes de Kerfeunteun fondent un cercle de danse bretonne qu'ils appellent Eostiged ar Stangala, « les rossignols du Stangala » en breton. Au milieu des années 1960, ce cercle est le premier à porter la danse bretonne sur une scène de spectacle." },
        { title: 'Stang, vallée ou étang ?', text: "Selon l'article Wikipédia consacré au site, stang est ici une forme courte de stankenn, « vallée encaissée ». Le sens d'« étang », que donnent aussi les dictionnaires, ne vaudrait que dans le Trégor, où le mot est emprunté à l'ancien français estanc." },
      ],
    },
  ],
  timeline: [
    { year: '1822', text: "Début des papeteries Bolloré à Odet, juste en amont des gorges." },
    { year: 'v. 1870', text: 'Jean-Marie Déguignet songe à se retirer en ermite au Stangala.' },
    { year: '1894', text: "Adolphe Paban publie ses premiers poèmes sur le Stangala ; un second recueil suit en 1899." },
    { year: '1896', text: 'Charles Guilloux peint la « Vallée du Stangala, près de Quimper ».' },
    { year: '1921', text: "Max Jacob évoque le Stangala dans « Le Roi de Béotie »." },
    { year: '1928', text: "Un projet de barrage hydroélectrique est déposé, puis refusé." },
    { year: '1929', text: "Le 6 juillet, l'éperon du Griffonès est classé parmi les sites naturels." },
    { year: '1948', text: 'Fondation à Kerfeunteun du cercle Eostiged ar Stangala, « les rossignols du Stangala ».' },
    { year: '1983', text: "La papeterie d'Odet s'arrête définitivement en juillet." },
    { year: '1990', text: 'Le Département du Finistère devient propriétaire du site.' },
  ],
  archives: [
    {
      src: `${C}/thumb/e/e1/Charles_Guilloux_-_Valley_of_the_Stangala%2C_near_Quimper_-_2004.92_-_Cleveland_Museum_of_Art.tif/lossy-page1-1280px-Charles_Guilloux_-_Valley_of_the_Stangala%2C_near_Quimper_-_2004.92_-_Cleveland_Museum_of_Art.tif.jpg`,
      year: '1896',
      caption: 'Charles Guilloux, « Vallée du Stangala, près de Quimper » (musée d\'art de Cleveland)',
      credit: 'Charles Guilloux, CC0 (Cleveland Museum of Art)',
      page: 'https://commons.wikimedia.org/wiki/File:Charles_Guilloux_-_Valley_of_the_Stangala,_near_Quimper_-_2004.92_-_Cleveland_Museum_of_Art.tif',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/c/c0/1_Les_Gorges_du_Stangala_quimper_oct_2025_Stangala.jpg/1280px-1_Les_Gorges_du_Stangala_quimper_oct_2025_Stangala.jpg`,
      caption: 'Les gorges du Stangala en octobre 2025',
      credit: 'GinoOnassis, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:1_Les_Gorges_du_Stangala_quimper_oct_2025_Stangala.jpg',
    },
    {
      src: `${C}/thumb/5/54/Stangala_02.jpg/1280px-Stangala_02.jpg`,
      caption: "L'Odet entre les blocs de granit, un matin d'automne",
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Stangala_02.jpg',
    },
    {
      src: `${C}/thumb/0/07/Stangala%2C_entre_Quimper_et_Ergu%C3%A9-Gaberic_01.jpg/1280px-Stangala%2C_entre_Quimper_et_Ergu%C3%A9-Gaberic_01.jpg`,
      caption: 'Le Stangala, entre Quimper et Ergué-Gabéric',
      credit: 'El Funcionario, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Stangala,_entre_Quimper_et_Ergu%C3%A9-Gaberic_01.jpg',
    },
    {
      src: `${C}/thumb/4/40/Stangala_03.jpg/1280px-Stangala_03.jpg`,
      caption: 'L\'entrée du bief de Meilh Poull',
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Stangala_03.jpg',
    },
    {
      src: `${C}/thumb/8/86/Stangala_08.jpg/1280px-Stangala_08.jpg`,
      caption: 'La fontaine de Meilh Poull, au fond des gorges',
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Stangala_08.jpg',
    },
    {
      src: `${C}/thumb/9/94/Stangala_07.jpg/1280px-Stangala_07.jpg`,
      caption: "Mur d'un ancien champ en terrasse à Meilh Poull",
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Stangala_07.jpg',
    },
    {
      src: `${C}/thumb/0/04/Ergu%C3%A9-Gab%C3%A9ric_Stangala_2.JPG/1280px-Ergu%C3%A9-Gab%C3%A9ric_Stangala_2.JPG`,
      caption: "L'Odet, à droite, et l'ancien canal asséché de la papeterie, à gauche, entre Stang Luzigou et Coat Piriou",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Ergu%C3%A9-Gab%C3%A9ric_Stangala_2.JPG',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Légende',
      title: "Le bond de saint Alar",
      paragraphs: [
        "Saint Alar, troisième évêque de Cornouaille, était poursuivi par des brigands. Arrivé au bord du ravin, il n'avait plus d'issue. Il demanda alors à Dieu une force surnaturelle, et franchit le vallon de l'Odet d'un bond gigantesque.",
        "Depuis, le vallon porte son nom : Stang-Ala, « le vallon d'Alar ».",
      ],
      truth: "Le nom est bien celui du saint : stang veut dire « étang » ou « vallon » en breton, et Alar est le patron de la paroisse voisine d'Ergué-Armel. Le même nom se retrouve au vallon du Stang-Alar, à Brest, sans légende de saut.",
      teller: "Légende locale, racontée par l'office de tourisme de Quimper Cornouaille",
      source: { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet », p. 10", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    },
    {
      kind: 'Légende',
      title: 'Le griffon du Griffonès',
      paragraphs: [
        "Sur la crête des gorges vivait un griffon, le Griffonès. Selon une version, il fallait lui livrer chaque mois une jeune fille, qu'il dévorait, jusqu'au jour où le jeune seigneur Mahonec le terrassa.",
        "Selon l'autre, c'est le seigneur de Kerfors qui le vainquit, pour obtenir la main de la belle Alize. Le griffon sommeille depuis dans une pierre sculptée par les ans. La pierre est toujours là… et un doute subsiste sur sa mort.",
      ],
      truth: "Le rocher existe : c'est la pointe du Griffonès, le belvédère classé en 1929. Un rocher voisin en forme de tête de dragon, Beg ar Grip, a donné son nom au manoir qui domine la vallée.",
      teller: "Légende locale, dans deux versions : office de tourisme de Quimper Cornouaille et Wikipédia",
      source: { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet », p. 10", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    },
    {
      kind: 'Croyance',
      title: "La groac'h et les lutins",
      paragraphs: [
        "Au Stangala, les lutins sont nombreux et se jouent de ceux qui ont peur. On parlait notamment de ceux du manoir de Coatbily. Il y avait aussi la grotte des Korrigans, et des revenants.",
        "Mais la plus redoutée était la vieille groac'h, la sorcière de Stang Odet : l'ogresse attire au fond de l'eau l'imprudent qui la nargue.",
      ],
      truth: "Ces êtres viennent du vieux fonds des contes bretons, où la groac'h est une sorcière liée aux eaux. L'office de tourisme les range parmi les « histoires à faire peur » du pays de l'Odet. Au Stangala, mieux vaut de toute façon se méfier de la rivière en crue.",
      teller: "Croyances locales rapportées par l'office de tourisme de Quimper Cornouaille et par Unidivers",
      source: { label: 'Unidivers : « Ergué-Gabéric. Découvrez le site du Stangala » (2023)', url: 'https://unidivers.fr/ergue-gaberic-stangala/' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Le parking du Griffonès, près du village de Lestonan à Ergué-Gabéric, permet de rejoindre à pied l'éperon du Griffonès et son point de vue sur le défilé de l'Odet. D'autres parkings ont été aménagés sur le plateau." },
    { icon: 'hike', title: 'Randonnée', text: "Le GR 38 suit la vallée ; on traverse l'Odet par les passerelles de Tréouzou et de Meilh Poull. Les vététistes endurants peuvent faire une boucle de 25 km avec 450 m de dénivelé. Accès libre et gratuit." },
    { icon: 'warn', title: 'Prudence', text: "Pentes raides, rochers glissants et racines : selon le chemin choisi, le parcours demande attention et bonnes chaussures. En hiver, l'Odet est un torrent : reste à distance des berges en crue." },
    { icon: 'info', title: 'Sentier découverte', text: "Le sentier d'interprétation de Stang Luzigou, avec ses balises et son livret à télécharger sur le site de l'office de tourisme, fait découvrir arbres, oiseaux et paysages. Tout près, l'arboretum de Kerho, à Lestonan, présente 48 espèces sur 8 hectares." },
    { icon: 'pin', title: 'Plus loin sur l\'Odet', text: "Après Quimper, la rivière devient un estuaire : en aval, les falaises boisées des Vire-Court s'admirent depuis Plomelin ou en bateau." },
  ],
  sources: [
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (éperon de Griffonès, Le Stangala)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'Tout commence en Finistère / Conseil départemental : brochure « Les espaces naturels départementaux » 2025-2026 (Stangala, Ergué-Gabéric, Quimper, Briec)', url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/TCF_BROCHURE_25-26_ESPACES-NATURELS_web.pdf' },
    { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet » (le Stangala, légendes)", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : Ergué-Gabéric (Stangala, Griffonès, Kerho, Stang Luzigou)', url: 'https://www.quimper-tourisme.bzh/quimper-et-le-pays-glazik/ergue-gaberic/' },
    { label: "Office de tourisme de Quimper Cornouaille : livret du sentier d'interprétation de Stang Luzigou", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/gregory-ot/2018/11/pdf_livret_sentier_interpretation_stang_luzigou.pdf' },
    { label: 'Unidivers, M. Tanguy : « Ergué-Gabéric. Découvrez le site du Stangala » (2023)', url: 'https://unidivers.fr/ergue-gaberic-stangala/' },
    { label: 'Wikimedia Commons : Charles Guilloux, « Valley of the Stangala, near Quimper », 1896, Cleveland Museum of Art 2004.92', url: 'https://commons.wikimedia.org/wiki/File:Charles_Guilloux_-_Valley_of_the_Stangala,_near_Quimper_-_2004.92_-_Cleveland_Museum_of_Art.tif' },
    { label: 'Wikimedia Commons : photographies du Stangala (Yann Gwilhoù, Moreau.henri, El Funcionario, GinoOnassis)', url: 'https://commons.wikimedia.org/wiki/Category:Stangala' },
    { label: 'Wikipédia : Stangala (étymologie, géologie, kayak, perles de l\'Odet)', url: 'https://fr.wikipedia.org/wiki/Stangala' },
    { label: "Infobretagne : Ergué-Gabéric, histoire et patrimoine (papeterie d'Odet, manoir de Kerfors, chapelle du Quélennec)", url: 'https://www.infobretagne.com/ergue-gaberic.htm' },
    { label: 'Wikipédia : Eostiged ar Stangala', url: 'https://fr.wikipedia.org/wiki/Eostiged_ar_Stangala' },
  ],
  pois: [],
};
