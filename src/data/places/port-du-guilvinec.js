// Fiche : Port du Guilvinec-Léchiagat
// Sources lues le 4 décembre 2026 : DIRM Nord Atlantique-Manche Ouest (fiche Finistère 2025 et synthèse 2023,
// chiffres FranceAgriMer), Tourisme Bretagne (Haliotika, langoustines), présentation d'Haliotika (Institut Agro),
// Que Choisir, Ouest-France, Le Télégramme, infobretagne, et Wikipédia (Le Guilvinec) comme base de départ.
// Enrichie le 5 décembre 2026 : « 120 années d'histoire au Guilvinec » de Pierre-Jean Berrou (site de la mairie)
// et site de l'association Les Abris du marin.
// Veille du 5 décembre 2026 : sources en breton traduites (Office public de la langue bretonne, études toponymiques), bilan FranceAgriMer des ventes en halles à marée 2024.
import { C } from './media.js';

export default {
  id: 'port-du-guilvinec',
  available: true,
  icon: 'port',
  tags: ['port', 'histoire'],
  title: 'Le Guilvinec, le port où rentrent les langoustines',
  shortTitle: 'Le Guilvinec',
  commune: 'Le Guilvinec · Pays bigouden',
  coords: [-4.2834, 47.7931],
  category: 'Port de pêche',
  teaser:
    "Chaque fin d'après-midi, les chalutiers rentrent à la file dans le chenal et déchargent caisses de poissons et langoustines encore vivantes. Le Guilvinec est la deuxième criée de France en valeur, et la première pour la lotte. Installe-toi sur la terrasse d'Haliotika et regarde la pêche arriver.",
  hero: {
    src: `${C}/thumb/2/23/774_Le_Guilvinec.JPG/1280px-774_Le_Guilvinec.JPG`,
    alt: 'Les chalutiers côtiers rentrent à la file au port du Guilvinec en fin d\'après-midi',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '46,9 M€', label: 'de poissons vendus à la criée en 2025', short: 'ventes 2025' },
    { value: '2e', label: 'criée de France en valeur (5e en volume)', short: 'rang national' },
    { value: '3 052 t', label: 'de lotte (baudroie) vendues en 2025, première espèce du port', short: 'la lotte' },
  ],
  funFact: {
    title: 'Deux criées par jour',
    text: "Au Guilvinec, la criée vend deux fois : très tôt le matin, la pêche des chalutiers hauturiers, partis plusieurs jours en mer ; et en fin d'après-midi, celle des côtiers, rentrés le jour même. C'est cette deuxième vente, avec ses langoustines vivantes, que les visiteurs peuvent observer.",
  },
  records: [
    { medal: 'argent', scope: 'France', title: 'La première criée de France pour la lotte', text: 'En volume et en valeur, en 2025, selon FranceAgriMer.', more: "En 2025, la criée du Guilvinec a vendu 3 052 tonnes de baudroie (la lotte) pour 18,5 millions d'euros. Elle est la première criée de France pour cette espèce, mais aussi pour la cardine, l'églefin, la raie fleurie et le thon germon, en volume comme en valeur. Ces chiffres sont ceux de FranceAgriMer, repris par la Direction interrégionale de la mer Nord Atlantique-Manche Ouest." },
  ],
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au sud du Pays bigouden, le port du Guilvinec s'étire de part et d'autre d'un chenal étroit : Le Guilvinec sur une rive, Léchiagat, qui appartient à la commune de Treffiagat, sur l'autre. Les deux rives sont reliées par un pont depuis 1951. En breton, Le Guilvinec se dit Ar Gelveneg (Kerluinec en 1381). Le sens de ce nom reste une énigme, même pour l'Office public de la langue bretonne. C'est l'un des grands ports de pêche français, et la pêche y est encore le cœur de la vie locale.",
        "En 2025, sa criée a vendu 9 526 tonnes de poissons et de crustacés pour près de 47 millions d'euros : deuxième criée de France en valeur, première du Finistère. La lotte (la baudroie) arrive en tête, avec plus de 18 millions d'euros de ventes, presque deux fois plus que la langoustine. La langoustine fait la réputation du port, mais elle ne pèse que 3 % du tonnage, pour 10 % du chiffre d'affaires.",
        "Le spectacle a lieu en fin d'après-midi, en semaine : les chalutiers côtiers rentrent à la file, déchargent leurs caisses sur le quai, et la vente commence. Juste à côté de la criée, Haliotika, la cité de la pêche, raconte ce métier et propose de visiter la criée avec un guide.",
      ],
    },
    {
      id: 'retour',
      nav: 'Le retour de pêche',
      title: 'Le retour de pêche, tous les jours de semaine',
      paragraphs: [
        "Vers 16 heures, les premiers chalutiers côtiers apparaissent à l'entrée du chenal, devant le petit phare. Ils sont partis tôt le matin pour une marée d'une journée. Les uns après les autres, ils viennent se ranger le long du quai de la criée, où les marins débarquent caisses de poissons et de langoustines.",
        "Depuis 1871, deux feux alignés guident les bateaux vers l'entrée du port : la grande tour carrée de Croas Malo, où logeait le gardien, et un petit phare carré sur la pointe de Léchiagat. Jugé trop petit, ce dernier est remplacé en 1902 par un phare rond de 7,20 mètres. En breton, on les appelle An Tour Tan Braz, « le grand phare », et An Tour Tan Bihan, « le petit phare ».",
        "La langoustine du Guilvinec se pêche toute l'année, avec une haute saison d'avril à octobre. Elle est vendue vivante, triée par taille : il en faut 20 à 30 pour faire un kilo. On la dit « au cul du chalut », parce qu'elle arrive à terre le soir même de sa pêche, puis passe aussitôt à la vente, où l'achètent les mareyeurs. La criée fournit 95 % de leurs achats : l'essentiel du poisson qu'ils préparent et expédient vient de la vente, sous leurs fenêtres.",
        "Le meilleur poste d'observation est la terrasse panoramique d'Haliotika, qui domine les quais : l'accès au belvédère est libre, du lundi au vendredi en fin d'après-midi. Le week-end, il n'y a pas de retour de pêche côtière à voir.",
      ],
    },
    {
      id: 'histoire',
      nav: "L'histoire",
      title: 'De la sardine à la langoustine',
      paragraphs: [
        "Dès 1794, Jacques Cambry cite le Guilvinec, avec l'Île-Tudy et Penmarc'h, parmi les lieux qui fournissent beaucoup d'officiers mariniers aux vaisseaux de l'État et « beaucoup de pilotes côtiers ». En 1840, Le Guilvinec n'est qu'un hameau de Plomeur de 72 habitants. Le chemin de fer arrive à Quimper en 1863, et avec lui la possibilité d'expédier le poisson frais vers Paris : maquereaux et sardines font venir des centaines de chaloupes. En 1870, les premières conserveries s'installent sur le port. Quarante ans plus tard, le bourg est assez peuplé pour devenir une commune : il se sépare de Plomeur par décret le 6 avril 1880.",
        "Le Guilvinec a un atout : au temps de la voile, son havre large et profond est le seul vraiment pratique entre Audierne et Concarneau. Après l'arrivée du train à Quimper, jusqu'à 300 chaloupes de toute la Cornouaille viennent y pêcher le maquereau au printemps, et jusqu'à 100 chars à bancs foncent de nuit vers la gare, à 30 kilomètres, pour attraper le train de Paris du matin. Selon l'historien guilviniste Pierre-Jean Berrou, le port devient alors le premier d'expédition du maquereau frais, devant Boulogne.",
        "Les pêcheurs de Douarnenez en font leur base avancée. Le port leur évite le passage du raz de Sein et les rapproche des lieux de pêche de la baie d'Audierne et du sud de Penmarc'h. Chaque année, dès la fin février, ils arrivent pour le maquereau avec leurs femmes et leurs enfants. Des mareyeurs, des aubergistes, des transporteurs et des ramendeurs, qui réparent les filets, les suivent. Le petit port n'a alors qu'une cale, la cale Kozh (« la vieille cale » en breton), construite en 1870 : selon Histoire du Pays bigouden, il est plein à craquer.",
        "Mais la sardine est capricieuse. En 1902-1903, elle disparaît des côtes : c'est la grande crise sardinière, qui plonge les familles de pêcheurs dans la misère et fait la une des journaux nationaux. Les femmes se tournent alors vers la dentelle au crochet, le picot, pour faire vivre les foyers. C'est sœur Pauline, de l'école Sainte-Anne, qui introduit vers 1903 ce point d'Irlande au Guilvinec. Pendant ce temps, dans l'usine Chancerelle, les religieuses servent jusqu'à 600 soupes par jour.",
        "En 1920, l'industriel Riom, propriétaire de la conserverie Aubin-Salles, se fait construire une demeure au bord de la grève du port, avec un escalier extérieur en pierre de taille et un jardin. Elle devient l'hôtel de ville en 1956. En juillet 1926, à la suite de celles de Lesconil, les ouvrières des conserveries du Guilvinec se mettent en grève. Le 31 juillet, les ouvrières de Lesconil marchent vers Le Guilvinec : Alice Cossec porte le drapeau rouge, à côté de la déléguée du syndicat, Maria Sinou. Le slogan en breton des grévistes, « Pemp real a vo » (« Ce sera 1 franc 25 », le salaire horaire réclamé), et l'image des Bigoudènes défilant drapeau rouge en tête sont restés dans les mémoires. Après près d'un mois de lutte, les patrons cèdent : « Pemp real a zo bet », « ça a été 1 franc 25 ».",
        "La mer prend aussi son tribut. Le 24 septembre 1896, une tempête de nord-ouest surprend une soixantaine de bateaux partis poser leurs filets à merlus au large des Étocs : six chaloupes du Guilvinec et de Léchiagat ne rentrent pas, 44 hommes disparaissent, laissant 32 veuves et 85 orphelins. Dans la nuit du 3 au 4 avril 1947, une autre tempête emporte 25 marins du port. Le 18 mars 1950, au deuxième jour d'une tempête, le chalutier « Danton » fait naufrage dans les parages des Étocs : huit hommes meurent. Le service funèbre a lieu le 24 mars à l'église de Léchiagat, présidé par Mgr Fauvel, en présence du préfet. En mars 1952, le chalutier « All Right » sombre au large avec ses 16 hommes, dont aucun ne sera retrouvé.",
        "Le port a aussi son canot de sauvetage. Le 27 octobre 1925, par tempête de sud-ouest, il porte secours à six bateaux de Douarnenez en danger devant l'entrée du port. Le 20 octobre 1937, dans une brume épaisse, il recueille l'équipage du vapeur rochelais « Dairiguerme », perdu sur les Fourches. Le 11 janvier 1964, il sauve les six hommes du chalutier « Bugali ar Mor », de Loctudy, brisé sur une roche des Étocs.",
        "Le port se réinvente. En 1924, un premier bateau y est motorisé. Dès 1926, la fête du port couronne une « Reine de la langoustine ». Dans les années 1930, les pêcheurs bigoudens partent chercher la langoustine jusqu'au large, et le port compte jusqu'à 381 bateaux en 1934. La criée ouvre en 1957, puis la pêche hauturière se développe avec de grands chalutiers. Aujourd'hui encore, la flotte se partage entre ces hauturiers et les côtiers qui rentrent chaque soir.",
      ],
    },
    {
      id: 'haliotika',
      nav: 'Haliotika',
      fold: true,
      title: 'Haliotika, la cité de la pêche',
      paragraphs: [
        "Créée en 2000 à l'initiative de la commune, Haliotika est installée juste au-dessus de la criée. Ses expositions racontent les métiers de la pêche, les poissons débarqués au Guilvinec et le travail du port. Elle a fêté ses 25 ans en 2025 et revendique plus d'un million de visiteurs depuis son ouverture.",
        "La visite peut se compléter, en fin d'après-midi, par la découverte de la criée avec un guide : on descend dans les coulisses de la vente, au milieu des caisses de poissons et des langoustines. D'autres formules existent selon la saison, comme une visite consacrée à la découverte des poissons ou « L'après-midi en folie ».",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "Des Guilvinistes dans la France libre", text: "En juin 1940, à l'arrivée des Allemands, des marins du Guilvinec refusent de se constituer prisonniers. Le 23 juin, dans un bistrot du port nommé « Au retour des thoniers », six jeunes de 19 et 20 ans, dont Raymond Le Corre, Marcel Le Goff et Léon Cosquer, décident avec deux camarades un peu plus âgés de rejoindre l'Angleterre, sans aucun brevet de navigation. De nuit, deux malamoks pris à leur armateur, le « Korrigan » et le « Mouscoul », puis le canot « Petit Manuel », quittent le port pour l'Angleterre, où leurs hommes s'engagent aux côtés du général de Gaulle. Certains combattront à Bir Hakeim.", note: 9, theme: 'guerres', une: true },
        { title: 'La chasse au lion', text: "En 1908, le bruit court qu'un lion échappé d'une ménagerie de passage à Quimper se cache dans le bois de Treffiagat. Deux à trois cents personnes, chasseurs armés, marins et enfants, partent en battue… pour découvrir que le fauve n'est qu'un âne. L'auteur de la fausse nouvelle était un farceur du pays, coutumier du fait.", note: 8, theme: 'insolite', une: true },
        { title: "Le « Tronoën », un chalutier d'acier", text: "Le « Tréminou » et le « Tronoën » sont les deux premiers bateaux bigoudens en acier. Longs de 24 mètres, construits au Danemark pour l'Armement guilviniste, un groupement de mareyeurs, ils arrivent au Guilvinec à l'hiver 1962-1963. En juin 1967, le « Tronoën » envoie à Radio Conquet un message inquiétant : « Sommes crochés, impossible remonter chalut. » Le 27 juin, l'Inscription maritime annonce sa perte dans l'ouest de Penmarc'h. Il avait sept hommes à bord et a sans doute chaviré en essayant de dégager son chalut.", note: 8, theme: 'drames-mer', une: true },
        { title: "Un canot nommé « Karl Marx »", text: "Dans l'entre-deux-guerres, le port est un bastion ouvrier : la commune élit une municipalité communiste en 1935. L'une de ses figures, le patron pêcheur Marc Scouarnec, menait un canot baptisé « Karl Marx ». Élu maire en 1935 à la majorité relative, il le reste jusqu'en 1965, sauf pendant la guerre : destitué, il est alors interné à Voves.", note: 8, theme: 'personnages' },
        { title: "Le premier Abri du marin, la maison rose", text: "C'est au Guilvinec que Jacques de Thézac, un plaisancier installé à Sainte-Marine, ouvre le 18 février 1900 le tout premier de ses « Abris du marin » : des maisons où les pêcheurs pouvaient se réchauffer, lire et se retrouver sans passer par le café. Construit à Lostendro grâce à la générosité de l'industriel Ouzille, l'abri est vite trop petit. En 1919, il enregistre 52 874 entrées de marins : c'est le deuxième abri le plus fréquenté, après Douarnenez. Agrandi en 1923, il ferme en 1985. Sa devise en breton, « Doue, familh, dever, ar mor » (Dieu, famille, devoir, la mer), se lit encore sur la façade de la maison rose de l'arrière-port. Le dernier des abris sera construit à Saint-Guénolé, en 1952.", note: 8, theme: 'patrimoine' },
        { title: 'Un canon italien sous la mer', text: "Le 15 juin 1985, les plongeurs du club Ranniked Ar Mor découvrent près du Guilvinec un canon en bronze du XVIe siècle. Il a été fondu à Rimini, en Italie, par les frères Arano. Classé monument historique le 2 mai 2005, il est conservé au sous-sol de la mairie.", note: 8, theme: 'patrimoine' },
        { title: 'Un chalutier sous le pont', text: "Dans la nuit du 15 au 16 octobre 1987, l'ouragan souffle à plus de 200 km/h. Au port, plusieurs bateaux rompent leurs amarres et vont se jeter contre le pont de Léchiagat ; l'« Athéna » passe même dessous et finit échoué au fond de l'arrière-port. Prévenus, les chalutiers étaient heureusement restés à quai.", note: 8, theme: 'drames-mer' },
        { title: 'Le malamok, un nom d\'oiseau', text: "En 1934, les frères Félix et Marcel Quiniou équipent une pinasse, l'« Ernest Zégut », d'un treuil, de panneaux et d'un chalut : le premier « malamok » guilviniste est né. Le nom vient d'un petit chalutier de Lorient baptisé « Malamok », un oiseau de mer, et a fini par désigner tous ses semblables. Dans les années 1950, plus de 120 malamoks de 14 à 17 mètres sortiront des chantiers du Guilvinec.", note: 7, theme: 'vie-autrefois' },
        { title: '« Ar lapin », le pionnier du moteur', text: "En 1924, le patron pêcheur Louis Le Cléac'h, surnommé « Ar lapin », installe de petits moteurs sur les annexes de sa chaloupe sardinière, puis l'année suivante sur la chaloupe elle-même. Tous les patrons l'imitent bientôt : c'est le début de la fin pour la belle chaloupe à voile.", note: 7, theme: 'personnages' },
        { title: 'La vente « au bouton »', text: "Quand la criée ouvre en 1957, les côtiers continuent d'être vendus « au bouton », dans une baraque à part : les vieux mareyeurs préféraient rester assis devant leur bouton plutôt que debout devant les caisses. Il faut attendre mars 1959 pour que le crieur Michel Le Gall lance la vente à l'estime, aux enchères montantes.", note: 7, theme: 'vie-autrefois' },
        { title: 'Pourquoi « GV » sur les coques', text: "Jusqu'en 1919, les bateaux du Guilvinec étaient immatriculés à Quimper, avec la lettre Q. Cette année-là, le Guilvinec devient chef-lieu de quartier maritime, et les bateaux des ports bigoudens, jusqu'à Bénodet, portent désormais les lettres GV : regarde les coques le long du quai.", note: 7, theme: 'vie-autrefois' },
        { title: 'Le cimetière des bateaux', text: "Dans la vase de l'arrière-port, le Steir, on voit encore une trentaine de carcasses de bateaux. Ce sont des pinasses de 12 à 15 mètres, construites à la fin des années 1920, et de petits chalutiers en bois construits après 1935.", note: 7, theme: 'vie-autrefois' },
        { title: "Des chalutiers baptisés « Pain »", text: "Les chalutiers de l'Armement bigouden portent des noms de pain. Le premier de la série, le « Bara Pemdez » (« Pain quotidien »), est lancé en 1979 au chantier Pierre Gléhen : 24 mètres et 600 chevaux. L'armement est alors dirigé par Thomas Le Gall. En 1996 est lancé le neuvième « Bara », le « Bara ar Vro » (« Pain du Pays »). En 2002 vient le « Bara Lodenn » (« Part de Pain »), un 23,80 mètres.", note: 7, theme: 'vie-autrefois' },
        { title: "1927 : les marins en grève", text: "En juin 1927, après une mauvaise campagne de maquereau, les marins de Penmarc'h se mettent en grève : les usiniers ont créé un comptoir qui achète seul le poisson, et la sardine est tombée à 300 francs les cent kilos, contre 1 100 francs l'année précédente. Le 7 juin, les marins du Guilvinec les rejoignent ; le 10, le syndicaliste Charles Tillon arrive. Fin juin, la grève gagne tous les ports de Bretagne. La faim s'installe : soupes populaires, crédit chez les boulangers, coquillages ramassés par les enfants. Le 8 juillet, les marins bigoudens reprennent la mer sans avoir rien obtenu.", note: 7, theme: 'vie-autrefois' },
        { title: "Le choléra de 1885", text: "En 1885, le choléra frappe Le Guilvinec, où la population s'entasse dans un bourg qui grandit trop vite et sans hygiène. Le maire, Le Berre, décrit les Douarnenistes venus pêcher le maquereau comme des « gens logés comme des animaux ». L'épidémie fait 133 morts dans la région. Pour soigner tout le pays, il n'y a alors que trois médecins à Pont-l'Abbé et un officier de santé à Plogastel-Saint-Germain, qui font leurs tournées à vélocipède.", note: 7, theme: 'vie-autrefois' },
      ],
    },
  ],
  timeline: [
    { year: '1840', text: 'Le Guilvinec, hameau de Plomeur, compte 72 habitants.' },
    { year: '1870', text: 'Les premières conserveries de sardines s\'installent sur le port.' },
    { year: '1880', text: 'Le Guilvinec devient une commune, détachée de Plomeur (décret du 6 avril).' },
    { year: '1896', text: 'Tempête du 24 septembre : six chaloupes et 44 hommes disparus.' },
    { year: '1871', text: 'Deux feux alignés, à Croas Malo et sur la pointe de Léchiagat, marquent l\'entrée du port.' },
    { year: '1897-1900', text: 'Construction du môle en pierre de taille, avec un quai, des cales et un espace de vente.' },
    { year: '1900', text: 'Le 18 février, Jacques de Thézac ouvre au Guilvinec le premier Abri du marin.' },
    { year: '1902-1903', text: 'La crise sardinière plonge le port dans la misère.' },
    { year: '1919', text: 'Le Guilvinec devient chef-lieu de quartier maritime : les bateaux sont immatriculés GV.' },
    { year: '1923', text: 'Le phare du musoir, terminé en 1922, est mis en service le 17 mars.' },
    { year: '1926', text: 'Grande grève des ouvrières des conserveries : « Pemp real a vo ».' },
    { year: '1934', text: 'Le port compte 381 bateaux, un record.' },
    { year: "1950", text: "Le 18 mars, naufrage du chalutier « Danton » aux Étocs : huit morts." },
    { year: '1951', text: 'Un pont relie Le Guilvinec et Léchiagat.' },
    { year: '1957', text: 'Ouverture de la criée.' },
    { year: "1967", text: "En juin, disparition du chalutier « Tronoën », l'un des deux premiers bateaux bigoudens en acier, avec sept hommes." },
    { year: '2000', text: 'Ouverture d\'Haliotika, la cité de la pêche.' },
    { year: '2025', text: 'Deuxième criée de France en valeur, avec 46,95 millions d\'euros de ventes.' },
  ],
  archives: [
    {
      src: `${C}/4/44/Crise_sardini%C3%A8re_Bretagne_-_Le_Guilvinec.jpg`,
      year: '1903',
      caption: 'La crise sardinière au Guilvinec, dans L\'Illustration du 24 janvier 1903.',
      credit: 'L\'Illustration, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Crise_sardini%C3%A8re_Bretagne_-_Le_Guilvinec.jpg',
    },
    {
      src: `${C}/6/62/Lestriagat_au_d%C3%A9but_du_XXe_si%C3%A8cle.jpg`,
      year: 'déb. XXe s.',
      caption: 'Léchiagat, sur l\'autre rive du port, au début du XXe siècle.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Lestriagat_au_d%C3%A9but_du_XXe_si%C3%A8cle.jpg',
    },
    {
      src: `${C}/8/89/Guilvinec_1925.jpg`,
      year: 'v. 1925',
      caption: 'Le port du Guilvinec vers 1925, au temps des voiliers.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Guilvinec_1925.jpg',
    },
    {
      src: `${C}/thumb/2/29/Port_du_Guilvinec.jpg/1280px-Port_du_Guilvinec.jpg`,
      year: 'années 1930',
      caption: 'Le port du Guilvinec dans les années 1930.',
      credit: 'Attribuée à Auguste Coïc, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Port_du_Guilvinec.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/0/04/776_Le_Guilvinec.JPG/1280px-776_Le_Guilvinec.JPG`,
      caption: 'Débarquement des poissons et des langoustines d\'un chalutier côtier.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:776_Le_Guilvinec.JPG',
    },
    {
      src: `${C}/thumb/3/3b/D%C3%A9chargement_d%27un_chalutier_au_Guilvinec%2C_2015.jpg/1280px-D%C3%A9chargement_d%27un_chalutier_au_Guilvinec%2C_2015.jpg`,
      caption: 'Déchargement d\'un chalutier, en 2015.',
      credit: 'Philippe Alès, CC BY-SA 4.0',
      page: "https://commons.wikimedia.org/wiki/File:D%C3%A9chargement_d'un_chalutier_au_Guilvinec,_2015.jpg",
    },
    {
      src: `${C}/thumb/0/0d/Guilvinec_La_cri%C3%A9e_et_Haliotika_vus_depuis_Treffiagat.jpg/1280px-Guilvinec_La_cri%C3%A9e_et_Haliotika_vus_depuis_Treffiagat.jpg`,
      caption: 'La criée et Haliotika vues depuis Léchiagat, sur l\'autre rive.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Guilvinec_La_cri%C3%A9e_et_Haliotika_vus_depuis_Treffiagat.jpg',
    },
    {
      src: `${C}/thumb/1/14/Port_du_Guilvinec%2C_chalutiers%2C_langoustiers_%289606744852%29.jpg/1280px-Port_du_Guilvinec%2C_chalutiers%2C_langoustiers_%289606744852%29.jpg`,
      caption: 'Chalutiers et langoustiers à quai.',
      credit: 'Jeanne Menjoulet, CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Port_du_Guilvinec,_chalutiers,_langoustiers_(9606744852).jpg',
    },
    {
      src: `${C}/thumb/3/32/Le_Guilvinec_1.JPG/1280px-Le_Guilvinec_1.JPG`,
      caption: 'Le port du Guilvinec.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Guilvinec_1.JPG',
    },
    {
      src: `${C}/thumb/d/db/Le_Guilvinec_-_Le_phare.jpg/1280px-Le_Guilvinec_-_Le_phare.jpg`,
      caption: 'Le petit phare à l\'entrée du port.',
      credit: 'Tilly antoine, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Guilvinec_-_Le_phare.jpg',
    },
  ],
  videos: [
    {
      title: "Au Guilvinec, le temps d'une marée",
      caption: 'Thalassa suit les pêcheurs du Guilvinec le temps d\'une marée.',
      embed: 'https://www.youtube-nocookie.com/embed/XcFv_3ah2j8',
      page: 'https://www.youtube.com/watch?v=XcFv_3ah2j8',
      poster: 'https://i.ytimg.com/vi/XcFv_3ah2j8/hqdefault.jpg',
    },
    {
      title: 'La vente des langoustines vivantes à la criée',
      caption: 'Comment se déroule la vente des langoustines vivantes à la criée du Guilvinec.',
      embed: 'https://www.youtube-nocookie.com/embed/UpLXgsENxSA',
      page: 'https://www.youtube.com/watch?v=UpLXgsENxSA',
      poster: 'https://i.ytimg.com/vi/UpLXgsENxSA/hqdefault.jpg',
    },
    {
      title: 'À la découverte de la criée du Guilvinec',
      caption: 'Une visite de la criée, de l\'arrivée des bateaux à la vente.',
      embed: 'https://www.youtube-nocookie.com/embed/AOJiugC3YAc',
      page: 'https://www.youtube.com/watch?v=AOJiugC3YAc',
      poster: 'https://i.ytimg.com/vi/AOJiugC3YAc/hqdefault.jpg',
    },
  ],
  legends: [
    {
      kind: "Tradition",
      title: "La messe sur les pierres englouties",
      paragraphs: [
        "Au large, entre Le Guilvinec et Penmarc'h, les vieux marins disaient voir par quinze ou vingt pieds de fond de grandes pierres dressées, qu'on aperçoit aux plus basses marées.",
        "Ces pierres étaient si vénérées qu'une fois par an, on venait dire la messe dans un bateau juste au-dessus d'elles. Les barques de toute la baie se rassemblaient autour, et la foule priait à genoux sur l'eau.",
        "Pour les pilotes que rencontra Émile Souvestre, ce n'étaient rien d'autre que les autels d'une cité engloutie, dont les ruines de Penmarc'h seraient les derniers restes."
      ],
      quote: {
        text: "Les anciens marins disent avoir vu, au large, entre le Guilvinec et Penmarck des pierres Druidiques, à quinze ou vingt pieds de profondeur sous l'eau, tellement vénérées, qu'on disoit la messe dans un bateau au-dessus d'elles une fois chaque année."
      },
      truth: "Cambry tient le récit d'« anciens marins » en 1794-1795. Souvestre le reprend en 1836 en disant que la cérémonie avait encore lieu « il y a trente ans », mais il suit souvent Cambry de près. En 1847, à Kérity, Gustave Flaubert entend une histoire voisine : les marins placent ici la ville d'Ys et parlent d'une messe dite en mer sur ses ruines, mais ils se contredisent entre eux. On ne connaît pas d'autre témoignage de cette messe. Rien ne permet non plus de dire que ces pierres sous-marines soient des mégalithes : le mot « druidique » est celui des lettrés de l'époque.",
      teller: "Rapporté par Jacques Cambry (1794-1795), repris par Émile Souvestre (1836)",
      source: {
        label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 3, p. 56 ; Émile Souvestre, Les Derniers Bretons, t. 1, 1836, p. 112-113",
        url: "https://archive.org/details/voyagedanslefini03camb/page/56/mode/1up"
      }
    },
    {
      kind: 'Légende',
      title: 'Le rocher où naissent les petits Guilvinistes',
      paragraphs: [
        "Rue Jules-Guesde, au bord de la mer, la villa Le Corre est bâtie en 1910 près d'un grand rocher. Selon la légende, c'est sous le surplomb de ce rocher que naissent les petits Guilvinistes.",
      ],
      truth: "L'office de tourisme rapporte cette légende sans en dire l'origine. Le rocher, lui, est réel : c'est un bloc de granit laissé par l'érosion. La villa appartient à la famille Le Corre, qui descend d'un mareyeur. Celui-ci avait acheté le terrain en 1880 pour y installer un vivier.",
      teller: "Office de tourisme du Guilvinec, dépliant « Patrimoine » (2014-2015)",
      source: {
        label: "Office de tourisme Le Guilvinec, Treffiagat-Léchiagat : dépliant Patrimoine (PDF)",
        url: 'https://www.leguilvinec.com/userfile/documents/Brochures%20Tourisme/D%C3%A9pliant%20Patrimoine.pdf',
      },
    },
  ],
  // tags « En bref » de la section Y aller (toilettes : voir la source dans sources)
  visit: { tags: [{ label: 'Toilettes adaptées', tone: 'free' }] },
  practical: [
    { icon: 'clock', title: 'Retour de pêche', text: "Du lundi au vendredi, en fin d'après-midi (à partir de 16 h environ). Pas de retour de pêche le week-end. La terrasse d'Haliotika, au-dessus de la criée, est en accès libre." },
    { icon: 'info', title: 'Haliotika', text: "Tarifs 2026 : 9,90 € adulte, 6,90 € de 5 à 12 ans, gratuit avant 5 ans ; visite + criée à 15,90 € adulte. Horaires et jours d'ouverture variables selon la saison : vérifie avant de venir (02 98 58 28 38)." },
    { icon: 'car', title: 'Accès', text: "Le Guilvinec est à une dizaine de kilomètres au sud-ouest de Pont-l'Abbé. Parkings autour du port ; en été, viens tôt pour le retour de pêche." },
    { icon: 'warn', title: 'Sur les quais', text: "Le port est un lieu de travail : reste derrière les barrières, laisse passer les chariots élévateurs et les camions, et ne gêne pas le déchargement." },
    { icon: 'hike', title: 'Balade', text: "Traverse le pont vers Léchiagat pour voir la criée et la flotte depuis l'autre rive, puis suis le sentier côtier vers les plages de Treffiagat." },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 105-106, 112-113, 171, 180, 197, 199" },
    { label: "DIRM Nord Atlantique-Manche Ouest : Façade maritime NAMO, fiche Finistère 2025 (chiffres FranceAgriMer)", url: 'https://www.dirm.nord-atlantique-manche-ouest.developpement-durable.gouv.fr/IMG/pdf/finistere_cle044da2.pdf' },
    { label: "DIRM Nord Atlantique-Manche Ouest : synthèse pêche 2023", url: 'https://www.dirm.nord-atlantique-manche-ouest.developpement-durable.gouv.fr/IMG/pdf/mono_2023_def_maj_2025_cle787f74.pdf' },
    { label: 'Tourisme Bretagne : Haliotika, la cité de la pêche', url: 'https://www.tourismebretagne.com/offres/haliotika-la-cite-de-la-peche-guilvinec-fr-1973031/' },
    { label: 'Tourisme Bretagne : les langoustines', url: 'https://www.tourismebretagne.com/selon-mes-envies/gastronomie/les-produits-de-la-mer/les-langoustines/' },
    { label: 'Brochure Haliotika 2026', url: 'https://www.entrepriseetdecouverte.fr/wp-content/uploads/2019/07/brochure-haliotika-2026.pdf' },
    { label: 'Institut Agro : présentation d\'Haliotika (colloque)', url: 'https://halieutique.institut-agro.fr/sites/halieutique.institut-agro.fr/files/fichiers/colloques/5_GIFS_haliotioka_Latimier.pdf' },
    { label: 'Que Choisir : pêche durable au Guilvinec, le chalut est roi', url: 'https://www.quechoisir.org/enquete-peche-durable-au-guilvinec-le-chalut-est-roi-n82931' },
    { label: 'Ouest-France : 25 ans de visites autour de la pêche au Guilvinec', url: 'https://www.ouest-france.fr/bretagne/guilvinec-29730/25-ans-de-visites-autour-de-la-peche-au-guilvinec-e183de40-2762-11f0-b7b8-37276f4d776e' },
    { label: 'Le Télégramme : retour sur des fêtes d\'antan sur le port du Guilvinec-Léchiagat', url: 'https://www.letelegramme.fr/finistere/le-guilvinec-29730/retour-sur-des-fetes-dantan-sur-le-port-du-guilvinec-lechiagat-6496893.php' },
    { label: "Mairie du Guilvinec : Tranches d'histoire", url: 'https://www.leguilvinec.com/tranches-d-histoire' },
    { label: "Pierre-Jean Berrou : 120 années d'histoire au Guilvinec, faits marquants et grandes dates (mairie du Guilvinec, PDF)", url: 'https://www.leguilvinec.com/userfile/fichier-telechargement/1456412699-Historique-GV-.pdf' },
    { label: 'Les Abris du marin : historique (fondation des abris, fréquentation en 1919)', url: 'https://lesabrisdumarin.fr/index.php/historique/' },
    { label: "Office de tourisme Le Guilvinec, Treffiagat-Léchiagat : dépliant Patrimoine, 2014-2015 (PDF)", url: 'https://www.leguilvinec.com/userfile/documents/Brochures%20Tourisme/D%C3%A9pliant%20Patrimoine.pdf' },
    { label: 'Infobretagne : Le Guilvinec', url: 'https://www.infobretagne.com/guilvinec.htm' },
    { label: 'Wikipédia : Le Guilvinec', url: 'https://fr.wikipedia.org/wiki/Le_Guilvinec' },
    { label: "FranceAgriMer : données de vente déclarées en halles à marée en 2024 (édition mai 2025, PDF)", url: "https://www.franceagrimer.fr/sites/default/files/2025-06/BIL-MER-VENTES_HAM-A24.pdf" },
    { label: "Office public de la langue bretonne : Les noms de lieux du Guilvinec (2009, PDF)", url: "https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=4137&path=cc%2F4137_440_Ar-Gelveneg-2009.pdf" },
    {
      label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 3, p. 46 (pilotes côtiers du Guilvinec) et p. 56 ; Émile Souvestre, Les Derniers Bretons, t. 1, 1836, p. 112-113",
      url: "https://archive.org/details/voyagedanslefini03camb/page/56/mode/1up"
    },
    {
      label: "Émile Souvestre, Les Derniers Bretons, t. 1, Paris, Charpentier, 1836, p. 112-113 (Wikisource)",
      url: "https://fr.wikisource.org/wiki/Les_Derniers_Bretons/Tome_1/Texte_entier"
    },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1913 (baptême du canot de sauvetage « Alice »)", url: "https://saint-guenole.net/1913-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1925 (sauvetage de six bateaux de Douarnenez)", url: "https://saint-guenole.net/1925-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1935 (sauvetage du yacht « The Blue Shadow »)", url: "https://saint-guenole.net/1935-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1937 (naufrage du vapeur « Dairiguerme »)", url: "https://saint-guenole.net/1937-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1950 (naufrage du « Danton »)", url: "https://saint-guenole.net/1950-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1961 (nouveau canot de sauvetage du Guilvinec)", url: "https://saint-guenole.net/1961-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1962 (premiers bateaux bigoudens en acier)", url: "https://saint-guenole.net/1962-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1963 (arrivée du « Tronoën »)", url: "https://saint-guenole.net/1963-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1964 (sauvetage du « Bugali ar Mor »)", url: "https://saint-guenole.net/1964-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1967 (disparition du « Tronoën »)", url: "https://saint-guenole.net/1967-2/" },
    { label: "Gustave Flaubert, Par les champs et par les grèves, partie Bretagne (voyage de 1847 avec Maxime Du Camp), Wikisource", url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
    { label: 'Office de tourisme Destination Pays Bigouden, livret accessible du Guilvinec (2026) : « toilettes accessibles aux personnes à mobilité réduite à 10 m de l\'Office de Tourisme » (toilettes)', url: 'https://www.destination-paysbigouden.com/app/uploads/otpaysbigouden/2026/04/52_Livret_Accessible_Grands-caracteres_Le_Guilvinec-avec-Guide-sante.pdf' },
  ],
  pois: [
    { name: 'Haliotika, la cité de la pêche', coords: [-4.2834, 47.7931] },
    { name: 'Ancien Abri du marin', coords: [-4.27835, 47.79593] },
  ],
};
