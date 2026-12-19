// Fiche : Pointe du Van & chapelle Saint-They
import { C } from './media.js';

export default {
  id: 'pointe-du-van',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'histoire'],
  title: 'Pointe du Van & chapelle Saint-They',
  shortTitle: 'Pointe du Van',
  commune: 'Cléden-Cap-Sizun',
  coords: [-4.7149822, 48.064501],
  category: 'Site naturel · Chapelle',
  labels: ['Grand Site de France', 'Chapelle monument historique'],
  protections: [{ type: 'grand-site', detail: 'Pointe du Raz en Cap Sizun · 2004' }, { type: 'mh-classe', detail: "chapelle Saint-They · 1914" }],
  teaser:
    "La pointe du Raz sans la foule : des falaises à pic, la lande à perte de vue et une petite chapelle dont la cloche, dit-on, sonne toute seule pour prévenir les marins. Tu tends l'oreille ?",
  hero: {
    src: `${C}/thumb/1/1a/Aerial_image_of_Pointe_du_Van_%28view_from_the_east%29.jpg/1280px-Aerial_image_of_Pointe_du_Van_%28view_from_the_east%29.jpg`,
    alt: 'La pointe du Van vue du ciel, ses avancées rocheuses et la lande',
    credit: 'Carsten Steger, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XVIIe s.', label: 'construction de la chapelle Saint-They', short: 'la chapelle' },
    { value: '1914', label: 'chapelle classée monument historique', short: 'classement MH' },
    { value: '1924', label: 'le cargo Trane coule au large' },
    { value: '2013', label: 'la foudre abat trois clochetons' },
  ],
  funFact: { title: 'La cloche qui sonne toute seule', text: 'On prétend que la cloche de la chapelle Saint-They sonne d\'elle-même pour avertir les bateaux du danger.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La pointe du Van, Beg ar Vann en breton, est l'extrémité ouest de la commune de Cléden-Cap-Sizun. Elle ferme au nord la baie des Trépassés, que la pointe du Raz ferme au sud. Moins fréquentée que sa voisine, elle est souvent préférée pour son aspect plus naturel, et fait partie du même Grand Site de France.",
        "Sa roche, plus friable que celle de la pointe du Raz, résiste moins bien aux assauts de la mer. Résultat : cette pointe n'en a que le nom. Elle s'évase en nombreuses avancées rocheuses, au point qu'on a du mal à en trouver l'extrémité. Quelques rochers monumentaux s'en détachent, dont le fameux rocher de Mary-Morgant, à l'ouest de la chapelle. Un peu plus abritée que le Raz des houles de suroît, elle garde l'entrée de la baie de Douarnenez.",
        "Du haut de ses falaises de plus de 70 mètres, la vue embrasse la pointe du Raz, la Vieille et l'île de Sein, le Menez-Hom, la baie de Douarnenez, le cap de la Chèvre et Pen-Hir. Par temps clair, on devine Saint-Mathieu, l'archipel de Molène, et même Ouessant avec la tour radar du Stiff.",
      ],
    },
    {
      id: 'chapelle',
      nav: "La chapelle",
      title: "Saint-They, au bord du vide",
      paragraphs: [
        "Entre la baie des Trépassés et la pointe, la chapelle Saint-They, la plus vaste des chapelles de Cléden, surplombe le raz de Sein au bord de la falaise. Elle est classée monument historique depuis 1914. Elle a été bâtie au XVIIe siècle à la place d'une chapelle plus ancienne qui tombait en ruine. Selon la tradition, une chapelle plus ancienne encore se trouvait plus avant vers la mer. Les comptes de la fabrique, tenus à partir de 1636, détaillent le chantier, et des dates se lisent encore dans la pierre : pignon est en 1612, enclos en 1660, pignon ouest et clocher en 1674, contreforts de la porte ouest en 1685. En 1681, les comptes paient aussi les sculpteurs Trévidic, de Goulien, pour un retable placé devant l'image de saint They.",
        "Elle est dédiée à saint They, un saint peu connu qu'une tradition fait disciple de saint Guénolé à l'abbaye de Landévennec (d'autres l'identifient à Adéodat, disciple de saint Clair de Nantes).",
        "Autour, le mur de l'enclos et une croix monumentale tronquée de 1772, haute de quatre mètres, avec un saint Jacques d'un côté et une Vierge voilée de l'autre. Dans la lande veille une autre croix, celle de Trouguer. À l'intérieur, un maître-autel en bois sculpté, un Christ en albâtre protégé dans une vitrine, et deux ex-votos de marins : un voilier sur un autel latéral, une bouée de sauvetage sur l'autre. Un peu plus bas, vers la baie, coulent deux fontaines de dévotion, Saint-They, du XVIIe siècle, et Saint-Mathieu.",
        "Un vieux cantique breton résume l'attachement des habitants à ce lieu : « Que demeure longtemps encore debout la petite chapelle au bord de la mer, afin que saint They, depuis sa porte, puisse voir les bateaux passer. » Depuis 1997, la commune et l'association Sant They Ar Van la restaurent pas à pas. Le 1er octobre 2013, peu avant 13 h 15, la foudre a frappé le clocher et abattu trois de ses cinq clochetons, mis à l'abri dans la chapelle en attendant leur restauration.",
      ],
    },
    {
      id: 'pardon',
      nav: "Le pardon",
      title: "Le pardon au bord de la falaise",
      paragraphs: [
        "Au XVIIe siècle, Saint-They avait quatre pardons par an : après la Saint-Roch, avant la Saint-Mathieu, le deuxième dimanche de mai, et le grand pardon, le premier dimanche de juillet. Au grand pardon de juillet, le seul qui subsiste, la procession de l'île de Sein débarquait au Vorlen et retrouvait celle de Cléden le long de la falaise. Les deux croix se donnaient l'accolade, puis tout le monde revenait ensemble à la chapelle. À la nuit tombée, la foule campait autour.",
        "Le mur du cimetière de la chapelle domine la mer de 70 mètres. Les processions en faisaient le tour, non sans crainte : la veille des pardons, on bordait la falaise d'une rangée de mottes coupées sur la lande, et la fabrique payait pour cela 30 sous tournois par an.",
        "Les comptes de la fabrique donnent une idée de l'affluence. De 1636 à 1646, la quête du grand pardon rapporte en moyenne 39 livres 10 sous, soit 9 480 deniers. Les pèlerins venaient de tout le Cap, mais aussi de Pont-l'Abbé et de Quimper. Pendant la peste de 1639-1641, les offrandes et les quêtes de blé ont presque doublé.",
      ],
    },
    {
      id: 'vorlen',
      nav: "Le Vorlen",
      title: "Le Vorlen, le port des marins-paysans",
      paragraphs: [
        "Sous la pointe, côté baie des Trépassés, se cache le petit port du Vorlen. Au XVIIe siècle déjà, les bateaux d'Audierne y débarquaient la chaux et les planches pour les travaux de la chapelle Saint-They. Une cale et un débarcadère y sont construits en 1892 ; en 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux. Les marins-paysans de Cléden, qui partageaient leur vie entre la ferme et la pêche, y hissaient leurs canots, et les grands langoustiers venaient s'y abriter par mauvais temps.",
        "En 1955, aucune route n'y descend encore : elle s'arrête au village de Kerludu. Le marin-paysan Jean Kerloc'h obtient l'accord des propriétaires, qui cèdent leurs terres gratuitement, et pendant deux hivers les marins du Cap ouvrent la route à la pelle et à la pioche, puis à la dynamite pour franchir la roche de Toul Fanch. Au printemps 1956, le port est enfin accessible, et 61 marins reçoivent la « médaille des crabes ». Aujourd'hui, le port abrite des ligneurs du raz de Sein.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "La cloche fêlée de 1637", text: "En 1637, une procession vient prier à Saint-They pour que Louis XIII et Anne d'Autriche, mariés depuis vingt-deux ans, aient enfin un héritier. Le sonneur, Cléden Le Moan, carillonne si fort à son arrivée que la cloche se fêle. Aucun chemin ne mène à la chapelle : impossible d'y monter une cloche neuve. Le conseil, réuni chez la débitante Éléna Charles, décide de la fondre sur place. Les comptes de 1638-1639 détaillent tout, des sacs de charbon au métal acheté à Pont-Croix, pour 108 livres. Louis XIV naît l'année suivante, en 1638.", note: 9, theme: 'croyances', une: true },
        { title: "Trop lourde pour son clocher", text: "Au pardon de juillet 1643, la cloche sonne à toute volée deux jours et une nuit, et ébranle tant le clocher qu'il menace de s'effondrer sur les fidèles. Le 13 septembre 1643, la fabrique l'échange contre celle, plus légère, de la chapelle de la Vraie-Croix, qui doit payer 24 livres de différence.", note: 8, theme: 'patrimoine', une: true },
        { title: "Les moulins « kandelou »", text: "Le Cap Sizun comptait de nombreux kandelou, de petits moulins de ferme en bois tournant sur pivot, bâtis par les paysans pour se passer des meuniers. À Cléden, on dénombrait dix-huit moulins à vent en 1950, onze en 2018 ; un kandelou a été reconstruit près du moulin de Trouguer, pour montrer comment ils fonctionnaient.", note: 8, theme: 'vie-autrefois', une: true },
        { title: "Une chapelle devenue corps de garde", text: "En 1818, la chapelle servait de corps de garde à la batterie de Saint-They. Rendue à la commune, elle n'avait plus ni toit ni porte ; pour tout mobilier, un lit de camp, un râtelier d'armes, une table et un banc.", note: 8, theme: 'patrimoine' },
        { title: "Les matrones de la fontaine", text: "En arrivant au pardon, les pèlerins commençaient par leurs ablutions à la fontaine. Des matrones leur versaient l'eau à pleine écuelle dans les manches et dans le cou, là où ils avaient mal : saint They était invoqué contre les douleurs et les rhumatismes.", note: 7, theme: 'croyances' },
        { title: "Castel-Meur, la cité gauloise brûlée", text: "Sur la même côte de Cléden, l'oppidum de Castel-Meur barre un promontoire au-dessus de la mer. Les fouilles de Paul du Châtellier (1890) y ont compté 95 habitations gauloises détruites par un incendie, et retrouvé une paire de meules encore en place au coin d'une hutte. Le site est classé monument historique depuis 1921.", note: 7, theme: 'patrimoine' },
        { title: "7 mai 1946 : le Va toujours chavire devant le Vorlen", text: "Le 7 mai 1946, à cause du mauvais temps, une quinzaine de grands langoustiers s'abritent au Vorlen. Quand le vent fraîchit, certains repartent. Le canot Va toujours, de Jean-Guillaume Urcun, de Kerglaguer, vient de doubler la pointe du Vorlen quand il chavire, à cent mètres de la côte, sans doute surpris par une rafale. Quatre hommes se noient : Jean-Guillaume Urcun, son beau-frère Henri Le Bour, son voisin Yves Hernot et Benoît Velly, de Kervizinic. Seul le chien est sauvé. Il n'y a eu aucun témoin.", note: 7, theme: 'drames-mer' },
        { title: "Augustine, la femme marin de Trouguer", text: "Chez les marins-paysans du Cap, les femmes tenaient la ferme pendant que les hommes étaient en mer. À Trouguer, Augustine faisait exception : elle pêchait tous les jours avec son mari, tonton Pierre Jadé. Jean Kerloc'h, qui l'a connue, pense qu'elle n'était sans doute pas « inscrite maritime ». Quand un casier remontait un homard, elle disait à son mari de le remouiller au même endroit : là où il y en a un, il doit y en avoir un deuxième.", note: 7, theme: 'personnages' },
        { title: "La fricassée de criste marine", text: "Au grand pardon, qui durait trois jours, on vendait aux pèlerins le Louzaouen-Sant-They, une fricassée de criste marine au sucre, au vinaigre et au miel. La nuit, la foule campait sur la lande face au raz de Sein, à la lueur d'une seule chandelle de suif. Au début du XXe siècle, on trouvait encore sur la lande des liards à l'effigie de Louis XIII perdus par les pèlerins.", note: 7, theme: 'vie-autrefois' },
        { title: "Saint They, alias saint Day", text: "En breton, la chapelle s'appelle Chapel Sant-Tei. Selon l'Office public de la langue bretonne, Tei est une forme très ancienne de Dei : on lit Sancti Tuocci vers 1118-1126, puis Sainctey en 1540. Le saint, présenté comme un disciple de saint Guénolé, est connu en Cornouailles britannique sous le nom de saint Day. Il a aussi donné son nom à la commune de Lothey. Pour distinguer cette chapelle de celles de Poullan et de Plouhinec, on dit parfois Sant Tei ar Raz, « saint They du Raz ».", note: 6, theme: 'langue' },
        { title: "« Plus beau que la pointe du Raz »", text: "Au début des années 1920, un lecteur du journal L'Ouest-Éclair écrit que la pointe du Van est « presque inconnue du touriste pour la bonne raison qu'il n'y a ni routes ni hôtels ». Pour lui, « c'est bien plus beau que la pointe du Raz ».", note: 6, theme: 'insolite' },
        { title: "Un plat de Delft parti dans une salle à manger", text: "En 1680, la fabrique de Saint-They achète un plat pour recevoir les offrandes : une faïence de Delft d'environ 38 centimètres de diamètre, avec un lièvre au centre. En 1903, Hyacinthe Le Carguet note qu'il a « disparu récemment pour aller faire le plus bel ornement d'une bourgeoise salle à manger ».", note: 7, theme: 'patrimoine' },
        { title: "Des ruines romaines changées en route", text: "Au point le plus haut du plateau qui domine la baie des Trépassés, à Trouguer, se dressaient des ruines gallo-romaines qui ont longtemps servi de repère aux marins. À la fin du XVIe siècle, elles avaient encore trois toises de haut, près de six mètres. Le chanoine Jean Moreau, qui les décrit vers 1586, y voit une grande enceinte carrée « en forme d'un grand cloître », bâtie de petits cailloux pris dans le ciment. Les laboureurs trouvaient autour des « auges de pierre », certaines fermées d'une dalle. Vers 1576, le procureur du roi à Quimper, Jacques Mocam, interdit aux habitants de continuer à les démolir. Vers 1860, un agent voyer en fit du macadam pour les routes.", note: 7, theme: 'patrimoine' },
        { title: "Les calvaires de Saint-They", text: "Près de la chapelle, un calvaire de 1630 porte une croix à statues dos à dos, sortie de l'atelier du sculpteur Roland Doré. Un autre, à croix monolithe, date de 1740.", note: 6, theme: 'patrimoine' },
        { title: "Les maquettes des marins", text: "Autrefois, quand un marin partait en mer, sa famille apportait à Saint-They la maquette de son bateau, pour le mettre sous la protection du saint. S'il ne revenait pas, la maquette restait dans la chapelle. L'ex-voto que l'on voit aujourd'hui sur l'autel, un trois-mâts barque en bois peint du début du XXe siècle, a été si souvent restauré qu'il a fini par ressembler au Pourquoi-Pas ?, le navire du commandant Charcot naufragé en 1936.", note: 7, theme: 'croyances' },
      ],
    },
  ],
  timeline: [
    { year: 'XVIIe', text: 'Construction de la chapelle Saint-They et de sa fontaine de dévotion.' },
    { year: '1914', text: 'La chapelle est classée monument historique.' },
    { year: '1924', text: 'Naufrage du cargo norvégien Trane au large de la pointe.' },
    { year: '1925', text: 'Naufrage de l\'Arche de la Paix : huit victimes.' },
    { year: '2013', text: 'La foudre abat trois clochetons.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/7/7c/Chapelle_Saint_They.jpg/1280px-Chapelle_Saint_They.jpg`,
      caption: 'La chapelle Saint-They au bord de la falaise, face au raz de Sein.',
      credit: 'Berrucomons, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_Saint_They.jpg',
    },
    {
      src: `${C}/thumb/9/9f/248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg/1280px-248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg`,
      caption: 'La chapelle et son enclos.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg',
    },
    {
      src: `${C}/thumb/2/29/251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg/1280px-251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg`,
      caption: "À l'intérieur, une bouée de sauvetage offerte en ex-voto sur un autel latéral.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg',
    },
    {
      src: `${C}/thumb/3/33/BiacheB_PointeVan_DSC7989_DSC7992.jpg/1280px-BiacheB_PointeVan_DSC7989_DSC7992.jpg`,
      caption: 'Le bout de la pointe du Van : une pointe sans vraie pointe.',
      credit: 'BiacheB, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:BiacheB_PointeVan_DSC7989_DSC7992.jpg',
    },
    {
      src: `${C}/thumb/f/fc/PaysBigoud-Pointe-du-Van.jpg/1280px-PaysBigoud-Pointe-du-Van.jpg`,
      caption: 'La pointe du Van, la baie des Trépassés et la chapelle Saint-They.',
      credit: 'Rundvald, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:PaysBigoud-Pointe-du-Van.jpg',
    },
  ],
  videos: [],
  // tags « En bref » de la section Y aller (toilettes : voir la source dans sources)
  visit: { tags: [{ label: 'Toilettes', tone: 'free' }] },
  practical: [
    { icon: 'hike', title: 'À pied', text: 'Le GR34 relie la chapelle Saint-They à la baie des Trépassés et, au-delà, à la pointe du Raz.' },
    { icon: 'users', title: 'Visite guidée', text: 'Balade nature de 3 h (5 km) au départ du parking de la pointe, d\'avril à octobre le mardi à 9 h, avec la Maison de site de la pointe du Raz ; réservation sur place ou à l\'office de tourisme.' },
    { icon: 'warn', title: 'Sécurité', text: 'Falaises friables : restez sur les sentiers et à distance du bord.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: 'La sirène de Mary-Morgant',
      paragraphs: [
        "Sous la chapelle Saint-They, à l'extrême pointe du Van, un rocher noirâtre de trente mètres porte un nom de fée : Mary-Morgant. Couronné d'armérias séchées, ceinturé d'algues et d'anatifes, il passe pour la demeure des sirènes du Cap Sizun.",
        "On raconte qu'une sirène est venue s'ébattre plusieurs jours dans la baie des Trépassés. Du haut des falaises de Kerbuskulien, on la voyait paraître, disparaître, s'approcher des rochers sans jamais quitter la mer. Elle avait le visage d'une belle jeune fille et une longue chevelure blonde qui la gênait pour nager : alors elle sortait de l'eau ses bras terminés par des nageoires pour la remettre en ordre.",
        "De temps en temps, elle poussait un sifflement plutôt qu'un chant, d'une voix douce. Au bout de deux jours, elle s'en alla vers la Basse-Jaune, en longeant les rochers de la pointe de Brézellec jusqu'à celle du Van.",
      ],
      quote: { text: 'Eur pennad bras bleo melen', lang: 'br', translation: 'Sa longue chevelure blonde, selon le pêcheur qui l’a vue.' },
      truth: "Pour Le Carguet, la « sirène » était une bouée à signal de brume qui avait rompu sa chaîne deux ans plus tôt et dérivait dans le raz de Sein. La conque du signal, qui sonnait par intervalles, faisait sa voix ; les algues accrochées à l'épave, sa chevelure. Son interlocuteur ne fut pas convaincu : « Lui et beaucoup d'autres croiront encore longtemps, dans le Cap, à l'apparition de la Sirène. »",
      teller: "Recueillie par Hyacinthe Le Carguet auprès d'un habitant de Cléden-Cap-Sizun, 1888",
      source: { label: 'Bulletin de la Société archéologique du Finistère, 1888, p. 81-82', url: 'https://documents.cap-sizun.com/121-la-legende-de-la-sirene-du-cap-sizun.html' },
    },
    {
      "kind": "Légende",
      "title": "La cloche qui sauva la flotte du roi",
      "paragraphs": [
        "Un vieux chant, dont les paroles sont oubliées mais dont on récitait encore le sens au début du XXe siècle, raconte les miracles de la cloche de Saint-They : elle sonnait d'elle-même pour prévenir les barques en danger de venir se mettre sous la protection du saint.",
        "Un jour, la flotte du roi de France était poursuivie par une flotte ennemie. La cloche se mit à tinter. L'amiral entendit l'appel et mena ses navires dans la baie des Trépassés, au pied de la falaise de la chapelle. L'ennemi voulut le suivre, mais un courant contraire prit ses vaisseaux et les entraîna dans le raz de Sein : plusieurs se brisèrent sur les rochers, les autres furent dispersés au large.",
        "Aujourd'hui encore, dit-on, si l'on entend une cloche tinter dans la baie des Trépassés, ce n'est pas le glas des morts : c'est la cloche de saint They qui appelle les marins."
      ],
      "teller": "Sens d'une ancienne gwerz, rapporté par Hyacinthe Le Carguet (1905)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1905, p. 169-182",
        "url": "https://documents.cap-sizun.com/140-les-chapelles-du-cap-sizun-suite-la-cloche-de-monsieur-sainct-they.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Saint They et saint Trémeur, les frères sans tête",
      "paragraphs": [
        "La légende orale fait de saint They le frère de saint Trémeur, tous deux fils de Trifine et du cruel Comorre. Un jour de chasse, leur père les rencontre, apprend qu'ils sont les fils de Trifine et leur tranche la tête.",
        "Les deux saints prennent leur tête dans leurs bras et montent dans une barque. Pour avoir les mains libres et hisser la voile, saint They remet sa tête sur son cou : elle s'y recolle aussitôt, comme si de rien n'était. Saint Trémeur veut l'imiter, mais le vent fraîchit et fait pencher sa tête de tous côtés. Tremblant, il la garde sur ses genoux pendant tout le voyage. C'est ainsi que le montre sa statue.",
        "Saint They mène la barque jusqu'au Cap Sizun, dans une anse appelée depuis Pors-ar-Sent, « le port des saints ». Devenu ermite au bord de la baie des Trépassés, il prêchait du haut des falaises aux pêcheurs du raz. Mais ceux de Bréhat pensaient plus à leurs lignes qu'à ses sermons, et il s'en plaignait."
      ],
      "quote": {
        "text": "Me wel bagoù Breadig o pesketa er Raz, hag, ouzh va gwelet amañ, na reont ket kalz a gaz !",
        "lang": "br",
        "translation": "« Je vois les bateaux de Bréhat pêcher dans le raz de Sein, et de me voir ici ils ne font pas grand cas ! »"
      },
      "truth": "Le Carguet rappelle qu'« on ne sait rien de la vie de saint They ». Son nom change même d'orthographe d'une année à l'autre dans les comptes : Dei, Ey, Tey, Dey, puis They à partir de 1684. Un autre couplet le fait naître à Bordeaux.",
      "teller": "Légende orale et distiques d'un cantique oublié, recueillis par Hyacinthe Le Carguet (1903)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1903, p. 200-211",
        "url": "https://documents.cap-sizun.com/138-les-chapelles-du-cap-sizun-suite-la-chapelle-de-saint-they-du-raz-de-sein.html"
      }
    },
    {
      "kind": "Tradition",
      "title": "La toilette du saint",
      "paragraphs": [
        "La semaine avant le pardon, toutes les femmes des villages voisins s'occupaient de la toilette du saint. Depuis l'année précédente, une moisissure verte avait couvert sa robe, les araignées avaient tissé leurs toiles entre ses bras, les hiboux nichés dans la charpente avaient sali son visage.",
        "On descendait la statue de son socle et on la portait sur la lande, près de la fontaine. On la plongeait dans l'eau, on la frottait, on la lavait en priant, puis on la séchait au soleil avant de la ramener en procession.",
        "Venait la parure : les jeunes filles donnaient leur coiffe blanche, posée sur la mitre du saint, les mariées leur ruban de noces, enroulé autour de son corps. On lui pendait un miroir au cou. Et la veuve, qui n'avait plus que ses habits de deuil, apportait l'image pieuse devant laquelle elle priait matin et soir, pour lui en faire un tablier."
      ],
      "truth": "Le Carguet défend cet usage contre l'accusation de superstition : le sacrifice de ce qu'on a de plus beau, écrit-il, « sanctifie » le geste. Il l'a aussi observé à Saint-They-des-Roseaux, à Saint-Jean-Trolimon.",
      "teller": "Hyacinthe Le Carguet (1903)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1903, p. 200-211",
        "url": "https://documents.cap-sizun.com/138-les-chapelles-du-cap-sizun-suite-la-chapelle-de-saint-they-du-raz-de-sein.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Men gouiek, la pierre qui sait",
      "paragraphs": [
        "À Kériolet, près de Trouguer, se dressait autrefois un grand menhir. On racontait que les premiers Bretons venus d'outre-Manche, arrivés dans le Cap Sizun et à Saint-They, s'étaient arrêtés devant ces pierres sans comprendre qui les avait dressées.",
        "Après une longue discussion devant le plus haut menhir, l'un d'eux se serait écrié : « Cette pierre seule la sait ! », sous-entendu son histoire. Le menhir y aurait gagné son nom, men gouiek, « la pierre qui sait »."
      ],
      "truth": "C'est l'explication du nom proposée par Hyacinthe Le Carguet, pas un fait établi. Il précise que le menhir était déjà détruit en 1922.",
      "teller": "Hyacinthe Le Carguet (1922)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1922, p. 99-104",
        "url": "https://documents.cap-sizun.com/161-le-cap-sizun-a-l-epoque-neolithique.html"
      }
    },
    {
      "kind": "Tradition",
      "title": "La Fontenelle et la croix d'or",
      "paragraphs": [
        "Selon la tradition, le brigand ligueur La Fontenelle aurait eu un de ses repaires au Castel-Meur, pendant les guerres de la Ligue.",
        "De là, il aurait fait des incursions dans les environs et volé la croix d'or de l'église de Cléden."
      ],
      "truth": "C'est une tradition rapportée par Daniel Bernard en 1910. Aucun document ne prouve la présence de La Fontenelle au Castel-Meur.",
      "teller": "Tradition rapportée par Daniel Bernard (1910)",
      "source": {
        "label": "Wikipédia : Cléden-Cap-Sizun",
        "url": "https://fr.wikipedia.org/wiki/Cl%C3%A9den-Cap-Sizun"
      }
    },
  ],
  sources: [
    { label: "Le Patrimoine des communes du Finistère, Flohic Éditions, 1998, canton de Pont-Croix, p. 1144 (ex-voto de la chapelle Saint-They)" },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 91-93 (citant le chanoine Jean Moreau)", url: "https://archive.org/details/bub_gb_8k4bAAAAYAAJ" },
    { label: "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 11, 22-24, 73" },
    { label: "Ministère de la Culture, POP : chapelle de Saint-They (PA00089868)", url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089868' },
    { label: "Inventaire général du patrimoine culturel, Région Bretagne : oppidum du Castel-Meur (IA00006153)", url: 'https://documents.cap-sizun.com/189-l-oppidum-du-castel-meur-en-cleden-cap-sizun-dossier-d-inventaire.html' },
    { label: "H. Le Carguet : Meules et molettes préhistoriques, gauloises et romaines trouvées dans le Cap-Sizun, Bulletin de la Société archéologique du Finistère (1893)", url: 'https://documents.cap-sizun.com/128-meules-et-molettes-prehistoriques-gauloises-et-romaines-trouvees-dans-le-cap-sizun.html' },
    { label: "H. Le Carguet : La légende de la sirène du Cap-Sizun, Bulletin de la Société archéologique du Finistère (1888)", url: 'https://documents.cap-sizun.com/121-la-legende-de-la-sirene-du-cap-sizun.html' },
    { label: 'Département du Finistère : dépliant Pointe du Raz 2026 (visites guidées)', url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2026-05-21-TCF_FlyerPointeDuRaz-pour-web_FRGB.pdf' },
    { label: 'Wikipédia : Pointe du Van', url: 'https://fr.wikipedia.org/wiki/Pointe_du_Van' },
    { label: 'Wikipédia : Chapelle Saint-They', url: 'https://fr.wikipedia.org/wiki/Chapelle_Saint-They' },
    { label: "Cap Sizun Tourisme : la pointe du Van", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/coups-de-coeur/pointe-du-van" },
    { label: "Inventaire du patrimoine (POP) : chapelle Saint-They", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006147" },
    { label: "Inventaire du patrimoine (POP) : les moulins de Cléden-Cap-Sizun", url: "https://pop.culture.gouv.fr/notice/merimee/IA00005987" },
    { label: "Office public de la langue bretonne : les noms de lieux de Cléden-Cap-Sizun, Kledenn-ar-C'hab (2009)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3422&path=d9%2F3422_955_Anviou-lec-h-Kledenn-ar-C-hab.pdf" },
    { label: "H. Le Carguet : Le Cap Sizun à l'époque néolithique, Bulletin de la Société archéologique du Finistère (1922)", url: "https://documents.cap-sizun.com/161-le-cap-sizun-a-l-epoque-neolithique.html" },
    { label: "Wikipédia : Cléden-Cap-Sizun", url: "https://fr.wikipedia.org/wiki/Cl%C3%A9den-Cap-Sizun" },
    { label: "Hyacinthe Le Carguet, « Les chapelles du Cap-Sizun (suite). La chapelle de Saint-They du Raz-de-Sein », Bulletin de la Société archéologique du Finistère, 1903, p. 200-211", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1903.html' },
    { label: "Hyacinthe Le Carguet, « Les chapelles du Cap-Sizun. La cloche de Monsieur Sainct They », Bulletin de la Société archéologique du Finistère, 1905, p. 169-183", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1905.html' },
    { label: "Hyacinthe Le Carguet, « La ville d'Is », Bulletin de la Société archéologique du Finistère, 1920, p. 3-25", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1920.html' },
    { label: 'Département du Finistère / Tout commence en Finistère, carte de l\'Espace naturel de la Pointe du Raz (2025), encart Pointe du Van ; des avis campercontact et park4night disent qu\'elles ne sont ouvertes qu\'en été (non confirmé officiellement) (toilettes)', url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2025-06-20-TCF-PdR-bloc-carte-web_compressed.pdf' },
  ],
  pois: [
    { name: 'Chapelle Saint-They', coords: [-4.712046, 48.060158] },
  ],
};
