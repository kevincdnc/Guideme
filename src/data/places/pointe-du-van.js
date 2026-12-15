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
        "Sa roche, plus friable que celle de la pointe du Raz, résiste moins bien aux assauts de la mer. Résultat : cette pointe n'en a que le nom. Elle s'évase en nombreuses avancées rocheuses, au point qu'on a du mal à en trouver l'extrémité. Quelques rochers monumentaux s'en détachent, dont le fameux rocher de Mary-Morgant, à l'ouest de la chapelle.",
        "Sur la pointe se dresse la chapelle Saint-They, classée monument historique depuis 1914 ; un peu plus bas, en direction de la baie des Trépassés, une fontaine de dévotion du XVIIe siècle est dédiée au même saint.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      title: 'Saint-They, au bord du vide',
      paragraphs: [
        "Entre la baie des Trépassés et la pointe, la chapelle Saint-They, la plus vaste des chapelles de Cléden, surplombe le raz de Sein au bord de la falaise. Elle a été bâtie au XVIIe siècle à la place d'une chapelle plus ancienne qui tombait en ruine. Elle est dédiée à saint They, un saint peu connu qu'une tradition fait disciple de saint Guénolé à l'abbaye de Landévennec (d'autres l'identifient à Adéodat, disciple de saint Clair de Nantes).",
        "Autour, le mur de l'enclos et une croix monumentale tronquée de 1772, avec un saint Jacques d'un côté et une Vierge voilée de l'autre. À l'intérieur, un maître-autel en bois sculpté et un Christ en albâtre, protégé dans une vitrine. Un peu plus loin vers la baie, une fontaine de dévotion du XVIIe siècle.",
        "Un vieux cantique breton résume l'attachement des habitants à ce lieu : « Que demeure longtemps encore debout la petite chapelle au bord de la mer, afin que saint They, depuis sa porte, puisse voir les bateaux passer. » Depuis 1997, la commune et l'association Sant They Ar Van la restaurent pas à pas.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: 'La cloche qui sonne toute seule',
          text: "On prétend que la cloche de la chapelle sonne d'elle-même pour avertir les bateaux d'un danger, et les inviter à se placer sous la protection du saint.", note: 3, theme: 'croyances',
        },
        {
          title: 'Quand Sein et Cléden se donnaient l\'accolade',
          text: "Au grand pardon de juillet, le seul qui subsiste, la procession de l'île de Sein débarquait au Vorlen et retrouvait celle de Cléden le long de la falaise. Les deux croix se donnaient l'accolade, puis tout le monde revenait ensemble à la chapelle. À la nuit tombée, la foule campait autour.", note: 7, theme: 'croyances',
        },
        {
          title: 'Foudroyée en 2013',
          text: "Le 1er octobre 2013, peu avant 13 h 15, la foudre frappe la chapelle. Trois des cinq clochetons du clocher tombent au sol ; ils sont mis à l'abri à l'intérieur en attendant leur restauration.", note: 6, theme: 'drames-mer',
        },
        {
          title: 'Le cargo englouti sur une dune de maërl',
          text: "Le 15 mai 1924, pris dans la brume, le cargo norvégien Trane heurte les rochers près de l'île de Sein. Remorqué par le baliseur Léon-Bourdelles puis par le remorqueur Puissant, il coule à mi-chemin entre la pointe du Van et le phare de Tévennec, sur une grande dune de maërl.", note: 5, theme: 'drames-mer',
        },
        {
          title: 'L\'Arche de la Paix',
          text: "En novembre 1925, le naufrage de l'Arche de la Paix, un bateau de Douarnenez, à la pointe du Van, fait huit victimes et laisse dix orphelins.", note: 5, theme: 'drames-mer',
        },
        {
          title: 'Un décor de cinéma',
          text: "La chapelle Saint-They a servi de décor au film Qui a envie d'être aimé ?, d'Anne Giafferi, sorti en 2011.", note: 6, theme: 'insolite',
        },
        {
          title: "Jusqu'à Ouessant",
          text: "Du haut de ses falaises de plus de 70 mètres, la pointe du Van embrasse la pointe du Raz, la Vieille et Sein, le Menez-Hom, la baie de Douarnenez, le cap de la Chèvre et Pen-Hir. Par temps clair, on devine Saint-Mathieu, l'archipel de Molène, et même Ouessant avec la tour radar du Stiff.", note: 4, theme: 'insolite',
        },
        {
          title: "Moins exposée que le Raz",
          text: "Un peu plus abritée des houles de suroît que sa voisine, la pointe du Van offre un visage plus doux et moins découpé. Elle garde pourtant fièrement l'entrée de la baie de Douarnenez.", note: 3, theme: 'insolite',
        },
        { title: "Une chapelle devenue corps de garde", text: "En 1818, la chapelle servait de corps de garde à la batterie de Saint-They. Rendue à la commune, elle n'avait plus ni toit ni porte ; pour tout mobilier, un lit de camp, un râtelier d'armes, une table et un banc.", note: 8, theme: 'patrimoine' },
        { title: "Reconstruite morceau par morceau", text: "La chapelle actuelle remplace au XVIIe siècle un édifice plus ancien qui tombait en ruine. Les comptes de la fabrique, tenus à partir de 1636, en détaillent le chantier, et des dates se lisent dans la pierre : pignon est en 1612, enclos en 1660, pignon ouest et clocher en 1674, contreforts de la porte ouest en 1685.", note: 6, theme: 'patrimoine' },
        { title: "Deux fontaines et deux croix", text: "Autour de la chapelle coulent deux fontaines de dévotion, Saint-They et Saint-Mathieu. Deux croix veillent : celle de Trouguer dans la lande, et celle de l'enclos, haute de quatre mètres, avec saint Jacques d'un côté et une Vierge voilée de l'autre.", note: 5, theme: 'patrimoine' },
        { title: "Les moulins « kandelou »", text: "Le Cap Sizun comptait de nombreux kandelou, de petits moulins de ferme en bois tournant sur pivot, bâtis par les paysans pour se passer des meuniers. À Cléden, on dénombrait dix-huit moulins à vent en 1950, onze en 2018 ; un kandelou a été reconstruit près du moulin de Trouguer, pour montrer comment ils fonctionnaient.", note: 8, theme: 'vie-autrefois', une: true },
        { title: "La cloche fêlée de 1637", text: "En 1637, une procession vient prier à Saint-They pour que Louis XIII et Anne d'Autriche, mariés depuis vingt-deux ans, aient enfin un héritier. Le sonneur, Cléden Le Moan, carillonne si fort à son arrivée que la cloche se fêle. Aucun chemin ne mène à la chapelle : impossible d'y monter une cloche neuve. Le conseil, réuni chez la débitante Éléna Charles, décide de la fondre sur place. Les comptes de 1638-1639 détaillent tout, des sacs de charbon au métal acheté à Pont-Croix, pour 108 livres. Louis XIV naît l'année suivante, en 1638.", note: 9, theme: 'croyances', une: true },
        { title: "Trop lourde pour son clocher", text: "Au pardon de juillet 1643, la cloche sonne à toute volée deux jours et une nuit, et ébranle tant le clocher qu'il menace de s'effondrer sur les fidèles. Le 13 septembre 1643, la fabrique l'échange contre celle, plus légère, de la chapelle de la Vraie-Croix, qui doit payer 24 livres de différence.", note: 8, theme: 'patrimoine', une: true },
        { title: "Un mur de mottes au bord du vide", text: "Le mur du cimetière de la chapelle domine la mer de 70 mètres. Les processions en faisaient le tour, non sans crainte : la veille des pardons, on bordait la falaise d'une rangée de mottes coupées sur la lande, et la fabrique payait pour cela 30 sous tournois par an.", note: 8, theme: 'croyances' },
        { title: "La fricassée de criste marine", text: "Au grand pardon, qui durait trois jours, on vendait aux pèlerins le Louzaouen-Sant-They, une fricassée de criste marine au sucre, au vinaigre et au miel. La nuit, la foule campait sur la lande face au raz de Sein, à la lueur d'une seule chandelle de suif. Au début du XXe siècle, on trouvait encore sur la lande des liards à l'effigie de Louis XIII perdus par les pèlerins.", note: 7, theme: 'vie-autrefois' },
        { title: "Les matrones de la fontaine", text: "En arrivant au pardon, les pèlerins commençaient par leurs ablutions à la fontaine. Des matrones leur versaient l'eau à pleine écuelle dans les manches et dans le cou, là où ils avaient mal : saint They était invoqué contre les douleurs et les rhumatismes.", note: 8, theme: 'croyances' },
        { title: "Toute la paroisse sur le chantier", text: "Quand une réparation était décidée, chacun s'y mettait : les charrettes allaient chercher les métaux à Pont-Croix, les bateaux d'Audierne déposaient la chaux et les planches au Vorlen, dans la baie des Trépassés, et l'on abattait les chênes pour la charpente.", note: 4, theme: 'vie-autrefois' },
        { title: "Castel-Meur, la cité gauloise brûlée", text: "Sur la même côte de Cléden, l'oppidum de Castel-Meur barre un promontoire au-dessus de la mer. Les fouilles de Paul du Châtellier (1890) y ont compté 95 habitations gauloises détruites par un incendie, et retrouvé une paire de meules encore en place au coin d'une hutte. Le site est classé monument historique depuis 1921.", note: 8, theme: 'patrimoine' },
        { title: "Saint They, alias saint Day", text: "En breton, la chapelle s'appelle Chapel Sant-Tei. Selon l'Office public de la langue bretonne, Tei est une forme très ancienne de Dei : on lit Sancti Tuocci vers 1118-1126, puis Sainctey en 1540. Le saint, présenté comme un disciple de saint Guénolé, est connu en Cornouailles britannique sous le nom de saint Day. Il a aussi donné son nom à la commune de Lothey. Pour distinguer cette chapelle de celles de Poullan et de Plouhinec, on dit parfois Sant Tei ar Raz, « saint They du Raz ».", note: 7, theme: 'langue' },
        { title: "Des centaines de mégalithes", text: "En 1922, Hyacinthe Le Carguet décrit la falaise nord du Cap Sizun comme une suite de dolmens, de Beuzec jusqu'à la pointe du Van, entre la voie romaine et le bord de la falaise. Beaucoup de grosses pierres avaient fini dans les clôtures des champs. Le groupe le plus important était à Kériolet, près de Trouguer, en Cléden : un seul champ d'une quarantaine d'ares en était couvert. La plupart ont été brisés pour récupérer la pierre.", note: 5, theme: 'patrimoine' },
        { title: "« Plus beau que la pointe du Raz »", text: "Au début des années 1920, un lecteur du journal L'Ouest-Éclair écrit que la pointe du Van est « presque inconnue du touriste pour la bonne raison qu'il n'y a ni routes ni hôtels ». Pour lui, « c'est bien plus beau que la pointe du Raz ».", note: 6, theme: 'insolite' },
        { title: "Le port du Vorlen", text: "Au Vorlen, une cale et un débarcadère sont construits en 1892. En 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux. Aujourd'hui, le port abrite des ligneurs du raz de Sein.", note: 5, theme: 'vie-autrefois' },
        { title: "Deux ex-votos de marins", text: "Dans la chapelle Saint-They, un autel latéral porte un voilier en ex-voto. L'autre porte une bouée de sauvetage.", note: 5, theme: 'croyances' },
        { title: "Les calvaires de Saint-They", text: "Près de la chapelle, un calvaire de 1630 porte une croix à statues dos à dos, sortie de l'atelier du sculpteur Roland Doré. Un autre, à croix monolithe, date de 1740.", note: 7, theme: 'patrimoine' },
        { title: "L'Étoile-du-Nord, 1893", text: "En septembre 1893, la chaloupe Étoile-du-Nord, qui revient de la pêche aux homards, fait naufrage au large de Cléden. Trois hommes meurent, un seul survit.", note: 5, theme: 'drames-mer' },
        { title: "7 mai 1946 : le Va toujours chavire devant le Vorlen", text: "Le 7 mai 1946, à cause du mauvais temps, une quinzaine de grands langoustiers s'abritent au Vorlen. Quand le vent fraîchit, certains repartent. Le canot Va toujours, de Jean-Guillaume Urcun, de Kerglaguer, vient de doubler la pointe du Vorlen quand il chavire, à cent mètres de la côte, sans doute surpris par une rafale. Quatre hommes se noient : Jean-Guillaume Urcun, son beau-frère Henri Le Bour, son voisin Yves Hernot et Benoît Velly, de Kervizinic. Seul le chien est sauvé. Il n'y a eu aucun témoin.", note: 8, theme: 'drames-mer' },
        { title: "Une route à la pioche et à la dynamite", text: "En 1955, la route s'arrête au village de Kerludu : au-delà, un simple sentier descend au Vorlen. Pour y amener les voitures des mareyeurs, le marin-paysan Jean Kerloc'h obtient l'accord des propriétaires, qui cèdent leurs terres gratuitement. Pendant deux hivers, les marins du Cap viennent bénévolement avec pelles et pioches. À Toul Fanch, au-dessus d'une grève de galets d'au moins trente mètres, la roche est si dure que la pioche mord à peine : le maire signe des bons de dynamite, qu'il faut aller chercher à Poullan chez le dynamiteur Henri Deuffic. Il faut trois charges pour passer. Au printemps 1956, le port est enfin accessible. Jean Kerloc'h remet la « médaille des crabes » aux 61 marins qui ont aidé, et inscrit leurs noms sur un tableau d'honneur. La première voiture à descendre est celle d'un dentiste d'Audierne, M. Guibourg, qui ne marchait qu'avec deux cannes.", note: 8, theme: 'vie-autrefois' },
        { title: "Augustine, la femme marin de Trouguer", text: "Chez les marins-paysans du Cap, les femmes tenaient la ferme pendant que les hommes étaient en mer. À Trouguer, Augustine faisait exception : elle pêchait tous les jours avec son mari, tonton Pierre Jadé. Jean Kerloc'h, qui l'a connue, pense qu'elle n'était sans doute pas « inscrite maritime ». Quand un casier remontait un homard, elle disait à son mari de le remouiller au même endroit : là où il y en a un, il doit y en avoir un deuxième.", note: 8, theme: 'personnages' },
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
  ],
  pois: [
    { name: 'Chapelle Saint-They', coords: [-4.712046, 48.060158] },
  ],
};
