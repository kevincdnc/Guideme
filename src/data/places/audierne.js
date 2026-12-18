// Fiche : Audierne
import { C } from './media.js';

export default {
  id: 'audierne',
  available: true,
  icon: 'town',
  tags: ['ville', 'port', 'histoire'],
  title: 'Audierne, le port du Cap Sizun',
  shortTitle: 'Audierne',
  commune: 'Audierne · Gwaien',
  coords: [-4.540556, 48.025],
  category: 'Port · Ville',
  labels: ['Port de pêche', 'Départ pour l\'île de Sein'],
  protections: [{ type: 'mh-inscrit', detail: "mât Fénoux · 2022" }],
  teaser:
    "Un port qu'on aborde avec respect, berceau du sauvetage en mer, ancienne capitale de la sardine… et un petit train surnommé « la ligne des mangeurs de bouillie ». Embarque pour l'histoire d'Audierne.",
  hero: {
    src: `${C}/thumb/f/fb/Audierne_-_Le_port.jpg/1280px-Audierne_-_Le_port.jpg`,
    alt: 'Le port d\'Audierne et ses bateaux, au bord du Goyen',
    credit: 'Tilly antoine, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1321', label: 'première mention, « Odierna »', short: '1re mention' },
    { value: '1865', label: 'un des 2 premiers postes de sauvetage', short: 'sauvetage en mer' },
    { value: '656', label: 'bateaux de pêche en 1902' },
    { value: '2e', label: 'port de France au prix moyen du poisson' },
  ],
  records: [
    { medal: 'or', scope: 'France', title: 'L\'un des 2 premiers postes de sauvetage en mer de France', text: 'Créé en 1865, avec Saint-Malo.' },
    { medal: 'argent', scope: 'France', title: '2e port de France pour le prix moyen du poisson', text: 'En 2020 : bar, sole, saint-pierre…' },
  ],
  funFact: { title: 'La ligne des mangeurs de bouillie', text: 'Le petit train Douarnenez–Audierne roulait à 22 km/h de moyenne. On le surnommait Ar Youter, de youd, « bouillie ».' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Audierne (Gwaien en breton) est le port du Cap Sizun, à l'embouchure du Goyen. Depuis 2016, la commune réunit Audierne et Esquibien, sur 18,37 kilomètres carrés. La ville s'étire le long de la rive droite du Goyen, au pied d'une pente forte qui monte jusqu'à 67 mètres au quartier de Kerivoas.",
        "Le nom breton, Gwaien, est celui de la rivière. Les toponymistes Albert Deshayes et Bernard Tanguy le rattachent à un saint breton, l'Office public de la langue bretonne plutôt à gwazh, « ruisseau ». Selon l'Office, Gwaien désignait sans doute le port, et Audierne le bourg voisin. Ce second nom, d'origine germanique, se lit dès 1321 sous la forme « Odierna », sur l'atlas du Vénitien Pietro Vesconte. On y voit souvent un prénom féminin. L'Office le tire du nom Odgern, formé de od, « richesse », et gern, « généreux ».",
        "Le port de pêche est spécialisé dans les poissons nobles : bar, dorade, saint-pierre, lotte, lieu jaune, sole. En 2020, Audierne était le deuxième port français pour le prix moyen du poisson frais. La criée se trouve en face, à Poulgoazec, sur la rive de Plouhinec. Le port de plaisance, construit en 1987, accueille 232 bateaux, dont le Cap-Sizun, réplique d'un sloop langoustier des années 1930. C'est aussi d'ici, depuis le port de Sainte-Evette, que partent les bateaux pour l'île de Sein.",
        "En 1856, on construit sur le Goyen un pont métallique à péage. Une de ses arches se lève pour laisser passer les navires qui remontent vers Pont-Croix. Fermé en 1880, il est remplacé par un pont dont la travée centrale s'ouvre elle aussi, au moyen de volées mobiles. Sur les quais, de nombreux peintres ont posé leur chevalet : Paul Signac, Albert Marquet, Lucien Simon, Bernard Buffet ou encore Alexis Gritchenko, dont la toile est au Centre Pompidou.",
        "En 1894, un petit train à voie métrique relie Douarnenez à Audierne, à 22 km/h de moyenne. On le surnomme Ar Youter, « la ligne des mangeurs de bouillie », car youd veut dire « bouillie » en breton. Pour l'office de tourisme, le surnom de Youtar viendrait plutôt du sifflet du train, qui faisait « Youd ! Youd ! ». Concurrencée notamment par le car, la ligne est arrêtée en 1938. Depuis juin 2024, son tracé est une voie verte de 12 km, le Youtar, d'Audierne à Pors-Péron.",
      ],
    },
    {
      id: 'ville',
      nav: 'La ville',
      title: 'Une ville de marchands et de marins',
      paragraphs: [
        "Selon Hyacinthe Le Carguet, la ville est née autour d'un château fort, à l'est de l'actuel cimetière. L'église Saint-Raymond est bâtie au bord de ses anciennes douves, et la rue de l'Église serait la digue qui retenait l'étang du château. Commencée au début du XVIIe siècle, l'église est construite par les ouvriers de la ville, avec la pierre des carrières de Kéridreux et le bois du Faou. Vers 1652, une journée d'ouvrier y est payée 12 sols, celle d'un manœuvre 8 sols.",
        "Chacun veut alors sa tombe dans l'église, le plus souvent pour 20 livres. Elles l'encombrent tant que, le 10 mars 1658, l'assemblée des habitants décide de les aligner et de les niveler. Le nom de saint Raymond apparaît dans les actes en 1659, à la place de saint Rumon.",
        "Au milieu du XVIIIe siècle, Audierne n'est encore qu'une trève, une dépendance de la paroisse d'Esquibien. En avril et mai 1751, pour un nouvel impôt, le vingtième, ses propriétaires remettent 136 déclarations écrites de leurs biens, conservées aux archives de la mairie. Les maisons de pêcheurs n'ont souvent qu'une cuisine, une chambre, un grenier et un courtil (un petit jardin). Elles sont couvertes de paille, de roseaux ou d'ardoise. Plusieurs femmes déclarent à la place de leur mari, maître de barque « absent outre-mer ». Plusieurs maisons sont en ruine, car « le commerce y est à présent presque entièrement dérangé et aussi ruiné », écrit un propriétaire. En 1790, une délibération de la ville en rend responsable le départ, à la fin du XVIIe siècle, des familles enrichies par le négoce. En 1794, le commissaire Jacques Cambry l'attribue, lui, à « un impôt mal calculé » : le port s'est comblé et les quais abandonnés se sont démolis.",
        "Cambry décrit alors une ville où « tout manque » : ni halles, ni lavoirs, ni hôpital, ni moulins, ni médecin, ni chirurgien. La prison ne peut contenir que trois hommes. Sur les 300 soldats qui gardent le district de Pont-Croix, 164 logent à Audierne, dans le couvent des Capucins devenu caserne. Un tiers des habitants est à l'armée. Les 1 500 volumes de la bibliothèque des Capucins sont, selon lui, les seuls moyens d'instruction du district.",
      ],
    },
    {
      id: 'port',
      nav: 'Le port',
      image: `${C}/9/9e/Audierne_P%C3%AAcheurs_sur_le_port_vers_1900.jpg`,
      title: 'Un port aussi précieux que dangereux',
      paragraphs: [
        "Salé puis séché, le poisson pêché dans le raz de Sein partait d'Audierne vers Bordeaux, Bayonne, l'Espagne, le Portugal et jusqu'à Sète. On ne pouvait, écrit Hyacinthe Le Carguet, « s'en procurer assez pour satisfaire les Catalans ». En 1794, Cambry écrit qu'Audierne en expédiait à elle seule pour 30 000 francs par an, surtout des congres séchés au soleil. Ils servaient, assurait-on, aux teinturiers espagnols. Le forgeron qui avait le monopole des hameçons pour cette pêche à la morue du raz avait un privilège rare : il pouvait nouer ses cheveux avec un ruban de soie blanche. Les autres roturiers n'avaient droit qu'à des brins d'étoupe de chanvre.",
        "La côte est dangereuse. De 1724 à 1789, on a compté 199 naufrages entre Penmarc'h et le raz de Sein, dont 22 à Audierne même. Le 17 juin 1725, jour du pardon de Saint-Tujan, le bac qui traverse d'Audierne à Poulgoazec fait naufrage : 52 personnes se noient.",
        "Entre la pointe de la Torche et la pointe du Raz, Audierne était le seul port où les navires pouvaient s'abriter. Dans les années 1830, le chevalier de Fréminville n'y voit qu'un port de relâche pour « les petits caboteurs qui attendent un vent favorable » pour passer le raz. Vers 1840, environ deux cents navires y faisaient escale chaque année. L'entrée du port était difficile : il fallait passer les courants du raz de Sein, le plateau de la Gamelle et des bancs de sable mobiles. Il fallait aussi franchir la barre, une vague qui se forme à l'entrée du port. Le 4 février 1899, une tempête a causé la mort de dix-sept marins-pêcheurs d'Audierne.",
        "Dès 1794, les habitants demandent qu'on entretienne sur leur côte deux biscayennes, de longues chaloupes à vingt-quatre avirons, pour sauver une partie des navires qui s'y perdent. Cambry juge la demande « urgente ». Le 12 février 1865, Audierne est, avec Saint-Malo, l'un des deux premiers ports où l'amiral Rigault de Genouilly installe la toute nouvelle Société centrale de sauvetage des naufragés. Le premier sauvetage a lieu le 15 mars 1866. Depuis, plus de mille sauveteurs bénévoles se sont succédé à Audierne pour secourir les marins.",
        "En 1901, le port compte près de 500 chaloupes et 3 500 inscrits maritimes. Jacques de Thézac y ouvre en novembre un Abri du marin, près de la grève des Capucins : un lieu chauffé où les pêcheurs de passage peuvent se reposer, lire et se retrouver ailleurs qu'au café. Il fermera en 1956.",
        "Au tournant du XXe siècle, le port vit de la sardine. En 1902, à son apogée, Audierne et Poulgoazec comptent seize conserveries et 656 bateaux, qui travaillent jusqu'à 2,3 millions de sardines par jour en saison. Puis la sardine se fait rare. La crise, de 1902 à la Grande Guerre, plonge les ouvriers soudeurs de boîtes dans la misère.",
        "Dans les années 1930, le port compte 450 bateaux et 3 800 inscrits maritimes, mais la barre reste dangereuse. On construit donc à Sainte-Evette un môle de 412 mètres, commencé en 1940 et achevé en 1952 après une pause pendant la guerre, avec une station de sauvetage. La cale d'embarquement pour l'île de Sein suit en 1966.",
      ],
    },
    {
      id: "conserveries",
      nav: "Sardines",
      title: "Le temps des conserveries",
      paragraphs: [
        "La conserve de sardines à l'huile marque le paysage d'Audierne. La première « friture » ouvre en 1872 au-dessus de la grève des Capucins, montée par les frères Pellier, venus du Mans. Huit autres suivent entre 1878 et 1880. En 1903, douze conserveries bordent la rive droite du Goyen, tenues par de grands noms comme Chancerelle ou Saupiquet. Chacune emploie de 55 à 150 ouvriers, en grande majorité des femmes.",
        "En 1879, l'usine du Stum s'installe en amont du pont. Elle tire de l'iode, de la soude et des engrais des cendres d'algues brûlées par les goémoniers, jusqu'en 1954. Les conserveries ferment une à une. La dernière, la COOP, perchée sur la « montagne », tient jusqu'en 1980.",
      ],
    },
    {
      id: "viviers",
      nav: "Viviers",
      title: "Langoustes et grands viviers",
      paragraphs: [
        "Longtemps simple appoint, la pêche aux crustacés prend le relais. En 1934, année exceptionnelle, les pêcheurs du Cap Sizun débarquent à Audierne 83 tonnes de homards, 260 tonnes de langoustes et 563 tonnes de crabes. Il faut de quoi les stocker vivants.",
        "En 1947, le Belge De Stoop bâtit les « grands viviers d'Audierne » près du môle du Raoulic : un bâtiment de béton de 75 mètres abritant 12 bassins, sous une voûte percée d'une vingtaine d'aérations, assez près de la mer pour que l'eau se renouvelle. Rachetés en 1965 par le mareyeur Le Gall-Dagorn, ils font de l'entreprise le premier exportateur de crustacés de Bretagne : 300 tonnes de homards et de langoustes expédiées chaque année dans le monde entier. Les viviers fonctionnent toujours.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "Batifoulier, l'aubergiste devenu un verbe", text: "Antoine Batifoulier, un Auvergnat, arrive à Audierne dans les années 1850 pour construire le pont de Locquéran. Il épouse Célestine Couillandre et tient l'hôtel du Commerce, sur le quai. Maupassant y loge en 1882. En 1880, l'écrivain André Theuriet raconte que sa table est taillée en arrondi pour laisser passer son ventre. Son nom est devenu un verbe : vers 1950, on disait encore aux enfants trop gourmands « si tu continues, tu vas batifoulier ». Mort en 1889, il laisse l'hôtel à Victor Courtemanche. Le 28 janvier 1894, celui-ci y sert le banquet d'inauguration du train Youtar : potage, huîtres, langouste, chevreuil, dinde, caneton, pâté de lièvre, pièces montées… Le départ du train doit être retardé de plus de deux heures.", note: 9, theme: 'personnages', une: true },
        { title: "La corvette qui se battit jusqu’au bout", text: "Le 23 août 1793, la corvette l'Espion, poursuivie par deux frégates anglaises, s'échoue sur la Gamelle. Elle tire pendant trois heures, puis le lieutenant Magendie quitte son bord le dernier, le drapeau à la main, et gagne la côte avec son équipage en chantant La Marseillaise.", note: 8, theme: 'guerres', une: true },
        { title: "Une église payée par 174 tirelires", text: "Après la mission du père Maunoir en 1643, toute la ville se cotise pour achever l'église. Les maîtres de barque versent un « don de bonne traversée » à chaque retour, souvent 10 livres. Et chaque maison reçoit une tirelire en terre, cassée tous les ans au mois de juin : on en compte 174 en 1647.", note: 8, theme: 'vie-autrefois', une: true },
        { title: "Le code du mât Fénoux", text: "Quand le mauvais temps empêchait les pilotes de rejoindre les navires, on les guidait depuis la terre : une aile triangulaire orientable, un drapeau rouge et une boule noire, au sommet d'un mât de 12 mètres, formaient un code connu des capitaines. Inventé en 1832 par l'Audiernais Julien Fénoux, ce mât a été installé en 1841, puis déplacé en 1882 sur la plateforme du Raoulic, car de nouvelles maisons le cachaient de la mer.", note: 8, theme: 'patrimoine' },
        { title: "Lézongar, le dernier bastion allemand du Finistère", text: "Sur la rive ouest du Goyen, à Esquibien (aujourd'hui rattaché à Audierne), l'organisation Todt bâtit dès 1942 le bastion de Lézongar : 17 casemates et environ 300 soldats, visités par le maréchal Rommel en février 1944. Le 5 août 1944, les Allemands abandonnent Audierne en minant les quais et se replient sur Lézongar, d'où ils bombardent la ville. Assiégés par 500 à 600 FFI du Cap Sizun, ils tiennent encore après la reddition de Brest et de Crozon, le 18 septembre, et ne se rendent que le 20 septembre 1944, attaqués par des chars américains venus de Brest : Lézongar est le dernier bastion allemand libéré dans le Finistère. Son nom breton, lui, n'a rien de guerrier : Lez, « la cour seigneuriale », suivie du nom d'homme Hogar, qui signifie « aimable » en vieux breton.", note: 8, theme: 'guerres' },
        { title: "Une passerelle pour laisser passer les vagues", text: "Les vents du sud rendaient la sortie à la voile presque impossible : on halait donc les bateaux le long d'un chemin construit à partir de 1859. Mais la digue renforçait le ressac jusque dans le port. Pour laisser les vagues se briser sur la grève des Capucins, on a fini le chemin par une passerelle sur pieux métalliques, inaugurée en 1894 et restaurée à l'identique en 2001-2002.", note: 8, theme: 'patrimoine' },
        { title: "Des bateaux sculptés sur l'église", text: "Sur les murs de l'église Saint-Raymond, des bas-reliefs représentent des bateaux de pêche. Selon l'historien Daniel Bernard, les marins les ont sculptés eux-mêmes « pour bien marquer la part qui leur revenait » dans ces édifices payés de leurs deniers. De passage en 1847, Gustave Flaubert remarque sous un porche latéral « un monstre marin, une figure grotesque », et sur la façade un bateau qu'il juge « moderne ».", note: 8, theme: 'patrimoine' },
        { title: "Brossolette arrêté sur la route d'Audierne", text: "Le 3 février 1944, la pinasse Jouet des Flots doit conduire Pierre Brossolette et Émile Bollaert, chefs de la Résistance, vers une frégate anglaise au large de Sein. Elle fait naufrage près de la pointe du Raz. Les deux hommes rejoignent Audierne en voiture à gazogène. Dénoncés, ils sont arrêtés à un contrôle allemand à Plouhinec.", note: 8, theme: 'guerres' },
        { title: "Guezno, « le Jacobin sans tache »", text: "Mathieu-Claude Guezno naît à Audierne le 17 février 1763. Fils d'un négociant en grains et poissons, il rédige en 1788 le cahier de doléances de la ville. Quand il est élu député à la Convention, en 1792, les habitants lui auraient donné un seul mandat, selon une tradition d'Audierne rapportée par Hyacinthe Le Carguet : faire à Paris tout ce qu'il voudrait, « à condition de débarrasser Audierne de M. de Lézurec », le seigneur à qui de nombreuses maisons de la ville payaient une rente. Il vote la mort de Louis XVI. En mission en Bretagne, il est l'un des rares conventionnels à parler breton. Exilé comme régicide en 1815, il revient en 1830 et meurt à Audierne le 6 juillet 1839. La rue Guezno porte son nom et sa tombe se trouve au cimetière de la ville.", note: 8, theme: 'personnages' },
        { title: "Les « Roys du Cap » et la grève des Capucins", text: "Seigneurs de Lézurec, à Primelin, depuis le XVe siècle, les Du Ménez se disaient fondateurs de l'église Saint-Rumon d'Audierne. Ils plaidèrent sur ce point contre les évêques de Quimper jusqu'à la Révolution. Au début du XVIIe siècle, l'évêque, agacé, rapportait qu'on surnommait Alain du Ménez et son père les « Roys du Cap ». En 1656, Vincent du Ménez, l'aîné de la famille, se fait capucin. L'année suivante, il fonde un couvent de capucins à Audierne : la grève voisine en a gardé le nom.", note: 8, theme: 'personnages' },
        { title: "« Mort en mer », puis une page blanche", text: "Dans les registres de la paroisse, tenus depuis 1626, la même mention revient chaque année : « mort en mer », ou « fait le service de … qu'on dit mort en mer ». Souvent, on laisse ensuite un grand espace blanc, réservé aux actes des disparus qu'on espère encore retrouver. Hyacinthe Le Carguet le relève le 16 février 1899, le jour du service célébré à Saint-Raymond pour les dix-sept hommes perdus dans la tempête du 4 février. Quatre corps seulement avaient été retrouvés.", note: 8, theme: 'drames-mer' },
        { title: "Une balise sur un rond-point", text: "La balise « Gamelle Ouest », qui marquait l'ouest du dangereux plateau de la Gamelle à l'entrée du port, a pris sa retraite à terre : elle décore aujourd'hui le rond-point de la Libération, à l'entrée de la ville.", note: 7, theme: 'insolite' },
        { title: "Un merlu dans les armoiries", text: "Les habitants d'Audierne avaient pour surnom « Pen-merlus », têtes de merlu. En 1893, la ville adopte des armes « parlantes » : sur fond de vagues bleues, une ancre entre deux homards, avec un merlu en pointe.", note: 7, theme: 'langue' },
        { title: "Une grève couverte d'oranges", text: "D'après les écrits de Jacques Cambry, commissaire du département, publiés en 1799 : un hiver, il a vu la côte d'Audierne couverte de glace et bordée « d'un cercle d'or » à perte de vue. Un navire chargé d'oranges s'était brisé sur les rochers. Des milliers de femmes et d'enfants en remplissaient leurs sacs et leurs paniers, et tous les chemins couverts de neige étaient semés de ce fruit des pays chauds.", note: 8, theme: 'insolite' },
        { title: "Un « trou de nain » sur la colline", text: "En 1884, Hyacinthe Le Carguet raconte qu'un 6 novembre, en défrichant un champ sur la colline de Roz-Criben, au nord du port, des ouvriers ont soulevé une dalle. « C'est un Toul Korrik », un trou de nain, s'écrie le plus âgé, qui en a déjà trouvé à Esquibien. Dessous, un coffre fait de six pierres contenait le squelette d'un enfant, la tête au nord, avec un éclat de silex et des débris de poterie. Le propriétaire du champ a voulu garder la tombe sur place. Le Carguet la rapproche du cimetière de Keroullou, à la pointe de Lervily, en Esquibien : plus de quatre-vingts petits coffres de pierre, surtout des tombes d'enfants, y entouraient un grand tertre, détruit vers 1860.", note: 7, theme: 'patrimoine' },
      ],
    },
  ],
  timeline: [
    { year: '1321', text: '« Odierna » apparaît sur l\'atlas de Pietro Vesconte.' },
    { year: "1725", text: "Naufrage du bac d'Audierne à Poulgoazec, le 17 juin : 52 noyés." },
    { year: '1843', text: 'Mise en service du mât Fénoux, installé en 1841.' },
    { year: '1865', text: 'Création du poste de sauvetage, l\'un des deux premiers de France.' },
    { year: "1872", text: "Première conserverie de sardines, des frères Pellier." },
    { year: '1894', text: 'Mise en service du train « youtar » Douarnenez–Audierne.' },
    { year: '1902', text: 'Apogée de la sardine : 16 conserveries, 656 bateaux.' },
    { year: "1931", text: "Le 25 septembre, trois barques d'Audierne et de Plouhinec perdent 8 hommes entre la Gamelle et le Sillon." },
    { year: '1938', text: 'Arrêt du train « youtar ».' },
    { year: "1942", text: "Ouverture de l'école d'apprentissage maritime." },
    { year: '1944', text: 'Le 20 septembre, reddition du bastion de Lézongar, le dernier du Finistère.' },
    { year: "1947", text: "Construction des « grands viviers d'Audierne »." },
    { year: "1980", text: "Fermeture de la COOP, dernière conserverie." },
    { year: '2024', text: 'Inauguration de la voie verte du Youtar.' },
  ],
  archives: [
    {
      year: 'v. 1900',
      src: `${C}/9/9e/Audierne_P%C3%AAcheurs_sur_le_port_vers_1900.jpg`,
      caption: "Pêcheurs sur le port vers 1900, au temps de la sardine. Carte postale ND Phot.",
      credit: 'Neurdein (ND Phot.), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_P%C3%AAcheurs_sur_le_port_vers_1900.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/6/6c/Audierne.H%C3%B4tel_du_Commerce_et_quai.jpg/960px-Audierne.H%C3%B4tel_du_Commerce_et_quai.jpg`,
      caption: "L'hôtel du Commerce, sur le quai : le 28 janvier 1894, le banquet d'inauguration du Youtar y retarda de plus de deux heures le départ du train. Carte postale.",
      credit: 'Anonyme, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne.H%C3%B4tel_du_Commerce_et_quai.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/8/8b/130_Train_Audierne.jpg/960px-130_Train_Audierne.jpg`,
      caption: "Le « youtar » au pont de Suguensou, le long du Goyen. Carte postale ND Phot.",
      credit: 'Neurdein (ND Phot.), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:130_Train_Audierne.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/2/25/165_Gare_Audierne.jpg/960px-165_Gare_Audierne.jpg`,
      caption: "La gare d'Audierne, terminus de la ligne de Douarnenez. Carte postale ND Phot.",
      credit: 'Neurdein (ND Phot.), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:165_Gare_Audierne.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/1/11/Audierne.Pont_du_Goyen_et_quartier_du_Stum.jpg/960px-Audierne.Pont_du_Goyen_et_quartier_du_Stum.jpg`,
      caption: "Le pont du Goyen et le quartier du Stum, où l'usine brûlait les algues pour en tirer la soude. Carte postale.",
      credit: 'Anonyme, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne.Pont_du_Goyen_et_quartier_du_Stum.jpg',
    },
    {
      year: 'v. 1910',
      src: `${C}/thumb/e/eb/179_Abri_du_marin_Audierne.jpg/960px-179_Abri_du_marin_Audierne.jpg`,
      caption: "L'Abri du marin ouvert par Jacques de Thézac en 1901. Carte postale ND Phot.",
      credit: 'Neurdein (ND Phot.), CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:179_Abri_du_marin_Audierne.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/2/26/Audierne.Place_du_March%C3%A9.jpg/960px-Audierne.Place_du_March%C3%A9.jpg`,
      caption: "La place du Marché. Carte postale.",
      credit: 'Anonyme, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne.Place_du_March%C3%A9.jpg',
    },
    {
      year: 'v. 1900',
      src: `${C}/thumb/d/d7/Audierne_Vue_du_port_1900.jpg/500px-Audierne_Vue_du_port_1900.jpg`,
      caption: 'Vue générale du port vers 1900. Carte postale.',
      credit: 'Léon et Lévy, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_Vue_du_port_1900.jpg',
    },
    {
      year: '< 1903',
      src: `${C}/thumb/5/53/Audierne_L%27entr%C3%A9e_du_port_1903.jpg/960px-Audierne_L%27entr%C3%A9e_du_port_1903.jpg`,
      caption: "L'entrée du port, redoutée pour sa barre. Dessin d'A. Karl.",
      credit: 'A. Karl, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_L%27entr%C3%A9e_du_port_1903.jpg',
    },
    {
      year: 'v. 1905',
      src: `${C}/thumb/3/3c/Audierne_Joseph-Marie_Villard.jpg/960px-Audierne_Joseph-Marie_Villard.jpg`,
      caption: "Une famille de pêcheurs d'Audierne au début du XXe siècle.",
      credit: 'Joseph-Marie Villard, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_Joseph-Marie_Villard.jpg',
    },
    {
      year: '1910',
      src: `${C}/thumb/2/25/Audierne_port_d%C3%A9but_XXe.jpg/960px-Audierne_port_d%C3%A9but_XXe.jpg`,
      caption: 'Le port au début du XXe siècle. Photographie du Touring-Club de France.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_port_d%C3%A9but_XXe.jpg',
    },
    {
      year: 'v. 1920',
      src: `${C}/thumb/d/da/074_Sainte-Marine_enfants.JPG/1280px-074_Sainte-Marine_enfants.JPG`,
      caption: "Concours de maquettes de bateaux devant l'Abri du marin d'Audierne, photographié par son fondateur.",
      credit: 'Jacques de Thézac, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:074_Sainte-Marine_enfants.JPG',
    },
    {
      year: '1896',
      src: `${C}/thumb/5/5b/Chemin_de_fer_DZ_Audierne_1896.jpg/1280px-Chemin_de_fer_DZ_Audierne_1896.jpg`,
      caption: 'Les horaires du train Douarnenez – Audierne, le futur « youtar ».',
      credit: 'Anonyme, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Chemin_de_fer_DZ_Audierne_1896.jpg',
    },
    {
      year: '1928',
      src: `${C}/thumb/e/e7/Albert_Marquet_Le_port_d%27Audierne_1928.jpg/1280px-Albert_Marquet_Le_port_d%27Audierne_1928.jpg`,
      caption: "« Le port d'Audierne », Albert Marquet (collection particulière).",
      credit: 'Albert Marquet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Albert_Marquet_Le_port_d%27Audierne_1928.jpg',
    },
    {
      year: 'Signac',
      src: `${C}/thumb/1/15/Audierne_Paul_Signac.jpg/500px-Audierne_Paul_Signac.jpg`,
      caption: 'Audierne vu par Paul Signac, qui y a peint plusieurs toiles à la fin des années 1920.',
      credit: 'Paul Signac, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_Paul_Signac.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/2/20/434_Audierne.jpg/1280px-434_Audierne.jpg`,
      caption: "L'entrée du port, dans l'estuaire du Goyen, avec la jetée du Raoulic.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:434_Audierne.jpg',
    },
    {
      src: `${C}/thumb/1/1c/424_Audierne.jpg/1280px-424_Audierne.jpg`,
      caption: 'La jetée du Raoulic, longue de 214 mètres, construite en 1847.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:424_Audierne.jpg',
    },
    {
      src: `${C}/thumb/5/55/Audierne_-_Le_port_vu_d%27en_haut_de_la_ville.jpg/1280px-Audierne_-_Le_port_vu_d%27en_haut_de_la_ville.jpg`,
      caption: 'Le port vu des hauteurs de la ville.',
      credit: 'Tilly antoine, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Audierne_-_Le_port_vu_d%27en_haut_de_la_ville.jpg',
    },
  ],
  videos: [],
  // tags « En bref » de la section Y aller (toilettes : voir la source dans sources)
  visit: { tags: [{ label: 'Toilettes adaptées', tone: 'free' }] },
  practical: [
    { icon: 'boat', title: 'Île de Sein', text: 'Les bateaux pour l\'île de Sein partent du port de Sainte-Evette, à l\'entrée d\'Audierne.' },
    { icon: 'hike', title: 'À vélo ou à pied', text: 'La voie verte du Youtar suit le Goyen sur 12 km, d\'Audierne à Pors-Péron, en passant par Pont-Croix.' },
    { icon: 'car', title: 'Pointe du Raz', text: 'Audierne est sur la route de la pointe du Raz, à une quinzaine de kilomètres par la D784.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      "kind": "Chanson",
      "title": "La flotte perdue d’Audierne",
      "paragraphs": [
        "Au début du XVIIe siècle, les riches marchands d'Audierne ne pensaient qu'à leur négoce. En 1618 selon Le Carguet (vers 1617 selon d'autres auteurs), le prédicateur Michel Le Nobletz monte en chaire. Dès son premier signe de croix, les bourgeois sortent de l'église en masse, « comme si le diable eût été à leurs trousses ». Il ne reste que des femmes. Indigné, il prédit que Dieu les privera de ces richesses qu'ils aiment tant.",
        "Peu après, toute la ville monte sur la Montagne pour voir la flotte partir vers Bordeaux. À peine les navires sont-ils en vue du large qu'une grande croix rouge, couleur de sang, apparaît dans le ciel au-dessus de la Gamelle : saint Rumon avertit les marins de rentrer. Personne n'y prend garde.",
        "Au retour, entre la Saint-Clément et la Sainte-Catherine, la flotte chargée de richesses prend pour des repères les feux allumés la nuit dans les églises de Penmarc'h, et se jette tout entière à la côte. Un seul navire en réchappe, le Mouton blanc. À Plozévet, on fait sécher les voiles dans les champs de fèves, et cent veuves d'Audierne viennent avec cent draps blancs."
      ],
      "quote": {
        "text": "Ha ne peuz ked guelet ma den ? — Penoz jonj d’oc’h ’meus gueled ho ten, hag eon o tribi gad cranked melen !",
        "lang": "br",
        "translation": "« N’avez-vous pas vu mon mari ? » « Comment voulez-vous que j’aie vu votre mari ? Il sert de pâture aux crabes jaunes ! »"
      },
      "truth": "La perte de la flotte sur Penmarc'h est pour Le Carguet un fait réel, survenu peu après la mission de 1618. Serge Duigou et Jean-Michel Le Boulanger la rattachent plutôt à la rivalité entre Audierne et Penmarc'h au XVIe siècle et doutent d'un acte volontaire. La prédiction et la croix dans le ciel relèvent de la légende. Le chant, lui, accuse les gens de Penmarc'h d'avoir allumé ces feux trompeurs.",
      "teller": "Gwerz « Flod Goaien », chantée par Pierre Yvenou, de Pennéac'h en Plogoff, le 22 juin 1890, recueillie et traduite par Hyacinthe Le Carguet",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 26-40",
        "url": "https://documents.cap-sizun.com/133-les-chapelles-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Saint Raymond, qui tend la main aux naufragés",
      "paragraphs": [
        "Le patron d'Audierne, saint Raymond Nonnat, serait né après la mort de sa mère. Dans le Cap Sizun, on croyait qu'une personne née ainsi avait un double pouvoir : jeter des sorts d'un seul regard, et les lever.",
        "Le saint a pour mission de protéger la ville et ses marins. Quand une barque se brise, on l'a vu, dit-on, tendre la main aux hommes, les sortir de l'eau et les mener à terre « comme un berger conduit ses brebis vers l'étable ».",
        "Un cantique en breton raconte qu'en 1810, une nuit, une barque montée par cinq pêcheurs se brise sur des rochers. L'un d'eux, qui s'appelle lui-même Raymond, se jette à l'eau en invoquant son saint patron. Saint Raymond arrive, le prend par la main, marche devant lui et le dépose sur le rivage."
      ],
      "truth": "Raymond Nonnat est un saint d'origine espagnole, qui fut captif en Afrique du Nord. Pour Le Carguet, Audierne l'aurait choisi parce que ses navires, qui commerçaient avec l'Espagne, craignaient les corsaires barbaresques : c'est son hypothèse. Le sauvetage de 1810 n'est connu que par le cantique.",
      "teller": "Cantique « Buez nevez sant Raymond-Nonnat » de Jean-Michel Le Bars, ancien marin d'Audierne, et croyance du Cap recueillis par Hyacinthe Le Carguet (1899)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 26-40",
        "url": "https://documents.cap-sizun.com/133-les-chapelles-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Sainte Evette et son auge de pierre",
      "paragraphs": [
        "Evette et son frère Démet, venus d'outre-Manche, voulaient vivre ensemble en ermites. Mais la règle de la sainteté interdit à un saint et à une sainte de faire pénitence sous le même toit. Démet dit alors à sa sœur : « Va, et demeure en un lieu où le soleil, se levant au-dessus de mon ermitage, te verra chaque jour en prières. »",
        "Evette monte dans une auge de pierre, joint les mains et lève les yeux au ciel. L'auge se met à voguer comme une barque, traverse toute la baie et s'échoue là où se trouve aujourd'hui sa chapelle. Puis elle repart seule et s'enfonce dans la mer : on l'aperçoit parfois aux grandes marées basses, près d'une roche appelée le Sillon. L'eau entre le Sillon et la terre a pris le nom de port de Sainte-Evette.",
        "Les gens de l'intérieur la prenaient pour une sorcière. Ils la frappaient avec les fourches de fer qui servaient à enfourner la lande dans les fours à pain. Une nuit, toutes les fourches de fer du village disparurent, et longtemps on ne put chauffer les fours qu'avec des fourches de bois : de là viendrait le surnom des gens d'Esquibien. On montrait, près du village de Leuguériou, la roche où elle priait, marquée de ses genoux, de son chapelet et de sa main. Et quand on voulut bâtir sa chapelle sur la hauteur, près de sa fontaine, les pierres posées le jour étaient chaque nuit portées au bord de la mer, là où l'auge avait accosté.",
        "Après une tempête, les marins sauvés du naufrage entraient dans la mer jusqu'à la ceinture, pieds nus, un cierge à la main, puis faisaient tout mouillés neuf fois le tour de la chapelle. Et le jour du pardon, dit-on, la sainte apparaît sur la mer, resplendissante d'or et de soie, et fait le tour de la baie sur son auge."
      ],
      "truth": "Le Carguet dit n'avoir trouvé aucune trace d'un chant ancien sur sainte Evette. Selon la croyance, son auge protège le port : par aucun vent la mer n'y brise. C'est bien là, à l'abri de la pointe, qu'on a construit le môle d'où partent aujourd'hui les bateaux pour Sein.",
      "teller": "Tradition d'Esquibien recueillie par Hyacinthe Le Carguet, Audierne, 1899",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 193-201",
        "url": "https://documents.cap-sizun.com/162-les-chapelles-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Les corbeaux de la Gamelle",
      "paragraphs": [
        "La Gamelle est la longue ligne de récifs à fleur d'eau qui garde l'entrée du port. On disait que les âmes du roi Gradlon et de sa fille Ahès y volent de crête en crête, sous la forme de corbeaux noirs.",
        "Et au large de la baie, sous le fracas des vagues, on entendrait en sourdine sonner les cloches de la ville d'Ys."
      ],
      "truth": "Jacques Cambry rapportait déjà cette croyance en 1794 : on voyait « presque toujours », sur un rocher éloigné du rivage, les âmes du roi Gradlon et de sa fille Dahut sous la forme de deux corbeaux, qui disparaissaient quand on s'en approchait. Les habitants disaient aussi que la Gamelle était un débris d'une ville fameuse, qui s'étendait de Penmarc'h jusqu'au Raz. Cambry, lui, la jugeait « certainement pas un ouvrage fait de mains d'hommes ».",
      "teller": "Rapporté par Jacques Cambry (1799), puis par l'abbé J.-M. Pilven (1907)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1907, p. 96-108",
        "url": "https://documents.cap-sizun.com/145-le-port-d-audierne-la-defense-des-cotes-la-peche-a-la-sardine.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Le mot interdit des pêcheurs de merlu",
      "paragraphs": [
        "Au mouillage, en pleine baie, les pêcheurs de merlu récitaient une prière au poisson : « Petit poisson, mords à ma ligne ! Je n'ai ni viande, ni lard, ni beurre pour faire la soupe… » Puis silence complet.",
        "Certains mots portaient malheur à bord : renard, lièvre, et surtout loup. Si quelqu'un prononçait le nom du loup, les anciens remontaient leurs lignes, levaient l'ancre et rentraient au port. Plus tard, on se contenta de jeter un poisson à la mer en disant : « Tiens, chien des bois, voilà ta part ! »",
        "Au départ de la flotte, la foule glissait dans les troncs de l'église Saint-Rumon « le sou de la bonne chance », pour conjurer le mauvais œil."
      ],
      "teller": "Hyacinthe Le Carguet, d'après les usages des pêcheurs de la baie (1910)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1910, p. 8-26",
        "url": "https://documents.cap-sizun.com/153-le-cap-sizun-suite-la-morue-du-raz-de-fontenay.html"
      }
    },
    {
      "kind": "Dicton",
      "title": "Saint Rumon ou saint Ronan ?",
      "paragraphs": [
        "Dans les anciens actes paroissiaux d'Audierne, le patron de la ville s'appelle saint Rumon, avant de laisser la place à saint Raymond. Dans le Cap Sizun, on confondait souvent Rumon avec Ronan, le saint de Locronan.",
        "À Plogoff, un dicton disait des anciens habitants : « Plogoniz-Coz, oud a ben a gornog da sant Ronan », « les anciens habitants de Plogoff, à l'ouest de saint Ronan ». Or Locronan est à quinze lieues. Pour Le Carguet, ce saint Ronan est donc celui d'Audierne, où une colline porte le nom de Cornic-Plogon, « le petit coin de Plogoff ».",
        "Avant de baratter, les ménagères du Cap traçaient une croix sur le bord de la baratte, puis battaient la crème au rythme d'une invocation. Elles promettaient une écuelle de beurre à Notre-Dame de Bon-Voyage, une autre à saint Ronan, et gardaient la troisième pour elles."
      ],
      "quote": {
        "text": "Mar a mefe teir skuellad, me gaso onan d'ar Vech-Vad, ac eun al da sant Ronan, ac an deir d'iu va unan !",
        "lang": "br",
        "translation": "« Si j'obtenais trois écuellées, j'en enverrais une à Notre-Dame de Bon-Voyage, une autre à saint Ronan, la troisième serait pour moi seule ! »"
      },
      "truth": "Le Carguet note qu'on remplaçait parfois Ronan par Rumen dans l'invocation, même si la rime n'y était plus, pour bien dire que l'offrande allait à l'église d'Audierne. Que Rumon et Ronan soient le même saint reste son hypothèse.",
      "teller": "Dicton et invocation recueillis dans le Cap Sizun, surtout à Plogoff, par Hyacinthe Le Carguet (1902)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1902, p. 190-192",
        "url": "https://documents.cap-sizun.com/136-les-chapelles-du-cap-sizun-suite-saint-rumon-ou-ronan-d-audierne.html"
      }
    },
  ],
  sources: [
    { label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. II, p. 241 et 264-268", url: 'https://archive.org/details/voyagedanslefini02camb' },
    { label: "Chevalier de Fréminville, Antiquités de la Bretagne. Finistère, seconde partie (Cornouaille), Brest, 1835, p. 97", url: 'https://archive.org/details/bub_gb_8k4bAAAAYAAJ' },
    { label: "Gustave Flaubert, Par les champs et par les grèves (voyage de 1847), Bretagne, chap. VIII", url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 122" },
    { label: "Cap Sizun Tourisme : le Youtar, nouvel itinéraire aménagé", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/activites-de-nature/vive-le-velo/le-youtar-nouvel-itineraire-amenage" },
    { label: "Wikipédia : Esquibien (Seconde Guerre mondiale, bastion de Lézongar)", url: "https://fr.wikipedia.org/wiki/Esquibien" },
    { label: "Office public de la langue bretonne : les noms de lieux d'Esquibien, an Eskevien (Lezongar)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3425&path=a5%2F3425_238_Anviou-lec-h-an-Eskevien.pdf" },
    { label: "Office public de la langue bretonne : les noms de lieux d'Audierne, Gwaien (2009)", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=4089&path=c1%2F4089_936_Gwaien-2009.pdf" },
    { label: "Audierne à la fin de l'Ancien Régime, Bulletin de la Société archéologique du Finistère (1914)", url: 'https://documents.cap-sizun.com/159-audierne-a-la-fin-de-l-ancien-regime.html' },
    { label: 'Wikipédia : Audierne', url: 'https://fr.wikipedia.org/wiki/Audierne' },
    { label: "Cap Sizun Tourisme : Audierne, port et balnéaire", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/incontournables/audierne-port-et-balneaire" },
    { label: "Ministère de la Culture, POP (inventaire de Bretagne) : le patrimoine industriel d'Audierne", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006005" },
    { label: "Ministère de la Culture, POP (inventaire de Bretagne) : les grands viviers d'Audierne", url: "https://pop.culture.gouv.fr/notice/merimee/IA29133592" },
    { label: "Ministère de la Culture, POP : mât-pilote Fénoux (inventaire et protection)", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006082" },
    { label: "Ministère de la Culture, POP : passerelle des Capucins", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006078" },
    { label: "Ministère de la Culture, POP : port et môle de Sainte-Evette", url: "https://pop.culture.gouv.fr/notice/merimee/IA29133571" },
    { label: "Ministère de la Culture, POP : présentation de la commune d'Audierne", url: "https://pop.culture.gouv.fr/notice/merimee/IA29002503" },
    { label: "Inventaire du patrimoine de Bretagne : cale et abri du canot de sauvetage SNSM de Sainte-Evette", url: "https://relecture.patrimoine.bzh/dossier/pdf/18d69621-80b2-4753-ba0d-184b92a04bb4/cale-et-abri-du-canot-de-sauvetage-snsm-de-sainte-evette-audierne-esquibien.pdf" },
    { label: "H. Le Carguet : Les chapelles du Cap-Sizun, saint Rumon ou Ronan d'Audierne, Bulletin de la Société archéologique du Finistère (1902)", url: "https://documents.cap-sizun.com/136-les-chapelles-du-cap-sizun-suite-saint-rumon-ou-ronan-d-audierne.html" },
    { label: "H. Le Carguet : Découverte d'une sépulture à Roz-Criben, près d'Audierne, Bulletin de la Société archéologique du Finistère (1884)", url: "https://documents.cap-sizun.com/120-decouverte-d-une-sepulture-a-roz-criben-pres-d-audierne.html" },
    { label: "H. Le Carguet : L'impôt du vingtième à Audierne en 1751, Bulletin de la Société archéologique du Finistère (1907)", url: "https://documents.cap-sizun.com/144-l-impot-du-vingtieme-a-audierne-en-1751.html" },
    { label: "Hyacinthe Le Carguet, « Les chapelles du Cap-Sizun (suite) : l'église d'Audierne », Bulletin de la Société archéologique du Finistère, 1899, p. 26-40", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1899.html' },
    { label: "Hyacinthe Le Carguet, « Les chapelles du Cap-Sizun (suite) : la légende de sainte Evette », Bulletin de la Société archéologique du Finistère, 1899, p. 193-201", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1899.html' },
    { label: "Hyacinthe Le Carguet, « Les sépultures préhistoriques de Keroullou, en Esquibien », Bulletin de la Société archéologique du Finistère, 1888, p. 331-334", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1888.html' },
    { label: "Wikipédia : Plouhinec (Finistère)", url: "https://fr.wikipedia.org/wiki/Plouhinec_(Finist%C3%A8re)" },
    { label: "Wikipédia : Audierne-Esquibien", url: "https://fr.wikipedia.org/wiki/Audierne-Esquibien" },
    { label: "Archives du Finistère, Aff mar à la Une ! : l'EAM d'Audierne ouvre ses portes", url: "https://archives.finistere.fr/histoires-animees/expositions-numeriques/aff-mar-la-une/leam-daudierne-ouvre-ses-portes" },
    { label: 'Acceslibre : fiche de l\'office de tourisme Cap Sizun, bureau d\'Audierne (renseignée à 100 %) (toilettes)', url: 'https://acceslibre.beta.gouv.fr/app/29-audierne/a/office-du-tourisme/erp/office-de-tourisme-cap-sizun-pointe-du-raz-bureau-daudierne/' },
  ],
  pois: [],
};
