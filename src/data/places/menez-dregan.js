// Fiche : Menez Dregan et les mégalithes de Plouhinec
import { C } from './media.js';

export default {
  id: 'menez-dregan',
  available: true,
  icon: 'fire',
  tags: ['prehistoire', 'histoire', 'legende'],
  title: 'Menez Dregan, l\'un des plus vieux feux du monde',
  shortTitle: 'Menez Dregan',
  commune: 'Plouhinec',
  coords: [-4.475298, 47.986317],
  category: 'Site préhistorique',
  labels: ['Paléolithique inférieur', 'Dolmens classés'],
  protections: [{ type: 'mh-classe', detail: "nécropole du Souc'h · 1979" }],
  teaser:
    "Assieds-toi au bord de cette grotte effondrée : il y a près d'un demi-million d'années, des humains y entretenaient déjà un feu, sur une tache de cendres grande comme un barbecue. Approche, l'une des plus vieilles flammes du monde t'attend.",
  hero: {
    src: `${C}/thumb/0/04/463_Menez_Dregan.jpg/1280px-463_Menez_Dregan.jpg`,
    alt: 'Fouilles en cours dans la grotte effondrée de Menez Dregan, en 2015',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '465 000 ans', label: 'âge de la couche la plus ancienne', short: 'âge des foyers' },
    { value: '1985', label: 'découverte du site', short: 'découverte' },
    { value: '150 000', label: 'objets inventoriés' },
    { value: '5', label: 'sites au monde aux foyers aussi anciens' },
  ],
  records: [
    { medal: 'or', scope: 'Monde', title: 'Parmi les plus anciennes traces de feu maîtrisé au monde', text: 'Des indices de combustion vieux d\'environ 465 000 ans.' },
    { medal: 'argent', scope: 'Monde', title: 'L\'un des 5 sites au monde aux foyers aussi anciens', text: 'Avec Terra Amata, Bilzingsleben, Vértesszőlős et Zhoukoudian.' },
  ],
  funFact: { title: 'De l\'ADN dans des os de 400 000 ans', text: 'Trop abîmés pour être identifiés à l\'œil, les os ont parlé grâce à l\'ADN : chevaux, rhinocéros, cerfs et bovins.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Sur la côte de Plouhinec, près d'Audierne, Menez Dregan est une ancienne grotte marine dont le plafond s'est effondré par étapes. Ces effondrements successifs ont protégé du ressac les traces laissées par des groupes humains du Paléolithique inférieur, entre environ 500 000 et 200 000 ans avant nous.",
        "À l'époque, la mer était à cinq ou dix kilomètres : une grande partie de la baie d'Audierne était émergée et formait une plaine où vivaient de grands herbivores. Les hommes s'abritaient dans la grotte, y taillaient leurs outils et, surtout, y faisaient du feu.",
        "Découvert en 1985 par Bernard Hallégouët, le site a été fouillé chaque été de 1991 à 2020. En dehors des fouilles, une carapace de plaques métalliques le protégeait de l'érosion et des pilleurs. Un centre d'interprétation a ouvert en 2012 dans une maison restaurée tout près.",
        "Après 32 ans de recherches, la dernière campagne de fouilles a eu lieu à l'été 2020 : les archéologues ont atteint la couche la plus ancienne, datée de 465 000 ans. Plus de 150 000 objets, pollens, charbons, os et outils, ont été inventoriés et étudiés au laboratoire d'archéologie de Rennes.",
      ],
    },
    {
      id: 'feu',
      nav: 'Le feu',
      title: 'Le feu des ancêtres',
      paragraphs: [
        "Ce qui rend Menez Dregan célèbre, ce sont ses foyers. Dans une couche, huit pierres disposées en cercle entourent du charbon de bois et des silex rougis par le feu. Dans une autre, six galets de quartz forment un arc autour d'une concentration de charbon. Des mesures magnétiques montrent qu'il s'agit d'un vrai foyer, où le feu était entretenu et contenu au même endroit. Il a été daté d'environ 370 000 à 400 000 ans.",
        "Plus bas encore, les couches les plus profondes, datées d'environ 465 000 ans, ont livré des indices de combustion qui pourraient être parmi les plus anciennes traces de feu maîtrisé par l'homme. Seuls quatre autres sites au monde ont des foyers aussi anciens : Terra Amata à Nice, Bilzingsleben en Allemagne, Vértesszőlős en Hongrie et Zhoukoudian en Chine.",
        "Les occupants taillaient sur place le silex et des galets de grès : éclats, racloirs, galets aménagés et quelques bifaces. Cet outillage appartient à un faciès régional propre au littoral sud de l'Armorique, baptisé Colombanien.",
      ],
    },
    {
      id: 'megalithes',
      nav: 'Mégalithes',
      title: 'Un sentier à travers la préhistoire',
      paragraphs: [
        "Menez Dregan n'est pas seul. Un sentier de découverte, le long du sentier côtier, le relie à deux autres sites bien plus récents, du Néolithique. À la pointe du Souc'h, une nécropole de sept dolmens, classée monument historique en 1979, a donné son nom à un type de poterie, le vase du Souc'h. Les dalles des dolmens sont de gros galets ramassés sur l'estran ; certains percuteurs retrouvés sur place pèsent jusqu'à 50 kilos.",
        "Plus à l'est, à Pors Poulhan, l'allée couverte de Menez Korriged aligne seize piliers sur deux rangs, qui portent des dalles de couverture.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un « barbecue » de 465 000 ans', text: "Le plus vieux foyer de Menez Dregan est une tache brûlée d'environ 60 centimètres de diamètre : une couche noircie de charbons et de cendres, posée sur des sédiments rougis par la chaleur. « Comme après un barbecue en plein air », résume l'archéologue Ramiro March, qui étudie les premiers feux de l'humanité au laboratoire rennais CReAAH.", note: 8, theme: 'patrimoine', une: true },
        {
          title: 'De l\'ADN dans des os de 400 000 ans',
          text: "En Bretagne, les sols acides dissolvent presque toujours les os. Ici, des conditions chimiques exceptionnelles en ont conservé quelques-uns. Trop abîmés pour être identifiés à l'œil, ils ont parlé grâce à l'ADN : on y a reconnu des animaux de la famille des chevaux et des rhinocéros, et d'autres de celle des cerfs et des bovins.", note: 3, theme: 'patrimoine',
        },
        {
          title: 'Fouiller avec l\'eau de mer',
          text: "Pendant les fouilles, chaque objet était positionné au tachéomètre, et tous les sédiments étaient tamisés à l'eau de mer pour ne perdre aucun minuscule éclat de taille.", note: 5, theme: 'patrimoine',
        },
        {
          title: 'Un dolmen dynamité, puis reconstruit',
          text: "L'allée couverte de Menez Korriged, à Pors Poulhan, a été dynamitée par l'armée allemande pendant la Seconde Guerre mondiale. Elle a été restaurée en s'aidant de plans anciens, dont une lithographie du XIXe siècle. On y a aussi remployé plusieurs énormes dalles d'un autre monument, l'allée couverte de Men-Meur, au Guilvinec, longue de quatorze mètres et démontée vers 1960 : elles se reconnaissent à leur grain, différent du granit du Cap Sizun.", note: 8, theme: 'guerres',
        },
        {
          title: 'La guérite des garde-côtes',
          text: "À la pointe du Souc'h, un petit corps de garde construit en 1747 permettait aux garde-côtes de surveiller les pirates et les navires anglais. Passé aux douanes en 1815 puis abandonné, il a été restauré en 1997 et 1998.", note: 7, theme: 'patrimoine',
        },
        {
          title: 'Sauvés par des pêcheurs',
          text: "Le 20 mars 1944, un bombardier abattu tombe au large de Plouhinec. Ses aviateurs sont sauvés par l'équipage du bateau de pêche L'Avant-Garde, parti de Pors Poulhan à leur secours.", note: 6, theme: 'guerres',
        },
        {
          title: "Des hyènes pour colocataires",
          text: "Un kyste fossilisé de parasite intestinal, Toxocara canis, a été retrouvé dans la grotte. Il prouve que des hyènes fréquentaient le site occupé par les humains, il y a environ 400 000 ans.", note: 7, theme: 'patrimoine',
        },
        {
          title: "Une dent d'éléphant au cœur du foyer",
          text: "Dans la couche 5, les archéologues ont dégagé de petites dalles disposées en cercle, avec en leur centre un fragment de dent d'éléphant. Les mesures physiques confirment qu'il s'agit d'un ancien foyer, vidé par ses occupants.", note: 7, theme: 'patrimoine',
        },
        {
          title: "La mer à dix kilomètres",
          text: "Quand les premiers occupants s'installent, le rivage est à une dizaine de kilomètres, sur une plaine aujourd'hui sous 40 mètres d'eau. Depuis leur abri, ces pré-Néandertaliens dominaient une steppe où ils chassaient éléphants, équidés et bovidés.", note: 3, theme: 'patrimoine',
        },
        {
          title: "80 000 ans entre deux visites",
          text: "Les fouilles ont livré plus de 150 000 objets et au moins six niveaux d'occupation. Entre deux séjours humains, il s'est parfois écoulé 80 000 ans : au gré des glaciations, la mer revenait noyer la grotte, puis se retirait.", note: 6, theme: 'patrimoine',
        },
        {
          title: "Un pin sylvestre de 375 000 ans",
          text: "Les charbons de bois des foyers racontent le climat. À la fin de la couche 5, il ne reste presque plus que du pin sylvestre : le signe d'une période interglaciaire qui s'achève et du basculement vers le froid.", note: 4, theme: 'patrimoine',
        },
        { title: "Une nécropole classée dès 1979", text: "La nécropole mégalithique de Menez Dregan, sur la route de la Corniche, est classée monument historique par arrêté du 9 avril 1979. Elle appartient au Département du Finistère.", note: 3, theme: 'patrimoine' },
        { title: "Des silex pour les briquets", text: "Les silex de Poulhan étaient autrefois très recherchés comme pierres à briquet. On venait les chercher de loin, et on les taillait sur les mégalithes eux-mêmes. En 1890, Le Carguet conseille donc de se méfier des « silex préhistoriques » ramassés sur le sol.", note: 6, theme: 'vie-autrefois', une: true },
        { title: "Un dolmen devenu soue à cochons", text: "En 1890, les mégalithes de Poulhan tombent « sous le marteau du maçon ». Au Souc'h, une seule chambre a encore sa table de couverture : appuyée contre une maison, elle sert de soue à porcs.", note: 8, theme: 'patrimoine' },
        { title: "Des haches coulées dans un moule humide", text: "En 1905, un cultivateur trouve huit haches plates en bronze à 1 200 mètres au sud du bourg de Plouhinec. Elles présentent des défauts. Pour comprendre pourquoi, un fondeur de Quimper en coule de semblables, dans des moules secs puis dans des moules humides. L'expérience montre que les haches de Plouhinec avaient été coulées dans un moule humide.", note: 6, theme: 'patrimoine' },
        { title: "Que veut dire Menez Dregan ?", text: "En breton, menez désigne une colline, une hauteur, et sur la côte le plateau de landes qui couronne les falaises. Dregan est plus ancien qu'il n'y paraît : on lit Tregan en 1670. Le nom associe tre(v), un établissement ou un village remontant au haut Moyen Âge, et kann, « blanc, brillant ». L'article breton, sous-entendu à l'oral, a transformé le T en D.", note: 5, theme: 'langue' },
        { title: "Pors Poulhan, le port de la mare", text: "En breton, le port voisin s'appelle Porzh Poulc'han. Selon l'Office public de la langue bretonne, porzh veut dire « port » et poull « mare, étendue d'eau ». La suite, écrite Poulcazan dès 1426, reste obscure : peut-être kazh, « le chat », ou kaz, « lieu étroit », sans preuve. Un manoir de Poulhan est cité en 1428.", note: 3, theme: 'langue' },
        { title: "Tréouzien, le val de Gouzien", text: "Le moulin de Tréouzien, sur le sentier, porte un nom très ancien : on lit Tnougouzien en 1426. Selon l'Office public de la langue bretonne, il associe tnou, « val », et Gouzien, un vieux nom de personne. Pour les toponymistes Bernard Tanguy et Albert Deshayes, c'est ce même nom qui expliquerait Gwaien, le nom breton d'Audierne et du Goyen.", note: 4, theme: 'langue' },
        { title: "Des haches cassées exprès", text: "Dans beaucoup de sépultures néolithiques du Cap Sizun, Le Carguet relève en 1922 un rite : les haches de pierre polie déposées avec les morts étaient neuves, et beaucoup avaient été brisées volontairement contre une paroi du monument, puis leurs morceaux jetés dans la tombe.", note: 6, theme: 'croyances' },
        { title: "Un briquet de plus de 6 000 ans", text: "Sous le cairn de la pointe du Souc'h, une tombe en fosse a livré deux vases, cinq pointes de flèches, une hache polie et un briquet en silex. Le silex porte encore, collé, son morceau de pyrite de fer. La tombe date d'entre 4530 et 4360 avant notre ère.", note: 8, theme: 'patrimoine' },
        { title: "Un « sanctuaire druidique »", text: "En 1844, le chevalier de Fréminville décrit la nécropole comme un « sanctuaire druidique », une enceinte de 78,40 mètres sur 39,20. Alexis Grenot la fouille en 1870-1871. Le site sert pourtant de carrière de pierres jusque dans les années 1970. Michel Le Goffic le fouille de 2000 à 2007. Le cairn mesure 42 mètres sur 11.", note: 5, theme: 'patrimoine' },
        { title: "« Ici finit le pays bigouden »", text: "À Pors Poulhan, tout près, une statue de Bigoudène de René Quillivic est inaugurée le 6 août 1961. Elle porte ces mots en breton et en français : Ama echu bro bigouden, « Ici finit le pays bigouden ».", note: 8, theme: 'patrimoine' },
        { title: "Deux cargos coulés en 1918", text: "Le 3 août 1918, le sous-marin allemand UB-88 coule deux cargos américains, le Lake Portage et le Berwind, au sud de Pors Poulhan. Le Berwind sombre vite : quatre morts. Des bateaux français recueillent le reste de l'équipage.", note: 5, theme: 'guerres' },
        { title: "Un archevêque grec", text: "Le 16 décembre 1684, le Saint-Jacques, parti de Saint-Malo pour Chypre, fait naufrage sur la côte de Plouhinec. Un archevêque grec, Iustani, est à bord. Son corps est retrouvé et inhumé à Plouhinec.", note: 7, theme: 'drames-mer', une: true },
      ],
    },
  ],
  timeline: [
    { year: '−465 000', text: 'Couche la plus ancienne, avec des indices de combustion.' },
    { year: '−400 000', text: 'Foyer de galets de quartz, où le feu était entretenu.' },
    { year: 'Néolithique', text: 'Dolmens de la pointe du Souc\'h et allée couverte de Menez Korriged.' },
    { year: "1926", text: "Le 11 juillet, inauguration de la station de sauvetage de Pors Poulhan et de son canot, le Jeanne David." },
    { year: "1961", text: "Le 6 août, inauguration de la Bigoudène de Quillivic à Pors Poulhan." },
    { year: '1985', text: 'Bernard Hallégouët découvre le site de Menez Dregan.' },
    { year: '2012', text: 'Ouverture du centre d\'interprétation.' },
    { year: '2020', text: 'Dernière campagne de fouilles, après 32 ans.' },
  ],
  archives: [

  ],
  photos: [
    {
      src: `${C}/thumb/a/a4/465_Menez_Dregan.jpg/1280px-465_Menez_Dregan.jpg`,
      caption: 'Les couches archéologiques en cours de fouille, en 2015.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:465_Menez_Dregan.jpg',
    },
    {
      src: `${C}/thumb/7/75/154_Mus%C3%A9e_pr%C3%A9histoire_Penmarc%27h.JPG/1280px-154_Mus%C3%A9e_pr%C3%A9histoire_Penmarc%27h.JPG`,
      caption: 'Moulage d\'un foyer de Menez Dregan, exposé au musée de préhistoire de Penmarc\'h.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:154_Mus%C3%A9e_pr%C3%A9histoire_Penmarc%27h.JPG',
    },
    {
      src: `${C}/thumb/4/47/163_Menez_Dregan.JPG/1280px-163_Menez_Dregan.JPG`,
      caption: 'Hors des fouilles, la grotte était couverte de tôles pour la protéger.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:163_Menez_Dregan.JPG',
    },
    {
      src: `${C}/thumb/0/00/206_Pors_Poulhan.jpg/1280px-206_Pors_Poulhan.jpg`,
      caption: 'La côte vers Pors Poulhan, avec la pointe du Souc\'h au premier plan.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:206_Pors_Poulhan.jpg',
    },
    {
      src: `${C}/thumb/7/7a/Corps_de_garde_de_la_pointe_du_Souc%27h_%28Plouhinec%29.JPG/1280px-Corps_de_garde_de_la_pointe_du_Souc%27h_%28Plouhinec%29.JPG`,
      caption: 'Le corps de garde de la pointe du Souc\'h, construit en 1747.',
      credit: 'Daieuxetdailleurs, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Corps_de_garde_de_la_pointe_du_Souc%27h_(Plouhinec).JPG',
    },
  ],
  videos: [],
  practical: [
    { icon: 'hike', title: 'Sentier de découverte', text: 'Un sentier le long du littoral relie Menez Dregan, la nécropole de la pointe du Souc\'h et l\'allée couverte de Pors Poulhan.' },
    { icon: 'route', title: 'Le sentier de Menez Dregan (PR 23)', text: "Une boucle balisée de 11 km, environ 2 h 45, de niveau moyen, au départ du port-abri de Pors-Poulhan. En chemin : le site archéologique, sa maison d'interprétation et le moulin de Tréouzien, bâti en 1812 et ouvert au public depuis juin 2015." },
    { icon: 'book', title: 'Centre d\'interprétation', text: 'La maison de Menez Dregan présente le site et ses découvertes, tout près de la grotte.' },
    { icon: 'warn', title: 'Respect du site', text: 'Site archéologique fragile : restez sur les cheminements prévus.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      "kind": "Légende",
      "title": "Le coq rouge de la Galoche",
      "paragraphs": [
        "De l'autre côté de l'anse de Poulhan, dans le vallon de Stang-Pors, Le Carguet signalait en 1890 un menhir de 3,50 mètres qu'on appelait la Galoche (abattu depuis, selon Serge Duigou et Jean-Michel Le Boulanger). Les korrigans, disait-on, y jouaient aux palets avec les dolmens de Poulhan. Sous la pierre dort un trésor, gardé par un coq rouge.",
        "Un dimanche des Rameaux, le jour où les trésors cachés viennent s'étaler au soleil, un pâtre gardait ses moutons à cet endroit. Tout à coup, quelque chose lui saute sur les épaules : c'est le coq, qui bat des ailes et s'apprête à chanter. Effrayé, le pâtre l'attrape et le jette au loin.",
        "Alors le coq se met à parler. Depuis ce jour, le pâtre dépérit, et il mourut avant la fin de l'année."
      ],
      "quote": {
        "text": "Si tu m’avais laissé chanter sur toi, tu aurais possédé le trésor que je garde. Tu m’en as empêché ; malheur à toi !",
        "lang": "fr",
        "translation": "Les paroles du coq, selon la légende."
      },
      "teller": "Légende de Poulhan, recueillie par Hyacinthe Le Carguet (1890)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1890, p. 107-113",
        "url": "https://documents.cap-sizun.com/124-megalithes-du-soc-h-en-plouhinec.html"
      }
    },
    {
      "kind": "Conte",
      "title": "L’enfant échangé du Drégan",
      "paragraphs": [
        "Pour les riverains de Poulhan, toute la lande du Souc'h, avec ses pierres dressées, était un village de korrigans. Un jour, les korrigans enlevèrent un enfant au village voisin du Drégan, et mirent dans son berceau un de leurs petits nains. Personne ne s'aperçut de l'échange.",
        "Les deux enfants grandirent. Chez les korrigans, on s'étonnait de voir le petit humain devenir si grand. Au Drégan, on s'étonnait plus encore : dès qu'on le laissait seul, l'enfant filait, comme par instinct, vers le village des korrigans. Avec l'âge, il finit par perdre cette habitude."
      ],
      "teller": "Conté par les riverains de Poulhan à Hyacinthe Le Carguet (1890)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1890, p. 107-113",
        "url": "https://documents.cap-sizun.com/124-megalithes-du-soc-h-en-plouhinec.html"
      }
    },
    {
      "kind": "Légende",
      "title": "La table du sacrifice",
      "paragraphs": [
        "Au dire des habitants de Poulhan, les dolmens de la grande allée couverte étaient des autels. Chaque année, au mois d'août, on y aurait sacrifié un homme pour obtenir un temps favorable à la récolte. Les creux de la table renversée auraient servi à recevoir le corps et à laisser couler le sang."
      ],
      "truth": "Le Carguet note que cette légende n'existait qu'à Poulhan. Les fouilles du XIXe siècle ont montré que ces monuments étaient des sépultures, pas des autels.",
      "teller": "Hyacinthe Le Carguet, d'après les habitants de Poulhan (1890)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1890, p. 107-113",
        "url": "https://documents.cap-sizun.com/124-megalithes-du-soc-h-en-plouhinec.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Le trésor changé en feuilles de chêne",
      "paragraphs": [
        "Un 30 janvier, au début du XXe siècle, à Feunteunigou, sur la pente qui descend du bourg de Plouhinec vers Audierne, on ouvre un petit coffre de pierre. Tout le voisinage accourt : « C'est un trésor ? Non ! Un korrig ? » Quand on soulève la dalle, les curieux reculent : quelque chose pourrait en sortir.",
        "Rien ne sort. On s'approche, et c'est la déception : « Deliou dero ! », « Des feuilles de chêne ! » Pour les témoins, aucun doute : le trésor s'est transformé. Vite, il faut jeter dessus un objet béni pour qu'il reprenne sa forme d'écus d'argent et de louis d'or."
      ],
      "truth": "Le Carguet, qui dirigeait la fouille, donne l'explication : le crâne d'un enfant s'était affaissé, et ses os disjoints avaient pris « la couleur et l'apparence de feuilles sèches de chêne ».",
      "teller": "Scène vécue par Hyacinthe Le Carguet pendant ses fouilles (1911)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1911, p. 334-349",
        "url": "https://documents.cap-sizun.com/157-les-coffrets-de-pierre-et-les-squelettes-de-feunteunigou-en-plouhinec.html"
      }
    },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 34" },
    { label: "Office public de la langue bretonne : les noms de lieux de Plouhinec, Ploeneg (Menez Dregan, Dregan)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3430&path=17%2F3430_083_Anviou-lec-h-Ploeneg.pdf" },
    { label: "Cap Sizun Tourisme : le sentier de Menez Dregan, PR 23", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/activites-nature/terre-de-randos/liste-des-boucles-prr/le-sentier-de-menez-dregan-pr-23-3546278" },
    { label: "Cap Sizun Tourisme : moulins à vent et à eau (moulin de Tréouzien)", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/coups-de-coeur/moulins-a-vent-et-a-eau" },
    { label: "P. du Châtellier : Trouvaille de haches en bronze faite en Plouhinec en 1905, Bulletin de la Société archéologique du Finistère (1906)", url: 'https://documents.cap-sizun.com/142-trouvailles-de-haches-en-bronze-faite-en-plouhinec-en-1905.html' },
    { label: 'Sciences Ouest (Espace des sciences) : la quête de nos premiers feux, 2021', url: 'https://www.espace-sciences.org/sciences-ouest/385/actualite/la-quete-de-nos-premiers-feux' },
    { label: 'Wikipédia : Menez Dregan', url: 'https://fr.wikipedia.org/wiki/Menez_Dregan' },
    { label: 'Wikipédia : Plouhinec (Finistère)', url: 'https://fr.wikipedia.org/wiki/Plouhinec_(Finist%C3%A8re)' },
    { label: "Bécédia (Jean-Laurent Monnier, 2016) : Menez-Dregan à Plouhinec", url: "https://bcd.bzh/becedia/fr/menez-dregan-a-plouhinec-finistere" },
    { label: "Espace des sciences, Sciences Ouest n° 271 : Ici brûlait le feu des ancêtres", url: "https://www.espace-sciences.org/sciences-ouest/271/dossier/ici-brulait-le-feu-des-ancetres" },
    { label: "Commune de Plouhinec : visite audio de Menez Dregan", url: "https://www.plouhinec.bzh/visite-audio-menez-dregan/" },
    { label: "INA, L'Ouest en mémoire : fouilles dans une ancienne grotte marine (2001)", url: "https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00320/fouilles-archeologiques-dans-une-ancienne-grotte-marine.html" },
    { label: "Monuments historiques (POP) : nécropole mégalithique de Plouhinec", url: "https://pop.culture.gouv.fr/notice/merimee/PA00090253" },
    { label: "H. Le Carguet : Le Cap Sizun à l'époque néolithique, Bulletin de la Société archéologique du Finistère (1922)", url: "https://documents.cap-sizun.com/161-le-cap-sizun-a-l-epoque-neolithique.html" },
    { label: "Wikipédia : Nécropole mégalithique de la pointe du Souc'h", url: "https://fr.wikipedia.org/wiki/N%C3%A9cropole_m%C3%A9galithique_de_la_pointe_du_Souc%27h" },
    { label: "Wikipédia : Plozévet", url: "https://fr.wikipedia.org/wiki/Ploz%C3%A9vet" },
  ],
  pois: [],
};
