// Fiche : grottes marines de Morgat (Crozon), avec la station balnéaire et le port de Morgat
// Sources lues le 11 décembre 2026 : Flaubert, Par les champs et par les grèves (1847) et G. Geffroy,
// Le Tour du monde (1903) sur Wikisource, Infobretagne (Crozon), Tourisme Bretagne (Camaret-sur-Mer et
// Crozon), Tout commence en Finistère (Vedettes Sirènes, Centre nautique de Crozon-Morgat), DREAL Bretagne
// (liste des sites classés du Finistère), et Wikipédia (Morgat, Crozon) comme base de départ.
import { C } from './media.js';

export default {
  id: 'grottes-de-morgat',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'port', 'plage'],
  title: 'Les grottes de Morgat, des palais de grès sur la mer',
  shortTitle: 'Grottes de Morgat',
  commune: 'Crozon · Presqu\'île de Crozon',
  coords: [-4.49, 48.2245],
  category: 'Grottes marines · Port · Station balnéaire',
  labels: [],
  protections: [],
  teaser:
    "Rouges, ocre, gris de fer : les grottes de Morgat se visitent en bateau, comme au temps de Flaubert qui s'y sentait glisser « vers un royaume nacré ». La grotte de l'Autel s'enfonce de 80 mètres dans la falaise, et la Cheminée du Diable ouvre son puits jusqu'au ciel. Embarque au port et laisse-toi porter.",
  hero: {
    src: `${C}/thumb/8/8b/Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_grotte_de_l%27Autel_-_001.JPG/1280px-Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_grotte_de_l%27Autel_-_001.JPG`,
    alt: "La grotte de l'Autel, à Morgat, vue du bateau",
    credit: "Thesupermat, CC BY-SA 2.5, Wikimedia Commons",
  },
  facts: [
    { value: '80 m', label: "profondeur de la grotte de l'Autel", short: "grotte de l'Autel" },
    { value: '480 Ma', label: 'âge du Grès armoricain des falaises', short: 'âge de la roche' },
    { value: '1847', label: 'Flaubert visite les grottes en barque', short: 'Flaubert' },
    { value: '1883', label: 'naissance de la station balnéaire', short: 'la station' },
  ],
  funFact: {
    title: 'Les appartements de Belzébuth',
    text: "Sous le phare de la pointe du Kador, trois grottes portent le nom du diable : la Chambre, l'Antichambre et la Cheminée du Diable. Cette dernière est un entonnoir d'environ 50 mètres : le plafond s'est effondré peu à peu jusqu'à percer le haut de la falaise.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Morgat est un village de la commune de Crozon, au fond d'une anse de la baie de Douarnenez, entre la pointe des Grottes et la pointe du Kador. Ancien petit port de pêche, il est devenu à la fin du XIXe siècle l'une des stations balnéaires les plus courues de Bretagne, grâce à sa plage de sable fin… et à ses grottes marines.",
        "Le long des falaises, la mer a creusé des dizaines de cavités dans le Grès armoricain : la grotte de l'Autel, profonde de 80 mètres, la grotte Sainte-Marine, la grotte des Normands, la grotte de l'Éléphant, et sous le phare du Kador les « appartements de Belzébuth ». La plupart ne s'atteignent que par la mer.",
        "Dès le XIXe siècle, les marins de Morgat emmenaient les visiteurs en barque sous les voûtes. La tradition continue : en saison, des vedettes partent du port, et l'on peut aussi les approcher en kayak, accompagné. À pied, seule la grotte Sainte-Marine est accessible, et seulement aux grandes marées basses.",
      ],
    },
    {
      id: 'geologie',
      nav: 'Géologie',
      title: 'Pourquoi les grottes sont rouges',
      paragraphs: [
        "Les falaises de Morgat sont taillées dans le Grès armoricain, un grès quartzique de l'Ordovicien, vieux d'environ 480 millions d'années, posé sur des schistes plus anciens du Briovérien. L'anse elle-même correspond à un bombement de couches, éventré par l'érosion entre deux plis ; les bancs de grès les plus durs restent en relief et forment les pointes.",
        "Les couleurs rouges et rosées des parois viennent de deux sources : des algues qui encroûtent la roche et des oxydes de fer, nés de l'altération des minéraux du grès. En 1847, Flaubert notait déjà des teintes « jaune, gris de fer, rouge, etc., et tout cela sans transition suivant les tranches de la pierre ».",
        "Les vagues exploitent chaque fissure : la pression de l'eau peut atteindre 30 tonnes par mètre carré, l'air comprimé dans les fentes fait éclater la roche, le sable et les galets mitraillent les parois. Une grotte s'agrandit, devient tunnel, puis arche. L'arche de Beg ar Gador, au Kador, a ainsi perdu la moitié de son épaisseur au printemps 1977 et s'est effondrée une nuit d'avril 1983.",
      ],
    },
    {
      id: 'grottes',
      nav: 'Les grottes',
      title: 'Une à une, les grottes de la baie',
      paragraphs: [
        "La grotte de l'Autel, la plus célèbre, doit son nom au rocher dressé en son milieu, que la tradition dit avoir servi d'autel. C'est sans doute la « grande grotte » où Flaubert entra en 1847 : l'eau ruisselle à l'entrée, la grotte « n'est pas droite, mais fait des courbes », avec « un petit rocher au milieu ».",
        "La grotte Sainte-Marine, à la pointe du Kador, est la seule accessible à pied, aux grandes marées. Elle dessine un Y : la branche de droite est sans issue, celle de gauche rejoint la grotte des Normands, au prix d'une flaque plus profonde qu'il n'y paraît. Plus loin, la grotte de l'Éléphant se cache sous la pointe de Rulianec, et Infobretagne cite aussi quatre petites grottes aux noms imagés : la Baignoire, le Roméo, la grotte aux Oiseaux et l'Éléphant.",
        "En 1903, l'écrivain Gustave Geffroy visite en barque la grotte Sainte-Marine, la Cheminée du Diable, la grotte des Cormorans et la grotte de l'Autel. Le guide, écrit-il, « récite sa leçon comme un gardien de musée » : ici un autel, là une statue, plus loin « un lion tout en or ».",
      ],
    },
    {
      id: 'station',
      nav: 'La station',
      fold: true,
      title: 'Morgat, la station des Peugeot',
      paragraphs: [
        "En 1883, Louis Richard, voyageur de commerce qui vend montres et casquettes dans la presqu'île, s'installe à l'hôtel Hervé, sur le port. Séduit par la plage et les grottes, il convainc l'industriel Armand Peugeot, avec qui il a un lien de parenté, de l'aider à créer une station balnéaire. La société Richard et Compagnie est fondée en décembre 1883 ; le Grand Hôtel ouvre en 1885.",
        "De riches familles parisiennes suivent les Peugeot et font bâtir des villas le long du boulevard de la Plage. La plus étonnante, la villa Ker ar Bruck, dite « villa de fer », construite en 1889-1890, a une structure et un bardage en tôle de fer galvanisé ; elle est classée monument historique depuis 2004. En juin 1912 ouvre le Grand Hôtel de la Mer, avec sa terrasse de 60 mètres sur la plage.",
        "En 1911, le guide de Paul Gruyer présente Morgat comme « une des stations balnéaires les plus fréquentées de Bretagne » et prévient que « la vie y est plutôt chère ». Les estivants arrivent par la gare de Châteaulin, d'où des correspondances en automobile les mènent directement à Morgat.",
      ],
    },
    {
      id: 'port',
      nav: 'Le port',
      fold: true,
      title: 'Du port sardinier au port de plaisance',
      paragraphs: [
        "Morgat est un vieux port. En 1976, on y a découvert, dans une cuve à salaison, un vase contenant 1 545 monnaies romaines des années 260 à 273 : déjà, on y travaillait le poisson. En 1830, les douanes y enregistrent l'arrivée de 48 981 kilos de sel et le départ de 130 088 kilos de sardines pressées.",
        "À la fin du XIXe siècle, environ 150 bateaux y arment chaque année pour la sardine et s'y réfugient par gros temps. Le port devient ensuite un port thonier important dans les années 1960-1970, avant l'effondrement des sardines puis des thons.",
        "Aujourd'hui, derrière sa jetée de roches en arc de cercle, c'est un port de plaisance, avec un centre nautique et un club de plongée. C'est aussi de là, au quai Kador, que partent les vedettes vers les grottes, le cap de la Chèvre et les falaises de la presqu'île.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un « couloir magique »', text: "En 1847, Flaubert visite les grottes avec Maxime Du Camp. Dans ses notes, il écrit : « La barque roulait à la godille, on se sentait entraîné vers un royaume nacré, étrange, comme dans un couloir magique ; c'est la magie de la nature. »" },
        { title: 'Le lièvre de mer', text: "D'où vient le nom de Morgat ? Peut-être du breton morgat, le « lièvre de mer », c'est-à-dire la seiche, à cause de deux rochers à l'entrée du port en forme de lièvre et d'escargot. Une autre hypothèse le rattache à un chef breton, saint Ergat." },
        { title: 'La marmite de 1944', text: "Le 3 septembre 1944, l'aviation américaine bombarde les blockhaus de la pointe de Rulianec. Une bombe explose sur la plage et fait ressurgir une tourbière fossile : un cercle de boue verdâtre de près de cinq mètres, la « marmite » de Morgat, qui réapparaît quand la mer dégraisse la plage." },
        { title: 'Des tableaux partout', text: "En 1903, Gustave Geffroy s'amuse des estivants parisiens de son hôtel : pour eux, les falaises sont des Monet, la mer un Turner, les paysans des Millet… et les homards des Cézanne." },
        { title: "L'arche disparue", text: "Les anciens de Morgat se souviennent de l'arche de Beg ar Gador, au Kador. Elle a perdu la moitié de son épaisseur au printemps 1977, puis le reste s'est écroulé une nuit d'avril 1983." },
        { title: 'Un vapeur pour Brest', text: "Jusqu'en 1912, la liaison entre Morgat et Brest était assurée par un bateau à vapeur qui appartenait à un hôtelier de Morgat." },
        { title: 'La villa de fer', text: "La villa Ker ar Bruck, conçue par l'architecte belge Joseph Danly pour Maurice Desmaret, est entièrement métallique : structure, charpente et plaques de fer galvanisé peintes en blanc. Une curiosité de 1889-1890, classée en 2004." },
        { title: 'Les peintres de la baie', text: "Odilon Redon a peint le port de Morgat quand ce n'était encore qu'un petit village de pêcheurs, et Maxime Maufra y a dessiné un moulin en 1901." },
      ],
    },
  ],
  timeline: [
    { year: '480 Ma', text: 'Dépôt du Grès armoricain, à l\'Ordovicien.' },
    { year: 'IIIe s.', text: 'Un trésor de 1 545 monnaies romaines est enfoui près d\'une cuve à salaison.' },
    { year: '1830', text: 'Le port exporte plus de 130 tonnes de sardines pressées.' },
    { year: '1843', text: "Marteville et Varin décrivent la grotte de l'Autel." },
    { year: '1847', text: 'Flaubert et Maxime Du Camp visitent les grottes.' },
    { year: '1883', text: 'Louis Richard et Armand Peugeot lancent la station balnéaire.' },
    { year: '1885', text: 'Ouverture du Grand Hôtel de Morgat.' },
    { year: '1912', text: 'Inauguration du Grand Hôtel de la Mer.' },
    { year: '1944', text: 'Bombardement de Morgat, le 3 septembre.' },
    { year: '1976', text: 'Découverte du trésor monétaire romain.' },
    { year: '1983', text: 'Effondrement de l\'arche de Beg ar Gador.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/0/0c/Les_grottes_de_Morgat_%C3%A0_Crozon_-_001.JPG/1280px-Les_grottes_de_Morgat_%C3%A0_Crozon_-_001.JPG`,
      caption: "La visite des grottes en bateau",
      credit: "Thesupermat, CC BY-SA 2.5",
      page: 'https://commons.wikimedia.org/wiki/File:Les_grottes_de_Morgat_%C3%A0_Crozon_-_001.JPG',
    },
    {
      src: `${C}/thumb/6/6f/Les_grottes_de_Morgat_%C3%A0_Crozon_-_015.JPG/1280px-Les_grottes_de_Morgat_%C3%A0_Crozon_-_015.JPG`,
      caption: "Falaises et grottes vues depuis la vedette",
      credit: "Thesupermat, CC BY-SA 2.5",
      page: 'https://commons.wikimedia.org/wiki/File:Les_grottes_de_Morgat_%C3%A0_Crozon_-_015.JPG',
    },
    {
      src: `${C}/thumb/7/7a/Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_grotte_de_l%27Autel_-_005.JPG/1280px-Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_grotte_de_l%27Autel_-_005.JPG`,
      caption: "La grotte de l'Autel",
      credit: "Thesupermat, CC BY-SA 2.5",
      page: 'https://commons.wikimedia.org/wiki/File:Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_grotte_de_l%27Autel_-_005.JPG',
    },
    {
      src: `${C}/thumb/c/ce/Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_pointe_du_Kador_-_001.JPG/1280px-Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_pointe_du_Kador_-_001.JPG`,
      caption: "La pointe du Kador, vue de la mer",
      credit: "Thesupermat, CC BY-SA 2.5",
      page: 'https://commons.wikimedia.org/wiki/File:Les_grottes_de_Morgat_%C3%A0_Crozon_-_la_pointe_du_Kador_-_001.JPG',
    },
    {
      src: `${C}/thumb/6/6e/Bretagne_Finistere_Morgat_Grotten_18136.jpg/1280px-Bretagne_Finistere_Morgat_Grotten_18136.jpg`,
      caption: "Une grotte vue du bateau",
      credit: "S. Möller, domaine public",
      page: 'https://commons.wikimedia.org/wiki/File:Bretagne_Finistere_Morgat_Grotten_18136.jpg',
    },
    {
      src: `${C}/thumb/8/87/Grotte_de_l%27autel_%C3%A0_Morgat.jpg/1280px-Grotte_de_l%27autel_%C3%A0_Morgat.jpg`,
      caption: "La grotte de l'Autel dessinée par Félix Benoist (La Bretagne contemporaine, 1867)",
      credit: "Félix Benoist, domaine public",
      page: 'https://commons.wikimedia.org/wiki/File:Grotte_de_l%27autel_%C3%A0_Morgat.jpg',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Tradition',
      title: "L'autel des persécutés",
      paragraphs: [
        "Au cœur de la plus grande grotte de Morgat, un rocher se dresse au-dessus de l'eau. On raconte que, dans les temps de persécution, les fidèles se réunissaient en secret dans cette caverne, que seule la mer permettait d'atteindre, pour y entendre la messe.",
        "Depuis, le rocher qui servait de table de célébration a gardé le nom d'« autel », et la grotte celui de grotte de l'Autel.",
      ],
      truth: "Les continuateurs d'Ogée, Marteville et Varin, rapportent cette tradition en 1843 avec prudence : « si l'on en croit la tradition ». Aucun document ne la confirme ; le nom peut aussi venir simplement de la forme du rocher.",
      teller: "A. Marteville et P. Varin, Dictionnaire historique et géographique de la province de Bretagne (1843)",
      source: { label: 'Wikipédia : Morgat (grottes marines)', url: 'https://fr.wikipedia.org/wiki/Morgat' },
    },
    {
      kind: 'Tradition',
      title: 'Le bateau sauvé par sainte Marine',
      paragraphs: [
        "Un jour de tempête, un bateau de pêche en détresse fut drossé vers la pointe du Kador. Les tourbillons le poussaient contre la falaise ; les marins se mirent à prier sainte Marine avec ferveur.",
        "Le bateau franchit alors l'arche de la grotte sans se briser, malgré la mer déchaînée. La grotte porte depuis le nom de la sainte.",
      ],
      truth: "C'est une tradition locale, rapportée par les sites de la presqu'île et repris par Wikipédia ; on ne connaît ni la date ni le bateau. La grotte Sainte-Marine est bien réelle, et c'est la seule des grottes de Morgat accessible à pied, aux grandes marées.",
      teller: 'Tradition locale de Morgat',
      source: { label: 'Wikipédia : Morgat (note sur la grotte Sainte-Marine)', url: 'https://fr.wikipedia.org/wiki/Morgat' },
    },
  ],
  practical: [
    { icon: 'ticket', title: 'En bateau', text: "En saison, des vedettes partent du quai Kador, au port de Morgat, pour les grottes, le cap de la Chèvre ou les falaises de la presqu'île. Réservation conseillée, en ligne ou à l'office de tourisme." },
    { icon: 'users', title: 'En kayak', text: "Le Centre nautique de Crozon-Morgat propose en juillet et août des balades encadrées en kayak dans la baie, dès 8 ans accompagné. Ne t'aventure pas seul dans les grottes : la houle et la marée y changent tout très vite." },
    { icon: 'warn', title: 'À pied : prudence', text: "Seule la grotte Sainte-Marine est accessible à pied, aux grandes marées basses. Consulte l'horaire de la marée, pars à marée descendante et ressors bien avant la renverse. Méfie-toi des flaques profondes et des chutes de pierres." },
    { icon: 'hike', title: 'Depuis le sentier', text: "Le GR34 suit les falaises de Morgat jusqu'au cap de la Chèvre : une journée de marche jusqu'au château de Dinan pour les bons marcheurs, avec retour par la lande." },
  ],
  sources: [
    { label: 'Wikisource : G. Flaubert, Par les champs et par les grèves (Bretagne, 1847)', url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
    { label: 'Wikisource : G. Geffroy, La Bretagne, Le Tour du monde, 1903 (presqu\'île de Crozon)', url: 'https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/16' },
    { label: 'Infobretagne : Crozon (patrimoine, petites grottes de Morgat)', url: 'https://www.infobretagne.com/crozon.htm' },
    { label: "Tourisme Bretagne : Camaret-sur-Mer et Crozon (grotte de l'Autel, tour du cap de la Chèvre)", url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/brest-terres-oceanes/camaret-sur-mer-et-crozon/' },
    { label: 'Tout commence en Finistère : Vedettes Sirènes, grottes marines de Morgat', url: 'https://www.toutcommenceenfinistere.com/activites-et-loisirs/vedettes-sirenes-grottes-marines-de-morgat/' },
    { label: 'Tout commence en Finistère : Centre nautique de Crozon-Morgat', url: 'https://www.toutcommenceenfinistere.com/activites-et-loisirs/centre-nautique-de-crozon-morgat/' },
    { label: 'Wikipédia : Morgat', url: 'https://fr.wikipedia.org/wiki/Morgat' },
    { label: 'Wikipédia : Crozon', url: 'https://fr.wikipedia.org/wiki/Crozon' },
  ],
  pois: [],
};
