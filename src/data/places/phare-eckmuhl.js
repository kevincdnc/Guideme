// Fiche : Phare d'Eckmühl (Penmarc'h)
// Enrichie le 5 décembre 2026 : commune de Penmarc'h (naufrage du 23 mai 1925, discours du centenaire, Papa Poydenot,
// « Penmarc'h d'hier et d'aujourd'hui »), saint-guenole.net (chronologies 1924, 1925, 1926, rochers), notice Dastum.
// Veille du 5 décembre 2026 : sources en breton traduites (Office public de la langue bretonne, études toponymiques), POP PA29000049.
import { C } from './media.js';
import { heroOf } from './phares-media.js';

export default {
  id: 'phare-eckmuhl',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire', 'legende'],
  title: "Phare d'Eckmühl, le géant de Penmarc'h",
  shortTitle: "Phare d'Eckmühl",
  commune: "Penmarc'h · Pays bigouden",
  coords: [-4.37278, 47.79833],
  category: 'Phare · Patrimoine',
  labels: ['Monument historique', 'Ouvert à la visite'],
  teaser:
    "Plus de 60 mètres de granit, payés par la fille d'un maréchal de Napoléon pour « racheter les larmes » de la guerre. Dedans, une rampe de bronze et des murs d'opaline t'attendent, comme dans un palais. Grimpe les 307 marches et monte jusqu'à la lanterne.",
  hero: heroOf('phare-eckmuhl', {
    src: `${C}/thumb/0/03/Phare_d%27eckmuhl_%288142813134%29.jpg/1280px-Phare_d%27eckmuhl_%288142813134%29.jpg`,
    alt: "Le phare d'Eckmühl, tour octogonale de granit, sur la pointe de Penmarc'h",
    credit: 'Jean-Jacques Abalain, CC BY 2.0, Wikimedia Commons',
  }),
  lighthouse: {
    built: '1893 à 1897',
    lit: '17 octobre 1897',
    height: '60 m, en granit de Kersanton',
    elevation: '64,80 m au-dessus de la mer',
    range: '23,5 milles, environ 43,5 km',
    light: '1 éclat blanc toutes les 5 secondes',
    keepers: "Gardé jusqu'au 19 octobre 2007",
    visit: 'Ouvert à la visite (payant) : 307 marches jusqu\'à la lanterne',
    visitors: 'Près de 55 000 entrées en 2009',
    protection: 'Classé monument historique (2011)',
    plan: {
      src: 'plans/phare-eckmuhl.jpg', // copie locale du fichier Commons (CC0)
      caption: 'Élévation et coupe verticale',
      credit: 'Archives nationales (F/14), CC0',
      page: "https://commons.wikimedia.org/wiki/File:Phare_d%27Eckm%C3%BChl_-_plans.jpg",
    },
  },
  facts: [
    { value: '1897', label: 'inauguration, le 17 octobre' },
    { value: '60 m', label: 'de hauteur, en granit de Kersanton' },
    { value: '43,5 km', label: 'de portée (23,5 milles)' },
    { value: '55 000', label: 'visiteurs en 2009' },
  ],
  records: [
    { medal: 'or', scope: 'Monde', title: 'Le phare le plus puissant du monde en 1901', text: 'À égalité avec le Créac\'h, à Ouessant.', more: "Électrifié dès sa mise en service, le phare fonctionne d'abord grâce à des machines à vapeur qui brûlent 125 tonnes de charbon par an. En 1901, avec le phare du Créac'h, à Ouessant, c'est le phare le plus puissant du monde. Son feu porte aujourd'hui à 23,5 milles." },
    { medal: 'or', scope: 'France', title: 'Le premier phare de France à deux optiques', text: 'Un faisceau plus puissant pour la même électricité.', more: "La lanterne de quatre mètres de diamètre abrite deux optiques jumelles, une première en France. Elles tournent sur un bain de 100 kilos de mercure et lancent un éclat toutes les cinq secondes." },
  ],
  funFact: { title: '290 marches en 46 secondes', text: 'Le record du « Championnat du monde de l\'ascension du phare d\'Eckmühl » est de 46 s 54, établi en 2015.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Sur la pointe de Saint-Pierre, à Penmarc'h, au sud-ouest du pays bigouden, le phare d'Eckmühl veille sur l'une des côtes les plus dangereuses de France, hérissée de récifs. Haut de plus de 60 mètres, c'est le plus grand des trois phares du site, à côté de la « Vieille tour » du XVe siècle et de l'ancien phare de 1835.",
        "En breton, le phare d'Eckmühl s'appelle Tour-tan Sant Pêr, « le phare de Saint-Pierre » (traduit du breton par l'Office public de la langue bretonne) : tour-tan, le mot breton pour « phare », est formé de tour et de tan, « feu ». Le nom vient de la tour de la chapelle Saint-Pierre, aménagée autrefois avec des feux, que le grand phare a remplacée. On l'appelle parfois Tour-tan bras Sant Pêr, « le grand phare », et son prédécesseur Tour-tan bihan, « le petit ». En 1794, Jacques Cambry écrit qu'« on construit un phare à Penmarck » et qu'« il n'en est point de plus nécessaire aux marins ». Le jour de sa visite, l'écume portée par le vent du sud-ouest lui cache le phare et la tour carrée. En 1835, le chevalier de Fréminville décrit la tour de l'église Saint-Pierre : une tour carrée très solide, « qui servait à la fois de défense et de clocher », percée de meurtrières pour des arquebuses à croc.",
        "La pointe reste exposée à la mer. Dans la nuit du 8 au 9 janvier 1924, une tempête et un raz de marée ravagent Penmarc'h. La presse parisienne décrit les champs entre Penmarc'h, Saint-Pierre et Saint-Guénolé changés en lac, et note que « la route entre l'ancien et le nouveau phare est défoncée ».",
        "Inauguré le 17 octobre 1897, il est entièrement bâti en granit de Kersanton. Une première inscription aux monuments historiques, en 2005, a été annulée. Il est classé par arrêté du 23 mai 2011, avec l'ancien phare de Penmarc'h.",
        "Le phare attire les visiteurs depuis longtemps. Dès la fin du XIXe siècle, les touristes arrivés en train à Quimper font le voyage jusqu'à la pointe : à Penmarc'h, il faut visiter le phare d'Eckmühl et les rochers de Saint-Guénolé, rendus célèbres par le drame de 1870. Aujourd'hui, selon les entrées payantes, c'est la première attraction touristique du pays bigouden et la sixième du Finistère, avec près de 55 000 entrées en 2009. La visite mène, par 307 marches, jusqu'à la lanterne.",
        "Au pied de la tour, une fresque monumentale a été peinte en 1997 sur les murs de l'enceinte. Son histoire est racontée dans l'un des courts métrages « Penmarc'h, d'hier et d'aujourd'hui » proposés par la commune.",
      ],
    },
    {
      id: 'legs',
      nav: 'Le legs',
      title: 'Un phare pour racheter les larmes',
      paragraphs: [
        "Le 9 décembre 1892, une nouvelle inattendue arrive : la marquise Adélaïde-Louise d'Eckmühl de Blocqueville lègue 300 000 francs pour construire un phare. Il devra s'appeler « phare d'Eckmühl », en l'honneur de son père, le maréchal Davout, prince d'Eckmühl, du nom de la bataille qu'il mena en Bavière en 1809.",
        "La marquise espère ainsi que « les larmes versées par la fatalité des guerres » soient rachetées par les vies sauvées en mer. Pour respecter ses vœux, les ingénieurs font appel à un architecte parisien, Paul Marbeau, pour la décoration de la tour : une première dans l'histoire moderne des phares.",
        "Les travaux commencent en septembre 1893 et durent quatre ans. Ils coûtent 640 000 francs, plus du double du legs. Le granit, taillé à Brest, arrive par la mer jusqu'au port de Kérity. Le chantier connaît un grave accident : une chaîne d'échafaudage casse, et sept ouvriers font une chute de dix mètres.",
        "L'inauguration était prévue en septembre 1895. Elle n'a lieu que deux ans plus tard. Selon l'Inventaire, les pierres arrivaient mal de la rade de Brest et leur prix montait, les équipes de maçons manquaient de bras, et certaines plaques d'opaline étaient de qualité douteuse. L'entrepreneur parisien Vabre a multiplié les réclamations, et l'administration a fini par solder les comptes à l'amiable.",
      ],
    },
    {
      id: 'palais',
      nav: 'À l\'intérieur',
      title: 'Un palais de lumière',
      paragraphs: [
        "L'intérieur est d'un luxe rare pour un phare. La cage d'escalier est tapissée de carreaux d'opaline bleutée fabriqués par Saint-Gobain, qui diffusent la lumière et gardent la tour au sec. L'escalier à vis compte 272 marches de granit, et sa rampe pèse plus de deux tonnes et demie de bronze. Au plafond, 22 plaques de marbre bleu turquin rayonnent autour d'une rosace de bronze. L'Inventaire du patrimoine signale aussi, dans la tour, une sculpture en bronze du maréchal Davout.",
        "Tout en haut, la « salle d'honneur » est lambrissée de chêne de France et de Hongrie. Le gardien de quart y avait un lit encastré dans les boiseries. Au-dessus, la lanterne de quatre mètres de diamètre, décorée de feuilles d'acanthe et de lions, abrite deux optiques jumelles, une première en France. Elles tournent sur un bain de 100 kilos de mercure et lancent un éclat toutes les cinq secondes, visible à 25 milles.",
        "Électrifié dès sa mise en service, le phare fonctionne d'abord grâce à des machines à vapeur qui brûlent 125 tonnes de charbon par an. En 1901, avec le phare du Créac'h, à Ouessant, c'est le phare le plus puissant du monde. Le charbon arrive par bateau : fin avril 1919, par vent d'ouest et mer démontée, le sloop « Étoile du matin », qui en apporte pour le phare, doit être secouru près du Guilvinec.",
        "Le phare a aussi une voix pour les jours de brume. Le boîtier de sa sirène de 1897, signé Sautter-Harlé, est toujours là. À partir du 1er décembre 1933, par temps de brume, la sirène lance un son de trois secondes toutes les minutes.",
      ],
    },
    {
      id: 'sauveteurs',
      nav: 'Les sauveteurs',
      title: 'Le 23 mai 1925, les sauveteurs de Saint-Pierre',
      paragraphs: [
        "Tout près du phare, la pointe de Saint-Pierre a eu son canot de sauvetage. Penmarc'h a compté trois stations : Kérity en 1868, Saint-Guénolé en 1889 et Saint-Pierre en 1901. Le premier canot de Saint-Pierre, le Papa Poydenot, avait été présenté à l'Exposition universelle de Paris en 1900. Un canot du même type, rebaptisé Papa Poydenot et classé monument historique en 1992, se visite aujourd'hui dans son abri, tout près du phare.",
        "Le 27 juillet 1913, Saint-Guénolé fête ses sauveteurs. Le journal « Le Matin » y remet officiellement un mémorial, réalisé par la Société des frères Falize. On le pose sur le canot de sauvetage Maman Poydenot, que quatre chevaux tirent par la route de Saint-Guénolé jusqu'au phare d'Eckmühl. Environ 300 personnes suivent le cortège, avec la fanfare du 118e régiment d'infanterie, pendant que trois torpilleurs mouillent dans le port de Kérity.",
        "Le samedi 23 mai 1925, la flottille sort par beau temps. Peu avant midi, une violente tempête de sud se lève. Devant Kervily, deux barques, le Saint-Louis et le Berceau de Saint-Pierre, chavirent. Le sémaphore hisse le pavillon noir et tire deux coups de canon. Les canots de sauvetage de Kérity, le Comte et Comtesse Foucher, et de Saint-Pierre, le Léon Dufour, patron Jean Berrou, sont mis à l'eau vers 13 h 20.",
        "Vers 13 h 50, dans la passe entre le récif de Men-Laou et la tourelle de la Jument, des lames successives renversent le canot de Kérity. À 120 mètres de là, la même lame vide le Léon Dufour de son équipage : sur douze canotiers, quatre seulement sont sauvés. Deux bateaux de pêche, le Gérard Samuel et l'Arche d'Alliance, recueillent dix hommes. Le bilan est terrible : 27 morts, 15 sauveteurs et 12 marins, 23 veuves et 45 orphelins. Le plus jeune avait 18 ans, le plus âgé, un sauveteur en retraite, 68 ans.",
        "Le 12 juin, la médaille de sauvetage en vermeil est attribuée à titre posthume aux canotiers disparus. Le 15 août, au pardon de Notre-Dame-de-la-Joie, le sous-secrétaire d'État à la Marine décore les sauveteurs devant 3 000 personnes. Le 8 août 1926, jour de la fête des Cormorans, « Le Matin » remet un mémorial aux marins de Penmarc'h : ce sont les sauveteurs survivants du naufrage qui le portent jusqu'à la salle d'honneur du phare. Cent ans plus tard, le 23 mai 2025, plus de 300 personnes, souvent descendants des victimes, se réunissent à Kérity et à Saint-Pierre : le pavillon noir flotte de nouveau en haut du sémaphore, et une plaque est dévoilée sur l'abri du Papa Poydenot.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: 'Le championnat du monde… de montée de phare',
          text: "Depuis 2007, on court le « Championnat du monde de l'ascension du phare d'Eckmühl » : 290 marches, selon l'office de tourisme, à gravir le plus vite possible jusqu'à la salle de veille. Le record masculin est de 46 secondes 54, établi en 2015.", note: 8, theme: 'insolite', une: true,
        },
        {
          title: 'Des gardiens accusés de braconnage',
          text: "En 1911, des habitants de Saint-Pierre portent plainte contre les gardiens : ils profiteraient des oiseaux migrateurs qui viennent s'écraser contre la lanterne, attirés par la lumière, pour en revendre la viande. Un gardien sera reconnu coupable.", note: 7, theme: 'vie-autrefois', une: true,
        },
        { title: "Penmarc'h ou l'île Vierge ?", text: "Dans son testament du 2 février 1885, la marquise demande un phare « sur un point dangereux des côtes de France, non miné par la mer », « sur quelque terrain solide, granitique ». Elle veut aussi une plaque de marbre au nom de son père et de son frère. La commission du ministère des Travaux publics hésite entre deux sites, l'île Vierge et Penmarc'h. Penmarc'h obtient la majorité des voix, et la convention avec l'exécuteur testamentaire est signée le 22 décembre 1892.", note: 7, theme: 'personnages', une: true },
        { title: "Le gardien en duplex avec Paris", text: "À la mi-mars 1950, un gala est donné au théâtre de la Gaîté-Lyrique, à Paris, au profit des familles des marins péris en mer. Pour l'occasion, un duplex téléphonique relie la salle au phare d'Eckmühl : le gardien et plusieurs sauveteurs prennent la parole en direct.", note: 7, theme: 'insolite' },
        { title: "116 foyers de pêcheurs en 1395", text: "En 1395, Tréoultré-Penmarc'h compte 116 foyers de pêcheurs, la plus grande communauté maritime du cap Caval. Les sécheries expédient le poisson séché, pêché de mars à juin, vers Nantes, La Rochelle et Bordeaux.", note: 7, theme: 'vie-autrefois' },
        { title: "Des sergents reçus à coups de pierre à Kérity", text: "Le 15 janvier 1710, trois sergents viennent saisir des biens à Kérity pour le compte du baron du Pont. Le maître de chaloupe Daniel Daniélou les reçoit à coups de pierre et de bâton. Les pêcheurs de Penmarc'h contestaient des droits de pêche et de séchage.", note: 7, theme: 'personnages' },
        { title: "Des chasseurs trahis par le télégraphe", text: "En août 1913, un vendredi vers 7 heures du matin, deux hommes de Saint-Pierre, Corentin Stéphan et Denis Le Floc'h, déchargent une plate de goémon sur la grève, entre la chapelle de la Joie et le phare. Des touristes qui tirent les oiseaux de mer sur les rochers les blessent à la tête, puis filent en automobile vers Pont-l'Abbé. Les blessés préviennent le sémaphore de Saint-Pierre, qui télégraphie le numéro de la voiture à Pont-l'Abbé. Selon le journal cité par la chronique de Saint-Guénolé, les chasseurs s'y font prendre.", note: 6, theme: 'insolite' },
        {
          title: 'Une inauguration décalée pour la foire',
          text: "L'inauguration était prévue le 7 octobre 1897, cinquième anniversaire de la mort de la marquise. Elle fut repoussée au 17 pour ne pas tomber le même jour que la grande foire annuelle de Pont-l'Abbé.", note: 6, theme: 'insolite',
        },
        {
          title: 'Miné, mais épargné',
          text: "Sous l'Occupation, les soldats allemands s'installent dans le phare en 1940. À la fin de l'été 1943, ils y placent des explosifs, et l'optique est mise à l'abri. La menace n'est pas exécutée. Une source date leur départ de juin 1944. Selon la chronique de Saint-Guénolé, ils posent pourtant neuf mines sur le phare entre le 1er et le 4 août 1944. Ils n'ont pas le temps de les faire exploser et font seulement sauter un appareil de radiodétection en cours d'installation dans le vieux phare voisin.", note: 6, theme: 'guerres',
        },
        { title: 'Un village bavarois mal orthographié', text: "L'Inventaire cite une formule d'époque : grâce au legs d'une Parisienne, « un phare des côtes bretonnes porte le nom, bien que mal orthographié, d'un village du fin fond de la Basse-Bavière ». Le nom vient de la bataille menée par Davout en Bavière en 1809.", note: 6, theme: 'langue' },
        { title: "Penmarc'h, la tête du cheval", text: "Le nom de Penmarc'h associe penn, « tête, bout, extrémité », et marc'h, « cheval » (traduit du breton par l'Office public de la langue bretonne). Il traduit un nom plus ancien, Kab Kaval, en latin Caput Caballi, qui désignait un territoire bien plus vaste que la commune. Un rocher en mer, une pointe ou toute la péninsule en forme de tête de cheval ? L'Office ne tranche pas, mais note qu'un rocher s'appelle encore Penmarc'h Kozh.", note: 6, theme: 'langue' },
        { title: "Le tir au papegaut à Penmarc'h", text: "En 1556, le roi Henri II accorde à Penmarc'h le privilège du papegaut, un oiseau de bois perché en haut d'un mât, qui servait de cible aux tireurs. Selon le chevalier de Fréminville, l'arquebusier qui l'abattait pouvait vendre quarante-cinq tonneaux de vin sans payer de taxes. Pour lui, un tel privilège montre que la ville comptait encore au milieu du XVIe siècle.", note: 7, theme: 'vie-autrefois' },
        { title: "Le curé aux trois poulardes", text: "En 1794, Jacques Cambry rejoint Penmarc'h un jour de tempête, par des chemins qu'il juge les plus mauvais de Bretagne : il dit avoir traversé plus de cent mares, où son cheval s'est mis quatre fois à la nage. Selon lui, sans le curé, il serait « mort de froid et de faim ». Le curé lui sert une poularde au riz, une poularde fricassée et une poularde rôtie, avec un excellent vin de Ségur trouvé sur le rivage, que les paysans lui avaient échangé contre quelques bouteilles de cidre. Cambry note aussi que sa soutane est faite de « cinq cents pièces de teintes différentes ».", note: 7, theme: 'personnages' },
        {
          title: 'Au cinéma et en bande dessinée',
          text: "Son escalier apparaît dans Un long dimanche de fiançailles en 2004. Et son nom a inspiré celui de la capitale imaginaire des bandes dessinées Lanfeust de Troy, où le phare apparaît sur la dernière planche du premier album.", note: 6, theme: 'insolite',
        },
      ],
    },
  ],
  timeline: [
    { year: 'XVe s.', text: 'La « Vieille tour », adossée à la chapelle Saint-Pierre, sert de tour de guet.' },
    { year: '1794', text: "Le 22 janvier, le Comité de salut public autorise une tour à feu à Penmarc'h. Le chantier s'arrête faute de crédits : seules les fondations sont faites." },
    { year: '1831', text: 'Un feu fixe blanc provisoire est allumé sur la « Vieille tour ».' },
    { year: '1835', text: 'Mise en service du phare de Penmarc\'h.' },
    { year: '1892', text: 'La marquise de Blocqueville lègue 300 000 francs.' },
    { year: '1893', text: 'Le décret du 16 mars donne officiellement à la nouvelle tour le nom de phare d\'Eckmühl. Les travaux commencent en septembre.' },
    { year: '1897', text: 'Inauguration le 17 octobre.' },
    { year: '1901', text: 'Le phare le plus puissant du monde, avec le Créac\'h ; création de la station de sauvetage de Saint-Pierre.' },
    { year: "1913", text: "Le 27 juillet, le mémorial offert par « Le Matin » est conduit au phare sur le canot Maman Poydenot, tiré par quatre chevaux." },
    { year: '1924', text: 'Dans la nuit du 8 au 9 janvier, le raz de marée défonce la route entre l\'ancien et le nouveau phare.' },
    { year: '1925', text: 'Le 23 mai, naufrage au large de Kérity et Saint-Pierre : 27 morts, dont 15 sauveteurs.' },
    { year: "1933", text: "Le 1er décembre, la sirène de brume passe à un son de trois secondes par minute." },
    { year: "1944", text: "Début août, selon la chronique locale, neuf mines sont posées sur le phare, sans être mises à feu." },
    { year: "1950", text: "À la mi-mars, duplex téléphonique entre le phare et un gala de la Gaîté-Lyrique, à Paris." },
    { year: '1997', text: 'Une fresque monumentale est peinte sur les murs de l\'enceinte.' },
    { year: '2007', text: 'Départ des derniers gardiens, le 19 octobre ; premier championnat de montée.' },
    { year: '2025', text: 'Le 23 mai, commémoration du centenaire du naufrage à Kérity et Saint-Pierre.' },
  ],
  archives: [
    {
      year: '1893',
      src: `${C}/thumb/2/24/Phare_d%27Eckm%C3%BChl_vue_cavali%C3%A8re_1893_-_Archives_nationales_%28France%29.jpg/1280px-Phare_d%27Eckm%C3%BChl_vue_cavali%C3%A8re_1893_-_Archives_nationales_%28France%29.jpg`,
      caption: "Vue cavalière du projet par l'architecte Paul Marbeau (Archives nationales).",
      credit: 'Paul Marbeau, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Phare_d%27Eckm%C3%BChl_vue_cavali%C3%A8re_1893_-_Archives_nationales_(France).jpg',
    },
    {
      year: '1895',
      src: `${C}/thumb/3/3c/Construction_eckmuhl.jpg/1280px-Construction_eckmuhl.jpg`,
      caption: 'Le phare en construction.',
      credit: 'Domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Construction_eckmuhl.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/f/fd/La_veill%C3%A9e_nocturne_au_phare_d%E2%80%99Eckm%C3%BChl.jpg/1280px-La_veill%C3%A9e_nocturne_au_phare_d%E2%80%99Eckm%C3%BChl.jpg`,
      caption: 'La veillée nocturne au phare.',
      credit: 'Paul Gruyer, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:La_veill%C3%A9e_nocturne_au_phare_d%E2%80%99Eckm%C3%BChl.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/f/fc/Escalier_phare_eckmuhl_haut.jpg/1280px-Escalier_phare_eckmuhl_haut.jpg`,
      caption: "L'escalier à vis vu d'en haut, et ses murs d'opaline.",
      credit: 'BernardM, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Escalier_phare_eckmuhl_haut.jpg',
    },
    {
      src: `${C}/thumb/a/a0/Penmarc%27h_-_phare_d%27Eckm%C3%BChl%2C_int%C3%A9rieur_05.jpg/1280px-Penmarc%27h_-_phare_d%27Eckm%C3%BChl%2C_int%C3%A9rieur_05.jpg`,
      caption: 'Le plafond de marbre et de bronze.',
      credit: 'Fab5669, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Penmarc%27h_-_phare_d%27Eckm%C3%BChl,_int%C3%A9rieur_05.jpg',
    },
    {
      src: `${C}/thumb/6/6b/Lanterne_phare_eckmuhl.jpg/1280px-Lanterne_phare_eckmuhl.jpg`,
      caption: 'La lanterne et ses deux optiques jumelles.',
      credit: 'BernardM, CC BY 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Lanterne_phare_eckmuhl.jpg',
    },
    {
      src: `${C}/thumb/f/f4/Phare_Eckm%C3%BChl_et_port_de_Saint_Pierre.jpg/1280px-Phare_Eckm%C3%BChl_et_port_de_Saint_Pierre.jpg`,
      caption: 'Le phare et le port de Saint-Pierre.',
      credit: 'Henri Camus, CC BY 1.0',
      page: 'https://commons.wikimedia.org/wiki/File:Phare_Eckm%C3%BChl_et_port_de_Saint_Pierre.jpg',
    },
    {
      src: `${C}/thumb/a/a6/Les_%C3%A9tocs_vues_de_Kerity_%289618139701%29.jpg/1280px-Les_%C3%A9tocs_vues_de_Kerity_%289618139701%29.jpg`,
      caption: 'Les récifs de Penmarc\'h à marée basse, vus de Kérity.',
      credit: 'Jeanne Menjoulet, CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Les_%C3%A9tocs_vues_de_Kerity_(9618139701).jpg',
    },
  ],
  videos: [
    {
      title: 'Centenaire du naufrage du 23 mai 1925',
      caption: 'La commémoration du centenaire à Kérity et Saint-Pierre, filmée pour la commune de Penmarc\'h.',
      embed: 'https://www.youtube-nocookie.com/embed/TWifKnwScrk',
      page: 'https://www.youtube.com/watch?v=TWifKnwScrk',
      poster: 'https://i.ytimg.com/vi/TWifKnwScrk/hqdefault.jpg',
    },
  ],
  legends: [
    {
      kind: "Tradition",
      title: "Penmarc'h, la ville aussi grande que Nantes",
      paragraphs: [
        "Entre Kérity et Penmarc'h, de vieux murs et des débris couvraient autrefois la lande. Les voyageurs du XIXe siècle y ont vu les restes d'une ville immense. Selon « la tradition du pays », Penmarc'h aurait été jadis aussi considérable que Nantes.",
        "On racontait aussi sa chute. La découverte du banc de Terre-Neuve aurait détourné les pêcheurs de morue, puis une tempête effroyable aurait englouti en une nuit 800 bateaux de la ville, montés chacun de sept hommes. Le sac de Penmarc'h par le ligueur La Fontenelle, à la fin du XVIe siècle, aurait achevé sa ruine.",
        "D'autres allaient plus loin encore. Jacques Cambry, en 1794, écrit que ces ruines sont pour les gens du pays celles de la ville d'Ys."
      ],
      quote: {
        text: "Si l'on s'en rapporte à la tradition du pays, Penmarc'h fut autrefois aussi considérable que Nantes."
      },
      truth: "Penmarc'h a bien été un bourg de pêche prospère : on y séchait et salait le congre, la julienne et la morue, et les ruines sont réelles. Mais dès 1907, le géographe Camille Vallaux montre que la « grande ville rivale de Nantes » est une « tradition d'origine toute récente et livresque », née d'une ligne mal comprise de l'historien Bertrand d'Argentré et de phrases hasardées du chevalier de Fréminville. Les ruines, elles, ont vite fondu : Fréminville, venu en 1819 puis en 1833, n'en retrouve pas la moitié à sa seconde visite, car on s'en sert comme d'une carrière de pierres déjà taillées. Le port n'était qu'un petit port de cabotage. Quant à la ville d'Ys, Souvestre lui-même corrige Cambry en 1836 : « les habitans n'ont jamais parlé de la ville d'Is à propos de ces débris ». Le chiffre de 800 bateaux n'est pas vérifiable.",
      teller: "Note d'Émile Souvestre à la réédition de Cambry (1836) ; Jacques Cambry (1794-1795)",
      source: {
        label: "Cambry, Voyage dans le Finistère, éd. revue par É. Souvestre, Brest, Come, 1836, p. 158, note 3 ; Cambry, éd. 1799, t. 3, p. 60-61 ; Annales de Bretagne, t. XXII, 1906-1907, p. 522-523 (Vallaux)",
        url: "https://archive.org/details/bub_gb_Rm32310wpkIC/page/158/mode/1up"
      }
    },
  ],
  // tags « En bref » de la section Y aller (toilettes : voir la source dans sources)
  visit: { tags: [{ label: 'Toilettes', tone: 'free' }] },
  practical: [
    { icon: 'hike', title: 'Visite', text: 'Le phare se visite (entrée payante) : 307 marches jusqu\'à la lanterne.' },
    { icon: 'ticket', title: 'Papa Poydenot', text: "Tout près du phare, l'abri du canot de sauvetage Papa Poydenot se visite librement en saison (en 2026 : du 1er avril au 30 septembre, de 14 h à 18 h), avec une exposition sur les naufrages et les sauveteurs de Penmarc'h. Vérifie les dates avant de venir." },
    { icon: 'warn', title: 'Rochers', text: 'Les rochers de la pointe sont glissants et balayés par les vagues : restez à distance par gros temps.' },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 56, 60, 75" },
    { label: "Wikipédia : Phare d'Eckmühl", url: "https://fr.wikipedia.org/wiki/Phare_d%27Eckm%C3%BChl" },
    { label: "Commune de Penmarc'h : naufrage du 23 mai 1925, 300 personnes à la commémoration centenaire", url: 'https://www.penmarch.bzh/naufrage-du-23-mai-1925-commemoration/' },
    { label: "Commune de Penmarc'h : naufrage du 23 mai 1925, la commémoration du centenaire (récit extrait de Serge Duigou)", url: 'https://www.penmarch.bzh/naufrage-23-mai-1925-annonce-commemoration/' },
    { label: "Commune de Penmarc'h : discours du maire Jean-Paul Stanzel pour le centenaire du naufrage (PDF)", url: 'https://www.penmarch.bzh/wp-content/uploads/2025/06/naufrage-23-mai-1925-discours-jean-paul-stanzel.pdf' },
    { label: "Commune de Penmarc'h : Papa Poydenot, visites de l'ancien canot de sauvetage", url: 'https://www.penmarch.bzh/evenements/papa-poydenot-visites/' },
    { label: "Commune de Penmarc'h : Penmarc'h, d'hier et d'aujourd'hui (courts métrages)", url: 'https://www.penmarch.bzh/penmarch-hier-et-aujourdhui/' },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1924", url: 'https://saint-guenole.net/1924-2/' },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1925", url: 'https://saint-guenole.net/1925-2/' },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1926", url: 'https://saint-guenole.net/1926-2/' },
    { label: 'Saint-Guénolé par les champs et par les grèves : les rochers de Saint-Guénolé', url: 'https://saint-guenole.net/rochers-de-saint-guenole/' },
    { label: "Dastum : « Penmarch Kérity : catastrophe du 25 mai 1925, à cet endroit 27 marins furent noyés » (carte postale)", url: 'https://www.dastum.bzh/notice/penmarch-kerity-catastrophe-du-25-mai-1925-a-cet-endroit-27-marins-furent-noyes/' },
    { label: "Archives nationales (F/14) : plans du phare d'Eckmühl, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Phare_d%27Eckm%C3%BChl_-_plans.jpg" },
    { label: "POP, base Mérimée PA29000049 : Phares de la pointe de Penmarc'h (classement du 23 mai 2011, inscription de 2005 annulée)", url: "https://pop.culture.gouv.fr/notice/merimee/PA29000049" },
    { label: "Office public de la langue bretonne : Les noms de lieux de Penmarc'h, étude normative des toponymes (2009, PDF)", url: "https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=2570&path=7a%2F2570_008_Penmarc-h-2009.pdf" },
    { label: "POP, Inventaire général IA29000465 : phare d'Eckmühl aussi appelé phare de Penmarc'h (F. Dreyer, J.-C. Fichou, inventaire des phares)", url: "https://pop.culture.gouv.fr/notice/merimee/IA29000465" },
    {
      label: "Cambry, Voyage dans le Finistère, éd. revue par É. Souvestre, Brest, Come, 1836, p. 158, note 3 ; Cambry, éd. 1799, t. 3, p. 60-61 ; Annales de Bretagne, t. XXII, 1906-1907, p. 522-523 (Vallaux)",
      url: "https://archive.org/details/bub_gb_Rm32310wpkIC/page/158/mode/1up"
    },
    {
      label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. III, p. 59-62 (tempête, ruines, curé de Penmarc'h, phare en construction)",
      url: "https://archive.org/details/voyagedanslefini03camb/page/61/mode/1up"
    },
    {
      label: "Camille Vallaux, compte rendu, Annales de Bretagne, t. XXII, 1906-1907, p. 522-523",
      url: "https://archive.org/details/annalesdebretag00humagoog"
    },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1913 (fête des sauveteurs du 27 juillet, chasseurs arrêtés grâce au télégraphe)", url: "https://saint-guenole.net/1913-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1919 (sauvetage du sloop « Étoile du matin »)", url: "https://saint-guenole.net/1919-3/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1933 (sirène du phare d'Eckmühl)", url: "https://saint-guenole.net/1933-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1944 (mines posées sur le phare en août)", url: "https://saint-guenole.net/1944-2/" },
    { label: "Saint-Guénolé par les champs et par les grèves : chronologie de l'année 1950 (gala de la Gaîté-Lyrique et duplex avec le phare)", url: "https://saint-guenole.net/1950-2/" },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 100-114 (Kerity-Penmarc'h, église Saint-Pierre, papegaut, ruines en 1819 et 1833)", url: 'https://archive.org/details/bub_gb_8k4bAAAAYAAJ' },
    { label: 'Office de tourisme Destination Pays Bigouden, plan de Penmarc\'h (pictogramme « Toilettes publiques ») ; en appui, fiche Acceslibre « Toilettes publiques, rue du Phare » (entrée de plain-pied, largeur 80 cm ou plus) (toilettes)', url: 'https://www.destination-paysbigouden.com/app/uploads/otpaysbigouden/2025/06/plan_fiche_visite_penmarch.pdf' },
  ],
  pois: [],
};
