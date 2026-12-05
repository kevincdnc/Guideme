// Fiche : Chapelle et calvaire Notre-Dame de Quilinen (Landrévarzec)
// Sources lues le 5 décembre 2026 : POP Mérimée PA00090046 et dossier d'Inventaire IA29005115 ; POP Palissy PM29005822 ;
// diocèse de Quimper, notice LANDREVA ; infobretagne (Landrévarzec, d'après le chanoine Abgrall et le procès-verbal de 1648) ;
// Bulletin de la Société archéologique du Finistère 1893 : J.-M. Abgrall, « Chapelles et calvaires de Saint-Vénec
// et de Notre-Dame de Quélénen » ; office de tourisme de Quimper Cornouaille (Landrévarzec) ; Open Agenda (JEP 2022) ;
// Wikipédia (Chapelle Notre-Dame de Quilinen) comme base de départ.
import { C } from './media.js';

export default {
  id: 'quilinen',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: "Quilinen, le calvaire en étoile et la roue de Fortune",
  shortTitle: 'Quilinen',
  commune: 'Landrévarzec · Glazik',
  coords: [-4.06599, 48.07934],
  category: 'Chapelle · Calvaire',
  protections: [{ type: 'mh-classe', detail: 'Chapelle, calvaire et fontaine · 1990' }],
  teaser:
    "Au bord de l'ancienne route de Châteaulin, un calvaire pas comme les autres pointe vers le ciel : deux triangles de granit emboîtés, peuplés d'apôtres et de larrons qui se tordent. Juste derrière, la chapelle restaurée a révélé une rare roue de Fortune du XVIe siècle cachée sous les enduits. Fais le tour du calvaire, puis entre voir la roue tourner.",
  hero: {
    src: `${C}/thumb/0/07/Landr%C3%A9varzec_%2829%29_Quilinen_Chapelle_01.jpg/1280px-Landr%C3%A9varzec_%2829%29_Quilinen_Chapelle_01.jpg`,
    alt: 'Le calvaire de Quilinen devant la chapelle Notre-Dame',
    credit: 'GO69, CC BY-SA 3.0, Wikimedia Commons',
  },
  facts: [
    { value: '2', label: 'massifs triangulaires emboîtés forment la base du calvaire', short: 'triangles' },
    { value: '1621', label: 'date des peintures murales retrouvées dans la chapelle nord', short: 'peintures' },
    { value: '4 ans', label: 'de chantier, de 2013 à 2017, pour restaurer la chapelle', short: 'restauration' },
  ],
  funFact: {
    title: 'Une côte de baleine dans la chapelle',
    text: "En 1893, le chanoine Abgrall trouve au bas de la chapelle, à côté d'une vieille roue à clochettes brisée, une côte de baleine. Il pense qu'un marin l'a offerte à Notre-Dame en ex-voto, ou comme curiosité, loin de toute côte.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Notre-Dame de Quilinen se trouve dans un hameau de Landrévarzec, au nord de Quimper, au bord de l'ancienne route de Quimper à Châteaulin. Avant la Révolution, c'était l'église d'une trève, une succursale de la grande paroisse de Briec ; elle n'a rejoint Landrévarzec qu'en 1843.",
        "Son calvaire est l'un des plus originaux de Bretagne : au lieu d'un socle carré, deux massifs triangulaires se superposent en se décalant, comme une étoile, et portent les apôtres en étages. Pour l'Inventaire du patrimoine, c'est l'un des calvaires les plus remarquables de Cornouaille, sans doute du premier tiers du XVIe siècle.",
        "La chapelle, du XVe siècle, a été restaurée de 2013 à 2017. Le chantier a fait réapparaître des peintures murales, dont une rare roue de Fortune. La chapelle avec ses peintures, le calvaire et la fontaine sont classés monuments historiques depuis 1990.",
      ],
    },
    {
      id: 'calvaire',
      nav: 'Le calvaire',
      title: 'Un calvaire en étoile',
      paragraphs: [
        "Le calvaire se dresse à l'angle sud-est de l'enclos, à cinq ou six mètres de la chapelle. En 1893, le chanoine Abgrall le décrit ainsi : « deux massifs triangulaires se superposant et se compénétrant ». Le décalage des deux triangles dessine une étoile à six branches. Tout autour du second socle, les apôtres se tiennent sur des consoles en forme de cariatides, à des hauteurs différentes, ce qui donne à l'ensemble son élan.",
        "Au pied de la croix, devant, la Vierge de Pitié tient le corps de son fils ; plus haut se tiennent les saintes femmes et saint Jean. Au dos, la Vierge porte l'Enfant, Marie-Madeleine tient son vase de parfum, et tout en haut, derrière le crucifix, apparaît le Christ ressuscité. Parmi les saints, on reconnaît saint Yves.",
        "Les deux larrons, surtout celui de gauche, se tordent « dans des convulsions étranges ». Abgrall doutait qu'un sculpteur moderne ose les traiter avec autant d'audace. Il avait aussi repéré des traces de peinture dans les plis des vêtements : le calvaire était à l'origine peint et doré. « Il ne me déplairait pas de voir l'admirable calvaire de Quilinen avec ses enluminures anciennes », écrivait-il.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      title: 'Une église de trève et de seigneurs',
      paragraphs: [
        "La chapelle est bâtie au troisième quart du XVe siècle, probablement par Guillaume II de Kerguélen, marié en 1449 à Blanche de Launay, héritière de Penanjeun. Leurs armes, un croissant d'or sur fond d'azur pour Penanjeun, reviennent partout. En 1495, le recteur Thomas Furic lègue dix sous à Notre-Dame de Quilinen. Une clé de voûte du chœur porte l'hermine des ducs de Bretagne.",
        "Le plan en équerre réunit l'église des fidèles et une grande chapelle seigneuriale au nord, celle des Penanjeun-Launay. L'Inventaire y voit un plan « en demi-tau », dont l'un des modèles est la collégiale du Folgoët. Le chœur et cette chapelle sont voûtés d'ogives en pierre, une rareté dans les chapelles bretonnes, quand la nef se contente d'un lambris de bois.",
        "Au sud, le porche abrite une Annonciation en calcaire dont la qualité évoque l'art de cour de la Loire au milieu du XVe siècle. Sur les phylactères, on lit « AVE GRATIA PLENA » et « NOTRE DAME DE BONNES NOUVELLES ». Abgrall jugeait ce porche « absolument analogue » à celui de Notre-Dame-des-Fontaines, à Gouézec.",
      ],
    },
    {
      id: 'peintures',
      nav: 'Les peintures',
      title: 'Ce que la restauration a révélé',
      fold: true,
      paragraphs: [
        "La tempête d'octobre 1987 avait durement touché la chapelle ; la charpente de la nef a été refaite en 1991. Le grand chantier de 2013 à 2017 a permis de retirer les badigeons. Sur le mur sud du chœur est apparue une roue de Fortune du XVIe siècle, un thème rare : la roue fait monter puis chuter les hommes, pour rappeler la fragilité de la puissance. Dans la chapelle nord, on a retrouvé des peintures murales datées de 1621.",
        "Lève les yeux dans le chœur : la voûte de pierre est percée de trous par lesquels passaient jadis les cordes des cloches. Le clocher se trouvait à l'origine au-dessus de l'arc du chœur, comme le montrent les piliers massifs et les gros contreforts. En 1868, l'architecte diocésain Joseph Bigot l'a déplacé sur le pignon ouest.",
        "Dans le bras nord, au-dessus du groupe de saint Yves entre le riche et le pauvre, une petite charpente fixée au mur rappelle la roue garnie de clochettes qui formait autrefois un carillon. L'arc triomphal garde sa poutre de gloire, avec le Christ en croix, la Vierge et saint Jean, et deux anges qui recueillent le sang du Christ dans des calices.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Notre-Dame de Bonne-Nouvelle', text: "En breton, la Vierge de l'Annonciation du porche est invoquée sous le nom d'Itroun Varia Kelou Mad, que le chanoine Abgrall traduit par « Notre-Dame de Bonne-Nouvelle » : kelou mad signifie « bonnes nouvelles »." },
        { title: 'Le bout du marais', text: "Le manoir de Penanjeun, dont les seigneurs ont financé la chapelle, se trouve à environ un kilomètre au sud. Le chanoine Abgrall explique son nom breton, Penn-ar-Yun, par « le bout du marais »." },
        { title: 'Un nom venu du pays de Galles ?', text: "Pour le toponymiste Bernard Tanguy, le nom de Quilinen viendrait du saint gallois Celynin, honoré à Llanpumsaint, au pays de Galles. Une étymologie populaire, que Wikipédia qualifie d'apocryphe, préfère y voir ki ar linenn, « le chien de la ligne » : un chien aurait déplacé le tracé du plan de la chapelle." },
        { title: 'Quélénen, Killinen, Kilinenn', text: "Le nom s'écrit de bien des façons. En 1893, Abgrall titre son article « Notre-Dame de Quélénen » ; la même année, le peintre Yan' Dargent intitule son tableau « Ancien calvaire de Killinen » ; aujourd'hui, la forme bretonne Kilinenn apparaît dans les programmes des Journées du patrimoine." },
        { title: "Le procès-verbal de 1648", text: "En 1648, un procès-verbal décrit l'église comme « superbement bâtie de pierres de taille et d'une structure somptueuse tant par dehors que par dedans ». Il détaille les vitraux armoriés, où des chevaliers et des dames en prière portaient les armes de Kerguélen et de Penanjeun." },
        { title: 'Une croix de 1655', text: "La croix de procession en argent porte l'inscription « LAN 1655. POVR NOSTRE DAME DE QILINEN », avec une faute d'orthographe. Elle est conservée, avec un calice de la chapelle, dans l'église de Landrévarzec." },
        { title: 'Un drame au manoir', text: "En 1736, on inhume dans la chapelle François de Kerguélen, prêtre de 28 ans, mort au manoir de Penanjeun « après descente de justice » : selon infobretagne, il aurait été tué par son frère, parce qu'il refusait de payer les dettes du manoir." },
        { title: 'Un turban de Kerdévot', text: "Dans la Descente de croix de Quilinen, au style très flamand, Marie-Madeleine porte une sorte de turban noué sous le menton. Abgrall en retrouvait la mode chez un personnage du retable de Kerdévot et dans la Mise au tombeau de Rosporden." },
        { title: 'Le prêtre réfractaire', text: "Sous la Révolution, le curé de Quilinen, Guillaume L'Abbé, refuse de prêter serment. Il est déporté en Espagne et l'on n'entend plus parler de lui." },
        { title: 'Le cousin de Saint-Vénec', text: "À quelques kilomètres, à Briec, le calvaire de Saint-Vénec repose lui aussi sur une base triangulaire. Abgrall les a étudiés ensemble en 1893 et jugeait celui de Quilinen « supérieur comme exécution et comme pittoresque »." },
      ],
    },
  ],
  timeline: [
    { year: '1449', text: 'Guillaume II de Kerguélen épouse Blanche de Launay, héritière de Penanjeun : le couple construira sans doute la chapelle.' },
    { year: '1495', text: 'Le recteur Thomas Furic lègue dix sous à Notre-Dame de Quilinen ; la chapelle est alors achevée.' },
    { year: 'XVIe s.', text: 'Érection du calvaire à base triangulaire et peinture de la roue de Fortune dans le chœur.' },
    { year: '1621', text: 'Peintures murales dans la chapelle seigneuriale nord.' },
    { year: '1648', text: 'Procès-verbal des prééminences, qui décrit les vitraux armoriés.' },
    { year: '1785', text: "Le cimetière qui entoure la chapelle est refait et béni." },
    { year: '1868', text: "Le clocher est déplacé du centre de l'édifice vers le pignon ouest par Joseph Bigot." },
    { year: '1893', text: "Le chanoine Abgrall publie son étude ; Yan' Dargent peint le calvaire." },
    { year: '1990', text: 'Classement de la chapelle, de ses peintures, du calvaire et de la fontaine au titre des monuments historiques.' },
    { year: '2013-2017', text: 'Restauration de la chapelle : réapparition de la roue de Fortune et des peintures de 1621.' },
  ],
  archives: [
    {
      src: `${C}/8/8f/Ancien_calvaire_de_Killinen%2C_pr%C3%A8s_de_Quimper.jpg`,
      year: '1893',
      caption: "« Ancien calvaire de Killinen, près de Quimper », tableau de Yan' Dargent",
      credit: "Yan' Dargent, domaine public",
      page: 'https://commons.wikimedia.org/wiki/File:Ancien_calvaire_de_Killinen,_pr%C3%A8s_de_Quimper.jpg',
    },
    {
      src: `${C}/e/e5/Quilinen_1903.jpg`,
      year: 'av. 1903',
      caption: 'Le calvaire de Quilinen dessiné par A. Karl',
      credit: 'A. Karl, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Quilinen_1903.jpg',
    },
    {
      src: `${C}/thumb/0/09/Brest_n%C3%A9gatives._%2C_Calvaire_de_Quilinen_-_btv1b101074968.jpg/1280px-Brest_n%C3%A9gatives._%2C_Calvaire_de_Quilinen_-_btv1b101074968.jpg`,
      year: 'début XXe s.',
      caption: 'Le calvaire photographié sur plaque de verre',
      credit: 'Auteur inconnu, domaine public (Gallica)',
      page: 'https://commons.wikimedia.org/wiki/File:Brest_n%C3%A9gatives._,_Calvaire_de_Quilinen_-_btv1b101074968.jpg',
    },
    {
      src: `${C}/1/1d/Calvaire_de_Quilinen_Villard.jpg`,
      year: 'v. 1920',
      caption: 'Le calvaire sur une carte postale Villard',
      credit: 'Joseph-Marie Villard, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Calvaire_de_Quilinen_Villard.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/4/41/Chapelle_de_Quilinen_27.jpg/1280px-Chapelle_de_Quilinen_27.jpg`,
      caption: 'La chapelle après la restauration',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Quilinen_27.jpg',
    },
    {
      src: `${C}/thumb/3/35/Landr%C3%A9varzec_Quilinen_Calavire_Sued.jpg/1280px-Landr%C3%A9varzec_Quilinen_Calavire_Sued.jpg`,
      caption: 'Le calvaire et ses deux socles triangulaires',
      credit: 'Manfred Escherig, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Landr%C3%A9varzec_Quilinen_Calavire_Sued.jpg',
    },
    {
      src: `${C}/thumb/7/70/Landr%C3%A9varzec_Quilinen_Calavire_Pieta.jpg/1280px-Landr%C3%A9varzec_Quilinen_Calavire_Pieta.jpg`,
      caption: 'La Vierge de Pitié au pied de la croix',
      credit: 'Manfred Escherig, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Landr%C3%A9varzec_Quilinen_Calavire_Pieta.jpg',
    },
    {
      src: `${C}/thumb/5/56/Chapelle_de_Quilinen_28.jpg/1280px-Chapelle_de_Quilinen_28.jpg`,
      caption: 'Le calvaire après sa restauration',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Quilinen_28.jpg',
    },
    {
      src: `${C}/thumb/a/a9/094_ND_de_Quilinen.JPG/1280px-094_ND_de_Quilinen.JPG`,
      caption: 'Peintures murales dégagées pendant la restauration',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:094_ND_de_Quilinen.JPG',
    },
    {
      src: `${C}/thumb/7/78/Chapelle_de_Quilinen_12.jpg/1280px-Chapelle_de_Quilinen_12.jpg`,
      caption: 'La voûte de pierre du chœur, percée pour les cordes des cloches',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Quilinen_12.jpg',
    },
    {
      src: `${C}/thumb/d/d9/Chapelle_de_Quilinen_18.jpg/1280px-Chapelle_de_Quilinen_18.jpg`,
      caption: 'La Descente de croix du bas-côté nord',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Quilinen_18.jpg',
    },
    {
      src: `${C}/thumb/9/92/Chapelle_de_Quilinen_04.jpg/1280px-Chapelle_de_Quilinen_04.jpg`,
      caption: 'Saint Yves et, au-dessus, le support de la roue à carillon',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Quilinen_04.jpg',
    },
  ],
  videos: [],
  legends: [],
  practical: [
    { icon: 'car', title: 'Accès', text: "Au hameau de Quilinen, sur la commune de Landrévarzec, au nord de Quimper, au bord de l'ancienne route de Quimper à Châteaulin. En 1893, Abgrall situait la chapelle près de la borne kilométrique n° 11 depuis Quimper." },
    { icon: 'clock', title: 'Ouverture', text: "Selon l'office de tourisme : en juillet et août, tous les jours de 14 h à 18 h ; d'octobre à juin, le troisième dimanche du mois de 14 h à 17 h. Le calvaire et la fontaine se voient à toute heure. Vérifie avant de venir." },
    { icon: 'users', title: 'Visites guidées', text: "Des visites guidées gratuites ont été proposées pendant les Journées européennes du patrimoine (« chapelle de Kilinenn »). Renseigne-toi auprès de l'office de tourisme de Quimper Cornouaille (02 98 53 04 05)." },
    { icon: 'pin', title: 'À voir sur place', text: "La fontaine Notre-Dame, à 30 ou 40 mètres au nord-est du chevet, porte sur sa façade les armes au croissant des Penanjeun-Launay." },
    { icon: 'church', title: 'Lieu de culte', text: "La chapelle appartient à la commune et reste un lieu de prière : reste discret si un office est en cours." },
  ],
  sources: [
    { label: 'Ministère de la Culture, POP (Mérimée) : chapelle Notre-Dame de Quilinen, PA00090046', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090046' },
    { label: 'Inventaire général du patrimoine culturel (Région Bretagne), POP : chapelle Notre-Dame de Quilinen, IA29005115', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29005115' },
    { label: "Inventaire du patrimoine de Bretagne : dossier « Chapelle Notre-Dame de Quilinen, Landrévarzec » (PDF)", url: 'https://relecture.patrimoine.bzh/dossier/pdf/a975043e-5991-4e0a-a464-ce66f82e8f58/chapelle-notre-dame-de-quilinen-landrevarzec.pdf' },
    { label: 'Ministère de la Culture, POP (Palissy) : niche abritant une Vierge à l\'Enfant, XVIIIe siècle, PM29005822', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29005822' },
    { label: 'Diocèse de Quimper et Léon : notice de la paroisse et des chapelles de Landrévarzec (LANDREVA)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/LANDREVA.pdf' },
    { label: 'Infobretagne : Landrévarzec, histoire et patrimoine (d\'après le chanoine Abgrall et le procès-verbal de 1648)', url: 'http://www.infobretagne.com/landrevarzec.htm' },
    { label: 'Bulletin de la Société archéologique du Finistère, 1893 : J.-M. Abgrall, « Chapelles et calvaires de Saint-Vénec et de Notre-Dame de Quélénen »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1893.html' },
    { label: 'Bulletin de la Société archéologique du Finistère, 1893, texte intégral (PDF)', url: 'https://societe-archeologique.du-finistere.org/telechargement/telecharger_bulletin.php?fic=saf1893' },
    { label: 'Office de tourisme de Quimper Cornouaille : Landrévarzec (chapelle de Quilinen, horaires)', url: 'https://www.quimper-tourisme.bzh/quimper-et-le-pays-glazik/landrevarzec/' },
    { label: 'Open Agenda : Journées européennes du patrimoine 2022, visite guidée de la chapelle de Kilinenn', url: 'https://openagenda.com/jep-2022-bretagne/events/visite-guidee-a-la-chapelle-de-kilinenn' },
    { label: 'Wikimedia Commons : catégorie Chapelle Notre-Dame de Quilinen', url: 'https://commons.wikimedia.org/wiki/Category:Chapelle_Notre-Dame_de_Quilinen' },
    { label: 'Wikipédia : Chapelle Notre-Dame de Quilinen', url: 'https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame_de_Quilinen' },
  ],
  pois: [],
};
