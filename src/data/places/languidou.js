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
        "À 700 mètres en contrebas du bourg de Plovan, la chapelle de Languidou est blottie au fond d'un petit vallon qui s'ouvre sur la baie d'Audierne, au bord d'un ruisseau. Les marins appelaient l'endroit Pors-Quidau : c'est un ancien estuaire. Le nom breton, Lan-Guidou, désigne l'ermitage ou le lieu saint de saint Kido, un vieux saint breton qu'on retrouve seulement ici et à Loctudy. L'Office public de la langue bretonne écrit aujourd'hui Langido, et la chapelle Chapel Langido, « chapelle de Languidou ». Lann y désigne un lieu sacré, une fondation du haut Moyen Âge, et le nom de Kido est attesté anciennement sous la forme Citaw. Les anciens de Plovan prononcent « lan-gui-dou » ou « lin-gui-do ».",
        "L'édifice mesurait environ 22 mètres sur 13 : une nef de quatre travées et un chœur de trois travées, chacun avec deux bas-côtés, séparés par un grand arc diaphragme. Cet arc était si épaulé qu'il devait porter un clocher central, comme dans les autres églises de l'école de Pont-Croix. Il n'en reste aucune pierre identifiée.Ses piliers cantonnés de colonnettes en font l'un des premiers témoins de l'« école de Pont-Croix », un style né en Cornouaille au XIIIe siècle. Remaniée à la fin du XIVe ou au début du XVe siècle, la chapelle a reçu alors sa grande rose rayonnante au chevet.",
        "Vendue et en partie démolie sous la Révolution, en 1794, elle a servi de carrière pour construire un corps de garde. Il en reste le chevet et sa rosace, trois arcades du chœur, quelques colonnes et des pans de murs. Propriété de la commune de Plovan, la ruine est classée monument historique depuis le 22 octobre 1908 et se visite librement.",
        "Dans le placître, l'enclos qui entoure la chapelle, se dresse une croix monumentale que l'Inventaire général du patrimoine date du XVIe siècle. À une centaine de mètres en aval, la fontaine de dévotion de Languidou est dédiée à saint Gorgon et non à saint Kido. Une hypothèse veut que le ruisseau ait marqué la limite entre les domaines des deux saints. À environ 200 mètres de la chapelle, à un croisement de sentiers, se dresse aussi une très vieille croix monolithe, Kroaz Pilo (la croix Pilo). Selon le recteur Pérennès, elle a été frappée par la foudre en 1911 et a tenu bon.",
      ],
    },
    {
      id: 'date',
      nav: 'Quel âge ?',
      title: 'Une chapelle dont on discute encore l\'âge',
      paragraphs: [
        "Deux inscriptions latines, gravées sur les chapiteaux du pilier nord de l'ancien arc diaphragme, sont les seuls « papiers d'identité » de Languidou. Côté chœur, le maître d'œuvre : « Auffray Gurriec a fait cette œuvre ». Côté nef, les commanditaires : « Guillaume, chanoine, et Yves de Revesco ont (re)bâti cette église en l'honneur de saint Quidou ». Revesco serait un lieu-dit entre Plozévet et Pouldreuzic.",
        "Le chanoine Abgrall a cru reconnaître le chanoine Guillaume cité en 1162 et 1166 dans le cartulaire de Quimper : d'où la date « vers 1160 » encore donnée par le diocèse et la notice des monuments historiques, qui parle du XIIe siècle. Mais l'historien René Couffon a fait remarquer que d'autres chanoines Guillaume apparaissent en 1240, 1263 ou 1283, et que les arcades sont un peu plus tardives que celles de Pont-Croix : il datait l'édifice des environs de 1275. L'étude des lettres gravées penche aussi pour le milieu du XIIIe siècle. L'Inventaire général du patrimoine propose encore une autre lecture : pour lui, Auffray Le Guirec et Yves de Revesco ont reconstruit la chapelle au début du XVe siècle, sur un édifice d'origine du XIIe ou du XIIIe siècle.",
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
        "La façade ouest, au-dessus du ruisseau, n'a jamais eu de portail : on entrait par deux petites portes latérales. Des corbeaux de pierre alignés sur ce mur portaient sans doute une tribune. Cette tribune a bien existé : sous la Révolution, l'état des objets des chapelles du district de Pont-Croix cite, pour « Saint Guy », trois devants d'autel en bois, des boiseries, deux petites armoires et un Christ, « le tout estimé avec la tribune 60 livres ».",
      ],
    },
    {
      id: 'ruine',
      nav: 'La ruine',
      title: '1794 : la chapelle démontée pour un corps de garde',
      paragraphs: [
        "Jusqu'à la Révolution, le placître de Languidou sert de cimetière à presque toute la paroisse, car celui du bourg est trop petit. Les registres de Plovan montrent qu'on y enterrait déjà au XVIIe siècle. Le 9 mai 1648, on y inhume Jean Arlinant, originaire de la paroisse d'Ergué, au diocèse de Saint-Brieuc, qui demeurait au manoir de Lesnarvor. En 1720, René Le Quévélec est enterré dans la chapelle elle-même.",
        "Le 4 février 1793, l'inventaire de la chapelle compte dix chandeliers en bois. La municipalité demande à garder son unique cloche « pour le service de tous les enterrements de la paroisse qui se font dans le cimetière de la dite chapelle ».",
        "Le 19 thermidor an II, soit le 6 août 1794, la municipalité de Plovan demande au district de Pont-Croix l'autorisation de « découvrir la chapelle de Saint Guy » pour réutiliser ses ardoises et ses pierres dans le corps de garde de la commune. Le 10 octobre, Daniel Kerivel, de Pont-Croix, s'engage à démolir la couverture pour 30 livres.",
        "La vente aux enchères a lieu à Pont-Croix le 4 juin 1795, à une heure de l'après-midi. Mise à prix 242 livres, la chapelle est disputée par une dizaine d'enchérisseurs. Elle monte à 300 livres au premier feu et à 1 825 livres au troisième. Le Berre, Daniélou et Berrivin surenchérissent jusqu'au bout, et Berrivin l'emporte quand le dernier feu s'éteint. En 1804, le recteur écrit à l'évêque qu'un paroissien l'a rachetée au nom de la paroisse, avec l'intention de la réparer. Elle n'a jamais été relevée.",
      ],
    },
    {
      id: 'restauration',
      nav: 'Restauration',
      fold: true,
      title: 'Une restauration un peu trop rapide',
      paragraphs: [
        "Au XIXe siècle, la ruine disparaît sous le lierre, comme le montrent les photographies de Jules Robuchon publiées en 1893. Au début du XXe siècle, l'administration des Beaux-Arts fait arracher le manteau de lierre du pignon est, consolider le pignon et les arcades et remonter plusieurs piliers.",
        "Ce travail a sauvé la ruine, mais il a été fait vite. Les piliers de la nef ont été remis en place un peu au hasard, en mélangeant ceux de la nef et ceux du chœur ; la base de l'un d'eux est même un chapiteau posé à l'envers. Dans le fond du placître, un tas de pierres attend toujours d'être trié. En mai 1962, une Association des amis de la chapelle de Languidou est créée pour veiller sur la ruine.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Des oranges sur la falaise', text: "Le 30 novembre 1757, un navire portugais chargé d'oranges et de citrons fait naufrage sur la côte de Plovan. Le lendemain, les officiers de l'amirauté trouvent la falaise couverte d'agrumes, de liège et de planches : le recteur avait désigné 42 hommes au prône pour sauver la cargaison.", note: 7, theme: 'drames-mer', une: true },
        { title: "Un avion sur la palue", text: "Le 19 juin 1956, en soirée, un avion de la base de Lanvéoc-Poulmic, à court de carburant, se pose en urgence sur la plage de la Palue, à Plovan. Les habitants aident le pilote à hisser l'appareil derrière la dune avant la marée haute.", note: 7, theme: 'insolite', une: true },
        { title: 'Des pierres plus vieilles que la chapelle', text: "Le placître abrite deux stèles de l'âge du fer. L'une est coiffée d'un pinacle de pierre rapporté, peut-être pour la christianiser. Leur présence laisse penser que le lieu était sacré bien avant la chapelle.", note: 7, theme: 'patrimoine', une: true },
        { title: "Flaubert fait étape à Plovan", text: "En 1847, Gustave Flaubert et Maxime Du Camp arrivent à pied de la Torche par une « immense plaine d'un vert pâle », faite de sables et de marais. Ils passent la soirée à Plovan. Dans ses notes, Flaubert raconte les histoires de M. Bataille, un douanier à la retraite qui dit avoir été dans l'Inde et à Waterloo, et les grogs partagés avec un cordonnier. Le lendemain, ils longent la mer jusqu'à Audierne.", note: 7, theme: 'personnages' },
        { title: 'Saint Kido devenu saint Guy', text: "Le nom primitif du saint, Quidou, est devenu Quidau puis Quideau, et vers le milieu du XVIIIe siècle, par simple ressemblance des sons, saint Guy. Sa statue en abbé, sauvée de la chapelle, est aujourd'hui dans l'église Saint-Gorgon de Plovan.", note: 6, theme: 'langue' },
        { title: "Une caisse de médicaments", text: "Vers 1795, Jacques Cambry décrit un pillage d'épave sur la côte de Plovan et de Plozévet. Les habitants obligent la troupe à rentrer dans ses casernes, se jettent sur les débris du navire et boivent vins et eaux-de-vie. Selon lui, ils avalent aussi « une caisse entière de médicamens », qui fait mourir les uns et donne « d'affreuses convulsions » aux autres.", note: 6, theme: 'drames-mer' },
        { title: "La « Minerve » et l'amende de Plovan", text: "Le 5 juin 1817, la « Minerve », un brick de Saint-Malo, fait naufrage sur la côte de Plovan : quatre hommes meurent, huit sont sauvés. À peine à terre, les marins renoncent à s'opposer au pillage. Les douaniers et les gendarmes accourus sur place n'en viennent pas à bout non plus. La commune de Plovan est condamnée à payer une indemnité proportionnelle au dommage.", note: 6, theme: 'drames-mer' },
        { title: 'Un inconnu rendu par la mer', text: "Le 9 avril 1783, on enterre à Languidou « un inconnu, défiguré et putréfié, jeté la veille par la mer sur les rivages de la paroisse ». L'ordre vient du lieutenant de l'amirauté. À cette époque, le cimetière de la chapelle reçoit presque tous les morts de la paroisse de Plovan.", note: 6, theme: 'vie-autrefois' },
        { title: "Le bâton plombé du douanier", text: "En 1868, un poste de porte-amarres est créé à Plovan : on y garde le matériel pour lancer une corde aux navires en détresse. Le 9 mai 1889, le bateau de pêche « Notre-Dame-de-Lorette », de Plovan, culbute sur des brisants à environ 300 mètres de la côte. Trois hommes regagnent seuls la grève. Les deux autres sont sauvés par un douanier, grâce à un bâton plombé.", note: 6, theme: 'drames-mer' },
      ],
    },
  ],
  timeline: [
    { year: 'XIIIe s.', text: 'Construction de la chapelle par le maître d\'œuvre Auffray Gurriec (vers 1160 selon Abgrall).' },
    { year: 'XIVe-XVe s.', text: 'Remaniement : la grande rose du chevet, l\'enfeu et l\'oculus.' },
    { year: '1751', text: 'Date gravée sur un pilier d\'entrée du placître, aujourd\'hui effacée.' },
    { year: '1794', text: 'La municipalité fait démonter la chapelle pour bâtir un corps de garde.' },
    { year: '1795', text: 'Vente aux enchères à Pont-Croix pour 1 825 livres.' },
    { year: "1817", text: "Le 5 juin, naufrage et pillage de la « Minerve » sur la côte de Plovan." },
    { year: "1868", text: "Création d'un poste de porte-amarres à Plovan." },
    { year: '1893', text: 'Jules Robuchon photographie la ruine envahie de lierre.' },
    { year: '1908', text: 'Classement aux monuments historiques, le 22 octobre.' },
    { year: '1934', text: 'Le recteur Henri Pérennès publie « Plovan et sa chapelle de Languidou ».' },
    { year: "1962", text: "En mai, création de l'Association des amis de la chapelle de Languidou." },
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
      truth: "Le cordon de galets de la baie d'Audierne et les étangs qu'il retient, comme celui de Kergalan tout proche, sont bien réels. Le vallon de Languidou est un ancien estuaire, que les marins appelaient encore Pors-Quidau au début du XXe siècle. Dès 1794, Jacques Cambry rapporte qu'« on assure qu'autrefois Plovan était un port » : on aurait trouvé, dans une prairie éloignée du rivage, des organeaux, ces anneaux où l'on amarre les bateaux, fixés à de vieux pans de mur.",
      teller: 'Conte de Pierre-Jakez Hélias, « La rivière de Kido »',
      source: {
        label: 'Conte cité dans Wikipédia : Plovan (P.-J. Hélias, « La rivière de Kido »)',
        url: 'https://fr.wikipedia.org/wiki/Plovan',
      },
    },
    {
      kind: "Légende",
      title: "Le ménage de saint Kodelig",
      paragraphs: [
        "Dans un bois de Plovan, on montre le « ménage » de saint Kodelig (Stal-tiegez sant Kodelig en breton). Selon la légende, ce moine venu évangéliser l'Armorique aurait vécu là, et ses meubles, changés en pierre, seraient restés en place depuis le Ve siècle.",
        "Une roche plate de deux mètres sur trois, creusée en forme de corps, est son lit. On y voit aussi la place de son chien et celle de son fusil. Un menhir trapu, d'environ 2,50 mètres de haut et autant de large, est son armoire. Elle renfermerait un trésor, mais ne s'ouvrirait qu'une nuit par an, à une date que personne ne connaît. Une petite stèle à onze faces est sa motte de beurre.",
        "Pierre-Jakez Hélias raconte, dans « Le Cheval d'orgueil », l'expédition des enfants jusqu'à l'armoire de pierre, dont ils cherchaient en vain les portes avant d'y grimper.",
      ],
      truth: "Le site est un ensemble mégalithique : une stèle gauloise de l'âge du fer, un menhir néolithique et une roche naturelle creusée par l'érosion. Saint Kodelig n'est connu par aucun document. Marcel Kersual, ancien président de l'association du patrimoine de Pouldreuzic, pense qu'il s'agit d'une invention : un recteur de Pouldreuzic, caché dans ces bois pendant la Révolution, aurait ajouté le mot « saint » devant le nom de Kodelig.",
      teller: "Tradition de Plovan, racontée par Pierre-Jakez Hélias (Le Cheval d'orgueil, 1975)",
      source: { label: "Wikipédia : Ménage de saint Kodelig", url: "https://fr.wikipedia.org/wiki/M%C3%A9nage_de_saint_Kodelig" },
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
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1956 (avion posé sur la plage de la Palue, à Plovan)", url: "https://saint-guenole.net/1956-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1962 (Association des amis de la chapelle de Languidou)", url: "https://saint-guenole.net/1962-2/" },
    { label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. II, p. 262-265 (côte de Plovan)", url: 'https://archive.org/details/voyagedanslefini02camb' },
    { label: "Gustave Flaubert, Par les champs et par les grèves, partie Bretagne (voyage de 1847 avec Maxime Du Camp), Wikisource", url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
  ],
  pois: [],
};
