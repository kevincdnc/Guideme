// Fiche : Locmaria, le berceau de Quimper
// Sources lues le 5 décembre 2026 : notices Mérimée PA00090376 (POP), fiche inventaire de Finistère Tourisme
// (église de Locmaria), office de tourisme de Quimper Cornouaille (page faïence, circuits « Jardins » et
// « Histoires et légendes », petit plan 2026, programme des visites de l'été 2026), Bécédia (articles de
// Bernard Verlingue sur la faïence), Ina « L'Ouest en mémoire » (1967), ministère de la Culture (communiqué du
// 5 décembre 2024 sur le manuscrit de Locmaria), Infobretagne (notice d'Henri Waquet sur l'église, notice des
// chanoines Abgrall et Pondaven sur le prieuré, texte de Jean Savina sur la paroisse au XVIIIe siècle), et
// Wikipédia comme base de départ.
import { C } from './media.js';

export default {
  id: 'locmaria-quimper',
  available: true,
  icon: 'church',
  tags: ['histoire', 'port'],
  title: 'Locmaria, le berceau de Quimper',
  shortTitle: 'Locmaria',
  commune: 'Quimper · Glazik',
  coords: [-4.111899, 47.988389],
  category: 'Quartier historique',
  labels: ['Monument historique', 'Jardin remarquable'],
  protections: [
    { type: 'mh-classe', detail: 'église, 1875' },
    { type: 'mh-inscrit', detail: 'cloître 1963, prieuré 1969' },
    { type: 'jardin', detail: 'jardin du prieuré · 2009' },
  ],
  teaser:
    "Avant la cathédrale, il y avait ici une petite ville gallo-romaine, puis une abbaye de moniales et son église romane du XIe siècle. Et depuis plus de trois cents ans, les faïenciers y peignent les bols de Quimper. Descends l'Odet jusqu'au berceau de la ville.",
  hero: {
    src: `${C}/thumb/f/f4/Quimper_-_Eglise_de_Locmaria_-_001.jpg/1280px-Quimper_-_Eglise_de_Locmaria_-_001.jpg`,
    alt: "L'église romane Notre-Dame de Locmaria, au bord de l'Odet",
    credit: 'Thesupermat, CC BY-SA 3.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XIe s.', label: "date de la nef romane de Notre-Dame de Locmaria", short: "l'église" },
    { value: '1708', label: 'Pierre Bousquet construit son four : début de la faïence à Locmaria', short: 'la faïence' },
    { value: '2009', label: 'le jardin du prieuré est labellisé « Jardin remarquable »', short: 'le jardin' },
  ],
  funFact: {
    title: 'Le moulin des couleurs',
    text: "En 1762, le faïencier Caussy achète le vieux moulin du prieuré, sur l'autre rive de l'Odet. On y broie désormais les couleurs des faïences, et on l'appelle Meil-ar-Liou, le « Moulin-des-Couleurs ».",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "À l'aval du centre-ville, sur la rive gauche de l'Odet, Locmaria est le plus ancien quartier de Quimper. Son nom breton, Lokmaria, réunit lok, « lieu consacré », et Maria : c'est « le lieu consacré à Marie ». Ici s'étendait, il y a deux mille ans, une petite ville gallo-romaine avec son port.",
        "Au XIe siècle, une abbaye s'installe au bord du fleuve. Son église romane, Notre-Dame de Locmaria, est classée monument historique ; le cloître et le prieuré du XVIIe siècle sont inscrits. Derrière, le jardin du prieuré recrée un jardin de couvent de la fin du Moyen Âge.",
        "Depuis le début du XVIIIe siècle, Locmaria est aussi le quartier des faïenciers. La manufacture Henriot-Quimper y travaille toujours, et le musée de la Faïence raconte trois siècles de production. Pour la vieille ville et la cathédrale, voir les fiches de Quimper et de la cathédrale Saint-Corentin.",
      ],
    },
    {
      id: 'aquilonia',
      nav: 'Avant Quimper',
      title: 'Une ville gallo-romaine au bord de l\'Odet',
      paragraphs: [
        "Dès le Ier siècle de notre ère, une petite ville d'une quinzaine d'hectares s'étend ici, au fond de l'estuaire de l'Odet. On y décharge du vin et des poteries ; les fouilles ont repéré un forum, des thermes, des temples sur le flanc du mont Frugy et des nécropoles. La ville semble abandonnée après le IIIe siècle, et le centre se déplace plus tard en amont, autour de la future cathédrale.",
        "Quel était son nom ? On l'ignore. Une charte de l'évêque-comte Benedic, vers 1022, mentionne « l'église de Sainte-Marie dans la cité d'Aquilonia ». Des historiens ont douté de ce titre, et la forme « cité de l'Aigle » n'apparaît qu'au XVIe siècle. Le nom d'Aquilonia est donc à prendre avec prudence.",
        "La même charte trace les limites du domaine : de Maen Tudi, la « pierre de Tudy », à une croix au pied du mont Frugy, à la fontaine de Pabu et à l'Odet. Ce périmètre sacré, le minihi, était parcouru chaque année en procession : la troménie, de tro minihi, « le tour du minihi », est attestée en 1652. La rue de la Troménie en garde le souvenir.",
      ],
    },
    {
      id: 'prieure',
      nav: "L'église et le prieuré",
      title: "Une abbaye de moniales et son église romane",
      paragraphs: [
        "L'abbaye, protégée par le comte de Cornouaille Alain Canhiart, est d'abord double : un monastère d'hommes et un de femmes. En 1124, le duc Conan III la donne à l'abbaye Saint-Sulpice de Rennes, dont elle devient un prieuré de bénédictines jusqu'à la Révolution. Le couvent d'hommes a disparu au XIVe siècle au plus tard.",
        "L'église a gardé sa nef de six travées du XIe siècle : pas de voûte de pierre, mais un lambris de bois, des arcs en plein cintre et des fenêtres sans moulure. Le transept, un peu plus tardif, rappelle celui de Redon. Au XIXe siècle, l'architecte Joseph Bigot rebâtit l'abside sur les fondations romanes retrouvées. Le porche, lui, date du XVe siècle.",
        "Sur la poutre de gloire, le Christ en croix porte une longue robe : un usage abandonné ailleurs en France au début du gothique, mais conservé longtemps en Bretagne. Au sud, le cloître des années 1670 et ses arcades classiques côtoient trois arcades romanes plus anciennes. Le chemin de croix de 1860, en faïence de Locmaria, est l'œuvre de Louis Noël.",
      ],
    },
    {
      id: 'faience',
      nav: 'La faïence',
      title: 'Trois siècles de faïence',
      paragraphs: [
        "En décembre 1699 arrive à Locmaria Jean-Baptiste Bousquet, maître pipier de Saint-Zacharie, en Provence. Pour Bernard Verlingue, conservateur du musée de la Faïence, c'est sans doute le réseau des bénédictines du prieuré qui l'a fait venir. Son fils Pierre, reçu maître faïencier à Marseille, le rejoint : le 12 juillet 1708, il installe son atelier et construit un four. L'argile, le bois et le port de l'Odet sont sur place.",
        "Pierre Bellevaux, venu de Nevers par Rouen, puis Pierre-Clément Caussy, de Rouen, développent l'entreprise. Au milieu du XVIIIe siècle, c'est la seule manufacture de Bretagne : elle vend du Mont-Saint-Michel à Bordeaux et jusqu'aux Antilles par la Compagnie des Indes. Antoine de La Hubaudière, qui épouse une Caussy en 1771, en fait le fournisseur de l'arsenal de Brest. Deux autres fabriques naissent ensuite : celle d'Éloury, devenue Porquier puis Porquier-Beau, et celle de Dumaine, reprise par Jules Henriot en 1891.",
        "Vers 1880, les scènes paysannes et le fameux « petit Breton » envahissent les assiettes. En 1925, à l'Exposition des arts décoratifs de Paris, Henriot, dont Mathurin Méheut est le directeur artistique, et Verlingue, successeur des La Hubaudière, reçoivent chacun un grand prix. En 1968, HB reprend Henriot ; aujourd'hui, la faïencerie Henriot-Quimper, dernière de la ville, se visite d'avril à septembre.",
      ],
    },
    {
      id: 'port',
      nav: 'Le port et le pont',
      fold: true,
      title: 'Le port, le pont tournant et les guinguettes',
      paragraphs: [
        "Les bateaux de l'Odet déchargeaient au pied du prieuré. Un pont de bois, attesté dès 1354, reliait Locmaria à la rive droite ; une arche mobile laissait passer les navires. Emporté par une crue, refait en 1658, il est de nouveau détruit en 1724 ; la prieure veut le rétablir, mais l'intendant de Bretagne le lui interdit. Le hameau de la rive droite en garde le nom de Pen-ar-Pont, « le Bout-du-Pont ». Il a fallu attendre 1954 pour qu'un nouvel ouvrage franchisse le fleuve.",
        "Vers 1740, la ville plante des ormes le long de l'Odet : ce sont les Allées de Locmaria, la promenade qui relie le quartier au centre. En 1789, la paroisse compte environ 750 habitants, presque tous liés à la céramique, et qui se marient entre eux. Elle est supprimée en avril 1791 et partagée entre Quimper et Ergué-Armel, commune elle-même rattachée à Quimper en 1960.",
        "Aujourd'hui, le quartier se transforme : l'école de broderie d'art fondée par Pascal Jaouen et la Maison du lougre de l'Odet animent les bords du fleuve. En été, une visite guidée gratuite du quartier part de la place du Stivel, près de la passerelle.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un manuscrit revenu de Londres', text: "Un manuscrit du XIe siècle portant l'ex-libris de l'abbaye de Locmaria, un commentaire de l'Évangile de Marc par Bède le Vénérable, sans doute copié à Landévennec, a été acheté aux enchères chez Christie's à Londres en juin 2024, pour 328 778 euros réunis par l'État et les collectivités bretonnes. Il est conservé aux Champs Libres, à Rennes. Sur 225 manuscrits réalisés en Bretagne entre 750 et 1150 et identifiés à ce jour, quatre seulement étaient conservés en Bretagne." },
        { title: 'La visite de 1700', text: "Le 5 février 1700, un envoyé de l'abbesse de Saint-Sulpice inspecte le prieuré. Les dépositions sont accablantes : des laquais viennent se battre au couteau dans le cloître, la prieure Jeanne de Talhouët reste au parloir jusqu'à minuit, les grandes pensionnaires jusqu'à cinq heures du matin, et une religieuse passe son temps à lire des romans." },
        { title: 'Rome, Naples et Venise', text: "Après 1791, la limite entre Quimper et Ergué-Armel passe aux portes de Locmaria. Juste de l'autre côté s'installent trois guinguettes closes de hauts murs, hors de l'octroi et de la police : on les appelait Rome, Naples et Venise. Selon l'historien Jean Savina, elles étaient « fort hospitalières, même la nuit »." },
        { title: 'Des Girondins chez le faïencier', text: "L'ancien presbytère, acheté en 1791 par le faïencier Antoine de La Hubaudière, accueille le 8 août 1793 des députés girondins en fuite. Caché à la faïencerie, l'un d'eux, Barbaroux, y écrit des mémoires, brûlés peu après." },
        { title: 'La Vierge brisée en deux', text: "Sous la Révolution, la statue de Notre-Dame de Locmaria, une œuvre du XVe siècle, est brisée en deux. Madame de La Hubaudière en recueille les morceaux et les garde jusqu'au retour du calme. On dépave aussi l'église pour chercher du salpêtre dans le sol." },
        { title: 'Un prieur sous la dalle', text: "Dans l'église, une dalle porte en latin l'épitaphe de maître Alain de Penle, prieur de Locmaria, mort le 27 juin 1423." },
        { title: 'Un jardin de symboles', text: "Dans le jardin du prieuré, chaque plante a un sens : les fleurs blanches pour la Vierge, l'œillet pour le Christ, la pomme pour la faute originelle mais aussi l'amour. Les carrés sont surélevés, comme au Moyen Âge, pour jardiner sans trop se baisser." },
        { title: 'Le bol à prénom', text: "Le petit bol à oreilles marqué d'un prénom, devenu le souvenir de Quimper par excellence, a été inventé dans les années 1930, selon l'office de tourisme." },
        { title: 'Un plat pour le président Wilson', text: "En 1918, les chambres de commerce de Quimper et de Brest offrent au président américain Wilson, de passage à Brest, un plat de faïence bretonne de 1,05 mètre de long sur 80 centimètres de large, sorti des ateliers Porquier de Locmaria." },
        { title: '1690 ou 1708 ?', text: "La faïencerie Henriot-Quimper et l'office de tourisme datent sa naissance de 1690, une date déjà avancée par l'historien Le Men en 1875. Les archives étudiées par Bernard Verlingue donnent l'arrivée de Jean-Baptiste Bousquet en décembre 1699 et le premier four de son fils en 1708." },
        { title: "Une haute justice aux Cordeliers", text: "Le prieuré avait droit de haute justice. Son tribunal siégeait pourtant en ville close, aux Cordeliers ; en 1789, son sénéchal habitait place Terre-au-Duc." },
        { title: 'Trois plats et deux pots à fleurs', text: "En 1711, un inventaire après décès d'habitants de Quimper mentionne déjà une Vierge, trois plats et deux pots à fleurs en faïence de Locmaria. On ne sait pas si leur décor imitait celui de Rouen ou celui de Nevers." },
        { title: 'Des drains et des épis de faîtage', text: "En 1779, Antoine de La Hubaudière construit quatre fours à grès. On y cuit de la vaisselle et des récipients, mais aussi des drains et des épis de faîtage, les ornements posés au sommet des toits. Il devient fournisseur exclusif des hôpitaux militaires et de la flotte royale." },
        { title: 'Des buires façon Bordeaux', text: "En 1790, le potier normand Guillaume Dumaine revient à Quimper après une faillite à Quimperlé. Le directoire du département lui avance des fonds pour fabriquer des buires en grès, des cruches « façon de Bordeaux », à condition de ne rien produire d'autre. Son atelier est l'ancêtre de la faïencerie Henriot." },
        { title: 'Un seul peintre', text: "La deuxième faïencerie de Quimper est née du petit four de François Éloury, ancien ouvrier de Bousquet puis de Caussy. En 1808, elle emploie 28 ouvriers, dont un seul peintre. En 1843, Guillaume Porquier rachète la manufacture de son oncle." },
        { title: 'HB, AP, PB, HR', text: "Au début du XXe siècle, chaque manufacture de Locmaria signe de ses initiales : HB pour la Grande Maison de La Hubaudière, AP et PB pour Porquier et Porquier-Beau, HR pour Henriot. Après leur fusion, les marques HB et Henriot ont survécu ensemble sous le nom de HB-Henriot." },
        { title: 'Keraluc, la maison de Lucas', text: "En 1946, Victor Lucas, ingénieur céramiste passé par Henriot puis par HB, fonde sa propre faïencerie. Il l'appelle Keraluc, contraction de « maison de Lucas » en breton, et y accueille des artistes comme Pierre Toulhoat ou Jos Le Corre." },
      ],
    },
  ],
  timeline: [
    { year: 'Ier s.', text: "Une petite ville gallo-romaine se développe autour d'un port sur l'Odet." },
    { year: 'v. 1022', text: "Une charte mentionne l'église de Sainte-Marie « dans la cité d'Aquilonia »." },
    { year: '1124', text: 'Conan III donne Locmaria à l\'abbaye Saint-Sulpice de Rennes.' },
    { year: 'v. 1670', text: 'Construction du cloître classique.' },
    { year: '1708', text: 'Pierre Bousquet installe son atelier et son four de faïencier.' },
    { year: '1779', text: 'Antoine de La Hubaudière construit quatre fours à grès.' },
    { year: '1791', text: 'La paroisse est supprimée et partagée entre Quimper et Ergué-Armel.' },
    { year: '1875', text: "L'église figure sur la liste des monuments historiques classés." },
    { year: '1925', text: "Grands prix pour Henriot et Verlingue à l'Exposition des arts décoratifs." },
    { year: '1946', text: 'Victor Lucas fonde la faïencerie Keraluc.' },
    { year: '1968', text: 'HB reprend la faïencerie Henriot.' },
    { year: '1983', text: 'Les Faïenceries de Quimper déposent leur bilan. Des investisseurs les reprennent sous le nom de HB-Henriot.' },
    { year: '2009', text: 'Le jardin du prieuré reçoit le label « Jardin remarquable ».' },
    { year: '2011', text: 'Jean-Pierre Le Goff reprend HB-Henriot, devenu Henriot-Quimper.' },
  ],
  archives: [
    {
      src: `${C}/4/4f/Locmaria_La_peinteuse_d%27%C3%A9cuelle.jpg`,
      year: 'v. 1900',
      caption: "« La peinteuse d'écuelle » : une décoratrice de faïence à Locmaria.",
      credit: 'Joseph-Marie Villard, domaine public',
      page: "https://commons.wikimedia.org/wiki/File:Locmaria_La_peinteuse_d'%C3%A9cuelle.jpg",
    },
    {
      src: `${C}/7/76/Quimper-Faience.jpg`,
      year: 'années 1910',
      caption: "Un atelier de peinture de la faïencerie d'art breton Henriot.",
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper-Faience.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/b/ba/Quimper_-_%C3%89glise_et_clo%C3%AEtre_de_Locmaria_-_20161009_%281%29.jpg/1280px-Quimper_-_%C3%89glise_et_clo%C3%AEtre_de_Locmaria_-_20161009_%281%29.jpg`,
      caption: "L'église et le cloître vus depuis le prieuré.",
      credit: 'Olybrius, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_-_%C3%89glise_et_clo%C3%AEtre_de_Locmaria_-_20161009_(1).jpg',
    },
    {
      src: `${C}/thumb/6/6c/024_Locmaria_Quimper.jpg/1280px-024_Locmaria_Quimper.jpg`,
      caption: 'Les arcades du cloître du prieuré.',
      credit: 'Moreau.henri, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:024_Locmaria_Quimper.jpg',
    },
    {
      src: `${C}/4/41/Quimper_%2829%29_Locmaria_%C3%89glise_09.JPG`,
      caption: 'La croisée et le croisillon sud, de la fin du XIe siècle.',
      credit: 'GO69, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_(29)_Locmaria_%C3%89glise_09.JPG',
    },
    {
      src: `${C}/7/7a/025_Locmaria_Quimper.jpg`,
      caption: "Notre-Dame de Locmaria, la Vierge à l'Enfant de l'église.",
      credit: 'Moreau.henri, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:025_Locmaria_Quimper.jpg',
    },
    {
      src: `${C}/thumb/c/c7/Jardin_du_prieur%C3%A9_Locmaria_%28Quimper%29_%281%29.jpg/1280px-Jardin_du_prieur%C3%A9_Locmaria_%28Quimper%29_%281%29.jpg`,
      caption: 'Le jardin du prieuré, aménagé comme un jardin de couvent médiéval.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Jardin_du_prieur%C3%A9_Locmaria_(Quimper)_(1).jpg',
    },
    {
      src: `${C}/thumb/3/31/Mus%C3%A9e_de_la_Fa%C3%AFence_%28Quimper%29.JPG/1280px-Mus%C3%A9e_de_la_Fa%C3%AFence_%28Quimper%29.JPG`,
      caption: 'Le musée de la Faïence, rue Jean-Baptiste-Bousquet.',
      credit: 'Mouh2jijel, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_de_la_Fa%C3%AFence_(Quimper).JPG',
    },
    {
      src: `${C}/thumb/b/b2/Quimper_50_Fa%C3%AFence_Poterie_verniss%C3%A9e_aux_engobes_%28peut-%C3%AAtre_Jean-Baptiste_Bousquet_fin_XVIIe%29.JPG/1280px-Quimper_50_Fa%C3%AFence_Poterie_verniss%C3%A9e_aux_engobes_%28peut-%C3%AAtre_Jean-Baptiste_Bousquet_fin_XVIIe%29.JPG`,
      caption: 'Une poterie vernissée de la fin du XVIIe siècle, peut-être de Jean-Baptiste Bousquet (musée de la Faïence).',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Quimper_50_Fa%C3%AFence_Poterie_verniss%C3%A9e_aux_engobes_(peut-%C3%AAtre_Jean-Baptiste_Bousquet_fin_XVIIe).JPG',
    },
    {
      src: `${C}/thumb/a/ac/005_Petit_breton_1860.jpg/1280px-005_Petit_breton_1860.jpg`,
      caption: 'Le décor du « petit Breton », devenu l\'emblème de la faïence de Quimper.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:005_Petit_breton_1860.jpg',
    },
  ],
  videos: [
    {
      title: 'La faïencerie de Quimper (1967)',
      caption: "Archive de l'ORTF (Ina) : les collections du musée Henriot et le travail, encore très manuel, des ateliers.",
      embed: 'https://fresques.ina.fr/ouest-en-memoire/export/player/Region00889',
      page: 'https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00889/la-faiencerie-de-quimper.html',
      poster: 'https://fresques.ina.fr/ouest-en-memoire/media/imagette/512x384/Region00889',
    },
  ],
  practical: [
    { icon: 'church', title: "L'église", text: "Place Bérardier. Ouverte en journée, en général de 10h à 18h. Pardon le 15 août. En juillet et en août, des guides de l'association SPREV y accueillent les visiteurs." },
    { icon: 'pin', title: 'Faïence', text: "Les ateliers de la faïencerie Henriot-Quimper se visitent d'avril à septembre ; la boutique est ouverte toute l'année. Le musée de la Faïence, 14 rue Jean-Baptiste-Bousquet, ouvre lui aussi d'avril à septembre." },
    { icon: 'hike', title: 'Accès à pied', text: "Depuis le centre, suis les quais de l'Odet puis les Allées de Locmaria. Après le jardin du prieuré, un chemin longe l'Odet, passe sous le pont de Poulguinan et rejoint le parc de Creac'h Gwen en bordant le domaine de Lanniron." },
    { icon: 'users', title: 'Visite guidée', text: "En été, la ville propose une visite gratuite du quartier de Locmaria (1 heure), au départ de la place du Stivel, près de la passerelle. Réservation en ligne sur quimper.bzh." },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: 'La barque lumineuse de Kerogan',
      paragraphs: [
        "Pour remonter l'Odet jusqu'au port de Quimper, les marins devaient souvent attendre la marée suivante, échoués sur la vase de la baie de Kerogan, à quelques encablures de la ville. Une nuit, l'équipage d'un bateau entend des appels venant d'une barque toute lumineuse.",
        "Cinq hommes en cirés blancs, tachés de larmes noires, les supplient de faire dire pour eux cinq messes par jour, pendant cinq jours, devant trente-trois personnes. Les marins accomplissent le vœu. Cinq jours plus tard, ils retrouvent la barque : les larmes noires ont disparu des cirés, et les cinq hommes leur lancent un dernier mot avant de s'évanouir dans la nuit.",
      ],
      quote: { text: 'Trugarez !', lang: 'br', translation: '« Merci ! »' },
      truth: "Ce conte de revenants n'est pas daté : il fait partie des « légendes sur l'Odet » rassemblées par l'office de tourisme. La baie de Kerogan, elle, est bien réelle : c'est un large plan d'eau de l'Odet, en aval de Quimper, où la marée découvre la vase.",
      teller: "Récit rapporté par Lionel Jacq pour l'office de tourisme de Quimper",
      source: { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes » (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    },
    {
      kind: 'Croyance',
      title: "Yann an Aod, l'esprit de la grève",
      paragraphs: [
        "Sur les bords boisés de l'Odet rôdait à la nuit tombée Yann an Aod, Jean de la Grève. Il interpellait de loin les promeneurs. Chaque fois qu'on lui répondait, il franchissait d'un coup la moitié de la distance, et si l'imprudent répondait encore, il recevait une volée de coups.",
        "Un jeune homme de Plomelin, qui avait abusé du cidre, lui donna la réplique. Le cri sinistre retentit aussitôt tout près de lui, et il s'enfuit jusqu'à sa ferme. Au moment d'ouvrir la porte, il reçut un coup magistral au bas du dos, et ne put s'asseoir pendant un long mois.",
      ],
      truth: "Yann an Aod (« Jean de la Grève », traduit du breton par GuideMe : aod désigne le rivage, la grève) est un esprit nocturne : selon le récit, il ne fallait surtout pas lui répondre. L'office de tourisme suggère malicieusement qu'il servait peut-être à éloigner les curieux des bords de la rivière la nuit.",
      teller: "Croyance populaire rapportée par Lionel Jacq pour l'office de tourisme de Quimper",
      source: { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes » (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    },
  ],
  sources: [
    { label: "POP (Mérimée) : église et prieuré de Locmaria, PA00090376", url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090376' },
    { label: 'Bécédia : B. Verlingue, « Naissance de l\'industrie de la faïence à Quimper » (2016)', url: 'https://bcd.bzh/becedia/fr/naissance-de-lindustrie-de-la-faience-a-quimper' },
    { label: "Bécédia : B. Verlingue, « Quimper à l'Exposition internationale des Arts décoratifs, Paris 1925 » (2016)", url: 'https://bcd.bzh/becedia/fr/quimper-a-lexposition-internationale-des-arts-decoratifs-et-industriels-modernes-paris-1925' },
    { label: "Ina, L'Ouest en mémoire : la faïencerie de Quimper (ORTF, 1967), éclairage de Martine Cocaud", url: 'https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00889/la-faiencerie-de-quimper.html' },
    { label: "Ministère de la Culture : retour en Bretagne d'un rare manuscrit breton du XIe siècle (communiqué, 5 décembre 2024)", url: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/cp_retour-en-bretagne-d-un-rare-manuscrit-breton-du-xie-siecle.pdf2' },
    { label: 'Office de tourisme de Quimper Cornouaille : la faïence de Quimper', url: 'https://www.quimper-tourisme.bzh/faience-de-quimper/' },
    { label: 'Office de tourisme de Quimper Cornouaille : circuit des jardins (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Jardins-GM.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : circuit « Histoires et légendes », textes de Lionel Jacq (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Legendes-GM.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : petit plan de Quimper 2026 (PDF)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/07/1-petit-plan-quimper-FR_compressed.pdf' },
    { label: 'Ville de Quimper : programme des visites guidées, été 2026 (PDF, office de tourisme)', url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/06/programme-visites-guidees-quimper-ete-2026.pdf' },
    { label: "Infobretagne : l'église de Locmaria (notice d'Henri Waquet)", url: 'https://www.infobretagne.com/quimper-eglise-locmaria.htm' },
    { label: 'Infobretagne : Locmaria, la paroisse et son prieuré (chanoines Abgrall et Pondaven, 1923)', url: 'https://www.infobretagne.com/locmaria-quimper.htm' },
    { label: 'Infobretagne : la paroisse de Locmaria à la fin du XVIIIe siècle (Jean Savina)', url: 'https://www.infobretagne.com/quimper-locmaria.htm' },
    { label: 'Office public de la langue bretonne : les noms de lieux de Loctudy, Loktudi (sens de lok)', url: 'https://www.brezhoneg.bzh/include/viewFile.php?idtf=994&path=95%2F994_567_Loktudi.pdf' },
    { label: 'Wikipédia : Locmaria (Quimper)', url: 'https://fr.wikipedia.org/wiki/Locmaria_(Quimper)' },
    { label: 'Wikipédia : Faïence de Quimper (inventaire de 1711, marques HB, AP, PB, HR, Keraluc, HB-Henriot)', url: 'https://fr.wikipedia.org/wiki/Fa%C3%AFence_de_Quimper' },
    { label: 'Wikipédia : Église Notre-Dame de Locmaria', url: 'https://fr.wikipedia.org/wiki/%C3%89glise_Notre-Dame_de_Locmaria' },
  ],
  pois: [],
};
