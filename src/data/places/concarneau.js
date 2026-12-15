// Fiche : Ville Close de Concarneau
import { C } from './media.js';

export default {
  id: 'concarneau',
  available: true,
  icon: 'town',
  tags: ['ville', 'histoire', 'port'],
  title: 'Concarneau, la Ville Close',
  shortTitle: 'Concarneau',
  commune: 'Concarneau · Konk-Kerne',
  coords: [-3.916266, 47.871674],
  category: 'Cité fortifiée · Port',
  labels: ['Remparts monument historique', 'Monument préféré des Bretons (2014)'],
  teaser:
    "Une cité fortifiée posée sur un îlot au milieu du port, assiégée par les Anglais, les protestants et un roi, retouchée par Vauban, puis devenue le quartier des matelots et des sardinières.",
  hero: {
    src: `${C}/thumb/6/63/Ville_Close_de_Concarneau_%281.1%29.jpg/1280px-Ville_Close_de_Concarneau_%281.1%29.jpg`,
    alt: 'Les remparts de granit de la Ville Close de Concarneau, au milieu du port',
    credit: 'Julien1978, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1451', label: 'début de la grande reconstruction des remparts', short: 'remparts rebâtis' },
    { value: '980 m', label: 'de remparts autour de l\'îlot', short: 'de remparts' },
    { value: '1373', label: 'Du Guesclin chasse les Anglais' },
    { value: '1905', label: 'première fête des Filets Bleus' },
  ],
  records: [
    { medal: 'or', scope: 'Bretagne', title: 'Monument préféré des Bretons', text: 'En 2014, devant Carnac et le phare d\'Eckmühl ; 6e en France.' },
    {
      medal: 'argent',
      scope: 'Monde',
      title: 'La plus ancienne station de biologie marine encore en activité',
      text: 'Fondée en 1859 par Victor Coste, sur le port.',
      more: "La station de biologie marine de Concarneau est créée officiellement en 1859 par Victor Coste, professeur au Collège de France. Ses bassins sont en service en 1862. Selon une publication du Collège de France, c'est la plus ancienne station marine du monde encore en activité. Une station plus ancienne avait existé à Ostende, en Belgique, fondée en 1843, mais elle a disparu. Depuis 1972, le Marinarium présente au public la faune et la flore de la région.",
    },
  ],
  funFact: { title: 'La porte des pendus', text: 'La porte des Larrons doit son nom aux voleurs qu\'on y conduisait en barque jusqu\'au Passage, pour y être pendus. Elle n\'a été rouverte qu\'en 1991.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La Ville Close est le cœur historique de Concarneau : une cité fortifiée des XVe et XVIe siècles, bâtie sur un îlot rocheux au milieu du port, autour duquel la ville s'est peu à peu développée. Elle mesure 380 mètres dans sa plus grande longueur et 220 mètres dans sa plus grande largeur.",
        "Ses remparts de granit, épais de 2,5 à 3 mètres, en font le tour sur environ 980 mètres, percés de huit tours, neuf si l'on compte le « fer à cheval ». Ils sont classés monument historique depuis 1899 et 1913. Restaurés depuis les années 1980, ils offrent aujourd'hui près de 800 mètres de chemin de ronde.",
      ],
    },
    {
      id: 'sieges',
      nav: 'Les sièges',
      title: 'Une forteresse disputée',
      paragraphs: [
        "Selon la légende, un certain Concar aurait délivré l'îlot des Pictes pour y fonder la cité. Plus sûrement, vers le Xe siècle, les moines de Landévennec y installent un prieuré, d'abord protégé par des fortifications de bois, puis de pierre à partir du XIIIe siècle.",
        "Pendant la guerre de Succession de Bretagne, les Anglais prennent la ville en 1342. Il faut trente ans d'occupation avant qu'Olivier Du Guesclin ne la reprenne en 1373 pour le roi de France. Entre 1451 et 1476, les remparts sont presque entièrement reconstruits, et prennent quasiment leur forme actuelle.",
        "Le 17 janvier 1576, en pleines guerres de Religion, des protestants s'emparent de la cité et mettent à mort la garnison ; les habitants des paroisses voisines la reprennent peu après. En 1619, c'est Louis XIII lui-même qui fait assiéger la place pour mater son gouverneur. Vers 1680, Vauban vient l'inspecter et fait renforcer les défenses, au point d'ôter les toits des tours pour y placer de l'artillerie.",
      ],
    },
    {
      id: 'sardine',
      nav: 'Le port',
      title: 'Des remparts aux conserveries',
      paragraphs: [
        "Après la Révolution, la ville déborde des murs : les maisons bourgeoises s'alignent sur les quais, et la Ville Close devient un quartier populaire de matelots et de sardinières. À partir de 1851, les premières conserveries de sardine et de thon remplacent les anciennes presses et font la fortune de quelques négociants.",
        "Le port, pourtant peu profond, accueille jusqu'à 600 chaloupes pendant la saison de la sardine, puis les thoniers. En 1900, la ville compte 30 usines employant 2 000 ouvrières, pour 7 000 habitants. En septembre 1905, pour soulager la misère d'une grave crise sardinière, le maire crée la fête des Filets Bleus.",
        "La porte au Vin ouvrait autrefois sur le premier port de commerce. Depuis 1961, l'ancien arsenal, bâti en 1846 dans la rue Vauban, abrite le musée de la Pêche.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: 'La porte des voleurs',
          text: "La porte des Larrons doit son nom aux voleurs qu'on y faisait passer pour les emmener en barque de l'autre côté de la rive, au Passage, où ils étaient pendus. Murée pendant des siècles, elle n'a été rouverte qu'en 1991.", note: 3, theme: 'patrimoine',
        },
        {
          title: 'Une fontaine au crocodile',
          text: "Sur la place Saint-Guénolé, une fontaine de fonte des années 1855-1856 montre un crocodile tenant dans sa gueule un poisson qui porte un lampadaire, avec une loutre et une tortue à ses pieds. Elle servait à ravitailler les équipages en eau avant leur départ.", note: 8, theme: 'patrimoine',
        },
        {
          title: 'Le puits du prince Youssoupoff',
          text: "Dans la cour du Gouvernement se dresse un puits à dôme venu du château de Keriolet, offert à la ville par le prince Youssoupoff : granit gris de la région, colonnes de granit rose des Côtes-d'Armor et base de pierre noire de Kersanton.", note: 6, theme: 'patrimoine',
        },
        {
          title: 'La maison du gouverneur sans gouverneur',
          text: "La maison du Gouverneur, au XVIIe siècle, n'a jamais été habitée par un gouverneur. Elle fut même louée un temps à un menuisier.", note: 7, theme: 'insolite',
        },
        {
          title: 'Une chapelle aux mille vies',
          text: "La chapelle de la Trinité, hôpital dès 1539, devient temple sous la Révolution, puis église paroissiale, école, maison close pendant la Première Guerre mondiale, dispensaire… et enfin lieu d'exposition.", note: 8, theme: 'patrimoine',
        },
        {
          title: 'Le Chien jaune de Simenon',
          text: "Georges Simenon a situé au Grand Hôtel de Concarneau l'intrigue de son roman Le Chien jaune, une enquête du commissaire Maigret.", note: 6, theme: 'personnages',
        },
        {
          title: 'Le monument préféré des Bretons',
          text: "En 2014, l'émission Le Monument préféré des Français élit la Ville Close premier monument de Bretagne, devant les alignements de Carnac et le phare d'Eckmühl. Elle termine sixième au classement national.", note: 6, theme: 'patrimoine',
        },
        {
          title: "Konk, l'anse de Cornouaille",
          text: "Le nom breton de la ville est Konk-Kerne, la forme retenue par l'Office public de la langue bretonne. Konk vient du latin concha, « coquille », et désigne en breton une anse, un abri ou un port. Kerne est le nom breton de la Cornouaille. Les textes donnent Conc en 1279, Conq en 1457, puis Concarneau en 1489.", note: 5, theme: 'langue',
        },
        {
          title: 'Les remparts ont failli être vendus',
          text: "À la fin du XIXe siècle, la Ville Close sert de caserne et de dépôt de munitions. En 1898, une fois la place déclassée, le ministère de la Guerre décide d'en vendre des parties. Le 19 novembre 1898, le conseil municipal proteste, appuyé par une pétition de 263 habitants. Sous la pression des habitants et des artistes, les remparts sont classés monument historique le 27 février 1899.", note: 9, theme: 'patrimoine',
        },
        {
          title: 'Un prince portugais en exil',
          text: "Vers 1582, dom Antoine, prétendant au trône de Portugal, trouve refuge à Concarneau. Des navires espagnols tentent de l'y capturer, mais il s'échappe avec son fils. Il gagne ensuite l'Angleterre, revient en France et meurt à Paris en 1595.", note: 7, theme: 'personnages',
        },
        {
          title: 'Un vaisseau de 80 canons dans le port',
          text: "En août 1806, le vaisseau Le Vétéran, commandé par Jérôme Bonaparte, est poursuivi par une escadre anglaise. Un matelot qui connaît la côte, Jean-Marie Furic, le guide entre les rochers jusqu'à la baie de La Forêt. Le navire est ensuite amené dans le port de Concarneau. Furic reçoit la Légion d'honneur en 1849, alors qu'il est déjà mort.", note: 8, theme: 'guerres', une: true,
        },
        {
          title: 'Flaubert au laboratoire',
          text: "En 1875, Gustave Flaubert séjourne à Concarneau, où il était déjà passé en 1847. Il y retrouve son ami Georges Pouchet, directeur de la station de biologie marine, et le regarde disséquer des animaux marins. C'est là qu'il commence La Légende de saint Julien l'Hospitalier.", note: 6, theme: 'personnages',
        },
        {
          title: 'La première reine des Filets bleus',
          text: "La première fête des Filets bleus a lieu le 10 septembre 1905. Le maire, Louis-Marie-Samuel Billette de Villeroche, s'inspire de la fête des Fleurs d'Ajonc que Théodore Botrel vient de lancer à Pont-Aven. La première reine, Pauline Le Bacon, est choisie parmi les ouvrières des conserveries, désignée par ses camarades.", note: 7, theme: 'vie-autrefois',
        },
        {
          title: 'Des thoniers à voile au thon tropical',
          text: "En 1906, L'Avenir est le premier thonier construit à Concarneau. Les marins achètent aussi de vieux dundees, des voiliers de pêche à deux mâts, à Fécamp ou à Boulogne. Du 17 au 21 septembre 1930, une tempête fait sombrer quatre thoniers de Concarneau : 47 marins disparaissent. Dans les années 1970, la plus grande partie de la flotte française de pêche au thon tropical est concarnoise.", note: 6, theme: 'vie-autrefois',
        },
        { title: "La jambe cassée de Gauguin", text: "Le 25 mai 1894, à Concarneau, le peintre Paul Gauguin se bat avec des marins qui avaient bousculé sa compagne, Annah la Javanaise. Il en sort avec le tibia brisé. Il en gardera une boiterie et des douleurs jusqu'à la fin de sa vie.", note: 8, theme: 'personnages', une: true },
        { title: "Les oubliés de l'île Saint-Paul", text: "En mars 1930, sept personnes, surtout de Concarneau et des environs, restent sur l'île Saint-Paul, dans le sud de l'océan Indien, pour garder une pêcherie de langoustes. Le bateau de ravitaillement promis ne vient pas. Une petite fille, Paule, y naît et ne vit que deux mois. Le scorbut tue trois hommes, et un quatrième disparaît en mer en partant en canot. Quand un navire arrive enfin, en décembre 1930, il reste trois survivants. Un square de Concarneau porte le nom des « Oubliés de Saint-Paul ».", note: 9, theme: 'drames-mer', une: true },
        { title: "Novembre 1954 : cinq chalutiers disparus", text: "Fin novembre 1954, une tempête fait disparaître cinq chalutiers de Concarneau : le Perle d'Arvor, le Tourville, le Berceau de Moïse, l'Alain-Yvon et le Pierre-Nelly. 46 marins meurent. Ils laissent 36 veuves et 85 orphelins.", note: 6, theme: 'drames-mer' },
        { title: "Rock Hudson sur les plages", text: "En 1952, Raoul Walsh tourne en partie La Belle Espionne, avec Rock Hudson et Yvonne De Carlo, dans le bois du Porzou et sur les plages de Concarneau. En 1955, Christian-Jaque filme dans le port des scènes de Si tous les gars du monde, et en 1958 Pierre Schoendoerffer des séquences de Pêcheur d'Islande.", note: 5, theme: 'patrimoine' },
      ],
    },
  ],
  timeline: [
    { year: 'Xe s.', text: 'Les moines de Landévennec fondent un prieuré sur l\'îlot.' },
    { year: '1342', text: 'Les Anglais prennent la ville.' },
    { year: '1373', text: 'Olivier Du Guesclin la reprend pour le roi de France.' },
    { year: '1451', text: 'Début de la reconstruction des remparts, achevée en 1476.' },
    { year: 'v. 1582', text: 'Dom Antoine, prétendant au trône de Portugal, se réfugie à Concarneau.' },
    { year: '1619', text: 'Siège ordonné par Louis XIII.' },
    { year: 'v. 1680', text: 'Vauban fait renforcer les défenses.' },
    { year: '1806', text: 'Le vaisseau Le Vétéran, de Jérôme Bonaparte, se réfugie à Concarneau.' },
    { year: '1851', text: 'Premières conserveries de sardine et de thon.' },
    { year: '1859', text: 'Victor Coste fonde la station de biologie marine.' },
    { year: "1894", text: "Paul Gauguin a la jambe brisée dans une bagarre avec des marins, le 25 mai." },
    { year: '1899', text: 'Les remparts, menacés de vente, sont classés monument historique le 27 février.' },
    { year: '1905', text: 'Première fête des Filets Bleus, pour venir en aide aux familles de marins.' },
    { year: '1906', text: 'L\'Avenir, premier thonier construit à Concarneau.' },
    { year: '1930', text: 'Une tempête fait sombrer quatre thoniers concarnois, en septembre : 47 marins disparus.' },
    { year: "1954", text: "Fin novembre, cinq chalutiers concarnois disparaissent dans une tempête : 46 morts." },
    { year: '1961', text: 'Ouverture du musée de la Pêche dans l\'ancien arsenal.' },
    { year: '1972', text: 'Ouverture du Marinarium, la vitrine de la station de biologie marine.' },
    { year: '2014', text: 'Élue monument préféré de Bretagne.' },
  ],
  archives: [
    {
      year: '1758',
      src: `${C}/thumb/0/02/Plan_de_la_Ville_close_en_1758.jpg/1280px-Plan_de_la_Ville_close_en_1758.jpg`,
      caption: 'Plan de la Ville Close en 1758.',
      credit: "Antoine-René d'Argenson, domaine public",
      page: 'https://commons.wikimedia.org/wiki/File:Plan_de_la_Ville_close_en_1758.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/6/61/Ville_close_de_Concarneau_%281%29.jpg/1280px-Ville_close_de_Concarneau_%281%29.jpg`,
      caption: 'Les remparts de la Ville Close.',
      credit: 'Julien1978, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Ville_close_de_Concarneau_(1).jpg',
    },
    {
      src: `${C}/thumb/f/f6/Ville_close_de_Concarneau_%283%29.jpg/1280px-Ville_close_de_Concarneau_%283%29.jpg`,
      caption: 'Tours et chemin de ronde.',
      credit: 'Julien1978, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Ville_close_de_Concarneau_(3).jpg',
    },
    {
      src: `${C}/thumb/1/13/Breizh_29_-_Konk_Kerne_-_horolaj_ar_ger_gloz_01.jpg/1280px-Breizh_29_-_Konk_Kerne_-_horolaj_ar_ger_gloz_01.jpg`,
      caption: "Le beffroi, élevé en 1906 sur l'ancien poste de garde.",
      credit: 'Farz brujunet, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Breizh_29_-_Konk_Kerne_-_horolaj_ar_ger_gloz_01.jpg',
    },
    {
      src: `${C}/thumb/5/56/Ville_Close_de_Concarneau_%285%29.JPG/1280px-Ville_Close_de_Concarneau_%285%29.JPG`,
      caption: 'Le puits à dôme offert par le prince Youssoupoff.',
      credit: 'Julien1978, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Ville_Close_de_Concarneau_(5).JPG',
    },
    {
      src: `${C}/thumb/2/2e/%C3%89glise_Saint-Gu%C3%A9nol%C3%A9_de_Concarneau_%282%29.jpg/1280px-%C3%89glise_Saint-Gu%C3%A9nol%C3%A9_de_Concarneau_%282%29.jpg`,
      caption: "La façade et le clocher, tout ce qui reste de l'église Saint-Guénolé.",
      credit: 'Julien1978, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Gu%C3%A9nol%C3%A9_de_Concarneau_(2).jpg',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Tradition',
      title: 'La mer qui s\'écarte pour la procession',
      paragraphs: [
        "En 1648, le géographe Philippe Briet rapporte une merveille de Concarneau : le jour de la Fête-Dieu, la procession du Saint-Sacrement traverse les grèves, et la mer se retire devant elle.",
      ],
      truth: "Pour l'historien Peyron, ce « prodige » s'explique par la géographie : un cordon de sable, praticable à marée basse, reliait sans doute la Ville Close à la terre ferme avant que l'on creuse un fossé et que l'on pose un pont-levis, probablement au XVIe siècle. La procession passait à marée basse, et l'on remarquait seulement qu'elle n'était jamais retardée.",
      teller: 'Philippe Briet (1648), commenté par l\'historien Peyron',
      source: { label: 'Infobretagne : Concarneau', url: 'https://www.infobretagne.com/concarneau.htm' },
    },
  ],
  practical: [
    { icon: 'hike', title: 'Chemin de ronde', text: 'Près de 800 mètres de chemin de ronde sont accessibles sur les remparts.' },
    { icon: 'book', title: 'Musée de la Pêche', text: "Installé depuis 1961 dans l'ancien arsenal de la rue Vauban, au cœur de la Ville Close." },
  ],
  sources: [
    { label: 'Wikipédia : Ville close de Concarneau', url: 'https://fr.wikipedia.org/wiki/Ville_close_de_Concarneau' },
    { label: 'Bécédia : Manuelle Aquilina, « Fortifications de Concarneau : la ville close à travers les siècles » (2016)', url: 'https://bcd.bzh/becedia/fr/fortifications-de-concarneau-la-ville-close-a-travers-les-siecles' },
    { label: 'Yves Le Gal, « 2009 : the Concarneau marine biology laboratory celebrates its 150th anniversary », La lettre du Collège de France, n° 4, 2008-2009', url: 'https://journals.openedition.org/lettre-cdf/779' },
    { label: 'Infobretagne : Concarneau', url: 'https://www.infobretagne.com/concarneau.htm' },
    { label: 'Wikipédia : Concarneau (toponymie, pêche, personnalités)', url: 'https://fr.wikipedia.org/wiki/Concarneau' },
    { label: 'Wikipédia : Station de biologie marine de Concarneau', url: 'https://fr.wikipedia.org/wiki/Station_de_biologie_marine_de_Concarneau' },
    { label: 'Wikipédia : Festival des Filets bleus', url: 'https://fr.wikipedia.org/wiki/Festival_des_Filets_bleus' },
    { label: "Wikipédia : Oubliés de l'île Saint-Paul", url: "https://fr.wikipedia.org/wiki/Oubli%C3%A9s_de_l%27%C3%AEle_Saint-Paul" },
    { label: "Wikipédia : Paul Gauguin (la rixe de Concarneau, 1894)", url: "https://fr.wikipedia.org/wiki/Paul_Gauguin" },
    { label: "Unidivers : naufrages bretons (la tempête de novembre 1954)", url: "https://unidivers.fr/naufrages-bretons-sculptures-peintures-temoin/" },
  ],
  pois: [],
};
