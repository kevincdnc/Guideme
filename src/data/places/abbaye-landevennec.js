// Fiche : ancienne abbaye Saint-Guénolé de Landévennec (ruines, musée, abbaye bénédictine actuelle, cimetière de bateaux)
// Sources lues le 11 décembre 2026 : POP (Mérimée PA00090040, ancienne abbaye de Saint-Guénolé), Infobretagne
// (description de l'ancienne abbaye d'après les fouilles), Tourisme Bretagne (musée départemental), Barzaz Breiz
// (1846) et G. Geffroy, Le Tour du monde (1903) sur Wikisource, Flaubert, Par les champs et par les grèves
// (Wikisource), et Wikipédia (Abbaye Saint-Guénolé de Landévennec, Landévennec, Guénolé de Landévennec, Ys,
// Cimetière des navires de Landévennec) comme base de départ.
import { C } from './media.js';

export default {
  id: 'abbaye-landevennec',
  available: true,
  icon: 'church',
  tags: ['histoire', 'legende', 'nature'],
  title: "L'abbaye de Landévennec, le berceau de saint Guénolé",
  shortTitle: 'Abbaye de Landévennec',
  commune: 'Landévennec · Presqu\'île de Crozon',
  coords: [-4.26667, 48.29028],
  category: 'Abbaye · Site archéologique · Musée',
  labels: ['Musée de France', 'Vestiges monument historique'],
  protections: [
    { type: 'mh-classe', detail: "vestiges de l'ancienne abbaye · 1992" },
    { type: 'musee-france', detail: "musée de l'ancienne abbaye · 2017" },
  ],
  teaser:
    "Au fond de la rade de Brest, dans le dernier méandre de l'Aulne, des moines prient ici depuis quinze siècles. Tu marches sur les ruines d'une abbaye pillée par les Vikings en 913, où la tradition couche le roi Gradlon, le souverain de la ville d'Ys. Pousse la porte du musée et remonte le temps.",
  hero: {
    src: `${C}/thumb/5/52/179.L%27Aulne_et_l%27abbaye_de_Land%C3%A9vennec.JPG/1280px-179.L%27Aulne_et_l%27abbaye_de_Land%C3%A9vennec.JPG`,
    alt: "L'abbaye actuelle de Landévennec au-dessus de l'Aulne",
    credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
  },
  records: [
    { medal: 'argent', scope: 'Archéologie', title: 'Un cloître carolingien encore visible', text: "La galerie du cloître du IXe siècle mise au jour par les fouilles est présentée comme le seul cloître de cette époque visible dans l'ancien empire carolingien." },
  ],
  facts: [
    { value: 'v. 485', label: 'fondation par saint Guénolé, selon la tradition', short: 'fondation' },
    { value: '913', label: 'les Vikings détruisent le monastère', short: 'raid viking' },
    { value: '1978', label: 'début des fouilles archéologiques', short: 'fouilles' },
    { value: '1958', label: "inauguration de la nouvelle abbatiale bénédictine", short: 'les moines reviennent' },
  ],
  funFact: {
    title: 'Les Vikings ont brûlé les morts',
    text: "En 913, les pillards vident les tombes du cimetière, entassent les ossements dans une chapelle et les brûlent. Les archéologues ont retrouvé ce bûcher : l'incinération était interdite chez les chrétiens depuis l'époque carolingienne, ce geste ne peut venir que des Vikings. Tu verras encore, dans la sacristie, l'enduit carolingien rougi par l'incendie.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Landévennec occupe une petite presqu'île au fond de la rade de Brest, enserrée par le dernier méandre de l'Aulne maritime. C'est là que saint Guénolé, Gwenole en breton, aurait fondé vers 485 un monastère qui devint l'un des plus anciens et des plus importants de Bretagne. Le nom du lieu, Landevenneg, signifie d'ailleurs « le monastère de Guénolé » : lann, le lieu saint, et Tevenneg, forme affectueuse du nom du saint.",
        "De l'ancienne abbaye, abandonnée en 1792 puis exploitée comme carrière de pierre, il reste des ruines superposées : églises carolingienne et romane, cloîtres successifs, bâtiments du XVIIe siècle. Les vestiges sont classés monuments historiques depuis le 26 mai 1992. Ils se visitent avec le musée de l'ancienne abbaye, ouvert en 1990 et labellisé Musée de France en 2017.",
        "La vie monastique, elle, n'a pas disparu : un peu plus haut, une communauté bénédictine a bâti une nouvelle abbaye Saint-Guénolé, dont l'église a été inaugurée en 1958. Et en contrebas, dans l'anse de Penforn, la Marine nationale entrepose ses vieilles coques : c'est le célèbre cimetière de bateaux de Landévennec.",
      ],
    },
    {
      id: 'histoire',
      nav: 'Quinze siècles',
      title: 'De Guénolé aux moines d\'aujourd\'hui',
      paragraphs: [
        "La vie de Guénolé nous est connue par deux textes écrits à Landévennec au IXe siècle, plus de trois cents ans après sa mort : l'hymne du moine Clément et la grande Vie rédigée par l'abbé Gurdisten. Selon eux, ce disciple de saint Budoc, formé sur l'île Lavret près de Bréhat, s'installe d'abord avec onze compagnons sur l'île de Tibidy, au fond de la rade, puis à Landévennec. La date de 485 est celle de la tradition ; les fouilles, elles, confirment un petit oratoire construit vers l'an 500 et entouré de tombes.",
        "En 818, l'empereur Louis le Pieux demande à l'abbé Matmonoc d'abandonner les usages irlandais pour la règle de saint Benoît. S'ouvre alors l'âge d'or de l'abbaye : un monastère carolingien en pierre, un cloître, un scriptorium où les moines copient évangéliaires et Vies de saints. En 913, un calendrier conservé à Copenhague note : « Cette même année fut détruit le monastère de saint Gwennolé par les Normands. » Les moines fuient avec leurs reliques et leurs manuscrits jusqu'à Montreuil-sur-Mer, où ils fondent en 926 l'abbaye Saint-Walloy.",
        "Revenus vers 950, les moines relèvent le monastère ; à partir du milieu du XIe siècle, ils bâtissent une grande église romane, deux fois plus longue que la carolingienne. L'abbaye souffre ensuite des guerres : incendiée par les Anglais en 1355, pillée pendant la Ligue, appauvrie par les abbés commendataires à partir du XVIe siècle. Rattachée à la congrégation de Saint-Maur en 1628, elle est rebâtie au milieu du XVIIe siècle, puis vendue comme bien national en 1792. Vers 1810, son acquéreur y installe un four à chaux et brûle une partie des pierres.",
        "En 1875, le comte Louis de Chalus rachète les ruines et sauve ce qui peut l'être. En 1950, les bénédictins de Kerbénéat, à Plounéventer, conduits par dom Louis-Félix Colliot, décident d'acheter le domaine. La nouvelle abbaye est construite entre 1950 et 1965 par l'architecte Yves Michel ; son église est inaugurée le 7 septembre 1958. La communauté, affiliée à la congrégation de Subiaco Mont-Cassin, a fondé en 1981 une abbaye fille en Haïti.",
      ],
    },
    {
      id: 'fouilles',
      nav: 'Les fouilles',
      title: 'Un millefeuille archéologique',
      paragraphs: [
        "Depuis 1978, les fouilles menées notamment par Annie Bardel et Ronan Pérennec font parler les pierres. Pour la notice des monuments historiques, elles ont mis au jour des vestiges allant du VIIe au XVIIIe siècle, « un véritable palimpseste d'une importance archéologique exceptionnelle ». Sur le site, chaque époque se lit à son niveau : le gravillon gris marque le XVIIe siècle, la pelouse l'église romane.",
        "Dans l'aile orientale, la galerie du cloître carolingien garde ses piliers carrés avec leur enduit d'origine. Dans la salle du chapitre, une tombe d'abbé contenait encore son insigne en forme de tau, exposé au musée. Sous le porche de l'église carolingienne, une chapelle funéraire abritait trois sarcophages en bois du IXe siècle : l'un d'eux, en chêne, est présenté au musée.",
        "Le sol humide a conservé graines et fruits : noix, prunes, pêches. Il prouve aussi que la vigne était cultivée ici du VIIIe au XIe siècle. Les fouilles ont encore livré les traces d'un bas fourneau, qui a probablement servi à couler la cloche du monastère, et des monnaies venues de loin, apportées par les pèlerins qui venaient invoquer saint Guénolé, notamment contre la fièvre.",
      ],
    },
    {
      id: 'visite',
      nav: 'Ruines et musée',
      title: 'Ce que tu verras sur place',
      paragraphs: [
        "Le parcours part du parvis du musée et entre dans le monastère par l'ouest, comme les visiteurs depuis le XIe siècle. Il traverse les cloîtres superposés, la salle du chapitre, puis l'église romane, qui n'a jamais été voûtée de pierre mais couverte de charpente. Dans le chœur, l'emplacement du tombeau de saint Guénolé ; contre le transept, une petite chapelle funéraire du XIIe siècle que la tradition appelle le tombeau du roi Gradlon. Une statue de saint Guénolé en kersanton, de la fin du Moyen Âge, se dresse dans le transept.",
        "Le musée, dans un bâtiment contemporain, présente les découvertes : chapiteaux romans, sarcophage de chêne, gisant de l'abbé Jehan du Vieux-Chastel, fac-similés des manuscrits, reconstitution d'un scriptorium. Dehors, un jardin de plantes médicinales rappelle les « simples » que cultivaient les moines. Chaque été, l'église à ciel ouvert accueille concerts et spectacles.",
        "Les manuscrits de Landévennec, eux, sont partis avec les moines et voyagent encore : cinq évangéliaires sortis de son scriptorium sont conservés à Londres, New York, Berne, Troyes et Boulogne-sur-Mer, et la Vie de saint Guénolé de Gurdisten à la Bibliothèque nationale de France.",
      ],
    },
    {
      id: 'cimetiere',
      nav: 'Cimetière de bateaux',
      fold: true,
      title: "Le cimetière de bateaux de l'Aulne",
      paragraphs: [
        "Juste à côté de l'abbaye, l'Aulne s'enroule autour de l'île de Térénez et de la pointe de Penforn. Les fonds y dépassent dix mètres à toutes les marées et les collines l'abritent de presque tous les vents : la Marine y a créé une station navale vers 1840 pour ses navires en réserve. Napoléon III et l'impératrice Eugénie la visitent en août 1858, et les quelque deux cents marins font vivre le bourg.",
        "Aujourd'hui, les coques désarmées y attendent leur dernier voyage vers un chantier de démantèlement : le croiseur Colbert y a séjourné de 2007 à 2016, les frégates Tourville et De Grasse ou l'aviso Détroyat aussi. Fin 2025, après une vague de départs vers les chantiers, il n'y restait qu'une coque, mais la Marine a obtenu l'autorisation d'occuper l'anse jusqu'en 2037 et d'y amarrer jusqu'à douze bateaux.",
        "C'est un site militaire : l'accès aux navires est formellement interdit. Le spectacle se regarde depuis la terre, notamment depuis le belvédère à l'entrée du village.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "Un cloître unique en Europe", text: "La galerie orientale du cloître carolingien, avec ses piliers maçonnés à la manière gallo-romaine, est présentée sur le site comme le seul cloître du IXe siècle visible dans tout l'ancien empire carolingien." },
        { title: 'Les cloches devenues canons', text: "À la fin du XVIe siècle, les frères Troïlus et René de Mesgouez, qui tiennent les revenus de l'abbaye, pillent son trésor. Les moines se plaignent en 1603 qu'ils ont fait fondre deux des plus grosses cloches dans leur manoir pour en faire des canons, et transformé la vaisselle d'église en vaisselle de cuisine." },
        { title: 'Le four à chaux', text: "L'abbaye existait encore entière vers 1810. Son propriétaire d'alors y installe un four à chaux et y brûle une grande partie des pierres de l'église et du monastère. C'est à lui qu'on doit l'état de ruine actuel." },
        { title: 'Saint Walloy, à Montreuil', text: "Réfugiés à Montreuil-sur-Mer après le raid de 913, les moines y fondent en 926 un monastère où l'on vénère Guénolé sous le nom déformé de saint Walloy. Ses reliques y restent jusqu'en 1793, où elles sont brûlées." },
        { title: 'La barque de pierres de 1653', text: "Le 25 août 1653, pendant la reconstruction du cloître, une barque chargée de pierres de taille de la carrière de Logonna sombre dans une tempête près de Penros. Trois ouvriers se noient ; on les enterre ensemble dans la nef. Quelques jours plus tard, la barque délestée flotte de nouveau et rentre au monastère." },
        { title: 'Flaubert entre les ruines', text: "En 1847, Gustave Flaubert passe à Landévennec avec Maxime Du Camp. Dans ses notes, il retient deux statues, « l'une couchée, l'autre debout », la mer vue par le trou des fenêtres et, au premier plan, un champ de pommiers. La campagne boisée lui fait penser à la Grèce." },
        { title: "L'œil de Clervie", text: "La légende raconte qu'une oie arracha un œil à Clervie, la petite sœur de Guénolé. Le saint retrouva le jars coupable, lui reprit l'œil et le rendit à sa sœur, qui recouvra la vue. C'est pourquoi on le représente souvent avec une oie, comme sur la statue de l'abbaye." },
        { title: 'Le paquebot des fêtes', text: "Lancé en 1938, le paquebot Pasteur attend dans l'Aulne de l'automne 1939 à février 1940, avec environ 200 marins à bord. Son commandant, Marc Pétiot, y organise des fêtes et invite les habitants : un souvenir resté vivace au village." },
        { title: 'Des prisonniers de papier', text: "À l'été 2014, l'artiste brestois Paul Bloas colle une vingtaine de ses grands personnages de papier sur cinq vieilles coques du cimetière. Les autorités maritimes portent plainte pour « dégradations d'épaves » ; il s'en tire avec un rappel à la loi." },
      ],
    },
  ],
  timeline: [
    { year: 'v. 485', text: 'Fondation du monastère par saint Guénolé, selon la tradition.' },
    { year: 'v. 500', text: 'Premier oratoire entouré de tombes, attesté par les fouilles.' },
    { year: '818', text: 'Louis le Pieux impose la règle de saint Benoît.' },
    { year: '913', text: 'Les Vikings détruisent le monastère ; les moines s\'exilent.' },
    { year: 'v. 950', text: 'Retour des moines à Landévennec.' },
    { year: 'XIe s.', text: 'Construction de la grande église romane.' },
    { year: '1355', text: 'L\'abbaye est incendiée par les Anglais.' },
    { year: '1792', text: 'Abbaye vendue comme bien national.' },
    { year: '1958', text: 'Inauguration de la nouvelle abbatiale, le 7 septembre.' },
    { year: '1978', text: 'Début des fouilles archéologiques.' },
    { year: '1992', text: 'Classement des vestiges monuments historiques, le 26 mai.' },
    { year: '2017', text: 'Le musée reçoit le label Musée de France.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/5/55/041_Les_ruines_de_l%27ancienne_abbaye_de_Land%C3%A9vennec.JPG/1280px-041_Les_ruines_de_l%27ancienne_abbaye_de_Land%C3%A9vennec.JPG`,
      caption: "Les ruines de l'ancienne abbaye : vue d'ensemble",
      credit: "Moreau.henri, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:041_Les_ruines_de_l%27ancienne_abbaye_de_Land%C3%A9vennec.JPG',
    },
    {
      src: `${C}/thumb/0/0a/Ancienne-Abbaye-de-Land%C3%A9vennec-by-Rundvald.jpg/1280px-Ancienne-Abbaye-de-Land%C3%A9vennec-by-Rundvald.jpg`,
      caption: "Les vestiges de l'abbaye Saint-Guénolé",
      credit: "Rundvald, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:Ancienne-Abbaye-de-Land%C3%A9vennec-by-Rundvald.jpg',
    },
    {
      src: `${C}/thumb/c/c8/Land%C3%A9vennec_Avril_ancienne_abbaye.JPG/1280px-Land%C3%A9vennec_Avril_ancienne_abbaye.JPG`,
      caption: "Les ruines de l'ancienne abbaye au printemps",
      credit: "Loïc Lehuen, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:Land%C3%A9vennec_Avril_ancienne_abbaye.JPG',
    },
    {
      src: `${C}/thumb/e/ef/Land%C3%A9vennec_%2829%29_Ancienne_abbatiale_-_Nojhan_-_IMG_8741.jpg/1280px-Land%C3%A9vennec_%2829%29_Ancienne_abbatiale_-_Nojhan_-_IMG_8741.jpg`,
      caption: "L'ancienne abbatiale",
      credit: "Johann Dréo, CC BY-SA 2.0",
      page: 'https://commons.wikimedia.org/wiki/File:Land%C3%A9vennec_%2829%29_Ancienne_abbatiale_-_Nojhan_-_IMG_8741.jpg',
    },
    {
      src: `${C}/thumb/9/94/251_Abbaye_de_Land%C3%A9vennec.jpg/1280px-251_Abbaye_de_Land%C3%A9vennec.jpg`,
      caption: "Crosse, mitre, aiguière et bougeoir de Dom Colliot, utilisés lors du retour des moines en 1950",
      credit: "Moreau.henri, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:251_Abbaye_de_Land%C3%A9vennec.jpg',
    },
    {
      src: `${C}/thumb/e/e0/047_Le_cimeti%C3%A8re_des_bateaux_de_Land%C3%A9vennec.JPG/1280px-047_Le_cimeti%C3%A8re_des_bateaux_de_Land%C3%A9vennec.JPG`,
      caption: "Le cimetière de bateaux sur l'Aulne, en 2012",
      credit: "Moreau.henri, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:047_Le_cimeti%C3%A8re_des_bateaux_de_Land%C3%A9vennec.JPG',
    },
    {
      src: `${C}/thumb/7/7c/Aulne_vue_des_hauteurs_de_Landevennec.JPG/1280px-Aulne_vue_des_hauteurs_de_Landevennec.JPG`,
      caption: "L'Aulne vue des hauteurs de Landévennec, en amont du cimetière de navires",
      credit: "Louistisserand, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:Aulne_vue_des_hauteurs_de_Landevennec.JPG',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Chanson',
      title: "L'avertissement de Guénolé au roi Gradlon",
      paragraphs: [
        "« As-tu entendu ce qu'a dit l'homme de Dieu au roi Gradlon qui est à Is ? » Ainsi commence le chant de la submersion de la ville d'Is. Le saint, c'est Guénolé, l'abbé de Landévennec. Il met en garde le roi contre les festins et l'amour : « Après le plaisir, la douleur ! Qui mord dans la chair des poissons sera mordu par les poissons ; et qui avale sera avalé. »",
        "Le roi va dormir. Pendant la nuit, sa fille, la princesse Dahut, entre pieds nus dans sa chambre, s'agenouille et lui vole la clef du puits qui protège la ville de la mer. La porte est ouverte, la ville submergée. Gradlon s'enfuit à cheval, et le chant se termine sur la « blanche fille de la mer » qu'un pêcheur a vue peigner ses cheveux d'or au soleil de midi.",
        "D'autres versions, racontées en baie de Douarnenez, font chevaucher Guénolé aux côtés du roi pendant la fuite : c'est lui qui ordonne à Gradlon de rejeter sa fille dans les flots.",
      ],
      quote: { text: 'Après le plaisir, la douleur !', translation: "Paroles prêtées à saint Guénolé dans le Barzaz Breiz (1846)" },
      truth: "La ville d'Ys est une légende. Sa plus ancienne mention connue date de 1480, chez Pierre Le Baud ; c'est l'hagiographie qui y a introduit le saint, Corentin ou Guénolé selon les versions, et une Vie de Guénolé lui fait reprocher à Gradlon le luxe de sa cour. Ce chant a été publié par La Villemarqué, qui dit le tenir d'un paysan de Trégunc ; ses arrangements du Barzaz Breiz sont discutés.",
      teller: "Théodore Hersart de La Villemarqué, Barzaz Breiz (1846), d'après Thomas Penvenn, de Trégunc",
      source: { label: 'Wikisource : Barzaz Breiz, « Submersion de la ville d\'Is » (1846)', url: 'https://fr.wikisource.org/wiki/Barzaz_Breiz/1846/Submersion_de_la_ville_d%E2%80%99Is' },
    },
    {
      kind: 'Tradition',
      title: 'Le tombeau du roi Gradlon',
      paragraphs: [
        "Gradlon, roi de Cornouaille et de la ville d'Ys, aurait été l'ami et le protecteur de Guénolé. La tradition veut qu'il soit enterré à Landévennec. Dans les ruines, on montre depuis longtemps son tombeau : une petite chapelle funéraire entre le chœur et la sacristie.",
        "Jusqu'à la Révolution, rapporte au XIXe siècle Bachelot de La Pylaie, chaque nouvel abbé de Landévennec allait prendre possession de sa charge sur une grande roche au bord des sables de Pentrez, face à la baie de Douarnenez, en souvenir du roi Gradlon, tenu pour le fondateur du monastère.",
      ],
      truth: "Cette tradition est sans doute apparue au XVe siècle, à l'époque du « Mystère de saint Guénolé ». La chapelle date du XIIe siècle : selon l'hypothèse retenue par les archéologues, elle serait plutôt le tombeau d'un abbé Gradlon, nommé en 1142, un abbé bâtisseur issu de la famille de Cornouaille. Quant au fief de l'abbaye, il ne venait pas du roi Gradlon, comme l'écrivirent les moines du XIe siècle dans des chartes apocryphes, mais des défrichements des premiers moines.",
      teller: "Tradition locale ; usage rapporté par Jean-Marie Bachelot de La Pylaie",
      source: { label: "Infobretagne : l'ancienne abbaye de Landévennec (le tombeau du roi Gradlon)", url: 'https://www.infobretagne.com/landevennec-abbaye.htm' },
    },
    {
      kind: 'Légende',
      title: 'Le moine pétrifié de Penforn',
      paragraphs: [
        "Au-dessus de l'anse de Penforn, près des ruines, se dresse un rocher en forme de moine, avec sa robe et son capuchon : la « Pierre du Moine ».",
        "La légende y voit le corps pétrifié d'un religieux de l'abbaye, condamné pour mœurs dissolues à demeurer là, face à l'Aulne, jusqu'au Jugement dernier.",
      ],
      truth: "Ce n'est qu'un rocher sculpté par l'érosion. Gustave Geffroy rapporte la légende en 1903, lors de son passage à Landévennec.",
      teller: 'Gustave Geffroy, « La presqu\'île de Crozon et la pointe de Plougastel », Le Tour du monde (1903)',
      source: { label: 'Wikisource : G. Geffroy, La Bretagne, Le Tour du monde, 1903', url: 'https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/16' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Landévennec est au bout d'une presqu'île : on y arrive par la route de Crozon et le pont de Térénez, ou par une petite route étroite et sinueuse. Le musée et les ruines sont place Yann de Landévenneg, au bord de l'Aulne." },
    { icon: 'ticket', title: 'Musée et site archéologique', text: "Un billet donne accès au musée et aux ruines. Tarifs 2026 : 9 € plein tarif, 7 € tarif réduit, 4 € de 8 à 17 ans, gratuit pour les moins de 8 ans. Ouverture saisonnière : vérifie les horaires avant de venir (musée : 02 98 27 35 90)." },
    { icon: 'info', title: 'Abbaye bénédictine', text: "Le monastère actuel, plus haut, est un lieu de vie et de prière pour une communauté de moines : respecte le silence si tu assistes à un office." },
    { icon: 'hike', title: 'Balade', text: "Le GR34 traverse les bois du Loc'h et du Folgoat, au-dessus de la rade. Depuis le belvédère à l'entrée du village, la vue plonge sur le méandre de l'Aulne et le cimetière de bateaux." },
    { icon: 'warn', title: 'Cimetière de bateaux', text: "Site militaire : il est interdit d'approcher ou de monter à bord des coques. Admire-les depuis la rive." },
  ],
  sources: [
    { label: 'POP (Mérimée) : ancienne abbaye de Saint-Guénolé (PA00090040)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090040' },
    { label: "Infobretagne : l'ancienne abbaye de Landévennec (description du site et des fouilles)", url: 'https://www.infobretagne.com/landevennec-abbaye.htm' },
    { label: 'Infobretagne : Landévennec', url: 'https://www.infobretagne.com/landevennec.htm' },
    { label: "Tourisme Bretagne : musée départemental de l'ancienne abbaye de Landévennec (tarifs et ouverture 2026)", url: 'https://www.tourismebretagne.com/offres/musee-de-lancienne-abbaye-de-landevennec-landevennec-fr-2016791/' },
    { label: 'Wikisource : Barzaz Breiz, « Submersion de la ville d\'Is » (1846)', url: 'https://fr.wikisource.org/wiki/Barzaz_Breiz/1846/Submersion_de_la_ville_d%E2%80%99Is' },
    { label: 'Wikisource : G. Geffroy, La Bretagne, Le Tour du monde, 1903 (presqu\'île de Crozon et Landévennec)', url: 'https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/16' },
    { label: 'Wikisource : G. Flaubert, Par les champs et par les grèves (Bretagne, 1847)', url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
    { label: 'Wikipédia : Abbaye Saint-Guénolé de Landévennec', url: 'https://fr.wikipedia.org/wiki/Abbaye_Saint-Gu%C3%A9nol%C3%A9_de_Land%C3%A9vennec' },
    { label: 'Wikipédia : Guénolé de Landévennec', url: 'https://fr.wikipedia.org/wiki/Gu%C3%A9nol%C3%A9_de_Land%C3%A9vennec' },
    { label: 'Wikipédia : Ys', url: 'https://fr.wikipedia.org/wiki/Ys' },
    { label: 'Wikipédia : Landévennec', url: 'https://fr.wikipedia.org/wiki/Land%C3%A9vennec' },
    { label: 'Wikipédia : Cimetière des navires de Landévennec', url: 'https://fr.wikipedia.org/wiki/Cimeti%C3%A8re_des_navires_de_Land%C3%A9vennec' },
  ],
  pois: [
    { name: 'Cimetière de bateaux (anse de Penforn)', coords: [-4.2772, 48.2878] },
  ],
};
