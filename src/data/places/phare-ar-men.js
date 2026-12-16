// Fiche : Phare d'Ar-Men (chaussée de Sein)
import { heroOf, photosOf } from './phares-media.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/'; // aussi lu par le pré-rendu (Node)

export default {
  id: 'phare-ar-men',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire', 'legende'],
  title: "Phare d'Ar-Men, l'enfer des enfers",
  shortTitle: "Phare d'Ar-Men",
  commune: 'Île-de-Sein · Chaussée de Sein',
  coords: [-4.99722, 48.05028],
  miniZoom: 8.6,
  category: 'Phare en mer',
  teaser:
    "Une tour posée sur un rocher à peine plus large qu'elle, au bout de la chaussée de Sein. Quatorze ans de chantier, des gardiens bloqués des mois par la houle : bienvenue dans « l'enfer des enfers ».",
  hero: heroOf('phare-ar-men'),
  lighthouse: {
    built: '1867 à 1881 (renforcé de 1897 à 1902)',
    lit: '30 août 1881',
    height: '33,50 m (37 m au total)',
    elevation: '29 m au-dessus de la mer',
    range: '23 milles, environ 43 km',
    light: '3 éclats blancs toutes les 20 secondes',
    keepers: "Gardé jusqu'au 10 avril 1990",
    visit: 'Non visitable : en pleine mer, à 10 km à l\'ouest de Sein',
    visitors: 'Aucune : phare en mer, inaccessible',
    protection: 'Classé monument historique (2017)',
  },
  facts: [
    { value: '1881', label: 'mise en service, le 30 août' },
    { value: '33,5 m', label: 'de hauteur de tour' },
    { value: '43 km', label: 'de portée (23 milles)' },
    { value: '1990', label: 'départ des derniers gardiens' },
  ],
  records: [
    {
      medal: 'or', scope: 'Phares bretons', title: 'Le plus célèbre des phares en mer de Bretagne',
      text: 'Pour son isolement, son chantier et ses relèves périlleuses.',
      more: "Parmi les phares en mer de Bretagne (Kéréon, la Vieille, la Jument…), Ar-Men est le plus célèbre. Il doit sa réputation à son isolement extrême, au bout d'une chaussée de récifs longue de 24 km, à un chantier jugé impossible par les ingénieurs eux-mêmes, et au danger de la relève des gardiens. Il a inspiré des romans (Rachilde, Henri Queffélec, Jean Raspail), une bande dessinée d'Emmanuel Lepage et le récit de Jean-Pierre Abraham, gardien du phare de 1959 à 1963.",
    },
    {
      medal: 'argent', scope: 'Gardiens', title: 'Plus de 100 jours sans relève',
      text: 'Le record de temps passé sur le phare par un gardien.',
      more: "En principe, la relève avait lieu tous les quinze jours, « temps permettant ». À Ar-Men, elle était souvent annulée à cause de la houle. Le record de temps passé sur le phare par un gardien dépasse les 100 jours. En 1922, les trois gardiens sont restés 89 jours sans être ravitaillés, et en décembre 1923, après vingt-six jours de tempête, ils avaient dû entamer le biscuit de réserve.",
    },
    {
      medal: 'bronze', scope: 'Chantier', title: '14 ans de travaux',
      text: 'Et seulement 8 heures de travail effectif la première année.',
      more: "En 1867, première saison du chantier, les ouvriers ne peuvent débarquer que neuf fois sur le rocher : huit heures de travail effectif au total, pour quinze trous percés. Ils travaillent en ceinture de sauvetage, souvent couchés sur la roche pour ne pas être emportés par les vagues. Il faudra attendre 1881 pour allumer le feu, puis de nouveaux travaux de 1897 à 1902 pour alourdir et stabiliser la tour.",
    },
  ],
  funFact: { title: 'Caché dans un placard', text: "Un gardien excédé par ses deux collègues se cacha un jour dans un placard pour faire croire à sa disparition. Il sortit quand ils commencèrent à faire son éloge… et perdit son emploi." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Ar-Men, « le rocher » en breton, est un phare en mer bâti à l'extrémité de la chaussée de Sein, une traînée de récifs qui s'étire sur près de 24 kilomètres à l'ouest de l'île de Sein, en mer d'Iroise. Il se dresse sur un rocher de 105 m² à peine, qui ne dépasse que de 4,2 mètres les plus basses eaux.",
        "Pour les gardiens de phare, c'était le poste le plus redouté : par tempête, la houle faisait trembler toute la tour et décrochait ce qui était pendu aux murs. Ils l'avaient surnommé « l'enfer des enfers ». Le phare est classé monument historique depuis 2017.",
      ],
    },
    {
      id: 'chantier',
      nav: 'Le chantier',
      title: 'Un chantier impossible',
      paragraphs: [
        "Tout commence dans la nuit du 23 au 24 septembre 1859, avec le naufrage de la corvette Sané sur la chaussée de Sein. Un bateau-feu est impossible ici : la mer est trop violente et l'eau trop profonde, plus de 70 mètres. Les ingénieurs jugent d'abord l'entreprise « gigantesque », puis choisissent Ar-Men comme la moins mauvaise solution.",
        "Le chantier commence en 1867 avec une équipe de Sénans, débarqués deux par deux sur le rocher, en espadrilles antidérapantes et ceinture de liège. Les premières pierres sont posées en mai 1869, au ciment préparé à l'eau de mer. Un marin surveille en permanence l'arrivée des lames, et chaque hiver, les tempêtes détruisent une partie du travail.",
        "Le feu est testé le 18 février 1881 et mis en service le 30 août. Mais les ingénieurs doutent : la tour, presque posée sur le rocher, est-elle assez lourde ? Les calculs leur donnent raison, et de 1897 à 1902, on l'alourdit et on renforce sa base d'une chape de ciment de 50 centimètres.",
      ],
    },
    {
      id: 'gardiens',
      nav: 'Les gardiens',
      title: "Vivre dans l'enfer des enfers",
      paragraphs: [
        "Deux gardiens vivaient en permanence sur le phare et se relayaient jour et nuit ; un troisième se reposait sur l'île de Sein. Le phare n'était pas chauffé, longtemps éclairé à la lampe à pétrole, sans salle de bains. Par tempête, ils restaient enfermés des jours entiers, sans pouvoir ouvrir une fenêtre, à écouter les coups sourds des vagues.",
        "La relève se faisait rarement à quai : un câble était tendu entre le phare et le mât du bateau, et les hommes passaient au-dessus des vagues, assis sur un « ballon ». La dernière relève a eu lieu le 10 avril 1990 : les deux derniers gardiens, Daniel Tréanton et Michel Le Ru, ont été hélitreuillés.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "L'incendie de 1923", text: "En décembre 1923, après vingt-six jours de tempête, le feu prend dans la cuisine. La tour devient une cheminée : les trois gardiens descendent par l'extérieur le long du câble du paratonnerre, puis luttent dix-sept heures avec des seaux d'eau de mer pour éviter que la cuve à fioul n'explose." },
        { title: 'Emporté par une lame', text: "Le 15 janvier 1921, le gardien-chef Sébastien Plouzennec est emporté par une vague alors qu'il observe un navire à la jumelle, au pied de la tour. Un garde-fou est installé après le drame." },
        { title: 'Le soldat et le cormoran', text: "Pendant l'Occupation, trois soldats allemands vivaient sur le phare. En octobre 1941, le gardien François Violant sauve de la noyade l'un d'eux, qui avait sauté à l'eau pour récupérer un cormoran qu'il venait d'abattre." },
        { title: 'Un écrivain gardien', text: "L'écrivain Jean-Pierre Abraham a été gardien d'Ar-Men de 1959 à 1963. Il en a tiré Armen, journal de bord poétique d'un hiver sur le phare." },
        { title: 'Cité par Jules Verne', text: "Dans L'Épave du Cynthia (1885), Jules Verne évoque le chantier, en racontant qu'une année, on n'avait pu travailler que huit heures sur le rocher." },
        {
          title: "Ceintures de sauvetage obligatoires",
          text: "Pour percer la roche, des marins sénans débarquaient sur le récif munis de ceintures de sauvetage. Pendant qu'ils travaillaient, une embarcation croisait tout près pour repêcher ceux que les lames emportaient. Selon le manuscrit du conducteur de travaux Lacroix, résumé par Lucien Boulain en 1893, le chantier n'a fait qu'un mort : un homme qui n'avait pas attaché les bretelles de sa ceinture. Elle a basculé et lui a maintenu la tête sous l'eau. Lacroix lui-même y perd la santé en quatre ans ; son successeur Probesteau, qui achève le phare, ne doit un jour la vie qu'à son couteau.",
        },
        {
          title: "Une pierre de sculpteur",
          text: "La base du phare est en kersantite, une pierre au grain fin et serré extraite des carrières de la région de Daoulas, et les fondations ont été maçonnées avec un mortier gâché à l'eau de mer.",
        },
        {
          title: "« Le phare s'est mis à vibrer »",
          text: "Un gardien se souvient d'un soir de janvier 1986, par vent de noroît : deux coups de boutoir, puis un grand bruit. « Le phare s'est mis à vibrer et on a senti l'ondulation jusqu'en haut. »",
        },
        {
          title: "Une lentille sur un bain de mercure",
          text: "Pour tourner avec précision, l'optique d'Ar-Men flottait sur un bain de mercure. En 2019, il a été remplacé par des roulements à billes dans un bain d'huile. La lanterne, démontée en 2022 et restaurée dans les ateliers de Brest, a retrouvé sa place entre 2025 et 2026.",
        },
        {
          title: "Le phare qui a annoncé de Gaulle",
          text: "Le 22 juin 1940, c'est par le gardien d'Ar-Men que les habitants de Sein apprennent que l'appel du général de Gaulle sera rediffusé le soir même à la BBC.",
        },
        { title: "Un phare à un million", text: "Selon Lucien Boulain, Ar-Men a coûté 931 300 francs, plus 68 700 francs pour la lanterne : près d'un million, soit plus de 900 francs le mètre cube de maçonnerie. Pour comparer : le phare de l'île de Batz avait coûté 116 136 francs en 1836, celui des Pierres-Noires 325 000 francs en 1871, et le grand phare d'Eckmühl coûtera 640 000 francs en 1897. Un maçon gagnait alors environ 4,50 francs par jour. Ar-Men détient aussi le record de durée des phares en mer du XIXe siècle en Finistère : 14 ans de chantier, contre 4 à 6 ans pour les Pierres-Noires, le Four, Tévennec ou la Vieille. À son allumage, Ar-Men est donc, de loin, le phare le plus cher jamais construit dans la région. Il faudra attendre Kéréon, en 1916, pour dépasser ce prix : 975 000 francs, gonflés par la Grande Guerre, qui en font selon le ministère de la Culture « le plus coûteux de tous les phares français ». Mais le franc de 1916, rongé par l'inflation de la guerre, valait moins que celui de 1881 : en francs de son époque, le million d'Ar-Men pesait sans doute plus lourd.", note: 7, theme: 'patrimoine' },
        { title: "Ravitailler Ar-Men", text: "Au début des années 1890, Lucien Boulain monte à bord du vapeur Porstrein pour assister au ravitaillement du phare, par grande marée. Le bateau s'amarre à une bouée ; des cordages partent d'une lucarne de la tour, et barils, caisses et paniers font le va-et-vient. Un gardien se laisse glisser le long des cordages jusqu'au bateau, un autre grimpe à sa place. La mer devient menaçante : il faut rentrer, et l'on n'arrive à Sein qu'à une heure du matin. Le gardien descendu rit des frayeurs de Boulain : il rentrait à l'île pour trois mois de repos.", note: 7, theme: 'vie-autrefois' },
        { title: "Quatorze ans de chantier", text: "Selon l'Inventaire, le phare a été construit entre juin 1867 et août 1881, sur les plans de l'ingénieur Georges de Joly. Il est protégé monument historique, soubassement compris (inscrit le 31 décembre 2015, puis classé le 20 avril 2017), sur le rocher d'Ar-Men à l'extrémité ouest de la chaussée de Sein." },
        { title: "Les quatre premiers gardiens", text: "Le 18 février 1881, le feu d'Ar-Men est allumé pour la première fois par les quatre premiers gardiens nommés : Jules Vénec, Germain Fouquet, Alain Menou et Michel Le Noret. La date est symbolique : presque un an jour pour jour après la mort du concepteur du phare, Léonce Reynaud, le 14 février 1880." },
      ],
    },
  ],
  timeline: [
    { year: '1859', text: 'Naufrage de la corvette Sané sur la chaussée de Sein.' },
    { year: "1861", text: "Trois tentatives de débarquement sur le rocher échouent." },
    { year: '1867', text: 'Début des travaux : 8 heures de travail effectif la première année.' },
    { year: "1867", text: "Le 16 mai, L'Armorique quitte Brest. Le responsable du chantier note : « temps passé sur la roche, 15 minutes »." },
    { year: '1869', text: 'Pose des premières pierres, en mai.' },
    { year: "1878", text: "Le 15 juin, un canot qui évacue quatorze ouvriers est renversé par une lame. Tous sont repêchés et retournent au chantier le lendemain." },
    { year: "1880", text: "Le 12 août, l'ingénieur en chef Fenoux écrit que « cet exploit impossible est réalisé »." },
    { year: '1881', text: 'Mise en service du feu, le 30 août.' },
    { year: "1908", text: "Le 22 mai, le vapeur danois Oscarshal s'échoue sur la roche Namonic, à deux milles en dedans du phare." },
    { year: '1923', text: 'Incendie dans la cuisine, après 26 jours de tempête.' },
    { year: "1958", text: "Alain Kaminker se noie en filmant la relève d'Ar-Men pour le documentaire La Mer et les Jours." },
    { year: "1971", text: "Le service des gardiens passe à 14 jours au phare et 7 jours de repos. Avant la guerre, c'était 30 jours au phare et 10 à terre." },
    { year: '1990', text: 'Automatisation et départ des derniers gardiens, le 10 avril.' },
  ],
  photos: photosOf('phare-ar-men'),
  archives: [
    {
      year: 'XIXe s.',
      src: `${BASE}photos/phare-ar-men-gravure-1.webp`,
      caption: "« Le Phare d'Ar-Men, sur la chaussée de Sein (Finistère) » : la tour en chantier sur son rocher, ses grues et sa passerelle, au milieu des vagues ; un voilier passe tout près.",
      credit: 'Dessin de Sellier, gravure de presse illustrée, domaine public',
    },
  ],
  videos: [
    {
      title: "Ar-Men en vidéo",
      caption: 'Une courte vidéo sur le phare, publiée sur Facebook.',
      embed: 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent('https://www.facebook.com/reel/875514789916564') + '&show_text=false&width=320',
      page: 'https://www.facebook.com/reel/875514789916564',
      credit: 'Voir la vidéo sur Facebook',
      vertical: true,
    },
  ],
  // Accessibilité (carte d'identité) : phare en mer, fermé au public ; règle GuideMe pour le cocher « visité »
  access: { level: 'non', label: 'Phare en mer', text: "Phare en mer, inaccessible au public. Pour le compter comme visité sur GuideMe, il suffit de l'avoir vu de tes yeux, assez près pour te prendre en photo avec lui : depuis la côte ou lors d'une sortie en mer." },
  practical: [
    { icon: 'warn', title: 'Phare en mer', text: "Inaccessible au public. On l'aperçoit depuis l'île de Sein par temps clair, ou lors de sorties en mer." },
    { icon: 'route', title: "Depuis l'île de Sein", text: 'Vedettes au départ d\'Audierne (Sainte-Évette) ; le phare est à une dizaine de kilomètres à l\'ouest de l\'île.' },
  ],
  sources: [
    { label: "Ministère de la Culture (DRAC Bretagne) : fiche Phare de Kéréon (coût final de 975 000 francs)", url: "https://www.culture.gouv.fr/content/download/132861/file/29_Phare-Kereon.pdf" },
    { label: "Lucien Boulain : Raz de Sein. Légendes, études et monographie de l'île de Sein (1893), rééd. PyréMonde, 2007" },
    { label: "Wikipédia : Phare d'Ar-Men", url: "https://fr.wikipedia.org/wiki/Phare_d%27Ar-Men" },
    { label: "DIRM Nord Atlantique-Manche Ouest : phare d'Ar-Men", url: "https://www.dirm.nord-atlantique-manche-ouest.developpement-durable.gouv.fr/phare-d-ar-men-a76.html?lang=fr" },
    { label: "Archives du Finistère : Ar Men", url: "https://archives.finistere.fr/histoires-animees/expositions-numeriques/phares-et-balises/ar-men" },
    { label: "Parc naturel marin d'Iroise : le phare d'Ar Men", url: "https://parc-marin-iroise.fr/editorial/le-phare-dar-men" },
    { label: "Inventaire du patrimoine (POP) : phare d'Ar-Men", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006202" },
    { label: "Monuments historiques (POP, Mérimée PA29000086) : phare d'Ar-Men, inscrit le 31 décembre 2015, classé le 20 avril 2017", url: "https://pop.culture.gouv.fr/notice/merimee/PA29000086" },
    { label: "Bécédia (Jean-Christophe Fichou, 2019) : Le phare Ar-Men", url: "https://bcd.bzh/becedia/fr/le-phare-ar-men" },
    { label: "Wikipédia : Île de Sein", url: "https://fr.wikipedia.org/wiki/%C3%8Ele_de_Sein" },
  ],
  pois: [],
};
