// Fiche : Ruines de la chapelle de Languidou (Plovan)
// Sources lues le 4 décembre 2026 : notice POP Mérimée (PA00090275), diocèse de Quimper et Léon (notice
// de Plovan, d'après Couffon et Le Bars), Infobretagne (Plovan, et « La chapelle de Languidou » d'après
// H. Pérennès, 1934, avec les registres et les archives départementales), Infobretagne (naufrages à Plovan,
// Amirauté de Cornouaille), et Wikipédia (Chapelle de Languidou, Plovan) comme base de départ.
// Veille du 5 décembre 2026 : sources en breton traduites (Office public de la langue bretonne, études toponymiques).
import { C } from './media.js';

export default {
  id: 'languidou',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: 'Languidou, la rosace qui a survécu à la Révolution',
  shortTitle: 'Languidou',
  commune: 'Plovan · Pays bigouden',
  coords: [-4.352721, 47.91361],
  category: 'Ruines de chapelle médiévale',
  labels: ['Monument historique', 'École de Pont-Croix'],
  protections: [{ type: 'mh-classe', detail: '1908' }],
  teaser:
    "Au fond d'un vallon qui file vers la baie d'Audierne, une dentelle de granit tient seule debout dans le ciel. En 1794, on a démonté la chapelle pour bâtir un corps de garde, mais la grande rosace, elle, est restée. Franchis l'entrée du placître et avance dans la nef à ciel ouvert.",
  hero: {
    src: `${C}/thumb/7/77/Chapelle_de_Languidou_at_sunset_01.jpg/1280px-Chapelle_de_Languidou_at_sunset_01.jpg`,
    alt: 'Le chevet de la chapelle de Languidou et sa rosace au coucher du soleil',
    credit: 'Stephan Sprinz, CC BY 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XIIIe s.', label: 'construction de la chapelle (date débattue)', short: 'construction' },
    { value: '1794', label: 'démolition pour bâtir un corps de garde', short: 'démolie' },
    { value: '1908', label: 'classement aux monuments historiques', short: 'classée MH' },
  ],
  funFact: {
    title: "L'architecte a signé son œuvre",
    text: "Sur un chapiteau, on lit encore : « AUVREDUS GURREU FECIT HOC OPUS », « Auffray Gurriec a fait cette œuvre ». Le nom du maître d'œuvre est placé côté chœur, à la place d'honneur, et celui des commanditaires côté nef.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "À 700 mètres en contrebas du bourg de Plovan, la chapelle de Languidou est blottie au fond d'un petit vallon qui s'ouvre sur la baie d'Audierne, au bord d'un ruisseau. Les marins appelaient l'endroit Pors-Quidau : c'est un ancien estuaire. Le nom breton, Lan-Guidou, désigne l'ermitage ou le lieu saint de saint Kido, un vieux saint breton qu'on retrouve seulement ici et à Loctudy.",
        "L'édifice mesurait environ 22 mètres sur 13 : une nef de quatre travées et un chœur de trois travées, chacun avec deux bas-côtés, séparés par un grand arc diaphragme. Ses piliers cantonnés de colonnettes en font l'un des premiers témoins de l'« école de Pont-Croix », un style né en Cornouaille au XIIIe siècle. Remaniée à la fin du XIVe ou au début du XVe siècle, la chapelle a reçu alors sa grande rose rayonnante au chevet.",
        "Vendue et en partie démolie sous la Révolution, en 1794, elle a servi de carrière pour construire un corps de garde. Il en reste le chevet et sa rosace, trois arcades du chœur, quelques colonnes et des pans de murs. Propriété de la commune de Plovan, la ruine est classée monument historique depuis le 22 octobre 1908 et se visite librement.",
      ],
    },
    {
      id: 'date',
      nav: 'Quel âge ?',
      title: 'Une chapelle dont on discute encore l\'âge',
      paragraphs: [
        "Deux inscriptions latines, gravées sur les chapiteaux du pilier nord de l'ancien arc diaphragme, sont les seuls « papiers d'identité » de Languidou. Côté chœur, le maître d'œuvre : « Auffray Gurriec a fait cette œuvre ». Côté nef, les commanditaires : « Guillaume, chanoine, et Yves de Revesco ont (re)bâti cette église en l'honneur de saint Quidou ». Revesco serait un lieu-dit entre Plozévet et Pouldreuzic.",
        "Le chanoine Abgrall a cru reconnaître le chanoine Guillaume cité en 1162 et 1166 dans le cartulaire de Quimper : d'où la date « vers 1160 » encore donnée par le diocèse et la notice des monuments historiques, qui parle du XIIe siècle. Mais l'historien René Couffon a fait remarquer que d'autres chanoines Guillaume apparaissent en 1240, 1263 ou 1283, et que les arcades sont un peu plus tardives que celles de Pont-Croix : il datait l'édifice des environs de 1275. L'étude des lettres gravées penche aussi pour le milieu du XIIIe siècle.",
        "Ce débat n'est pas anodin : Languidou et Notre-Dame-de-Roscudon, à Pont-Croix, ont des arcades presque interchangeables. Selon la date retenue, la petite chapelle de Plovan pourrait être le prototype de toute l'école de Pont-Croix, ou l'une de ses premières filles.",
      ],
    },
    {
      id: 'rosace',
      nav: 'La rosace',
      title: 'La rosace, une dentelle de pierre',
      paragraphs: [
        "Entre dans le chœur et retourne-toi vers l'est : la rose rayonnante du chevet plat est d'autant plus impressionnante qu'il n'y a plus de toit autour d'elle. Ajoutée lors du remaniement de la fin du XIVe ou du début du XVe siècle, elle est plus récente d'au moins un siècle que les arcades. L'historien René Couffon la rapprochait de la rose de la façade des Carmes de Pont-l'Abbé.",
        "Comme le terrain descend fortement vers le ruisseau, le chevet est à moitié enterré : la rosace se voit mieux de l'intérieur que du dehors. Au sud, cherche aussi l'enfeu gothique surmonté d'un grand oculus, la petite crédence et, sur un chapiteau, une rose à motifs géométriques qu'on retrouve à Notre-Dame de Penhors, à quelques kilomètres.",
        "La façade ouest, au-dessus du ruisseau, n'a jamais eu de portail : on entrait par deux petites portes latérales. Des corbeaux de pierre alignés sur ce mur portaient sans doute une tribune.",
      ],
    },
    {
      id: 'ruine',
      nav: 'La ruine',
      title: '1794 : la chapelle démontée pour un corps de garde',
      paragraphs: [
        "Jusqu'à la Révolution, le placître de Languidou sert de cimetière à presque toute la paroisse, car celui du bourg est trop petit. Le 4 février 1793, la municipalité demande même à garder son unique cloche « pour le service de tous les enterrements de la paroisse qui se font dans le cimetière de la dite chapelle ».",
        "Le 19 thermidor an II, soit le 6 août 1794, la municipalité de Plovan demande au district de Pont-Croix l'autorisation de « découvrir la chapelle de Saint Guy » pour réutiliser ses ardoises et ses pierres dans le corps de garde de la commune. Le 10 octobre, Daniel Kerivel, de Pont-Croix, s'engage à démolir la couverture pour 30 livres.",
        "La vente aux enchères a lieu à Pont-Croix le 4 juin 1795. Mise à prix 242 livres, la chapelle est disputée par une dizaine d'enchérisseurs et adjugée à un certain Berrivin pour 1 825 livres. En 1804, le recteur écrit à l'évêque qu'un paroissien l'a rachetée au nom de la paroisse, avec l'intention de la réparer. Elle n'a jamais été relevée.",
      ],
    },
    {
      id: 'restauration',
      nav: 'Restauration',
      fold: true,
      title: 'Une restauration un peu trop rapide',
      paragraphs: [
        "Au XIXe siècle, la ruine disparaît sous le lierre, comme le montrent les photographies de Jules Robuchon publiées en 1893. Au début du XXe siècle, l'administration des Beaux-Arts fait arracher le manteau de lierre du pignon est, consolident le pignon et les arcades et remontent plusieurs piliers.",
        "Ce travail a sauvé la ruine, mais il a été fait vite. Les piliers de la nef ont été remis en place un peu au hasard, en mélangeant ceux de la nef et ceux du chœur ; la base de l'un d'eux est même un chapiteau posé à l'envers. Dans le fond du placître, un tas de pierres attend toujours d'être trié.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Saint Kido devenu saint Guy', text: "Le nom primitif du saint, Quidou, est devenu Quidau puis Quideau, et vers le milieu du XVIIIe siècle, par simple ressemblance des sons, saint Guy. Sa statue en abbé, sauvée de la chapelle, est aujourd'hui dans l'église Saint-Gorgon de Plovan." },
        { title: 'Une enchère à 1 825 livres', text: "Le 4 juin 1795, à une heure de l'après-midi, la chapelle est mise aux enchères à Pont-Croix. On passe de 300 livres au premier feu à 1 825 livres au troisième : Le Berre, Daniélou et Berrivin surenchérissent jusqu'au bout, et Berrivin l'emporte quand le dernier feu s'éteint." },
        { title: 'Un inconnu rendu par la mer', text: "Le 9 avril 1783, on enterre à Languidou « un inconnu, défiguré et putréfié, jeté la veille par la mer sur les rivages de la paroisse », sur ordonnance du lieutenant de l'amirauté." },
        { title: 'Des pierres plus vieilles que la chapelle', text: "Le placître abrite deux stèles de l'âge du fer. L'une est coiffée d'un pinacle de pierre rapporté, peut-être pour la christianiser. Leur présence laisse penser que le lieu était sacré bien avant la chapelle." },
        { title: 'La croix frappée par la foudre', text: "À environ 200 mètres de la chapelle, à un croisement de sentiers, se dresse une très vieille croix monolithe, Kroaz Pilo. Selon le recteur Pérennès, elle a été frappée par la foudre en 1911 et a tenu bon." },
        { title: 'Des oranges sur la falaise', text: "Le 30 novembre 1757, un navire portugais chargé d'oranges et de citrons fait naufrage sur la côte de Plovan. Le lendemain, les officiers de l'amirauté trouvent la falaise couverte d'agrumes, de liège et de planches : le recteur avait désigné 42 hommes au prône pour sauver la cargaison." },
        { title: 'Une fontaine de l\'autre côté du ruisseau', text: "La fontaine de dévotion de Languidou, à une centaine de mètres en aval, est dédiée à saint Gorgon et non à saint Kido. Une hypothèse veut que le ruisseau ait marqué la limite entre les domaines des deux saints." },
        { title: 'Un clocher disparu', text: "Le grand arc diaphragme qui séparait la nef du chœur était si épaulé qu'il devait porter un clocher central, comme dans les autres églises de l'école de Pont-Croix. Il n'en reste aucune pierre identifiée." },
        { title: 'La tribune a bien existé', text: "Les corbeaux de la façade ouest portaient sans doute une tribune. Un document de la Révolution le confirme : l'état des objets des chapelles du district de Pont-Croix cite, pour « Saint Guy », trois devants d'autel en bois, des boiseries, deux petites armoires et un Christ, « le tout estimé avec la tribune 60 livres ». L'inventaire du 4 février 1793 compte aussi dix chandeliers en bois." },
        { title: "On s'y faisait enterrer dès le XVIIe siècle", text: "Les registres de Plovan montrent qu'on enterrait déjà dans la chapelle et son cimetière au XVIIe siècle. Le 9 mai 1648, on y inhume Jean Arlinant, originaire de la paroisse d'Ergué, au diocèse de Saint-Brieuc, qui demeurait au manoir de Lesnarvor. En 1720, René Le Quévélec est enterré dans la chapelle elle-même." },
        { title: 'Une croix du XVIe siècle', text: "L'Inventaire général du patrimoine date du XVIe siècle la croix monumentale du placître. Il donne aussi une autre lecture des inscriptions : pour lui, Auffray Le Guirec et Yves de Revesco ont reconstruit la chapelle au début du XVe siècle, sur un édifice d'origine du XIIe ou du XIIIe siècle." },
        { title: "Chapel Langido", text: "L'Office public de la langue bretonne écrit aujourd'hui le nom en breton Langido, et la chapelle Chapel Langido. Lann y désigne un lieu sacré, une fondation du haut Moyen Âge, et le nom de Kido est attesté anciennement sous la forme Citaw. Les anciens de Plovan prononcent « lan-gui-dou » ou « lin-gui-do »." },
      ],
    },
  ],
  timeline: [
    { year: 'XIIIe s.', text: 'Construction de la chapelle par le maître d\'œuvre Auffray Gurriec (vers 1160 selon Abgrall).' },
    { year: 'XIVe-XVe s.', text: 'Remaniement : la grande rose du chevet, l\'enfeu et l\'oculus.' },
    { year: '1751', text: 'Date gravée sur un pilier d\'entrée du placître, aujourd\'hui effacée.' },
    { year: '1794', text: 'La municipalité fait démonter la chapelle pour bâtir un corps de garde.' },
    { year: '1795', text: 'Vente aux enchères à Pont-Croix pour 1 825 livres.' },
    { year: '1893', text: 'Jules Robuchon photographie la ruine envahie de lierre.' },
    { year: '1908', text: 'Classement aux monuments historiques, le 22 octobre.' },
    { year: '1934', text: 'Le recteur Henri Pérennès publie « Plovan et sa chapelle de Languidou ».' },
  ],
  archives: [
    {
      src: `${C}/b/b2/Languidou_jadis_02.jpg`,
      year: '1893',
      caption: 'Le chevet et sa rosace sous le lierre, avant la restauration.',
      credit: 'Jules Robuchon, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Languidou_jadis_02.jpg',
    },
    {
      src: `${C}/thumb/0/08/Finist%C3%A8re._%2C_Vestiges_de_la_Chapelle_Languidou_-_Plaque_de_verascope_-_Plovan_-_5_Sept._1929_-_btv1b10108232k_%281_of_2%29.jpg/1280px-Finist%C3%A8re._%2C_Vestiges_de_la_Chapelle_Languidou_-_Plaque_de_verascope_-_Plovan_-_5_Sept._1929_-_btv1b10108232k_%281_of_2%29.jpg`,
      year: '1929',
      caption: 'Les vestiges de Languidou sur une plaque stéréoscopique du 5 septembre 1929.',
      credit: 'Auteur inconnu (BnF, Gallica), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Finist%C3%A8re._,_Vestiges_de_la_Chapelle_Languidou_-_Plaque_de_verascope_-_Plovan_-_5_Sept._1929_-_btv1b10108232k_(1_of_2).jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/c/c3/Chapelle_de_Languidou_%2805%29.jpg/1280px-Chapelle_de_Languidou_%2805%29.jpg`,
      caption: 'Le pignon du chevet, percé de la grande rose rayonnante.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Languidou_(05).jpg',
    },
    {
      src: `${C}/thumb/9/93/Chapelle_de_Languidou_%2809%29.jpg/1280px-Chapelle_de_Languidou_%2809%29.jpg`,
      caption: 'Les remplages de la rosace, ajoutée vers 1400.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Languidou_(09).jpg',
    },
    {
      src: `${C}/thumb/9/94/Chapelle_de_Languidou_at_sunset_02.jpg/1280px-Chapelle_de_Languidou_at_sunset_02.jpg`,
      caption: 'Le chœur à ciel ouvert, vu depuis la nef.',
      credit: 'Stephan Sprinz, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Languidou_at_sunset_02.jpg',
    },
    {
      src: `${C}/thumb/2/2c/Chapelle_de_Languidou_%2812%29.jpg/1280px-Chapelle_de_Languidou_%2812%29.jpg`,
      caption: 'Les arcades du chœur, typiques de l\'école de Pont-Croix.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Languidou_(12).jpg',
    },
    {
      src: `${C}/9/91/Languidou_fecit_hoc_opus_01.jpg`,
      caption: 'L\'inscription du maître d\'œuvre : « … FECIT HOC OPUS ».',
      credit: 'Pinacle, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Languidou_fecit_hoc_opus_01.jpg',
    },
    {
      src: `${C}/thumb/f/f0/Chapelle_de_Languidou_%2801%29.jpg/1280px-Chapelle_de_Languidou_%2801%29.jpg`,
      caption: 'Le calvaire du placître, avec le Christ d\'un côté et une Pietà de l\'autre.',
      credit: 'Chris06, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Languidou_(01).jpg',
    },
    {
      src: `${C}/thumb/4/49/Plovan_Ruine_Chapelle_de_Languidou_%284%29.jpg/1280px-Plovan_Ruine_Chapelle_de_Languidou_%284%29.jpg`,
      caption: 'La ruine et son placître, vus du nord-est.',
      credit: 'Heinrich Stürzl, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Plovan_Ruine_Chapelle_de_Languidou_(4).jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'car', title: 'Accès', text: "La chapelle est au fond du vallon de Languidou, à 700 mètres en contrebas du bourg de Plovan, entre Pont-l'Abbé et Audierne. Gare-toi sans gêner les riverains : la route est étroite." },
    { icon: 'clock', title: 'Visite', text: 'Ruines non clôturées, en accès libre et gratuit toute l\'année. Site classé monument historique : on ne grimpe pas sur les murs.' },
    { icon: 'hike', title: 'Aux alentours', text: "Des circuits de randonnée parcourent la vallée de Languidou. La baie d'Audierne et son cordon de galets, l'étang de Kergalan et la chapelle de Penhors sont à quelques kilomètres." },
    { icon: 'warn', title: 'Prudence', text: 'Sol en pente et pierres instables dans le placître ; surveille les enfants près des murs.' },
  ],
  legends: [
    {
      kind: 'Conte',
      title: 'La rivière de Kido',
      paragraphs: [
        "Autrefois, raconte Pierre-Jakez Hélias, le pays de Penmarc'h était un archipel d'îles basses reliées par des canaux, et toute la baie d'Audierne était semée de ports. C'est par la mer que les pèlerins arrivaient au grand pardon de Languidou, même de pays étrangers, tant saint Kido avait la réputation de protéger les hommes et les biens sur l'eau salée.",
        "Puis un jour la mer « attrapa mal au ventre ». Elle dérouta ses courants, chassa ses poissons, envasa les canaux et finit par rejeter sur ses bords les galets qui lui faisaient mal. La baie se ferma d'un cordon de galets, la rivière de Kido devint un étang et les cloches de Languidou sonnèrent le glas du grand pardon.",
        "Pendant des années encore, des navires chargés de pèlerins vinrent croiser de Pors-Karn à Pors-Poulhan, cherchant en vain l'entrée de la rivière de Kido.",
      ],
      truth: "Le cordon de galets de la baie d'Audierne et les étangs qu'il retient, comme celui de Kergalan tout proche, sont bien réels. Le vallon de Languidou est un ancien estuaire, que les marins appelaient encore Pors-Quidau au début du XXe siècle.",
      teller: 'Conte de Pierre-Jakez Hélias, « La rivière de Kido »',
      source: {
        label: 'Conte cité dans Wikipédia : Plovan (P.-J. Hélias, « La rivière de Kido »)',
        url: 'https://fr.wikipedia.org/wiki/Plovan',
      },
    },
  ],
  sources: [
    { label: 'POP (Mérimée) : ruines de la chapelle de Languidou, PA00090275', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090275' },
    { label: 'Diocèse de Quimper et Léon : notice de Plovan (église Saint-Gorgon, chapelle de Languidou)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/PLOVAN.pdf' },
    { label: 'Infobretagne : La chapelle de Languidou à Plovan (H. Pérennès, registres paroissiaux et archives départementales)', url: 'https://www.infobretagne.com/plovan-chapelle-languidou.htm' },
    { label: 'Infobretagne : Plovan, histoire et patrimoine (notes de R. Couffon et H. Pérennès)', url: 'https://www.infobretagne.com/plovan.htm' },
    { label: "Infobretagne : Les naufrages à Plovan (documents de l'Amirauté de Cornouaille)", url: 'https://www.infobretagne.com/plovan-naufrages.htm' },
    { label: "POP (Mérimée), Inventaire général : chapelle Saint-Guy, dite chapelle de Languidou, IA00005654", url: 'https://pop.culture.gouv.fr/notice/merimee/IA00005654' },
    { label: 'Destination Pays Bigouden : chapelle de Languidou', url: 'https://www.destination-paysbigouden.com/en/things-to-see-and-do/visits/chapelle-de-languidou-plovan-en-5772621/' },
    { label: 'Wikipédia : Chapelle de Languidou', url: 'https://fr.wikipedia.org/wiki/Chapelle_de_Languidou' },
    { label: 'Wikipédia : Plovan', url: 'https://fr.wikipedia.org/wiki/Plovan' },
    { label: "Office public de la langue bretonne : Les noms de lieux de Plovan (2007, PDF)", url: "https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=2575&path=26%2F2575_770_Plovan-2007.pdf" },
  ],
  pois: [],
};
