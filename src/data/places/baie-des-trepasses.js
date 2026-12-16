// Fiche : Baie des Trépassés
import { C } from './media.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/'; // aussi lu par le pré-rendu (Node)
const LOCAL = (f) => `${BASE}photos/${f}`;

export default {
  id: 'baie-des-trepasses',
  available: true,
  icon: 'beach',
  tags: ['nature', 'plage'],
  title: 'Baie des Trépassés',
  shortTitle: 'Baie des Trépassés',
  commune: 'Plogoff & Cléden-Cap-Sizun',
  coords: [-4.714851, 48.048136],
  category: 'Plage · Légendes',
  labels: ['Grand Site de France', 'Spot de surf'],
  protections: [{ type: 'grand-site', detail: "Pointe du Raz en Cap Sizun · 2004" }],
  teaser:
    "Une plage de sable fin coincée entre deux pointes sauvages… avec un nom qui fait froid dans le dos. Naufragés, âmes des druides ou simple faute de traduction ? Le mystère se lève plus bas.",
  hero: {
    src: `${C}/thumb/3/36/Aerial_image_of_Baie_des_Tr%C3%A9pass%C3%A9s_%28view_from_the_southeast%29.jpg/1280px-Aerial_image_of_Baie_des_Tr%C3%A9pass%C3%A9s_%28view_from_the_southeast%29.jpg`,
    alt: 'La baie des Trépassés vue du ciel, entre la pointe du Raz et la pointe du Van',
    credit: 'Carsten Steger, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '290 Ma', label: 'âge du fossé qui a creusé la baie', short: 'âge du fossé' },
    { value: '1794', label: 'premier récit, par Jacques Cambry', short: 'premier récit' },
    { value: '70-80 m', label: 'hauteur des pointes qui l\'encadrent' },
    { value: '1968', label: 'roman « La Baie des Trépassés » de Catherine Arley' },
  ],
  funFact: { title: 'Un nom né d\'une faute de traduction ?', text: 'La légende dit que les courants y rejetaient les corps des naufragés. Mais le cadastre ancien parle de Bae an Avon, « la baie de la source » : elle serait devenue Bae an Anaon, « la baie des âmes ».' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La baie des Trépassés est la longue plage de sable qui relie la pointe du Raz, au sud, à la pointe du Van, au nord. Elle s'ouvre plein ouest sur l'Atlantique, partagée entre les communes de Plogoff et de Cléden-Cap-Sizun. Elle fait partie du Grand Site de France de la pointe du Raz en Cap Sizun. De 1989 à 1996, l'Opération Grand Site, menée sur 200 hectares avec la pointe du Raz et la pointe du Van, a protégé ces espaces naturels d'une fréquentation devenue trop forte.",
        "Si la côte s'abaisse ici, c'est que la baie occupe un fossé tectonique vieux d'environ 290 millions d'années. Les sédiments qui le remplissent, parfois tourbeux ou charbonneux, sont d'anciens dépôts continentaux redressés par les grands mouvements de l'écorce terrestre. Ces roches tendres ont été déblayées par l'érosion, tandis que les deux pointes, plus dures, forment de part et d'autre des plateaux de 70 à 80 mètres de haut. La baie compte parmi les sites d'intérêt géologique de Bretagne.",
        "Derrière la plage, un petit fleuve côtier et l'étang de Laoual rappellent que l'eau douce rejoint ici la mer. La dune et l'étang sont inventoriés comme Zone naturelle d'intérêt écologique, faunistique et floristique (ZNIEFF). Par grandes pluies, l'eau de l'étang n'avait pas d'issue et noyait les prairies voisines. Le 16 juin 1901, le conseil municipal de Cléden demande donc que les propriétaires des terrains entre l'étang et la baie soient obligés d'ouvrir un passage vers la mer.",
        "Exposée au vent et à une houle souvent déferlante, la baie est aujourd'hui l'un des spots de surf les plus réputés de Bretagne.",
        "En 1895, Lucien Boulain note qu'« il est question d'établir un casino dans le vallon donnant sur la Baie des Trépassés ». Le projet ne voit pas le jour. Deux hôtels se sont installés plus tard au bord de la plage : l'hôtel de la Baie des Trépassés, créé par Clet et Marie Normant avant la Seconde Guerre mondiale, et l'hôtel de la Ville d'Ys, devenu le Relais de la Pointe du Van, où Johnny Hallyday et Sylvie Vartan ont séjourné à plusieurs reprises dans les années 1960. Selon ses souvenirs, le marin-paysan de Cléden Jean Kerloc'h, qui pêchait au petit canot, devait les approvisionner en poisson et en crustacés avant midi.",
      ],
    },
    {
      id: 'nom',
      nav: 'Le nom',
      title: 'Trépassés, âmes… ou source ?',
      paragraphs: [
        "En breton, on l'appelle Bae an Anaon, « la baie des âmes ». Une légende raconte que les corps des naufragés du raz de Sein venaient s'y échouer, poussés par les courants et les vents d'ouest. D'autres y voient la trace de naufrageurs, ou le lieu d'où les druides morts embarquaient pour leur dernier voyage vers l'île de Sein.",
        "L'explication la plus sérieuse est pourtant bien plus prosaïque. Le cadastre ancien parle de Bae an Avon, « la baie de la source » : un petit fleuve côtier s'y jette bel et bien. Une erreur de transcription, comme il en existe d'autres en Bretagne, aurait transformé la source en âmes, et les âmes en trépassés.",
        "L'étang a lui aussi un nom trompeur. Selon l'Office public de la langue bretonne, son nom breton est Ar Yeun, « le marais » : il désigne toute la zone basse entre Cléden-Cap-Sizun et Plogoff, avec son plan d'eau. Laoual est le nom d'un village de Plogoff, et le cadastre de 1836 parlait d'« étang du Loc'h ».",
      ],
    },
    {
      id: 'ecrivains',
      nav: 'Écrivains',
      title: 'Ce qu\'en ont dit les écrivains',
      paragraphs: [
        "En 1794, Jacques Cambry écrit dans son Voyage dans le Finistère que « le plus intrépide matelot ne passe jamais, sans implorer la pitié du Très-Haut, devant la baye des Trépassés », et compare le lieu aux tourbillons de Charybde et Scylla. Le 19 juin 1847, Gustave Flaubert et son ami Maxime Du Camp, venus à pied d'Audierne, s'assoient au bout de la pointe du Raz. À l'entrée de la baie, Flaubert note un « rocher debout, couvert de mouettes » : « elles voltigent, crient, montent et s'entre-croisent ».",
        "Le poète Auguste Brizeux va plus loin encore : il décrit une baie « blanche comme la craie », dont « le sable pâle est fait des ossements broyés ». Et en 1896, Anatole Le Braz évoque l'hiver, l'« infinie solitude » de cette baie des Âmes, où la mer tantôt éclate en sanglots, tantôt se traîne en longs gémissements.",
        "En 1937, l'écrivain Julien Gracq découvre la baie et la pointe du Van. Reprenant une image de Flaubert, il décrit un choc, comme une sensation d'envol au-dessus de la mer. En 1968, la romancière Catherine Arley situe ici un roman à suspense, La Baie des Trépassés, succès traduit en plusieurs langues.",
      ],
    },
    {
      id: 'epaves',
      nav: 'Les épaves',
      title: 'Pilleurs d\'épaves : la part de vérité',
      paragraphs: [
        "Les naufrageurs qui allumaient de faux feux relèvent surtout de la légende. Le pillage des épaves, lui, est bien réel. Les archives de l'Amirauté de Cornouaille montrent que les côtes du Cap Sizun, sur la route des navires marchands qui remontaient du sud de l'Europe vers les ports du nord, comptaient une densité exceptionnelle de naufrages : quatre navires sur cinq perdus ici faisaient route vers le nord.",
        "Le 17 octobre 1719, c'est sur la plage de la baie des Trépassés que la Catherine est pillée. Pour l'historien audiernais Paul Cornec, ce pillage est l'un des plus emblématiques de ceux qui ont frappé le Cap Sizun. Lors de certains naufrages, à Plouhinec, à Plogoff ou à Sein, les archives signalent des centaines, voire des milliers de pilleurs : on allait « au bris » en famille, hommes, femmes et enfants.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "100 000 personnes contre la centrale", text: "Le 13 juillet 1975, une première fête antinucléaire réunit environ 5 000 personnes à la baie des Trépassés, contre le projet de centrale de Plogoff. Le 31 janvier 1980, premier jour de l'enquête publique, une barricade barre la route de la baie. Les manifestants étalent un drapeau français sur la chaussée, et les véhicules des CRS roulent dessus, au grand scandale des anciens combattants du Cap. Les 24 et 25 mai 1980, environ 100 000 personnes se retrouvent ici pour la « Pentecôte antinucléaire », le sommet de la mobilisation. Un an plus tard, après l'élection de François Mitterrand, le projet est abandonné.", note: 9, theme: 'vie-autrefois', une: true },
        { title: "Sarah Bernhardt peint sur la plage", text: "À l'été 1880, Sarah Bernhardt séjourne douze jours à Audierne. Selon ses mémoires, après la pointe du Raz, elle descend chaque jour à la baie des Trépassés. Elle s'y baigne, déjeune, puis peint jusqu'au coucher du soleil. Les enfants du pays viennent chaque jour plus nombreux la regarder.", note: 8, theme: 'personnages', une: true },
        { title: "Accueillis à coups de fourche", text: "Le 5 juillet 1793, le Richemont, de Paimpol, chargé de vins pour Brest, perd son convoi et vient se réfugier dans la baie. Armés de fusils, de haches et de fourches, les patriotes de Cléden accourent sur la grève et empêchent l'équipage de débarquer jusqu'à ce que la garde nationale d'Audierne et les gendarmes de Pont-Croix aient vérifié d'où venait le navire.", note: 8, theme: 'guerres', une: true },
        { title: "La pêche des Trépassés", text: "Le jour des Morts, après l'office, si le temps le permettait, les barques du Cap sortaient une dernière fois. Ce jour-là, les femmes des pêcheurs montaient à bord et c'étaient elles qui dirigeaient les bateaux et présidaient à la pêche. On appelait cela « Ober poulladic an Anaon », « faire la pêche des Trépassés ». La tradition la tenait pour l'une des plus fructueuses de l'année.", note: 8, theme: 'vie-autrefois' },
        { title: "Le Bretagne, réveillé par la falaise", text: "Peu avant la guerre, le Bretagne, un langoustier de Cléden construit à Camaret en 1930, rentre de Douarnenez vers le Vorlen par beau temps. Son homme de quart s'endort, et le bateau va se fracasser sur la côte sud de la baie des Trépassés, non loin de son mouillage. C'était un dimanche matin, jour du pardon de Saint-Trémeur. Clet Yven, du Tromp, qui était à bord, racontait qu'il préparait le café au poste avant quand le choc est venu : par l'entrée du poste, il a vu la falaise à une trentaine de mètres au-dessus de sa tête.", note: 7, theme: 'drames-mer' },
        { title: "Des araignées de mer au soleil", text: "Un jour de mai 1954, Jean Kerloc'h, marin-paysan de Cléden, vide ses viviers d'araignées de mer sur la plage de la baie des Trépassés. Son mareyeur doit passer à 9 h ou 9 h 30. Il arrive à 10 h 30. Les araignées ont passé deux heures au soleil et au vent : il les trouve « un peu fatiguées » et n'en offre que trente centimes le kilo, moins de la moitié du prix normal. Jean Kerloc'h accepte, mais se promet de ne plus jamais brader sa pêche. Le 6 janvier 1955, il passe son permis de conduire et achète une voiture pour vendre lui-même ses crustacés.", note: 7, theme: 'vie-autrefois' },
        { title: "Les moulins en deuil", text: "Les moulins à vent du Cap Sizun, comme ceux de Trouguer, sur le tour de la pointe du Van, servaient de repères aux bateaux de pêche. Lors d'un décès, on plaçait leurs ailes en croix, tournées vers la maison du défunt jusqu'à l'enterrement. Cléden-Cap-Sizun, la commune du nord de la baie, comptait six moulins à vent en 1786 et dix-huit en 1950.", note: 7, theme: 'vie-autrefois' },
        { title: "Le chemin d'Ahès", text: "En 1794, Jacques Cambry relève par endroits, dans la paroisse de Cléden, les traces d'un chemin de pierre de taille que les Bretons appellent Hent-Ahès, « le chemin d'Ahès », d'après une princesse de légende. Il se prolonge, écrit-il, jusqu'à la baie des Trépassés. Deux siècles plus tôt, vers 1586, le chanoine Jean Moreau décrivait déjà un « pavé » qui partait des grandes ruines du plateau au-dessus de la baie et menait jusqu'aux abords de Quimper, à neuf lieues. Vers 1830, l'antiquaire Christophe-Paulin de Fréminville le cherche une journée entière, sans en retrouver la moindre trace.", note: 7, theme: 'patrimoine' },
        { title: "Le poisson salé des Romains", text: "À l'époque gallo-romaine, on salait le poisson sur la côte du Cap dans des cuves enduites de béton rouge. On en voit encore dans la baie des Trépassés, comme à Beuzec, Goulien et Audierne.", note: 6, theme: 'vie-autrefois' },
        { title: "Neuf aquarelles au coucher du soleil", text: "En 1865, le peintre Paul Huet s'installe face à la baie des Trépassés. Il peint neuf aquarelles du même paysage, à mesure que le soleil se couche. Peindre ainsi un lieu sous des lumières successives annonce la démarche de Monet.", note: 6, theme: 'patrimoine' },
        { title: "Batailles d'enfants à la baie", text: "Selon l'enquête de 1962-1964, les rivalités entre communes voisines du Cap se traduisaient en batailles d'enfants. Ceux de Cléden et de Plogoff, dont les communes se partagent la baie des Trépassés, s'y affrontaient habituellement.", note: 6, theme: 'vie-autrefois' },
      ],
    },
  ],
  timeline: [
    { year: '−290 Ma', text: 'Un fossé tectonique se creuse entre les futures pointes du Raz et du Van.' },
    { year: '1719', text: 'La Catherine pillée sur la plage, le 17 octobre.' },
    { year: '1794', text: 'Jacques Cambry décrit la « baye des Trépassés » dans son Voyage dans le Finistère.' },
    { year: '1896', text: 'Anatole Le Braz évoque l\'« infinie solitude » de la baie des Âmes.' },
    { year: '1968', text: 'Catherine Arley publie son roman La Baie des Trépassés.' },
    { year: '1980', text: '24 et 25 mai : la « Pentecôte antinucléaire » réunit environ 100 000 personnes dans la baie.' },
    { year: '1989', text: 'La baie entre dans l\'Opération Grand Site, avec les pointes du Raz et du Van.' },
    { year: "1901", text: "Le conseil de Cléden demande un passage pour vider l'étang dans la baie, le 16 juin." },
  ],
  archives: [
    {
      year: '1899',
      src: `${C}/thumb/e/e5/La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg/500px-La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg`,
      caption: 'La baie des Trépassés en 1899.',
      credit: 'Louis Rousselet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg',
    },
    {
      year: 'v. 1910',
      src: `${C}/thumb/c/c1/Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg/500px-Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg`,
      caption: 'Petites gardeuses de vaches au-dessus de la baie. Carte postale.',
      credit: 'Neurdein (ND Photo), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg',
    },
  ],
  photos: [
    {
      src: LOCAL('baie-des-trepasses-unsplash-1.webp'),
      caption: "L'hôtel de la Baie des Trépassés, seul face à la plage.",
      credit: 'Gilles Boutault, Unsplash',
      page: 'https://unsplash.com/photos/noSkAMqCnl4',
    },
    {
      src: `${C}/thumb/f/f7/038_Baie_des_Tr%C3%A9pass%C3%A9s_et_l%27%C3%A9tang_de_Laoual.JPG/1280px-038_Baie_des_Tr%C3%A9pass%C3%A9s_et_l%27%C3%A9tang_de_Laoual.JPG`,
      caption: 'La baie et l\'étang de Laoual, la pointe du Van à l\'arrière-plan.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:038_Baie_des_Tr%C3%A9pass%C3%A9s_et_l%27%C3%A9tang_de_Laoual.JPG',
    },
    {
      src: `${C}/thumb/b/bb/303_Baie_des_Tr%C3%A9pass%C3%A9s_vue_du_nord.JPG/1280px-303_Baie_des_Tr%C3%A9pass%C3%A9s_vue_du_nord.JPG`,
      caption: 'La baie vue du nord, la presqu\'île de la pointe du Raz au fond.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:303_Baie_des_Tr%C3%A9pass%C3%A9s_vue_du_nord.JPG',
    },
    {
      src: `${C}/thumb/f/f3/Cap_Sizun.jpg/1280px-Cap_Sizun.jpg`,
      caption: 'La baie des Trépassés, au cœur du Cap Sizun.',
      credit: 'Henri Camus, CC BY-SA 1.0',
      page: 'https://commons.wikimedia.org/wiki/File:Cap_Sizun.jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'hike', title: 'À pied', text: 'Le GR34 descend de la pointe du Raz jusqu\'à la plage, puis remonte vers la pointe du Van et la chapelle Saint-They.' },
    { icon: 'warn', title: 'Baignade', text: 'Plage exposée à la houle d\'ouest et aux courants : renseignez-vous sur place avant de vous baigner.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: "Légende",
      title: "La barque des âmes",
      paragraphs: [
        "Au IVe siècle, le poète latin Claudien évoque un lieu, au bout de la Gaule, face à l'Océan, où Ulysse aurait appelé le peuple des morts. On y entend, écrit-il, la plainte des ombres qui volent avec un léger sifflement, et les paysans y voient passer de pâles fantômes.",
        "Des auteurs byzantins racontent une autre histoire. Sur une côte de l'Occident, des pêcheurs sont réveillés la nuit par une puissance invisible. Ils trouvent sur le rivage une barque prête, qui s'enfonce sous le poids de passagers qu'on ne voit pas. Ils la mènent jusqu'à une île où des êtres invisibles comptent et interrogent les morts. Puis les pêcheurs rentrent chez eux.",
        "En 1794, Jacques Cambry place ces deux récits ici, entre la baie des Trépassés, l'« enfer de Plogoff » et l'île de Sein. Pour lui, c'est sur cet angle de terre que les anciens plaçaient les portes de l'enfer."
      ],
      quote: {
        text: "C'est là, dis-je, que l'imagination des anciens plaça les bouches de l'enfer."
      },
      truth: "Ni Claudien (Contre Rufin, fin du IVe siècle) ni les auteurs byzantins ne nomment la baie. Le récit de la barque des âmes vient de l'historien Procope (VIe siècle), repris au XIIe siècle par Jean Tzétzès, que cite Cambry : il parle d'une côte située face à l'île de « Brittia ». C'est Cambry, grand amateur d'antiquités celtiques, qui le rattache au cap Sizun. C'est son interprétation, pas une tradition recueillie sur place.",
      teller: "Rapporté par Jacques Cambry (enquête de 1794-1795, publiée en 1799), d'après Claudien et Tzétzès",
      source: {
        label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 243-245",
        url: "https://archive.org/details/voyagedanslefini02camb/page/243/mode/1up"
      }
    },
    {
      "kind": "Légende",
      "title": "Les seigneurs d’Ys à la messe de Laoual",
      "image": {
        "src": "photos/legendes/ys-gradlon.webp",
        "small": "photos/legendes/ys-gradlon-720.webp",
        "alt": "Le roi Gradlon, couronné, et sa fille devant la ville d'Ys et ses remparts battus par la mer",
        "credit": "Illustration GuideMe.bzh, évocation de la légende",
        "ai": true
      },
      "paragraphs": [
        "Au fond de la vallée, au-dessus de l'étang de Laoual, la tradition place une ancienne chapelle dédiée à saint Guénolé. Chaque dimanche, dit-on, les grands seigneurs de la cour du roi Gradlon venaient de la ville d'Ys pour y entendre la messe.",
        "Un vieux couplet breton les compte : quarante manteaux d'écarlate rouge, sans compter les autres.",
        "Dans une version publiée en 1920, Le Carguet compte soixante-sept manteaux d'écarlate. Il ajoute qu'un chemin pavé, bordé d'arbres, menait de la ville d'Ys à Laoual."
      ],
      "quote": {
        "text": "Daou-ugent mantel skarlad-ru, hep niveri ar re all, a ie, eus ar ger a Is, bep sul, d’an oferenn, da Laoual.",
        "lang": "br",
        "translation": "« Quarante manteaux d’écarlate rouge, sans compter les autres, allaient, de la ville d’Is, chaque dimanche, à la messe à Laoual. »"
      },
      "truth": "Le Carguet signale à cet endroit des fondations, deux fontaines et une stèle cylindrique gravée de plusieurs lignes d'inscription qu'il n'a pas eu le temps de déchiffrer. Selon lui, un vieux chant sur la ville d'Ys, le Gwerz ar ger a Is (« la complainte de la ville d'Ys »), ne se chantait que dans les villages de Cléden et de Plogoff qui bordent la baie. On a cessé de le chanter vers le milieu du XIXe siècle, quand la complainte imprimée d'Olivier Souvestre s'est vendue dans les pardons. Le Carguet n'en a retrouvé aucun fragment. La ville d'Ys, elle, reste une légende.",
      "teller": "Couplet recueilli par Hyacinthe Le Carguet, publié en 1899",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 417-439",
        "url": "https://documents.cap-sizun.com/163-les-chapelles-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Le Bouquet de Jean le Vieux",
      "paragraphs": [
        "Au lever du soleil, depuis la colline du Roujou, sur l'île de Sein, on voit parfois une fumée blanchâtre monter du fond de la vallée, au-dessus de l'étang de Laoual. Elle s'élève toute droite, puis s'épanouit très haut en formes « les plus féeriques » et reste immobile.",
        "Les Îliens appellent ce nuage le Bouquet de Jean le Vieux, Boked Yann Gozh. Il les réjouit, car il leur annonce souvent un vent favorable. Selon le côté vers lequel il penche en s'épanouissant, ils y lisent un bon vent pour la pêche ou pour aller aux épaves."
      ],
      "truth": "Le Carguet remarque que le cartulaire de Landévennec décrit déjà une vallée d'où monte chaque matin au soleil levant « comme une fumée de brouillard ». Il y voit le paysage que contemplaient saint Guénolé et ses onze compagnons : c'est un rapprochement de l'auteur.",
      "teller": "Tradition de l'île de Sein, rapportée par Hyacinthe Le Carguet (1891, 1899 et 1920)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 417-439",
        "url": "https://documents.cap-sizun.com/163-les-chapelles-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Les mouches démons du Trez",
      "paragraphs": [
        "L'année qui suivit la peste de Lescoff, « à l'époque où l'on sarclait les panais », des nuées de mouches sortirent du Trez, les sables de la baie des Trépassés. Elles s'abattaient sur les travailleurs et leurs piqûres donnaient des maux semblables à ceux de la peste. Personne ne pouvait plus rester aux champs, et la récolte approchait.",
        "Pour les gens de la pointe, c'était clair : la colère de Dieu n'était pas apaisée, et ces essaims étaient des légions de démons envoyés pour achever sa vengeance. On fit des prières et des processions pour conjurer les mouches. Aussitôt, dit la tradition, le fléau disparut."
      ],
      "truth": "Le Carguet rapporte la tradition sans l'expliquer. Elle date de la fin du XVIe siècle, après une épidémie que les registres de Plogoff ne mentionnent pas (ils commencent en 1600).",
      "teller": "Tradition de la pointe du Raz, recueillie par Hyacinthe Le Carguet (1900)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1900, p. 210-214",
        "url": "https://documents.cap-sizun.com/134-les-epidemies-du-cap-sizun-le-repeuplement-de-la-pointe-du-raz-apres-la-peste-de-lescoff.html"
      }
    },
    {
      kind: "Croyance",
      title: "Les âmes du jour des Morts",
      paragraphs: [
        "Le jour des Morts, disait-on dans les cabanes de pêcheurs de la baie, la mer se met à gémir. Les âmes de tous ceux qui ont péri en mer s'y donnent rendez-vous une fois l'an : on les voit courir sur la crête des vagues comme une écume blanchâtre.",
        "Chaque lame porte une âme qui cherche un frère, un ami ou une bien-aimée. Quand deux âmes se retrouvent, elles poussent ensemble un triste murmure, puis le flot les emporte. Parfois toute la baie frémit d'un bruit confus de soupirs et de cris : ce sont les noyés qui se racontent leur histoire.",
        "Le passant qui entendait ces voix depuis la terre devait se signer et dire la prière des morts. Les familles des disparus faisaient dire des messes pour ces âmes errantes."
      ],
      quote: {
        text: "Là, vous apprendrez qu'au jour des Morts, la triste baie retentit de rumeurs plaintives."
      },
      truth: "Émile Souvestre rapporte cette croyance en 1836 sans nommer d'informateur, dans un livre écrit pour un public parisien et volontiers romantique. Elle rejoint une idée très répandue en Basse-Bretagne : les noyés privés de sépulture errent le long des côtes et réclament des prières. Le lien avec la Toussaint et le jour des Morts reste la seule précision locale du texte.",
      teller: "Rapporté par Émile Souvestre (1836)",
      source: {
        label: "Émile Souvestre, Les Derniers Bretons, t. 1, Paris, Charpentier, 1836, « La Cornouaille », § II, p. 116-118",
        url: "https://fr.wikisource.org/wiki/Page:Souvestre_-_Les_Derniers_Bretons_(tome_1),_1836.djvu/168"
      }
    },
    {
      "kind": "Croyance",
      "title": "L'étang sans fond",
      "paragraphs": [
        "En 1895, Lucien Boulain se demande si l'église de Laoual, où quarante seigneurs de la ville d'Ys venaient à la messe, ne dort pas au fond de l'étang voisin.",
        "Les riverains, écrit-il, disent l'étang de Laoual « insondable »."
      ],
      "truth": "Croyance rapportée par Boulain. Rien ne confirme qu'une église ait existé sous l'étang.",
      "teller": "Lucien Boulain, Souvenirs de la Basse Cornouaille (1895)",
      "source": {
        "label": "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource",
        "url": "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz"
      }
    },
    {
      "kind": "Tradition",
      "title": "Les lépreux de la voie romaine",
      "paragraphs": [
        "Au Moyen Âge, la lèpre atteint le Cap Sizun. Selon la tradition, les malades vivaient surtout le long de la voie romaine qui aboutit à Trouguer, face à la baie des Trépassés."
      ],
      "truth": "Hyacinthe Le Carguet rapporte cette tradition en 1893. Il s'appuie aussi sur des noms de lieux comme ar c'hlaon, « la maladrerie ». Le lieu exact n'est pas établi.",
      "teller": "Hyacinthe Le Carguet (1893)",
      "source": {
        "label": "H. Le Carguet : Traditions populaires sur les épidémies dans le Cap-Sizun (1893), transcription Cap-Sizun.com",
        "url": "https://documents.cap-sizun.com/127-traditions-populaires-sur-les-epidemies-dans-le-cap-sizun.html"
      }
    },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 242-245 et 261", url: "https://archive.org/details/voyagedanslefini02camb/page/242/mode/1up" },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 91-93 (citant le chanoine Jean Moreau)", url: "https://archive.org/details/bub_gb_8k4bAAAAYAAJ" },
    { label: "Gustave Flaubert, Par les champs et par les grèves, notes du voyage en Bretagne de 1847 (chapitre VIII), Wikisource", url: "https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne" },
    { label: "Christian Pelras : Goulien, commune bretonne du cap Sizun. Entre XIXe siècle et IIIe millénaire, 2001" },
    { label: "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 22-23, 69" },
    { label: "Bécédia (Gilles Simon, 2016) : La mobilisation de Plogoff", url: 'https://bcd.bzh/becedia/fr/la-mobilisation-de-plogoff' },
    { label: "H. Le Carguet : La morue du raz de Fontenay, Bulletin de la Société archéologique du Finistère (1910)", url: 'https://documents.cap-sizun.com/153-le-cap-sizun-suite-la-morue-du-raz-de-fontenay.html' },
    { label: "J.-M. Pilven : Le port d'Audierne, la défense des côtes, la pêche à la sardine, Bulletin de la Société archéologique du Finistère (1907)", url: 'https://documents.cap-sizun.com/145-le-port-d-audierne-la-defense-des-cotes-la-peche-a-la-sardine.html' },
    { label: "Audierne Info, Paul Cornec : Les pilleurs d'épave du Cap-Sizun, mythe ou réalité ?", url: "https://audierne.info/les-pilleurs-depave-du-cap-sizun-mythe-ou-realite/" },
    { label: 'Communauté de communes Cap Sizun-Pointe du Raz : histoire du label Grand Site', url: 'https://www.cap-sizun.bzh/grand-site-de-france/' },
    { label: 'Wikipédia : Baie des Trépassés', url: 'https://fr.wikipedia.org/wiki/Baie_des_Tr%C3%A9pass%C3%A9s' },
    { label: "Cap Sizun Tourisme : le tour de la pointe du Van (PR 13)", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/activites-nature/terre-de-randos/liste-des-boucles-prr/le-tour-de-la-pointe-du-van-pr-13-2144546" },
    { label: "INPN (Muséum national d'histoire naturelle) : ZNIEFF dune de la baie des Trépassés et étang de Laoual", url: "https://inpn.mnhn.fr/zone/znieff/530030095" },
    { label: "Inventaire du patrimoine (POP) : les moulins de Cléden-Cap-Sizun", url: "https://pop.culture.gouv.fr/notice/merimee/IA00005987" },
    {
      label: "Émile Souvestre, Les Derniers Bretons, t. 1, Paris, Charpentier, 1836, « La Cornouaille », § II, p. 116-118",
      url: "https://fr.wikisource.org/wiki/Page:Souvestre_-_Les_Derniers_Bretons_(tome_1),_1836.djvu/168"
    },
    { label: "Office public de la langue bretonne : les noms de lieux de Cléden-Cap-Sizun, Kledenn-ar-C'hab (2009)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3422&path=d9%2F3422_955_Anviou-lec-h-Kledenn-ar-C-hab.pdf" },
    { label: "Archives du Finistère, Cléden-Cap-Sizun : registre des délibérations du conseil municipal (1885-1929), 9 E-dépôt 3 (transcription Cap-Sizun.com)", url: "https://documents.cap-sizun.com/185-cleden-cap-sizun-registre-des-deliberations-du-conseil-municipal-1885-1929.html" },
    { label: "H. Le Carguet : Le Cap Sizun à l'époque néolithique, Bulletin de la Société archéologique du Finistère (1922)", url: "https://documents.cap-sizun.com/161-le-cap-sizun-a-l-epoque-neolithique.html" },
    { label: "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource", url: "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz" },
    { label: "Sarah Bernhardt : Ma double vie, chapitre XXIII (1907), Wikisource", url: "https://fr.wikisource.org/wiki/Ma_double_vie/23" },
    { label: "Hyacinthe Le Carguet, « La ville d'Is », Bulletin de la Société archéologique du Finistère, 1920, p. 3-25", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1920.html' },
    { label: "H. Le Carguet : Traditions populaires sur les épidémies dans le Cap-Sizun (1893), transcription Cap-Sizun.com", url: "https://documents.cap-sizun.com/127-traditions-populaires-sur-les-epidemies-dans-le-cap-sizun.html" },
  ],
  pois: [
  ],
};
