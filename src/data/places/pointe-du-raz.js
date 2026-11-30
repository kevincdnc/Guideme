// Fiche : Pointe du Raz (le phare de la Vieille a sa propre fiche)
import { C, T } from './media.js';

export default {
  id: 'pointe-du-raz',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'histoire', 'legende'],
  title: 'Pointe du Raz, la proue du Finistère',
  shortTitle: 'Pointe du Raz',
  commune: 'Plogoff · Cap Sizun',
  coords: [-4.741111, 48.040278],
  category: 'Site naturel',
  labels: ['Grand Site de France', 'Site classé'],
  readingMinutes: 7,
  // Points cités dans la fiche, affichés sur la carte quand elle est ouverte
  pois: [
    { name: 'Phare de la Vieille', coords: [-4.75638889, 48.04055556] },
    { name: 'Phare de Tévennec', coords: [-4.79333, 48.06972] },
    { name: 'Notre-Dame des Naufragés', coords: [-4.73305556, 48.03888889] },
  ],
  protections: [{ type: 'grand-site', detail: "depuis 2004" }, { type: 'site-classe', detail: "1987" }],
  teaser:
    "Tu es au bout du bout : 72 mètres de granit face au raz de Sein, où le courant file à sept nœuds et où nichent guillemots et fulmars. Ici, on a même rasé des hôtels pour rendre la lande à la bruyère. Suis le sentier jusqu'à la proue.",
  hero: {
    src: `${C}/thumb/7/76/Pointe_du_Raz%2C_vue_de_la_baie_des_Tr%C3%A9pass%C3%A9s.jpg/1280px-Pointe_du_Raz%2C_vue_de_la_baie_des_Tr%C3%A9pass%C3%A9s.jpg`,
    alt: 'La pointe du Raz vue de la baie des Trépassés',
    credit: 'Wikimedia Commons',
  },
  facts: [
    { value: '72 m', label: 'hauteur de la proue de granit', short: 'de falaise' },
    { value: '7 nœuds', label: 'courant du raz en grande marée', short: 'de courant', info: 'Au flot ; environ 6 nœuds au jusant. Les marins attendent l\'étale pour passer.' },
    { value: '2004', label: 'label Grand Site de France', info: 'Le site est classé depuis 1987.' },
    { value: '800 000', label: 'visiteurs par an', info: 'Selon la communauté de communes. Certaines années, la pointe a approché le million de visiteurs.' },
  ],
  records: [
    { medal: 'or', scope: 'Navigation', title: 'La route la plus courte entre l\'Atlantique et la Manche', text: 'Le raz de Sein, et aussi l\'une des plus dangereuses.' },
    { medal: 'argent', scope: 'Randonnée', title: 'Départ du sentier européen E5', text: 'Jusqu\'à Venise, 3 050 km plus loin.' },
  ],
  funFact: { title: 'Un parking en forme de piste d\'aviation', text: 'En 1962, quatorze boutiques et un parking de deux hectares en bitume rouge s\'installent contre le sémaphore. Tout est rasé en 1996-1997 : le parking est déplacé à 800 mètres, et la bruyère a repoussé.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La pointe du Raz, Beg ar Raz en breton, est l'extrémité ouest du cap Sizun. Ce promontoire de granit, haut de soixante-douze mètres, domine le raz de Sein : un passage d'environ huit kilomètres qui la sépare de l'île de Sein. Le site est classé depuis 1987 et porte le label Grand Site de France depuis 2004.",
        "Le mot « raz » désigne un courant rapide. Il vient du vieux norrois rás, « la course », passé par le normand ; c'est le même mot qui a donné « raz-de-marée ». Ici, lors des grandes marées, le courant file jusqu'à sept nœuds au flot et six au jusant. Les marins attendent l'étale, ce court moment où il s'annule, pour franchir le passage.",
        "Face à la pointe, à moins d'un mille, le phare de la Vieille et la tourelle de la Plate balisent le raz ; plus au nord, le phare de Tévennec veille sur son rocher. Chacun a sa propre fiche. Sur le plateau, la statue de Notre-Dame des Naufragés, œuvre du sculpteur Cyprian Godebski, regarde la mer, à côté du sémaphore.",
      ],
    },
    {
      id: 'nature',
      nav: 'Nature',
      fold: true,
      title: 'Falaises, landes et oiseaux de mer',
      paragraphs: [
        "Chaque printemps, guillemots de Troïl, mouettes tridactyles, fulmars boréaux et goélands argentés reviennent nicher sur les falaises du Cap Sizun : le littoral du Grand Site compte parmi les plus grands sites de nidification d'oiseaux marins de France. Toute l'année, on y croise aussi le faucon pèlerin, le grand corbeau et le crave à bec rouge, un petit corbeau noir au bec et aux pattes rouge vif.",
        "Sur les rochers battus par les embruns poussent la criste marine et l'armérie maritime, aux pompons roses. Des plantes rares s'y sont adaptées, comme un statice nain, Limonium humile, ou la carotte à gomme, une sous-espèce littorale de la carotte sauvage.",
        "La lande sèche atlantique, où se mêlent bruyères et ajoncs, pousse sur un sol mince, acide et drainant, fouetté par le vent et le sel. Pour la protéger, les gestionnaires luttent contre l'avancée de la fougère, les plantes invasives, le risque d'incendie et les sentiers sauvages. La pointe est l'emblème des quelque 130 espaces naturels du Département du Finistère, qui couvrent plus de 5 300 hectares.",
      ],
    },
    {
      id: 'label',
      nav: 'Grand Site',
      fold: true,
      title: 'Comment la pointe est devenue Grand Site',
      paragraphs: [
        "Les premiers classements de sites du Cap Sizun remontent aux années 1910, et la pointe du Raz est classée en 1942 au titre de la loi de 1930 sur les sites. Mais c'est l'afflux de visiteurs, jusqu'à près d'un million certaines années, qui pousse l'État et les collectivités à agir : l'Opération Grand Site est décidée le 22 novembre 1989, sur près de 200 hectares entre la pointe du Raz, la baie des Trépassés et la pointe du Van.",
        "Hôtels démolis, commerces et parkings repoussés à 800 mètres, lande replantée : à la fin des travaux, en 1996, le Syndicat mixte de la pointe du Raz, créé en 1991, prend la gestion du site. Le label Grand Site de France, créé en 2003, lui est attribué le 17 juin 2004, parmi les tout premiers en France.",
        "Le périmètre s'élargit ensuite à toute la côte nord du Cap Sizun. Renouvelé le 31 juillet 2019, le label couvre près de 8 700 hectares sur cinq communes : Beuzec-Cap-Sizun, Cléden-Cap-Sizun, Goulien, Plogoff et Primelin. La candidature pour 2026-2033 propose de l'étendre aux dix communes de la communauté de communes, île de Sein comprise.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: "L'Enfer de Plogoff",
          text: "Sous la pointe, la mer a creusé le Trou de l'Enfer, un gouffre où elle s'engouffre de trois côtés. Un tunnel d'une soixantaine de mètres traverse même la pointe d'est en ouest. La tradition voulait que le flot y dépose les noyés. Surtout, n'y descendez jamais : l'accès est extrêmement dangereux.",
        },
        {
          title: 'La baie des Trépassés… ou de la source ?',
          text: "Juste au nord, la baie des Trépassés devrait son nom aux corps de naufragés que les courants rejetaient sur la plage, ou aux druides morts qui y embarquaient pour l'île de Sein. L'explication la plus sérieuse, appuyée par le cadastre ancien, serait une erreur de traduction : Bae an Avon, « la baie de la source », serait devenue Bae an Anaon, « la baie des âmes ».",
        },
        {
          title: 'La centrale qui n\'a jamais vu le jour',
          text: "Dans une crique de la face sud, à un kilomètre de la pointe, une source, Feunteun aod, « la fontaine de la côte », servait autrefois à ravitailler en eau les navires, car la mer y est très profonde près du rivage. C'est justement cette profondeur qui fit choisir Plogoff par EDF pour une centrale nucléaire : un petit port devait y accueillir l'énorme chaudière. De 1978 à 1981, la mobilisation des habitants est massive, et le projet est finalement abandonné.",
        },
        {
          title: 'De la pointe du Raz à Venise',
          text: "Le sentier européen de grande randonnée E5 part d'ici et rejoint Venise, 3 050 kilomètres plus loin. Moins ambitieux, le GR34, le sentier des douaniers, passe lui aussi par la pointe.",
        },
        {
          title: "Deux millions de pieds",
          text: "Avant la réhabilitation, la lande avait disparu au-delà du sémaphore, piétinée par deux millions de pieds chaque année. Pour la faire revenir, on a canalisé les visiteurs, semé des landes pilées et transplanté des mottes de végétation.",
        },
        {
          title: "« Au bout de 45 ans »",
          text: "Quand la pointe est réhabilitée, commerces et hôtels doivent partir. « Au bout de 45 ans, croyez-moi que j'éprouve beaucoup beaucoup de tristesse », confie Marie Le Coz à la télévision. L'opération coûte 40 millions de francs.",
        },
        { title: "Une statue promise à un autre port", text: "Notre-Dame des Naufragés devait d'abord honorer les sauveteurs de Plounéour-Trez, dans les Côtes-d'Armor. Elle est finalement dressée à la pointe, à un endroit qui ne gêne pas la vue des guetteurs du sémaphore, et inaugurée le 3 juillet 1904 en remerciement des secours apportés pendant la crise de la sardine de 1903. Le groupe en marbre de Carrare, une Vierge à l'Enfant secourant un marin, mesure environ six mètres sur un socle de 4,50 mètres." },
        { title: "Le sémaphore était un phare", text: "Le sémaphore occupe l'ancien phare du Bec du Raz, allumé en 1839, dont le feu brillait à 80 mètres au-dessus de la mer. Éteint le 15 septembre 1887, quand la Vieille prend le relais, il est remis à la Marine en 1892 : son ancien sémaphore, bâti en 1861 plus à l'est, avait la vue bouchée par les rochers sur 16 degrés." },
        { title: "Une veille jour et nuit", text: "En 2023, le sémaphore reçoit une nouvelle chambre de veille aux larges baies vitrées. Avec Saint-Mathieu et Penmarc'h, il fait partie des 36 sémaphores français de première catégorie, qui surveillent en permanence, à vue et à la radio, la chaussée de Sein et les baies de Douarnenez et d'Audierne." },
      ],
    },
  ],
  timeline: [
    { year: '1839', text: 'Allumage du phare du Bec du Raz, sur la pointe (aujourd\'hui le sémaphore).' },
    { year: '1887', text: 'Les feux de la pointe s\'éteignent à l\'allumage du phare de la Vieille.' },
    { year: '1942', text: 'Premier classement de la pointe au titre de la loi de 1930 sur les sites.' },
    { year: '1962', text: 'Construction de la cité commerciale contre le sémaphore.' },
    { year: '1978', text: 'Début de la mobilisation contre le projet de centrale nucléaire de Plogoff.' },
    { year: '1989', text: 'Lancement de l\'Opération Grand Site, le 22 novembre.' },
    { year: '1997', text: 'Fin des démolitions : la lande reprend ses droits.' },
    { year: '2004', text: 'Label Grand Site de France, le 17 juin.' },
  ],
  archives: [
    {
      year: '1882',
      src: `${C}/thumb/1/12/Georges_Clairin_Les_br%C3%BBleuses_de_varech.jpg/1280px-Georges_Clairin_Les_br%C3%BBleuses_de_varech.jpg`,
      caption: "« Les brûleuses de varech à la pointe du Raz », huile sur toile de Georges Clairin (musée d'art et d'histoire de Saint-Brieuc).",
      credit: 'Georges Clairin, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Georges_Clairin_Les_br%C3%BBleuses_de_varech.jpg',
    },
    {
      year: '1883',
      src: `${C}/thumb/6/67/Feu_de_la_Falaise_du_Raz_de_Sein_%2810968383814%29.jpg/960px-Feu_de_la_Falaise_du_Raz_de_Sein_%2810968383814%29.jpg`,
      caption: 'Le « feu de la falaise du Raz », tourelle d\'alignement éteinte en 1887 à l\'allumage de la Vieille. Gravure de la série « Phares et Balises ».',
      credit: 'SMU Central University Libraries, sans restriction connue',
      page: 'https://commons.wikimedia.org/wiki/File:Feu_de_la_Falaise_du_Raz_de_Sein_(10968383814).jpg',
    },
    {
      year: '1899',
      src: `${C}/thumb/c/c6/Pointe_du_Raz_1899.jpg/500px-Pointe_du_Raz_1899.jpg`,
      caption: 'La pointe du Raz en 1899.',
      credit: 'Marcel Monmarché, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Pointe_du_Raz_1899.jpg',
    },
    {
      year: '1899',
      src: `${C}/thumb/e/e5/La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg/500px-La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg`,
      caption: 'La baie des Trépassés en 1899.',
      credit: 'Louis Rousselet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:La_Baie_des_Tr%C3%A9pass%C3%A9s_1899.jpg',
    },
    {
      year: 'v. 1910',
      src: `${C}/thumb/c/c1/Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg/500px-Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg`,
      caption: 'Petites gardeuses de vaches sur la côte nord de la pointe, la baie des Trépassés en arrière-plan. Carte postale.',
      credit: 'Neurdein (ND Photo), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Baie_des_Tr%C3%A9pass%C3%A9s_ND_Photo.jpg',
    },
    {
      year: 'v. 1925',
      src: `${C}/thumb/0/05/Pointe_du_Raz_Pardon_de_Notre-Dame-des-Naufrag%C3%A9s.jpg/1280px-Pointe_du_Raz_Pardon_de_Notre-Dame-des-Naufrag%C3%A9s.jpg`,
      caption: 'Le pardon de Notre-Dame-des-Naufragés à la pointe du Raz. Carte postale.',
      credit: 'ND Photo (Neurdein), domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Pointe_du_Raz_Pardon_de_Notre-Dame-des-Naufrag%C3%A9s.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/f/f8/Phare_de_la_vieille.jpg/1280px-Phare_de_la_vieille.jpg`,
      caption: 'Le phare de la Vieille en 2016. À droite, la base maçonnée de l\'ancienne tour Temperley, emportée par la tempête de 2008.',
      credit: 'Bastenbas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Phare_de_la_vieille.jpg',
    },
    {
      src: `${C}/thumb/b/b1/Tourelle_de_la_Plate-Phare_de_la_Vieille.jpg/1280px-Tourelle_de_la_Plate-Phare_de_la_Vieille.jpg`,
      caption: 'La tourelle de la Plate devant la Vieille, dans le raz de Sein.',
      credit: 'Julien Carnot, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tourelle_de_la_Plate-Phare_de_la_Vieille.jpg',
    },
    {
      src: `${C}/thumb/d/d7/Notre-Dame_des_Naufrag%C3%A9s_C_Godebski_260607_06.jpg/1280px-Notre-Dame_des_Naufrag%C3%A9s_C_Godebski_260607_06.jpg`,
      caption: 'Notre-Dame des Naufragés, par Cyprian Godebski (1835-1909).',
      credit: 'Vassil, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Notre-Dame_des_Naufrag%C3%A9s_C_Godebski_260607_06.jpg',
    },
    {
      src: `${C}/thumb/7/76/Pointe_du_Raz%2C_vue_de_la_baie_des_Tr%C3%A9pass%C3%A9s.jpg/1280px-Pointe_du_Raz%2C_vue_de_la_baie_des_Tr%C3%A9pass%C3%A9s.jpg`,
      caption: 'La pointe du Raz vue de la baie des Trépassés.',
      credit: 'Nono vlf, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pointe_du_Raz,_vue_de_la_baie_des_Tr%C3%A9pass%C3%A9s.jpg',
    },
    {
      src: `${C}/thumb/f/fb/0_S%C3%A9maphore_de_la_Pointe_du_Raz.JPG/1280px-0_S%C3%A9maphore_de_la_Pointe_du_Raz.JPG`,
      caption: 'Le sémaphore, bâti sur la base de l\'ancien phare du Bec du Raz (1839).',
      credit: 'Jean-Pol Grandmont, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:0_S%C3%A9maphore_de_la_Pointe_du_Raz.JPG',
    },
  ],
  videos: [
    {
      title: 'La Plate et la Vieille dans le courant',
      caption: 'La tourelle de la Plate et le phare de la Vieille, filmés au ras de l\'eau dans le raz de Sein (avril 2010).',
      credit: 'Calcineur, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Raz_de_Sein,_la_Plate_et_la_Vieille.ogv',
      poster: `${C}/thumb/b/b1/Tourelle_de_la_Plate-Phare_de_la_Vieille.jpg/1280px-Tourelle_de_la_Plate-Phare_de_la_Vieille.jpg`,
      sources: [
        { src: `${T}/6/66/Raz_de_Sein%2C_la_Plate_et_la_Vieille.ogv/Raz_de_Sein%2C_la_Plate_et_la_Vieille.ogv.480p.vp9.webm`, type: 'video/webm' },
        { src: `${T}/6/66/Raz_de_Sein%2C_la_Plate_et_la_Vieille.ogv/Raz_de_Sein%2C_la_Plate_et_la_Vieille.ogv.360p.mpeg4.mov`, type: 'video/mp4' },
      ],
    },
    {
      title: 'Le courant vu de la pointe',
      caption: 'Le raz de Sein en fin de marée montante, par petit coefficient (55) : même par mer calme, le courant se voit à l\'œil nu (avril 2011).',
      credit: 'Calcineur, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Courant_du_Raz_de_Sein_vu_de_la_Pointe_du_Raz.ogv',
      sources: [
        { src: `${T}/f/f5/Courant_du_Raz_de_Sein_vu_de_la_Pointe_du_Raz.ogv/Courant_du_Raz_de_Sein_vu_de_la_Pointe_du_Raz.ogv.240p.vp9.webm`, type: 'video/webm' },
        { src: `${T}/f/f5/Courant_du_Raz_de_Sein_vu_de_la_Pointe_du_Raz.ogv/Courant_du_Raz_de_Sein_vu_de_la_Pointe_du_Raz.ogv.360p.mpeg4.mov`, type: 'video/mp4' },
      ],
    },
    {
      title: 'Le raz dans la tempête',
      caption: 'Le raz de Sein pendant la tempête du 6 janvier 2014.',
      credit: 'Braveoanamzerhiziv, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_Raz_de_Sein_dans_la_temp%C3%AAte,_6_janvier_2014.ogv',
      sources: [
        { src: `${T}/1/12/Le_Raz_de_Sein_dans_la_temp%C3%AAte%2C_6_janvier_2014.ogv/Le_Raz_de_Sein_dans_la_temp%C3%AAte%2C_6_janvier_2014.ogv.360p.mpeg4.mov`, type: 'video/mp4' },
        { src: `${T}/1/12/Le_Raz_de_Sein_dans_la_temp%C3%AAte%2C_6_janvier_2014.ogv/Le_Raz_de_Sein_dans_la_temp%C3%AAte%2C_6_janvier_2014.ogv.240p.vp9.webm`, type: 'video/webm' },
      ],
    },
  ],
  // Accessibilité (carte d'identité) : Département du Finistère, « Balades adaptées en Finistère » (janvier 2026)
  access: {
    level: 'oui',
    label: 'Sentier adapté',
    text: "Depuis le parking, le chemin est plat jusqu'à la Maison de site. De là, le sentier central mène au sémaphore : 800 mètres en gravier compacté, avec quelques pentes naturelles, adapté aux personnes à mobilité réduite et aux poussettes. La navette dépose aussi devant le sémaphore. Deux fauteuils roulants sont prêtés sur demande à la Maison de site, et le parking compte une quinzaine de places adaptées. Toilettes adaptées près du parking, de la Maison de site et du sémaphore. Il est conseillé d'être accompagné.",
  },
  practical: [
    {
      icon: 'car',
      title: 'Accès',
      text: "Par la D784 jusqu'au parking de la vallée de Bestrée (payant, gratuit pour les habitants du Cap Sizun et de l'île de Sein). La pointe est à environ 800 m à pied.",
    },
    {
      icon: 'bus',
      title: 'Sans voiture',
      text: 'Autocars BreizhGo : ligne 53B le samedi, transport à la demande les autres jours.',
    },
    {
      icon: 'users',
      title: 'Visites guidées',
      text: "« Au Raz de la Pointe » (1 h, départ du sémaphore, d'avril à octobre à 14 h et 16 h) ; visite au coucher du soleil (2 h 30) et randonnée découverte de 9 km depuis Lescoff. Réservation à la Maison de site (02 98 70 67 18) ou à l'office de tourisme.",
    },
    {
      icon: 'bus',
      title: 'Navette',
      text: 'Une navette électrique relie la Maison de site à la pointe : 1 € le trajet, gratuite pour les moins de 10 ans et les personnes à mobilité réduite.',
    },
    {
      icon: 'hike',
      title: 'À pied',
      text: 'Le GR34, le sentier des douaniers, passe par la pointe et longe la côte vers la baie des Trépassés et la pointe du Van.',
    },
    {
      icon: 'warn',
      title: 'Sécurité',
      text: "Restez sur les sentiers balisés : la lande est en cours de restauration. Ne descendez jamais vers le Trou de l'Enfer.",
    },
  ],
  sources: [
    { label: "Département du Finistère : Balades adaptées en Finistère, le sentier de la Pointe du Raz (2026)", url: "https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/02/20260120-TCF-BaladeAdaptee_PointeDuRaz.pdf" },
    { label: 'Wikipédia : Pointe du Raz', url: 'https://fr.wikipedia.org/wiki/Pointe_du_Raz' },
    { label: 'Wikipédia : Raz de Sein', url: 'https://fr.wikipedia.org/wiki/Raz_de_Sein' },
    { label: 'Wikipédia : Baie des Trépassés', url: 'https://fr.wikipedia.org/wiki/Baie_des_Tr%C3%A9pass%C3%A9s' },
    { label: 'Wikipédia : Projet de centrale nucléaire de Plogoff', url: 'https://fr.wikipedia.org/wiki/Projet_de_centrale_nucl%C3%A9aire_de_Plogoff' },
    { label: "Communauté de communes Cap Sizun-Pointe du Raz : histoire du label Grand Site", url: "https://www.cap-sizun.bzh/grand-site-de-france/" },
    { label: "Finistère Tourisme : la pointe du Raz, un trésor de biodiversité", url: "https://www.toutcommenceenfinistere.com/en/pointe-du-raz/a-biodiversity-treasure-trove/" },
    { label: "Finistère Tourisme : le label Grand Site de France", url: "https://www.toutcommenceenfinistere.com/en/pointe-du-raz/the-grand-site-de-france/" },
    { label: "Département du Finistère : dépliant Pointe du Raz 2026 (visites, navette)", url: "https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2026-05-21-TCF_FlyerPointeDuRaz-pour-web_FRGB.pdf" },
    { label: "Dossier de candidature au label Grand Site de France (2012)", url: "https://bretagne-environnement.fr/sites/default/files/imports/Dossier_label-POINTE_DU_RAZ_2012.pdf" },
    { label: "INA, L'Ouest en mémoire : la pointe du Raz", url: "https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00308/la-pointe-du-raz.html" },
    { label: "Inventaire du patrimoine (POP) : monument Notre-Dame-des-Naufragés", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006276" },
    { label: "Inventaire du patrimoine (POP) : phare puis sémaphore de la pointe du Raz", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006277" },
  ],
};
