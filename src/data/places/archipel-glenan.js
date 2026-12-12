// Fiche : Archipel des Glénan (Fouesnant)
// Sources lues le 11 décembre 2026 : Conservatoire du littoral (stratégie d'intervention 2015-2050, fiche
// « Archipel des Glénan »), DREAL Bretagne (liste des sites classés du Finistère ; fiche Natura 2000 en mer
// « Archipel des Glénan », ZPS FR5310057 ; avis du CSRPN n° 2014-13-RNN sur le plan de gestion de la réserve),
// POP (Mérimée : fort Cigogne, PA29000067), et Wikipédia (Archipel des Glénan, Narcisse des Glénan,
// Réserve naturelle nationale de Saint-Nicolas des Glénan, Île Saint-Nicolas, Île Cigogne, Fort Cigogne,
// Les Glénans) comme base de départ. Le site de l'INPN (inpn.mnhn.fr) n'a pas pu être consulté (accès refusé).
import { C } from './media.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/'; // aussi lu par le pré-rendu (Node)
const LOCAL = (f) => `${BASE}photos/${f}`;

export default {
  id: 'archipel-glenan',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'histoire', 'plage'],
  title: 'L\'archipel des Glénan, le lagon breton',
  shortTitle: 'Archipel des Glénan',
  commune: 'Fouesnant · Inizi Glenan',
  coords: [-3.99833, 47.72167],
  category: 'Archipel · Lagon · Réserve naturelle',
  labels: ['Site classé', 'Réserve naturelle nationale', 'Natura 2000', 'Fort monument historique'],
  protections: [
    { type: 'site-classe', detail: 'archipel de Glénan et île aux Moutons · 1973' },
    { type: 'natura2000', detail: 'archipel des Glénan (habitats et oiseaux)' },
    { type: 'conservatoire', detail: 'Brunec, Drénec, Quignénec, le Veau, la Tombe, une partie de Penfret' },
    { type: 'mh-classe', detail: 'fort Cigogne · 2013' },
  ],
  teaser:
    "Sable blanc, eau turquoise et une mer intérieure, la Chambre, qu'on compare à un lagon : à une dizaine de milles de Fouesnant, les Glénan ont des airs de tropiques. Ici fleurit en avril un narcisse qu'on ne trouve nulle part ailleurs, au pied d'un fort jamais achevé. Monte à bord !",
  hero: {
    src: `${C}/thumb/f/f7/Les_Gl%C3%A9nans-3.jpg/1280px-Les_Gl%C3%A9nans-3.jpg`,
    alt: "Un banc de sable blanc entre les eaux turquoise de l'archipel, sur l'île Saint-Nicolas",
    credit: 'Obecny P, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '9', label: 'îles principales, et une multitude d\'îlots et de récifs', short: 'îles' },
    { value: '1803', label: 'découverte du narcisse des Glénan, par un pharmacien de Quimper', short: 'le narcisse' },
    { value: '1755', label: 'début de la construction du fort Cigogne', short: 'le fort' },
    { value: '1947', label: 'premiers stages de l\'école de voile des Glénans', short: 'l\'école de voile' },
  ],
  records: [
    {
      medal: 'or',
      scope: 'Monde',
      title: 'Une fleur qu\'on ne trouve nulle part ailleurs',
      text: 'Le narcisse des Glénan, endémique de l\'archipel.',
      more: "Le narcisse des Glénan (Narcissus triandrus subsp. capax) est présenté par le Conservatoire du littoral comme une espèce endémique de l'archipel : il ne pousse qu'aux Glénan, surtout sur l'île Saint-Nicolas. Les botanistes discutent de son rang exact : certaines bases de référence le rangent dans l'espèce Narcissus triandrus, qui vit dans la péninsule Ibérique.",
    },
    {
      medal: 'bronze',
      scope: 'Bretagne',
      title: 'Le plus important banc de maërl de Bretagne',
      text: 'Une algue calcaire protégée, dont l\'extraction a cessé en 2011.',
    },
    {
      medal: 'bronze',
      scope: 'France',
      title: '10 à 15 % des sternes caugek nicheuses de France',
      text: 'Sur l\'île aux Moutons, en 2003 : environ 1 100 couples.',
    },
  ],
  funFact: {
    title: 'La grand-mère choquée',
    text: "En 1947, l'école de voile plante ses tentes sur l'île du Loc'h, avec l'accord de ses propriétaires, la famille Bolloré. Dès 1949, il faut partir. Philippe Viannay a raconté pourquoi : une grand-mère de la famille avait été choquée qu'on réunisse sur la même île garçons et filles. L'école s'installe alors à Penfret.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "L'archipel des Glénan, « les Glénan » pour les gens du pays, se trouve à une dizaine de milles au sud de Fouesnant, la commune dont il dépend. Il compte neuf îles principales, Saint-Nicolas, Bananec, Drénec, Cigogne, le Loc'h, Penfret, Brunec, Guiautec et Quignénec, et un grand nombre d'îlots et d'écueils ; l'île aux Moutons, plus proche du continent, forme un petit groupe à part.",
        "Les îles sont granitiques, basses, faites de dunes, de prairies et de quelques landes. Au centre, entre Saint-Nicolas, Drénec, Bananec et Cigogne, la Chambre est une petite mer intérieure aux eaux très claires, le meilleur mouillage de l'archipel. Le Conservatoire du littoral parle d'un « paysage de lagon » unique en France.",
        "Plus personne n'y vit à l'année : on y comptait plus de 70 habitants vers 1870, 24 en 1946 et un seul en 1985. L'archipel est un site classé depuis le 18 octobre 1973 et appartient au réseau Natura 2000. Sur Penfret veille un phare de 1838, qui a sa propre fiche.",
      ],
    },
    {
      id: 'narcisse',
      nav: 'Le narcisse',
      title: 'Le narcisse des Glénan, une fleur sauvée de justesse',
      paragraphs: [
        "En 1803, un pharmacien de Quimper, Bonnemaison, découvre sur les îles un narcisse aux petites fleurs blanc crème, inodores, à la floraison très brève. Les botanistes accourent, et au XIXe siècle les amateurs arrachent ses bulbes « par dizaines de mille » pour tenter, presque toujours en vain, de le faire pousser dans leurs jardins de Quimper, de Brest ou de Nantes. Il se reproduit en effet presque uniquement par ses graines, qui mettent trois ans à former un bulbe ; la plante ne fleurit qu'entre sa quatrième et sa sixième année.",
        "Le narcisse ne pousse qu'aux Glénan. Son rang exact fait débat : on le nomme Narcissus triandrus subsp. capax, une sous-espèce considérée comme endémique de l'archipel, mais certaines bases botaniques le rattachent simplement à l'espèce Narcissus triandrus, et des botanistes ont noté dès le début du XXe siècle sa grande ressemblance avec un narcisse du nord-ouest du Portugal. Il est protégé sur tout le territoire national depuis 1982 et inscrit à l'annexe II de la directive européenne Habitats.",
        "En 1974, alors qu'il ne reste qu'environ 300 pieds, une réserve naturelle de 1,5 hectare est créée sur l'île Saint-Nicolas. Paradoxe : la clôture, en supprimant le piétinement, laisse la fougère et l'ajonc envahir la pelouse et le narcisse décline. En 1985, la réserve est débroussaillée ; depuis, moutons, puis poneys et ânes la pâturent. On a compté 144 000 pieds fleuris en 2003 et environ 150 000 en 2010. La floraison culmine fin mars et début avril.",
      ],
    },
    {
      id: 'histoire',
      nav: 'Histoire',
      title: 'Des tombes néolithiques aux corsaires',
      paragraphs: [
        "Au Néolithique, la mer est plus basse et les Glénan ne sont pas encore des îles. Au IVe millénaire avant notre ère, un dolmen à couloir est élevé au nord de Brunec, et des sépultures sont aménagées à Saint-Nicolas, Drénec et Bananec. Dix-huit anciens barrages de pêcheries, des pièges à poissons de pierre, ont été repérés dans l'archipel.",
        "La plus ancienne carte qui les mentionne date de 1313. Au Moyen Âge, les îles appartiennent à l'abbaye de Rhuys, qui se fait confirmer sa possession en 1502-1503 par la duchesse Anne et le roi Louis XII. Leurs havres cachés attirent les corsaires : en 1648, un seigneur des environs de Quimper se plaint de neuf ou dix vaisseaux espagnols et biscayens qui, retirés « en vne isle nomée Glelan », ont pillé plus de cinquante navires. L'année suivante, le marquis de Kerjean en coule trois.",
        "Au XIXe siècle, les Glénan vivent de la mer. À partir de 1813, une sècherie couvre les plages de Saint-Nicolas de sardines, de lieus et de raies mis à sécher, à la manière de Terre-Neuve ; vers le milieu du siècle, l'archipel produit 1 200 quintaux de poisson séché par an. Dans les années 1870, le baron Halna du Fretay fait bâtir sur Saint-Nicolas un grand vivier à crustacés en granit, qui fournit les grandes tables parisiennes, puis passe aux établissements Prunier. Sur le Loc'h, il construit en 1874 une usine à soude qui brûle le goémon.",
      ],
    },
    {
      id: 'cigogne',
      nav: 'Fort Cigogne',
      title: 'Fort Cigogne, le « fort inutile »',
      paragraphs: [
        "Dès 1717, l'ingénieur Isaac Robelin propose de fortifier l'archipel pour en chasser les corsaires, sans suite. Le 26 juillet 1755, le duc d'Aiguillon, gouverneur de Bretagne, visite les îles en mouillant dans la Chambre et préconise un fort sur Cigogne, au centre de l'archipel. Les travaux commencent en 1755 sur les plans de Sauvagère : deux batteries courbes imbriquées, des casemates voûtées, des remparts de granit de sept mètres de haut. Faute d'eau sur l'île, les ouvriers logent sur Saint-Nicolas.",
        "Le chantier s'interrompt et reprend au gré des guerres, et le fort ne sera jamais achevé : il gagne le surnom de « fort inutile ». Il a pu loger jusqu'à quatre-vingts soldats, mais n'a pas empêché les corsaires anglais de s'installer aux Glénan pendant les guerres de la Révolution et de l'Empire ; ils ont seulement délaissé la Chambre pour mouiller hors de portée de ses canons.",
        "Déclassé en 1899, le fort est confié au laboratoire de biologie marine de Concarneau, qui y installe une station météo. En 1911, une tour de vingt mètres est élevée sur le rempart pour les essais de vitesse des navires ; elle sert aujourd'hui d'amer aux plaisanciers. Propriété de l'État, classé monument historique le 14 février 2013, retenu en 2018 parmi les sites emblématiques du loto du patrimoine, il a été restauré jusqu'en 2024 et reste loué à l'école de voile des Glénans.",
      ],
    },
    {
      id: 'voile',
      nav: 'Les Glénans',
      fold: true,
      title: 'Les Glénans, une école de voile née de la Résistance',
      paragraphs: [
        "À l'été 1945, deux anciens résistants, Hélène et Philippe Viannay, découvrent l'archipel en naviguant. En 1947, ils fondent le Centre de formation internationale, pour que la jeunesse séparée par cinq ans de guerre se retrouve, et installent six grandes tentes sur l'île du Loc'h. Le centre gagne Penfret en 1949, puis loue Drénec en 1953 et le fort Cigogne en 1957.",
        "Les premiers moniteurs apprennent auprès des pêcheurs, et l'école forme ses stagiaires en leur confiant vite des responsabilités. En 1961 paraît le Cours de navigation des Glénans, devenu la « bible » de bien des plaisanciers. L'association, reconnue d'utilité publique en 1974, s'appelle « Les Glénans » depuis 2013 et se présente comme la plus importante école de voile d'Europe.",
        "Attention à l'orthographe : l'école a déposé en 1957 la marque « Glénans », avec un s. L'archipel, lui, s'écrit toujours Glénan, sans s.",
      ],
    },
    {
      id: 'nature',
      nav: 'Nature',
      fold: true,
      title: 'Maërl, herbiers et oiseaux de mer',
      paragraphs: [
        "Sous l'eau claire de l'archipel s'étend, selon le Conservatoire du littoral, le banc de maërl le plus important de Bretagne : une algue rouge calcaire qui forme des fonds vivants. Son extraction, qui menaçait son renouvellement, a cessé en 2011. L'archipel est aussi l'un des grands sites d'herbiers de zostères, des plantes marines abîmées par les ancres des bateaux au mouillage.",
        "Sur les îles poussent des plantes rares des dunes : chou marin, panicaut maritime, linaire des sables, bourrache du littoral. Côté oiseaux, l'archipel accueille 137 espèces en dehors de la saison de nidification. En 2003, l'île aux Moutons abritait environ 1 100 couples de sternes caugek, soit 10 à 15 % des nicheurs de France ; on y trouve aussi la sterne pierregarin et le gravelot à collier interrompu.",
        "Une réserve nationale de chasse maritime, une réserve de pêche, un arrêté de protection de biotope sur l'île aux Moutons, la réserve naturelle de Saint-Nicolas et le site Natura 2000 protègent l'ensemble. La principale menace est la fréquentation : piétinement des dunes, déchets, dérangement des oiseaux, plantes invasives comme le baccharis et la griffe de sorcière.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Fouquet a failli acheter les Glénan', text: "En 1658, Nicolas Fouquet, le surintendant des finances de Louis XIV, veut acheter l'archipel à l'abbaye de Rhuys. Les moines font monter les enchères ; un accord est enfin trouvé un 17 août, mais Fouquet est arrêté le 5 septembre. Les îles restent aux moines jusqu'à la Révolution." },
        { title: 'Le suroît de la fermière', text: "En 1732, le navire hollandais Clasparis touche les rochers au sud des Glénan. Le capitaine et deux matelots gagnent les îles à la nage, à bout de forces et entièrement nus. Les pêcheurs s'emparent de tout ce qu'ils trouvent, et il faut l'intervention de la femme du fermier des Glénan pour que les naufragés gardent au moins un suroît. Après une enquête de l'Amirauté, les îliens doivent rembourser." },
        { title: 'Trois cents pilleurs', text: "Le 14 juillet 1751, la Dame Regineau, un navire de Wismar, fait naufrage aux Glénan ; son épave dérive jusqu'à Trégunc. Les officiers de l'Amirauté y trouvent quelque trois cents hommes, femmes et enfants, armés de pots, de brocs et de haches, et cinq chaloupes qui emportent les barriques vers les Glénan." },
        { title: 'Des vaches qui nagent', text: "En 1894, le journaliste Ardouin-Dumazet voit les vaches de Saint-Nicolas gagner chaque matin leur pâturage de Bananec. À marée basse, elles franchissent la langue de sable ; à marée haute, elles se jettent à la nage." },
        { title: 'Une chapelle de planches', text: "Vers 1871, l'abbé Félix du Marhallac'h s'installe sur l'île du Loc'h et bâtit de ses mains une chapelle, Notre-Dame-des-Îles, avec un toit de carton bitumé. Une tempête la détruit en 1883 ; la paroisse est officiellement supprimée en 1892." },
        { title: 'Un vivier pour 35 000 homards', text: "Le vivier de Saint-Nicolas pouvait recevoir 35 000 homards et langoustes, pêchés dans l'archipel ou amenés d'Espagne. Il est resté l'établissement principal de l'île ; un restaurant s'est installé au-dessus." },
        { title: 'Un pardon ressuscité', text: "Tombé en désuétude depuis plus d'un siècle, le pardon des Glénan a été relancé en 1988 par le recteur de Fouesnant. Il a lieu chaque année un dimanche de début septembre sur l'île Saint-Nicolas, en hommage aux marins péris en mer, avec les sauveteurs en mer des stations voisines." },
        { title: 'Une île en forme de coin', text: "L'île Cigogne ne doit pas son nom à l'oiseau. Selon l'historienne Stéphanie Stoll, il viendrait du vieux breton isi gogn, « qui est en coins », c'est-à-dire biscornue." },
        { title: 'Des pins qui ont brûlé', text: "À partir de 1955, on plante chaque année pins, cyprès et tamaris, surtout sur Penfret, pour freiner l'érosion. Presque tous brûlent dans la nuit du 20 au 21 août 1977, et l'idée d'introduire ces arbres étrangers à l'archipel était de toute façon contestée." },
        { title: 'Le menhir qui oscille', text: "Sur l'île aux Moutons se dresse un menhir surnommé le « Recteur des Moutons ». En 1930, le journaliste Jean Courcuff notait sa singularité : il oscille sur sa base dès qu'on lui donne une petite impulsion." },
      ],
    },
  ],
  timeline: [
    { year: 'IVe mill. av. J.-C.', text: 'Dolmen à couloir de Brunec, quand l\'archipel n\'est pas encore une île.' },
    { year: '1313', text: 'Plus ancienne carte connue mentionnant les îles.' },
    { year: '1648', text: 'Des pirates biscayens, retirés aux Glénan, pillent plus de cinquante navires.' },
    { year: '1755', text: 'Début de la construction du fort Cigogne.' },
    { year: '1803', text: 'Découverte du narcisse des Glénan.' },
    { year: '1813', text: 'Une sècherie de poisson s\'installe sur Saint-Nicolas.' },
    { year: '1838', text: 'Allumage du phare de Penfret.' },
    { year: '1883', text: 'La chapelle Notre-Dame-des-Îles, sur le Loc\'h, est détruite par une tempête.' },
    { year: '1899', text: 'Le fort Cigogne est déclassé et confié au laboratoire de Concarneau.' },
    { year: '1947', text: 'Premiers stages de l\'école de voile, sur l\'île du Loc\'h.' },
    { year: '1973', text: 'L\'archipel devient site classé, le 18 octobre.' },
    { year: '1974', text: 'Création de la réserve naturelle de Saint-Nicolas.' },
    { year: '2013', text: 'Le fort Cigogne est classé monument historique.' },
    { year: '2024', text: 'Fin de la restauration du fort Cigogne.' },
  ],
  archives: [
    {
      year: '1918',
      src: `${C}/thumb/6/68/532_Ch%C3%A2teaulin_1_GM.jpg/1280px-532_Ch%C3%A2teaulin_1_GM.jpg`,
      caption: "Un hydravion américain amerrit dans l'archipel des Glénan en 1918.",
      credit: 'Jacques de Thézac, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:532_Ch%C3%A2teaulin_1_GM.jpg',
    },
    {
      year: '1935',
      src: `${C}/thumb/a/a2/Arrondissements_de_Quimper._%2C_Le_Fort_Cigogne_-_Plaque_de_verascope_-_Iles_des_Gl%C3%A9nan_-_20_Ao%C3%BBt._1935_-_btv1b10107907w_%281_of_2%29.jpg/1280px-Arrondissements_de_Quimper._%2C_Le_Fort_Cigogne_-_Plaque_de_verascope_-_Iles_des_Gl%C3%A9nan_-_20_Ao%C3%BBt._1935_-_btv1b10107907w_%281_of_2%29.jpg`,
      caption: 'Le fort Cigogne le 20 août 1935 (plaque de vérascope, BnF).',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Arrondissements_de_Quimper._%2C_Le_Fort_Cigogne_-_Plaque_de_verascope_-_Iles_des_Gl%C3%A9nan_-_20_Ao%C3%BBt._1935_-_btv1b10107907w_%281_of_2%29.jpg',
    },
  ],
  photos: [
    {
      src: LOCAL('archipel-glenan-penfret-unsplash.webp'),
      caption: 'Le phare de Penfret, en noir et blanc.',
      credit: 'Gwendal Bar, Unsplash',
      page: 'https://unsplash.com/photos/-5PJ03INqos',
    },
    {
      src: `${C}/thumb/f/f3/2002_Saint-Nicholas_view_from_%C3%8Ele_de_Bananec_%281%29.jpg/1280px-2002_Saint-Nicholas_view_from_%C3%8Ele_de_Bananec_%281%29.jpg`,
      caption: "L'île Saint-Nicolas et sa plage, vues de l'île de Bananec.",
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2002_Saint-Nicholas_view_from_%C3%8Ele_de_Bananec_%281%29.jpg',
    },
    {
      src: `${C}/thumb/8/84/Bananec_et_Saint-Nicolas_-_img_31875.jpg/1280px-Bananec_et_Saint-Nicolas_-_img_31875.jpg`,
      caption: "La plage de Bananec, face à l'île Saint-Nicolas.",
      credit: 'Pmau, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Bananec_et_Saint-Nicolas_-_img_31875.jpg',
    },
    {
      src: `${C}/thumb/8/81/Narcisse-des-Gl%C3%A9nan-00.jpg/1280px-Narcisse-des-Gl%C3%A9nan-00.jpg`,
      caption: 'Le narcisse des Glénan, en fleur au mois de mars.',
      credit: 'Nol Aders, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Narcisse-des-Gl%C3%A9nan-00.jpg',
    },
    {
      src: `${C}/thumb/d/d6/%C3%8Ele_Saint_Nicolas.jpg/1280px-%C3%8Ele_Saint_Nicolas.jpg`,
      caption: "Sur l'île Saint-Nicolas, le site où pousse le narcisse des Glénan.",
      credit: 'Chaumeny Annie, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Saint_Nicolas.jpg',
    },
    {
      src: `${C}/thumb/9/9a/Fort_Cigogne_Gl%C3%A9nan.jpg/1280px-Fort_Cigogne_Gl%C3%A9nan.jpg`,
      caption: 'Le fort Cigogne, commencé en 1755 et jamais achevé, avec sa tour-amer de 1911.',
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Fort_Cigogne_Gl%C3%A9nan.jpg',
    },
    {
      src: `${C}/thumb/7/74/2022_Fort_Cigogne_%28Gl%C3%A9nan%29_%2810%29.jpg/1280px-2022_Fort_Cigogne_%28Gl%C3%A9nan%29_%2810%29.jpg`,
      caption: "Dans l'enceinte du fort Cigogne.",
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2022_Fort_Cigogne_%28Gl%C3%A9nan%29_%2810%29.jpg',
    },
    {
      src: `${C}/thumb/b/b7/483_%C3%8Ele_Saint-Nicolas.jpg/1280px-483_%C3%8Ele_Saint-Nicolas.jpg`,
      caption: "Les anciens viviers de l'île Saint-Nicolas.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:483_%C3%8Ele_Saint-Nicolas.jpg',
    },
    {
      src: `${C}/thumb/5/53/2022_%C3%8Ele_Saint-Nicolas_%28Gl%C3%A9nan%29_%2813%29.jpg/1280px-2022_%C3%8Ele_Saint-Nicolas_%28Gl%C3%A9nan%29_%2813%29.jpg`,
      caption: "Le platelage qui protège la dune de l'île Saint-Nicolas.",
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2022_%C3%8Ele_Saint-Nicolas_%28Gl%C3%A9nan%29_%2813%29.jpg',
    },
    {
      src: `${C}/thumb/1/15/Enez_Loc%27h_02.jpg/1280px-Enez_Loc%27h_02.jpg`,
      caption: "L'étang de l'île du Loc'h, qui a donné son nom à l'île.",
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Enez_Loc%27h_02.jpg',
    },
    {
      src: `${C}/thumb/f/f0/Ile_de_Penfret_-_base_nautique_des_Gl%C3%A9nans_%289335432921%29.jpg/1280px-Ile_de_Penfret_-_base_nautique_des_Gl%C3%A9nans_%289335432921%29.jpg`,
      caption: "La base de l'école de voile des Glénans sur l'île de Penfret.",
      credit: 'Jean-Jacques Abalain, CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Ile_de_Penfret_-_base_nautique_des_Gl%C3%A9nans_%289335432921%29.jpg',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Tradition',
      title: 'Quand on allait aux Glénan à pied',
      paragraphs: [
        "On raconte que les neuf îlots des Glénan formaient jadis une seule grande île, et que l'archipel tenait au continent. Autrefois, dit-on, on allait à pied de Beg-Meil à l'île aux Moutons, et la pointe de Trévignon touchait l'île Cigogne.",
        "Chaque printemps, une procession sortait de l'église de Loctudy pour gagner l'une des îles en suivant une allée de grands arbres.",
      ],
      truth: "Il y a un fond de vérité : au Néolithique, le niveau de la mer était plus bas, d'environ six mètres en cinq mille ans, et la zone de l'archipel n'était pas insulaire, comme le montrent ses tombes du IVe millénaire avant notre ère. Mais cette époque est bien antérieure à toute procession chrétienne : la procession et l'allée d'arbres relèvent de la légende.",
      teller: "Traditions rapportées par le géographe Élisée Reclus (1885) et le folkloriste Paul Sébillot",
      source: { label: 'Wikipédia : Archipel des Glénan (citations de Reclus et de Sébillot)', url: 'https://fr.wikipedia.org/wiki/Archipel_des_Gl%C3%A9nan' },
    },
    {
      kind: 'Tradition',
      title: 'Le don du roi Gradlon',
      paragraphs: [
        "Selon la tradition, le roi Gradlon, souverain légendaire de la Cornouaille, aurait donné les îles de l'archipel aux moines de Saint-Gildas-de-Rhuys. Les moines faisaient remonter leur propriété à l'an 399.",
      ],
      truth: "Aucune trace de cet acte n'a été conservée. Ce qui est établi, c'est qu'au Moyen Âge l'archipel appartenait bien à l'abbaye de Rhuys, qui se fit confirmer sa possession en 1502-1503 par la duchesse Anne et le roi Louis XII, et le garda jusqu'à la Révolution.",
      teller: 'Tradition de l\'abbaye de Rhuys',
      source: { label: 'Wikipédia : Archipel des Glénan (Moyen Âge)', url: 'https://fr.wikipedia.org/wiki/Archipel_des_Gl%C3%A9nan' },
    },
  ],
  practical: [
    { icon: 'route', title: 'Accès', text: "En bateau uniquement. En saison, des vedettes à passagers rejoignent l'île Saint-Nicolas depuis Bénodet, Concarneau, Loctudy, Fouesnant ou La Forêt-Fouesnant ; renseigne-toi auprès des compagnies pour les jours et les horaires." },
    { icon: 'hike', title: 'Sur Saint-Nicolas', text: "Des platelages et des ganivelles protègent la dune, qui recule à chaque tempête d'hiver. L'enclos de la réserve naturelle, d'environ 1,5 hectare, est fermé au public : le narcisse s'admire depuis la clôture, en fin mars et en avril." },
    { icon: 'warn', title: 'Marées et courants', text: "À marée basse, une langue de sable relie Saint-Nicolas à Bananec : surveille l'heure de la marée montante pour ne pas te faire piéger de l'autre côté." },
    { icon: 'info', title: 'Site fragile', text: "Reste sur les chemins balisés, ne cueille rien, remporte tes déchets et tiens ton chien en laisse : les oiseaux de mer nichent sur les îlots. La pêche à pied y est réglementée et surveillée." },
  ],
  sources: [
    { label: 'Conservatoire du littoral : stratégie d\'intervention 2015-2050, fiche « Archipel des Glénan »', url: 'https://www.conservatoire-du-littoral.fr/include/viewFile.php?idtf=7011&path=cd/7011_354_12_ARCHIPEL-GLENAN.pdf' },
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (archipel de Glénan, 18 octobre 1973)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'DREAL Bretagne : fiche Natura 2000 en mer « Archipel des Glénan » (ZPS FR5310057)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/D10_DO_Fiche_Glenan_cle0f23bd.pdf' },
    { label: 'DREAL Bretagne : avis du CSRPN n° 2014-13-RNN, plan de gestion de la réserve naturelle des Glénan', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/avis_du_csrpn_de_bretagne.pdf' },
    { label: 'POP (Mérimée) : fort Cigogne, sis dans l\'archipel des Glénan (PA29000067)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA29000067' },
    { label: 'Wikipédia : Archipel des Glénan', url: 'https://fr.wikipedia.org/wiki/Archipel_des_Gl%C3%A9nan' },
    { label: 'Wikipédia : Narcisse des Glénan (Narcissus triandrus subsp. capax)', url: 'https://fr.wikipedia.org/wiki/Narcisse_des_Gl%C3%A9nan' },
    { label: 'Wikipédia : Réserve naturelle nationale de Saint-Nicolas des Glénan', url: 'https://fr.wikipedia.org/wiki/R%C3%A9serve_naturelle_nationale_de_Saint-Nicolas_des_Gl%C3%A9nan' },
    { label: 'Wikipédia : Île Saint-Nicolas (Glénan)', url: 'https://fr.wikipedia.org/wiki/%C3%8Ele_Saint-Nicolas_(Gl%C3%A9nan)' },
    { label: 'Wikipédia : Île Cigogne', url: 'https://fr.wikipedia.org/wiki/%C3%8Ele_Cigogne' },
    { label: 'Wikipédia : Fort Cigogne', url: 'https://fr.wikipedia.org/wiki/Fort_Cigogne' },
    { label: 'Wikipédia : Les Glénans (école de voile)', url: 'https://fr.wikipedia.org/wiki/Les_Gl%C3%A9nans' },
  ],
  pois: [
    { name: 'Île Saint-Nicolas et réserve naturelle', coords: [-4.0, 47.72389] },
    { name: 'Fort Cigogne', coords: [-3.99333, 47.71694] },
    { name: 'Phare de Penfret', coords: [-3.95278, 47.72222] },
  ],
};
