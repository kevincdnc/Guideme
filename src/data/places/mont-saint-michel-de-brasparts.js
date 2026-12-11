// Fiche : Mont Saint-Michel de Brasparts (sommet sur Saint-Rivoal, ancienne trève de Brasparts)
// Sources lues le 11 décembre 2026 : DREAL Bretagne (liste des sites classés du Finistère : sommet du mont
// Saint-Michel, arrêté du 10 juin 1910), diocèse de Quimper et Léon (notice de Brasparts, chapelle Saint-Michel),
// Wikisource (A. Le Braz, La Légende de la mort, introduction ; F. Abgrall, « Len-ar-Youdic »), et Wikipédia
// (Mont Saint-Michel de Brasparts, Yeun Elez, Réservoir de Saint-Michel, Centrale nucléaire de Brennilis,
// Monts d'Arrée) comme base de départ.
import { C } from './media.js';

export default {
  id: 'mont-saint-michel-de-brasparts',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'legende', 'histoire'],
  title: 'Le mont Saint-Michel de Brasparts, au bord du Yeun',
  shortTitle: 'Mont Saint-Michel de Brasparts',
  commune: 'Saint-Rivoal · Poher',
  coords: [-3.94556, 48.35028],
  category: 'Sommet · Chapelle · Landes et tourbières',
  labels: ['Site classé', 'Parc naturel régional d\'Armorique', 'Natura 2000'],
  protections: [
    { type: 'site-classe', detail: 'sommet du mont Saint-Michel · 1910' },
    { type: 'natura2000', detail: 'Monts d\'Arrée centre et est' },
  ],
  teaser:
    "Une petite chapelle de pierre posée seule tout en haut d'un mont de landes, à 381 mètres : c'est la silhouette la plus célèbre des monts d'Arrée. À tes pieds s'étend le Yeun Elez, ce marais où l'on disait que s'ouvrait la porte des Enfers. Monte au sommet et regarde le ciel tomber sur la lande.",
  hero: {
    src: `${C}/thumb/7/74/Sommet_du_mont_Saint-Michel-de-Brasparts,_Saint-Rivoal,_France.jpg/1280px-Sommet_du_mont_Saint-Michel-de-Brasparts,_Saint-Rivoal,_France.jpg`,
    alt: 'La chapelle Saint-Michel au sommet du mont, au bout du chemin qui monte dans la lande rase',
    credit: 'Édouard Hue, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '381 m', label: 'altitude du sommet, selon la carte IGN', short: 'altitude' },
    { value: '1677', label: 'consécration de la première chapelle en pierre, le 29 septembre', short: 'la chapelle' },
    { value: '450 ha', label: 'surface du lac-réservoir Saint-Michel, au pied du mont', short: 'le lac' },
    { value: '1910', label: 'classement du sommet, le 10 juin', short: 'site classé' },
  ],
  funFact: {
    title: 'Le premier vol libre de Bretagne',
    text: "C'est ici, en 1974, qu'a eu lieu le premier vol libre de Bretagne. Depuis, dès que le vent s'y prête, parapentes et deltaplanes s'élancent des pentes du mont : tu les verras peut-être tourner au-dessus de la chapelle.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le mont Saint-Michel de Brasparts, Menez Mikael ou Tuchenn Mikael en breton, est l'un des sommets des monts d'Arrée. Il culmine à 381 mètres d'altitude et porte à son sommet la chapelle Saint-Michel, fondée en 1672. Il domine à l'est la cuvette du Yeun Elez, ses tourbières et le lac-réservoir Saint-Michel.",
        "Malgré son nom, le sommet se trouve aujourd'hui sur la commune de Saint-Rivoal. Le mont faisait partie de la trève de Saint-Rivoal, rattachée à la paroisse de Brasparts. Quand Saint-Rivoal devient paroisse en 1836, il est précisé que la chapelle restera desservie par le clergé de Brasparts ; la commune de Saint-Rivoal n'est créée qu'en 1925, et le mont a gardé le nom « de Brasparts ».",
        "Le sommet est un site classé depuis le 10 juin 1910. Il appartient au Parc naturel régional d'Armorique et, avec les landes et tourbières qui l'entourent, au site Natura 2000 des monts d'Arrée.",
      ],
    },
    {
      id: 'panorama',
      nav: 'Le panorama',
      title: 'Un balcon sur l\'Arrée',
      paragraphs: [
        "Au nord, la vue file sur la crête rectiligne du Roc'h Trévézel ; à l'est, sur les tourbières du Yeun Elez, le lac Saint-Michel et, au-delà, le massif granitique d'Huelgoat ; au sud, par-delà le bassin de Châteaulin, sur les crêtes déchiquetées des Montagnes Noires. Par temps clair, on devine même le pont de l'Iroise et la baie de Morlaix.",
        "En 1794 ou 1795, Jacques Cambry décrit ce paysage comme « un vaste désert » : « la terre se dépouille d'arbres et de buissons […] elle n'est plus couverte que de bruyères et de rochers ». Le paysage a peu changé depuis, même si les cultures ont gagné sur la lande à la fin du XIXe et au début du XXe siècle.",
        "À un kilomètre au nord-ouest du sommet, vers 300 mètres d'altitude, naît l'Ellez, la rivière qui traverse le Yeun avant de rejoindre l'Aulne.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      title: 'La chapelle des bergers',
      paragraphs: [
        "En 1672, le seigneur de Kermabon, propriétaire du lieu, autorise la construction d'une chapelle au sommet, alors appelé « Motte de Cronon ». Un oratoire provisoire de branchages précède la chapelle de pierre : les pierres sont extraites sur place, les ardoises viennent de Saint-Cadou, la charpente du bois de Bodriec. Elle est consacrée le 29 septembre 1677, jour de la Saint-Michel, et achevée sans doute en 1679.",
        "Très fréquentée à ses débuts, elle reste jusque vers 1860 la chapelle des bergers, qui menaient paître leurs moutons sur la montagne. Abandonnée sous la Révolution, elle n'est plus qu'un tas de pierres en 1806 ; les paroissiens la relèvent en 1820, date portée par le clocher, et elle est consacrée à nouveau en juillet 1821. Elle est encore restaurée en 1892, puis après la Seconde Guerre mondiale.",
        "C'est un édifice très simple : un rectangle avec chevet à pans coupés et un petit clocher coiffé d'un dôme. Deux pardons y étaient célébrés, le 8 mai et le 29 septembre ; on y priait saint Michel pour le beau temps des récoltes et pour les malades. Après l'incendie de 2022, la chapelle a été restaurée et rouverte au début de l'été 2023, avec un nouveau mobilier du designer Ronan Bouroullec.",
      ],
    },
    {
      id: 'yeun',
      nav: 'Le Yeun Elez',
      title: 'Le Yeun Elez et le lac Saint-Michel',
      paragraphs: [
        "Le Yeun Elez est une vaste cuvette marécageuse au cœur des monts d'Arrée. Son nom est un pléonasme : geun et elez désignent tous deux le marais en breton. Sa tourbe, née de la décomposition des sphaignes et des bruyères, a longtemps été exploitée ; on y a retrouvé de grands chênes ensevelis, souvenir du temps où l'Arrée était boisée.",
        "Entre 1929 et 1936, un barrage-voûte est construit à Nestavel, sur la commune de Brennilis, pour réguler le cours de l'Ellez et alimenter l'usine hydroélectrique de Saint-Herbot. Le lac-réservoir Saint-Michel noie alors plus de 400 hectares de marais : il couvre aujourd'hui 450 hectares et retient 13 millions de mètres cubes d'eau.",
        "Sur sa rive est se dresse l'ancienne centrale nucléaire des monts d'Arrée, à Brennilis : mise en service en 1967 et arrêtée en 1985, c'est la première centrale nucléaire de France où un démantèlement a été entrepris, toujours en cours.",
      ],
    },
    {
      id: 'nature',
      nav: 'Landes et tourbières',
      fold: true,
      title: 'Des landes et des tourbières fragiles',
      paragraphs: [
        "Autour du mont, la lande à bruyères et ajoncs et les tourbières du Yeun forment un milieu rare, protégé au titre de Natura 2000. On peut y croiser le courlis cendré, les busards cendré et Saint-Martin, le lézard vivipare, la loutre et, depuis 1968, le castor. Dans les tourbières poussent la linaigrette, aux houppes de coton, la droséra, plante carnivore, la narthécie des marais et une orchidée rarissime, le malaxis des tourbières.",
        "Sur la rive nord du lac, la tourbière du Venec, à Brennilis, est une réserve naturelle depuis 1993. C'est une tourbière bombée encore active : la tourbe y atteint 4 à 5 mètres d'épaisseur.",
        "Le feu reste la grande menace. Du 18 au 21 juillet 2022, en pleine canicule, deux incendies parcourent 1 725 hectares autour du mont ; la chapelle est menacée puis sauvée. Depuis 2004, un troupeau de moutons estive à nouveau sur les flancs du mont lors de la Transhum'Are : la pâture entretient la lande et limite le risque d'incendie.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Les ailes d\'or de saint Michel', text: "En 1798, Jacques Cambry rapporte qu'on voit parfois, « dans les belles nuits », saint Michel « déployer ses ailes d'or et d'azur, et disparoître dans les airs » au-dessus de sa chapelle. Il croyait, comme beaucoup à son époque, qu'un temple du Soleil avait précédé la chapelle." },
        { title: 'Une charpente contre la foudre', text: "Vers 1795, la chapelle est en ruine, l'autel renversé. Les gens emportent sa charpente par petits morceaux : selon Cambry, ce bois « préserve du mauvais vent, des incendies et du tonnerre »." },
        { title: 'Le contrat de 18 brebis', text: "Le 14 octobre 1748, devant notaire, Jan Alain, de Bodenna en Saint-Rivoal, prend en garde 18 brebis et moutons estimés à 31 livres tournois, appartenant à Christophe Le Menez, de Brasparts. Les profits seront partagés de moitié : c'est un « acte de palmage », un contrat de berger typique de la montagne." },
        { title: 'Une auberge contre les brigands', text: "En 1838, une auberge est construite au pied du mont, sur un terrain vendu par la commune de Brasparts, pour sécuriser la route de Quimper à Morlaix, alors infestée de brigands, et abriter les voyageurs l'hiver. Cambry signalait déjà des marais « très-dangereux » où des voitures s'étaient englouties." },
        { title: 'Un monument aux morts renvoyé à Auray', text: "Après la Première Guerre mondiale, un monument du souvenir faillit être bâti au sommet ; les plans étaient prêts en mars 1918. Mais le site étant classé depuis 1910, on y renonça, et le projet fut repris à Sainte-Anne-d'Auray." },
        { title: 'Une antenne géante allemande', text: "Pendant la Seconde Guerre mondiale, l'armée allemande installe au sommet un système de radionavigation pour guider ses bombardiers, une antenne d'acier montée sur un rail circulaire en béton de 22 mètres de diamètre. Pour son socle, elle réutilise les pierres de l'abri des pèlerins. Le rail et deux bunkers sont encore visibles près de la chapelle." },
        { title: 'Le coton des tourbières', text: "Dans le Yeun, la linaigrette, dont la houppe ressemble à du coton, a été récoltée jusqu'à la Première Guerre mondiale pour faire des pansements et des oreillers. Entre les deux guerres, des enfants cueillaient aussi la droséra pour un sirop contre la toux, à l'initiative d'un pharmacien d'Huelgoat." },
        { title: 'Le druide et le dieu Kronan', text: "Le mont s'appelait autrefois la « Motte de Cronon » : on trouve Saint Michel de Croinon en 1674, Saint Michel Cronnon en 1691. Certains druides contemporains y voient le nom d'un ancien dieu, Kronan ; c'est une interprétation, pas un fait établi." },
      ],
    },
  ],
  timeline: [
    { year: '1672', text: 'Décision de construire une chapelle au sommet de la Motte de Cronon.' },
    { year: '1677', text: 'Consécration de la chapelle, le 29 septembre.' },
    { year: 'v. 1795', text: 'Jacques Cambry trouve la chapelle en ruine.' },
    { year: '1820', text: 'Les paroissiens relèvent la chapelle, consacrée à nouveau en 1821.' },
    { year: '1838', text: 'Construction de l\'auberge Saint-Michel, au pied du mont.' },
    { year: '1910', text: 'Classement du sommet, le 10 juin.' },
    { year: '1925', text: 'Création de la commune de Saint-Rivoal, qui englobe le sommet.' },
    { year: '1936', text: 'Achèvement du barrage et du lac-réservoir Saint-Michel.' },
    { year: '1974', text: 'Premier vol libre de Bretagne, sur les pentes du mont.' },
    { year: '1985', text: 'Arrêt de la centrale nucléaire de Brennilis.' },
    { year: '2022', text: 'Incendies de juillet : 1 725 hectares brûlés autour du mont.' },
    { year: '2023', text: 'Réouverture de la chapelle restaurée.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/d/db/Le_mont_Saint_Michel_de_Brasparts_et_sa_chapelle.JPG/1280px-Le_mont_Saint_Michel_de_Brasparts_et_sa_chapelle.JPG`,
      caption: "Le mont Saint-Michel de Brasparts et sa chapelle, posée tout en haut de la crête de landes.",
      credit: "Kergourlay, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Le_mont_Saint_Michel_de_Brasparts_et_sa_chapelle.JPG',
    },
    {
      src: `${C}/thumb/5/56/Chapelle_du_Mont-Saint-Michel-de-Brasparts_(1).JPG/1280px-Chapelle_du_Mont-Saint-Michel-de-Brasparts_(1).JPG`,
      caption: "La chapelle Saint-Michel, reconstruite en 1820 sur le sommet.",
      credit: "Kergourlay, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_du_Mont-Saint-Michel-de-Brasparts_(1).JPG',
    },
    {
      src: `${C}/thumb/e/e2/Chapelle_Saint-Michel_-_int%C3%A9rieur.jpg/1280px-Chapelle_Saint-Michel_-_int%C3%A9rieur.jpg`,
      caption: "L'intérieur de la chapelle Saint-Michel en 2020, avant sa restauration de 2023.",
      credit: "Gzen92, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_Saint-Michel_-_int%C3%A9rieur.jpg',
    },
    {
      src: `${C}/thumb/4/41/163.Botmeur.Le_lac_r%C3%A9servoir_et_le_marais_du_Yeun_Elez_vu_du_sommet_du_mont_Saint-Michel_de_Brasparts.JPG/1280px-163.Botmeur.Le_lac_r%C3%A9servoir_et_le_marais_du_Yeun_Elez_vu_du_sommet_du_mont_Saint-Michel_de_Brasparts.JPG`,
      caption: "Le lac réservoir Saint-Michel et le marais du Yeun Elez, vus du sommet.",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:163.Botmeur.Le_lac_r%C3%A9servoir_et_le_marais_du_Yeun_Elez_vu_du_sommet_du_mont_Saint-Michel_de_Brasparts.JPG',
    },
    {
      src: `${C}/thumb/d/d2/Yeun_Elez_et_r%C3%A9servoir_Saint-Michel.JPG/1280px-Yeun_Elez_et_r%C3%A9servoir_Saint-Michel.JPG`,
      caption: "Le Yeun Elez et le réservoir Saint-Michel, au pied du mont.",
      credit: "Kergourlay, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Yeun_Elez_et_r%C3%A9servoir_Saint-Michel.JPG',
    },
    {
      src: `${C}/thumb/0/0a/Vue_depuis_le_mont_Saint-Michel_de_Brasparts_-_panorama.jpg/1280px-Vue_depuis_le_mont_Saint-Michel_de_Brasparts_-_panorama.jpg`,
      caption: "Le panorama à 360 degrés depuis le sommet du mont.",
      credit: "Gzen92, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Vue_depuis_le_mont_Saint-Michel_de_Brasparts_-_panorama.jpg',
    },
    {
      src: `${C}/thumb/8/87/Monts_d%27Arr%C3%A9e_(vue_du_Mont_Saint-Michel_de_Brasparts).jpg/1280px-Monts_d%27Arr%C3%A9e_(vue_du_Mont_Saint-Michel_de_Brasparts).jpg`,
      caption: "Les crêtes des monts d'Arrée vues du mont Saint-Michel.",
      credit: "Kev22, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Monts_d%27Arr%C3%A9e_(vue_du_Mont_Saint-Michel_de_Brasparts).jpg',
    },
    {
      src: `${C}/thumb/0/02/Mont_Saint-Michel_de_Brasparts_depuis_le_Yeun_Elez,_Finist%C3%A8re,_France-2.jpg/1280px-Mont_Saint-Michel_de_Brasparts_depuis_le_Yeun_Elez,_Finist%C3%A8re,_France-2.jpg`,
      caption: "Le mont et sa chapelle vus depuis le Yeun Elez.",
      credit: "Édouard Hue, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Mont_Saint-Michel_de_Brasparts_depuis_le_Yeun_Elez,_Finist%C3%A8re,_France-2.jpg',
    },
    {
      src: `${C}/thumb/d/d7/Yeun_Elez_Marais_22.JPG/1280px-Yeun_Elez_Marais_22.JPG`,
      caption: "Les tourbières du Yeun Elez, le grand marais au pied du mont.",
      credit: "Lamiot, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Yeun_Elez_Marais_22.JPG',
    },
    {
      src: `${C}/thumb/6/68/190.Saint-Rivoal.Chapelle_du_Mont-St-Michel_sous_la_neige.jpg/1280px-190.Saint-Rivoal.Chapelle_du_Mont-St-Michel_sous_la_neige.jpg`,
      caption: "La chapelle du mont Saint-Michel sous la neige.",
      credit: "Moreau.henri, CC BY-SA 3.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:190.Saint-Rivoal.Chapelle_du_Mont-St-Michel_sous_la_neige.jpg',
    },
    {
      src: `${C}/thumb/3/3c/Tanio%C3%B9_meur_Menez_Mikel_2022.jpg/1280px-Tanio%C3%B9_meur_Menez_Mikel_2022.jpg`,
      caption: "Les incendies de juillet 2022 sur les pentes du mont Saint-Michel.",
      credit: "Yann Gwilhoù, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Tanio%C3%B9_meur_Menez_Mikel_2022.jpg',
    },
    {
      src: `${C}/thumb/9/98/Ciel_%C3%A9toil%C3%A9_au_sommet_du_mont_Saint-Michel-de-Brasparts,_Saint-Rivoal,_France.jpg/1280px-Ciel_%C3%A9toil%C3%A9_au_sommet_du_mont_Saint-Michel-de-Brasparts,_Saint-Rivoal,_France.jpg`,
      caption: "Ciel étoilé au-dessus du sommet et de sa chapelle.",
      credit: "Édouard Hue et XIIIfromTOKYO, CC BY-SA 4.0, Wikimedia Commons",
      page: 'https://commons.wikimedia.org/wiki/File:Ciel_%C3%A9toil%C3%A9_au_sommet_du_mont_Saint-Michel-de-Brasparts,_Saint-Rivoal,_France.jpg',
    },
  ],
  videos: [],
  // Légendes & traditions : récits transmis, à part des faits établis
  legends: [
    {
      kind: 'Légende',
      title: 'Le chien noir du Youdig',
      paragraphs: [
        "Quand l'âme d'un défunt qui avait mal vécu revenait hanter sa maison, on faisait venir un prêtre pour la « conjurer » : il la faisait passer dans le corps d'un chien noir. Commençait alors un long voyage de presbytère en presbytère, jusqu'au vieux recteur de Saint-Rivoal.",
        "Au coucher du soleil, les deux prêtres, nu-pieds, entraient dans le marais du Yeun Elez jusqu'à mi-jambes et lançaient le chien dans le Youdig, un trou d'eau sans fond au cœur des tourbières. Il fallait alors se jeter à plat ventre et se boucher les oreilles : la terre tremblait et d'horribles clameurs déchiraient l'air.",
        "Dans la version de François Abgrall, c'est Yann Jézéquel, le sacristain de Botmeur, qui mène un grand chien jaune de presbytère en presbytère, en recevant chaque fois deux écus. Au bord du Youdig, le chien s'arrache de sa laisse et plonge dans l'eau bouillonnante, au milieu d'un fracas de tonnerre. Il ne reste qu'une touffe de poils roux accrochée aux saules.",
      ],
      truth: "C'est un récit de conjuration des âmes, connu sous plusieurs variantes. Anatole Le Braz en a transcrit une dans La Légende de la mort ; François Abgrall, né à Botmeur, a mis par écrit celle qu'il entendait aux veillées. Les feux follets, les feux de tourbe qui couvaient parfois des mois et les gens égarés dans le marais par le brouillard ont pu nourrir ces croyances.",
      teller: "Anatole Le Braz (1893) ; François Abgrall, « Len-ar-Youdic », Contes du Yun (1935)",
      source: { label: 'Wikisource : François Abgrall, « Len-ar-Youdic »', url: 'https://fr.wikisource.org/wiki/Len-ar-Youdic' },
    },
    {
      kind: 'Tradition',
      title: 'La porte des Enfers',
      paragraphs: [
        "Pour les gens de l'Arrée, le Yeun Elez était l'entrée du monde des morts. Les âmes y descendaient dans les entrailles de la terre, par un trou vaseux, le Youdig, la « petite bouillie », dont l'eau se mettait parfois à bouillir. Malheur aux curieux qui s'en approchaient : on n'entendait plus jamais parler d'eux.",
        "La nuit, on entendait parfois des aboiements furieux : c'était la meute des âmes conjurées. Alors, dit-on, une lumière jaillissait au-dessus de la chapelle, saint Michel apparaissait, abaissait son glaive vers le Yeun, et tout rentrait dans l'ordre.",
      ],
      quote: { text: 'Une sorte de vestibule des palais souterrains de la mort.', lang: 'fr', translation: 'Anatole Le Braz, à propos du Yeun Elez (La Légende de la mort, 1902).' },
      truth: "Anatole Le Braz rapproche le Yeun Elez du Loch Derg irlandais, autre entrée légendaire de l'autre monde ; il y voit, avec l'îlot de Tévennec, l'une des deux formes bretonnes du séjour des morts, l'une souterraine, l'autre marine.",
      teller: 'Anatole Le Braz, La Légende de la mort chez les Bretons armoricains',
      source: { label: 'Wikisource : A. Le Braz, La Légende de la mort, introduction', url: 'https://fr.wikisource.org/wiki/La_l%C3%A9gende_de_la_mort_chez_les_Bretons_armoricains/Introduction' },
    },
    {
      kind: 'Tradition',
      title: 'Le cercle magique des démons',
      paragraphs: [
        "À Brasparts, on racontait que les démons chassés du corps des possédés étaient enchaînés dans un cercle magique, tout en haut du mont Saint-Michel.",
        "Celui qui mettait le pied dans ce cercle devait courir toute la nuit sans pouvoir s'arrêter. Aussi, la nuit, personne n'osait traverser ces montagnes.",
      ],
      truth: "Jacques Cambry rapporte cette croyance dans son Voyage dans le Finistère, publié en 1798. Elle fait écho au rôle de saint Michel, chef des armées célestes et vainqueur du démon, à qui sont dédiés tant de sommets.",
      teller: 'Jacques Cambry, Voyage dans le Finistère (1798)',
      source: { label: 'Wikipédia : Mont Saint-Michel de Brasparts (citation de Cambry)', url: 'https://fr.wikipedia.org/wiki/Mont_Saint-Michel_de_Brasparts' },
    },
    {
      kind: 'Légende',
      title: 'Les pierres de Fanch Favennec',
      paragraphs: [
        "Quand on commença la chapelle, les hommes montaient les pierres à dos. Épuisés, ils abandonnèrent le chantier et redescendaient la montagne quand ils croisèrent Fanch Favennec, un paysan de Roquinarc'h qui charriait du foin.",
        "Apprenant qu'ils renonçaient à bâtir la maison du saint, il leur promit toutes les pierres qu'il faudrait. Il chargea sa charrette, fouetta ses chevaux et monta sans peine jusqu'au sommet, où jamais attelage n'était arrivé avec une telle charge. Nul doute que saint Michel l'avait aidé.",
      ],
      truth: "Le registre des comptes de la chapelle, conservé depuis 1672, montre que les pierres ont été extraites sur place ou tout près, et que trois « bestes », des bœufs probablement, ont servi à charrier les matériaux.",
      teller: 'Tradition locale',
      source: { label: 'Wikipédia : Mont Saint-Michel de Brasparts', url: 'https://fr.wikipedia.org/wiki/Mont_Saint-Michel_de_Brasparts' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Une petite route part de la D785, entre Brasparts et Morlaix, et monte jusqu'à un parking sous le sommet ; des escaliers mènent ensuite à la chapelle." },
    { icon: 'hike', title: 'Randonnée', text: "Plusieurs sentiers relient le mont aux landes, au Yeun Elez et au lac Saint-Michel. Pour la vue, préfère un temps sec et dégagé : le sommet est souvent dans la brume." },
    { icon: 'warn', title: 'Site fragile', text: "Landes et tourbières brûlent facilement : aucun feu, aucun mégot, et reste sur les chemins. Les tourbières sont dangereuses hors sentier." },
    { icon: 'info', title: 'Vent et vol libre', text: "Le sommet est très exposé au vent : prévois une couche chaude, même l'été. Parapentes et deltaplanes y décollent quand la météo le permet." },
  ],
  sources: [
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (sommet du mont Saint-Michel, 10 juin 1910)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'Diocèse de Quimper et Léon : notice de Brasparts (chapelle Saint-Michel)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/BRASPART.pdf' },
    { label: 'Wikisource : A. Le Braz, La Légende de la mort chez les Bretons armoricains, introduction', url: 'https://fr.wikisource.org/wiki/La_l%C3%A9gende_de_la_mort_chez_les_Bretons_armoricains/Introduction' },
    { label: 'Wikisource : François Abgrall, « Len-ar-Youdic », Contes du Yun', url: 'https://fr.wikisource.org/wiki/Len-ar-Youdic' },
    { label: 'Wikipédia : Mont Saint-Michel de Brasparts', url: 'https://fr.wikipedia.org/wiki/Mont_Saint-Michel_de_Brasparts' },
    { label: 'Wikipédia : Yeun Elez', url: 'https://fr.wikipedia.org/wiki/Yeun_Elez' },
    { label: 'Wikipédia : Réservoir de Saint-Michel', url: 'https://fr.wikipedia.org/wiki/R%C3%A9servoir_de_Saint-Michel' },
    { label: 'Wikipédia : Centrale nucléaire de Brennilis', url: 'https://fr.wikipedia.org/wiki/Centrale_nucl%C3%A9aire_de_Brennilis' },
    { label: 'Wikipédia : Monts d\'Arrée', url: 'https://fr.wikipedia.org/wiki/Monts_d%27Arr%C3%A9e' },
  ],
  pois: [
    { name: 'Chapelle Saint-Michel', coords: [-3.94556, 48.35028] },
  ],
};
