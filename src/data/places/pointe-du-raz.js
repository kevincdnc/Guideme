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
    { medal: 'or', scope: 'Navigation', title: 'La route la plus courte entre l\'Atlantique et la Manche', text: 'Et aussi l\'une des plus dangereuses.' },
    { medal: 'argent', scope: 'Randonnée', title: 'Départ du sentier européen E5', text: 'Jusqu\'à Venise, 3 050 km plus loin.' },
  ],
  funFact: { title: 'Un parking en forme de piste d\'aviation', text: 'En 1962, quatorze boutiques et un parking de deux hectares en bitume rouge s\'installent contre le sémaphore. Tout est rasé en 1996-1997 : le parking est déplacé à 800 mètres, et la bruyère a repoussé.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La pointe du Raz, Beg ar Raz en breton (beg veut dire « la pointe »), est l'extrémité ouest du cap Sizun. Ce promontoire de granit, haut de soixante-douze mètres, domine le raz de Sein : un passage d'environ huit kilomètres qui la sépare de l'île de Sein. Le site est classé depuis 1987 et porte le label Grand Site de France depuis 2004. En 1794, Jacques Cambry, qui décrit alors le Finistère pour le département, trouve déjà la vue « sublime », surtout au coucher du soleil : de l'île de Sein au cap de la Chèvre, d'Ouessant à la pointe de Penmarc'h.",
        "Le mot « raz » désigne un courant rapide. Il vient du vieux norrois rás, « la course », passé par le normand. C'est le même mot qui a donné « raz-de-marée », et il est de la même famille que l'anglais race, « course ». Le breton l'a emprunté au français. Ici, lors des grandes marées, le courant file jusqu'à sept nœuds au flot et six au jusant. Les marins attendent l'étale, ce court moment où il s'annule, pour franchir le passage.",
        "Face à la pointe, à moins d'un mille, le phare de la Vieille et la tourelle de la Plate balisent le raz. Plus au nord, le phare de Tévennec veille sur son rocher. Chacun a sa propre fiche. Sur le plateau, la statue de Notre-Dame des Naufragés, œuvre du sculpteur Cyprian Godebski, regarde la mer, à côté du sémaphore.",
        "Le sémaphore, l'un des 36 sémaphores français de première catégorie, surveille en permanence, à vue et à la radio, la chaussée de Sein et les baies de Douarnenez et d'Audierne.",
        "Sous la pointe, la mer a creusé le Trou de l'Enfer, qu'on appelle aussi l'Enfer de Plogoff : un gouffre où elle entre de trois côtés. Un tunnel d'une soixantaine de mètres traverse la pointe d'est en ouest. En 1794, Cambry décrit déjà « l'enfer à Plogoff » : un abîme où la mer s'engouffre « avec un bruit épouvantable », aux rochers du fond rouges, que le jeu de l'écume fait paraître en mouvement. La tradition voulait que le flot y dépose les noyés. L'accès est extrêmement dangereux : on n'y descend pas.",
        "Victime de son succès, la pointe a accueilli jusqu'à un million de visiteurs par an. Dans les années 1960, commerces, restaurants et parkings y avaient poussé très vite. Les deux hôtels ont été démolis en juin 1996, la cité commerciale en avril 1997, et le site a retrouvé sa lande.",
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
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/0_La_Pointe_du_Raz_%C3%A0_Plogoff_%285%29.JPG/1280px-0_La_Pointe_du_Raz_%C3%A0_Plogoff_%285%29.JPG",
    },
    {
      id: 'label',
      nav: 'Grand Site',
      fold: true,
      title: 'Comment la pointe est devenue Grand Site',
      paragraphs: [
        "Les premiers classements de sites du Cap Sizun remontent aux années 1910. La pointe du Raz est protégée dès 1942, avant d'être classée par décret du 21 décembre 1987, sur 369 hectares à Plogoff et Cléden-Cap-Sizun.",
        "De 1976 à 1981, le projet de centrale nucléaire de Plogoff, prévu à Feunteun Aod, sur la face sud de la pointe, mobilise les habitants. Pendant l'enquête publique, on se retrouve chaque jour à la « messe de 17 h ». Le 16 mars 1980, 50 000 personnes convergent à la pointe du Raz pour « fêter » la fin de l'enquête. Le plus grand rassemblement, environ 100 000 personnes, a lieu en mai 1980 à la baie des Trépassés. Le projet est abandonné en 1981.",
        "C'est ensuite l'afflux de visiteurs, jusqu'à près d'un million certaines années, qui pousse l'État et les collectivités à agir. L'Opération Grand Site est décidée le 22 novembre 1989, sur près de 200 hectares entre la pointe du Raz, la baie des Trépassés et la pointe du Van. En 1994, la télévision constate que, passé le sémaphore, la lande n'existe plus, piétinée par deux millions de pieds chaque année.",
        "Commerces et hôtels doivent partir, et les parkings sont repoussés à 800 mètres. « Au bout de 45 ans, croyez-moi que j'éprouve beaucoup beaucoup de tristesse », confie Marie Le Coz à la télévision. Pour faire revenir la lande, on canalise les visiteurs, on sème des landes pilées et on transplante des mottes de végétation. Annoncée à 40 millions de francs en 1994, l'opération en coûte finalement près de 70, selon Serge Duigou et Jean-Michel Le Boulanger.",
        "À la fin des travaux, en 1996, le Syndicat mixte de la pointe du Raz, créé en 1991, prend la gestion du site. Le label Grand Site de France, créé en 2003, lui est attribué le 17 juin 2004, parmi les tout premiers en France. Le périmètre s'élargit ensuite à toute la côte nord du Cap Sizun. Renouvelé le 31 juillet 2019, le label couvre près de 8 700 hectares sur cinq communes : Beuzec-Cap-Sizun, Cléden-Cap-Sizun, Goulien, Plogoff et Primelin. La candidature pour 2026-2033 propose de l'étendre aux dix communes de la communauté de communes, île de Sein comprise.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "La centrale qui n'a jamais vu le jour", text: "Dans une crique de la face sud, à un kilomètre de la pointe, une source, Feunteun Aod, « la fontaine de la côte », servait autrefois à ravitailler en eau les navires, car la mer y est très profonde près du rivage. Vers 1321, l'atlas du Génois Petrus Vesconte la note déjà sous le nom de « Fontanao ». Des graffitis de navires sont gravés sur les parois rocheuses. C'est cette profondeur qui fit choisir Plogoff par EDF pour une centrale nucléaire : un petit port devait y accueillir l'énorme chaudière. Le 3 juin 1979, devant 15 000 manifestants, le maire Jean-Marie Kerloc'h pose à Feunteun Aod la première pierre d'une bergerie. Trois cents bénévoles la construisent en douze jours. Une deuxième suit, avec des brebis offertes par les paysans du Larzac.", note: 9, theme: "vie-autrefois" },
        { title: "Le guide qui suspendait les dames", text: "Jean Mével, de Lescoff, retraité de la Marine nationale, était guide à la pointe du Raz. Sa spécialité : tenir les dames en vacances par la taille, au-dessus du vide, le temps que le photographe prenne la photo. L'un de ces clichés a fait le tour du monde. Il a arrêté vers 1980-1982.", note: 8, theme: "personnages", une: true },
        { title: "Des canots suspendus aux falaises", text: "Chaque hiver, faute d'abri, les petits canots du Cap, les « coquets », étaient hissés à bout de bras le long des falaises et suspendus dans les rochers de la pointe, à soixante ou quatre-vingts pieds au-dessus de la mer. L'usage a duré jusqu'en 1884-1888, quand les communes ont installé des plates-formes et des treuils dans les criques, à l'initiative de Hyacinthe Le Carguet.", note: 8, theme: "vie-autrefois", une: true },
        { title: "L'or du navire espagnol", text: "En 1477, un navire espagnol se brise à la pointe du Raz. Sa cargaison est estimée à 50 000 ou 60 000 écus d'or. Des habitants de Plogoff et de Cléden s'emparent de marchandises et vont les revendre hors du duché. L'affaire est découverte : les Capistes doivent payer 2 300 livres d'amende.", note: 8, theme: "drames-mer", une: true },
        { title: "Pors Loubous, porte de la France libre", text: "Une des premières missions de la France libre passe par Plogoff. Le 5 septembre 1940, Jan Doornik débarque à Pors Loubous, suivi le 22 décembre du capitaine de corvette Honoré d'Estienne d'Orves, venu monter un réseau de renseignement. Trahis par leur radio, ils sont fusillés au Mont-Valérien le 29 août 1941 avec Maurice Barlier. Une famille de Penneac'h, en Plogoff, les avait aidés.", note: 8, theme: "guerres" },
        { title: "La Grotte des Prêtres", text: "Sous la Révolution, les prêtres qui refusent de prêter serment se cachent dans les grottes du Cap. L'une d'elles, à la pointe du Raz, est appelée la Grotte des Prêtres. On y descendait le long de la falaise avec des cordes. Un rapport de l'époque signale aussi, « près le Raz », une caverne où des déserteurs recevaient leur nourriture par un trou connu d'eux seuls.", note: 8, theme: "croyances" },
        { title: "Le Théâtre de Plogoff", text: "Au printemps 1888, le grand tragédien Mounet-Sully, de la Comédie-Française, vient à la pointe du Raz après une représentation à Morlaix. Face au raz de Sein, il déclame Oceano Nox, le poème de Victor Hugo sur les marins disparus. Le journaliste Léon Durocher écrit : « Il fallait l'entendre là-bas, au Théâtre de Plogoff ».", note: 8, theme: "personnages" },
        { title: "Déconseillé aux femmes en jupe", text: "Les premiers touristes arrivent par le train, à partir des années 1880. En 1900, le Guide Joanne décrit le tour de la pointe au-delà de l'Enfer de Plogoff : on s'y accroche des pieds et des mains aux rochers, au-dessus de la mer. Le guide le déconseille aux femmes en jupe, aux malades et aux enfants. Des guides du Cap, les « Capistes », se louaient à Lescoff pour accompagner les visiteurs.", note: 8, theme: "vie-autrefois" },
        { title: "Une statue promise à un autre port", text: "Notre-Dame des Naufragés devait d'abord honorer les sauveteurs de Plounéour-Trez, dans les Côtes-d'Armor. Son auteur, le sculpteur d'origine polonaise Cyprian Godebski, l'offre à Mgr Dubillard, évêque de Quimper, qui décide de l'installer à la pointe du Raz, pour ces parages « au renom sinistre ». Elle est dressée à un endroit qui ne gêne pas la vue des guetteurs du sémaphore, et inaugurée le 3 juillet 1904 en remerciement des secours apportés pendant la crise de la sardine de 1903. Le groupe en marbre de Carrare, une Vierge à l'Enfant secourant un marin, mesure environ six mètres sur un socle de 4,50 mètres.", note: 8, theme: "patrimoine" },
        { title: "Le sémaphore était un phare", text: "Le sémaphore occupe l'ancien phare du Bec du Raz, allumé en 1839, dont le feu brillait à 80 mètres au-dessus de la mer. Éteint le 15 septembre 1887, quand la Vieille prend le relais, il est remis à la Marine en 1892 : son ancien sémaphore, bâti en 1861 plus à l'est, avait la vue bouchée par les rochers sur 16 degrés.", note: 8, theme: "patrimoine" },
        { title: "Le Christ pêché au large de la Vieille", text: "Vers 1830, un vendredi saint, le marin Pierre Tréanton remonte dans sa palangre, à deux milles au large, près de la roche de la Vieille et par 25 brasses de fond, une croix de granit d'environ 1,20 m portant le Christ. Il la garde quelques années dans son jardin, puis le recteur la fait dresser sur une pierre du village de Pennéarc'h, en Plogoff. C'est sa fille qui raconte l'histoire en 1895 à l'écrivain Lucien Boulain : selon elle, tout le village vient prier au pied de la croix, faute de chapelle. Boulain, lui, y voit un indice de la ville d'Is engloutie.", note: 7, theme: "croyances" },
        { title: "Le raz de Fontenoy", text: "Sur les anciennes cartes marines, le raz de Sein s'appelait le raz de Fontenoy. Au début du XVIIe siècle, le petit port de Feunteun-od, sur la face sud de la pointe, était le centre d'une pêcherie de merlus séchés, revendus par Audierne jusqu'à Bordeaux et en Espagne. Dix à douze marchands y travaillaient alors : l'un d'eux, Jean Hervichon, est dit « Mercator Ispan », « marchand d'Espagne ». Dès le XVe siècle, on l'appelait la « sécherie au Duc », et elle devait 15 livres 15 sous par an au seigneur de Tyvarlan. On trouvait encore, en 1910, des pierres à aiguiser sur l'emplacement des maisons de la falaise, et au fond du port des ancres de pierre.", note: 7, theme: "vie-autrefois" },
        { title: "Danser pour la gloire de Dieu", text: "Au XVIIe siècle, les missionnaires Michel Le Nobletz et Julien Maunoir durent combattre un vieil usage de la pointe : danser dans la chapelle de Lescoff. Les chansons qu'on y chantait, comme celle de Jeannette Le Nortman, servaient de mémoire au village.", note: 7, theme: "croyances" },
        { title: "Un feu pour rentrer à Sein", text: "Les Îliens qui revenaient de campagne en mer allumaient un feu à la pointe du Raz. Chaque famille avait sa roche bien à elle. Dès que le signal était reconnu depuis l'île de Sein, une barque partait les chercher.", note: 7, theme: "vie-autrefois" },
        { title: "Flaubert : « la nature à haute dose »", text: "Le samedi 19 juin 1847, Gustave Flaubert et son ami Maxime Du Camp arrivent à pied d'Audierne. À Plogoff, un douanier leur trouve un guide : un enfant muet qui les précède jusqu'à la pointe. Flaubert note un « trou satanique », l'« indescriptible couleur des roches sous-marines », et cette phrase : « L'homme n'est pas fait pour vivre là, pour supporter la nature à haute dose. » Au retour, sur le versant le plus raide, c'est l'enfant qui lui tend le bras pour l'aider à passer. Puis les deux amis s'assoient pour fumer face à la baie des Trépassés.", note: 8, theme: "personnages" },
        { title: "Une bergerie contre la centrale", text: "Le 3 juin 1979, devant 15 000 manifestants, le maire Jean-Marie Kerloc'h pose la première pierre d'une bergerie à Feunteun Aod, là où EDF veut bâtir la centrale. Trois cents bénévoles la construisent en douze jours. Une deuxième bergerie suit, avec des brebis offertes par les paysans du Larzac.", note: 8, theme: "vie-autrefois" },
      ],
    },
  ],
  timeline: [
    { year: '1839', text: 'Allumage du phare du Bec du Raz, sur la pointe (aujourd\'hui le sémaphore).' },
    { year: '1887', text: 'Les feux de la pointe s\'éteignent à l\'allumage du phare de la Vieille.' },
    { year: "1888", text: "Le conseil de Cléden demande au préfet d'interdire aux habitants du littoral de la pointe de brûler le goémon du 1er mai au 1er septembre : la fumée nuirait aux récoltes." },
    { year: "1903", text: "Le 27 février, le steamer anglais Ottercaps fait naufrage sur les rochers de Feuntenot, près de Plogoff. Douze corps sont inhumés à Plogoff le 1er mars." },
    { year: "1904", text: "Inauguration de Notre-Dame des Naufragés, le 3 juillet." },
    { year: "1925", text: "Un touriste belge se tue en tombant dans le Trou de l'Enfer." },
    { year: "1944", text: "Le 3 février, la pinasse Jouet des Flots, qui doit conduire les résistants Pierre Brossolette et Émile Bollaert vers une frégate anglaise, fait naufrage près de la pointe. Elle s'échoue à Feunteun Aod." },
    { year: "1977", text: "Le 2 mai, 120 tonnes de pétrole du Böhlen sont versées dans d'anciens blockhaus de Plogoff, près de la pointe. Un soldat meurt emporté par la mer en nettoyant la côte." },
    { year: "1979", text: "Le 29 juin, EDF demande la déclaration d'utilité publique : quatre réacteurs de 1 300 MW, une plateforme de 107 ha à terre et 77 ha en mer, entre Feunteun Aod et la pointe Diameur." },
    { year: '1987', text: 'Décret du 21 décembre : la pointe est classée parmi les sites du Finistère (369 hectares).' },
    { year: '1962', text: 'Construction de la cité commerciale contre le sémaphore.' },
    { year: '1976', text: 'Les 9, 10 et 11 juin, les habitants bloquent les sondages d\'EDF : début de la mobilisation contre le projet de centrale nucléaire de Plogoff.' },
    { year: '1980', text: '16 mars : 50 000 personnes à la pointe pour la fin de l\'enquête publique sur la centrale.' },
    { year: '1981', text: 'Fin mai, le gouvernement annonce l\'abandon de la centrale de Plogoff (confirmé le 3 juin).' },
    { year: "1981", text: "Le groupe Sonerien Du sort l'album Feunteun Aod, qui fait référence à la lutte de Plogoff." },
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
    text: "Un chemin plat jusqu'à la Maison de site, puis 800 m de gravier compacté, avec quelques pentes, jusqu'au sémaphore : adapté aux fauteuils et aux poussettes. La navette dépose aussi au sémaphore. Fauteuils prêtés, places et toilettes adaptées. Mieux vaut venir accompagné.",
  },
  // tags « En bref » de la section Y aller (tone : free = vert, paid = jaune)
  visit: { tags: [{ label: 'Entrée gratuite', tone: 'free' }, { label: 'Parking payant', tone: 'paid' }, { label: 'Toilettes adaptées', tone: 'free' }] },
  practical: [
    {
      icon: 'car',
      title: 'Accès',
      text: "Par la D784 jusqu'au parking de la vallée de Bestrée (payant, gratuit pour les habitants du Cap Sizun et de l'île de Sein). La pointe est à environ 800 m à pied.",
    },
    {
      icon: 'bus',
      title: 'Transports en commun',
      text: "Autocar BreizhGo depuis la gare routière de Quimper, via Audierne, jusqu'à l'arrêt « La Pointe du Raz ». Selon nos informations, la ligne dessert la pointe le samedi, avec un transport à la demande les autres jours : vérifie les horaires avant de partir.",
      line: { net: 'BreizhGo', num: '953', color: '#e21272', url: 'https://www.breizhgo.bzh/itineraires-et-horaires/infos-trafic#app-trafic-info/departement_context=Finist%C3%A8re' },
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
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      "kind": "Chanson",
      "title": "Jeannette, enlevée sur la pointe",
      "paragraphs": [
        "Autrefois, la pointe du Raz était couverte de milliers de moutons nains à la toison fauve, gardés par les jeunes filles de Lescoff. Quand un navire passait au ras des falaises, les bergères agitaient leur quenouille et lui chantaient en riant : « Petit navire, petit navire ! J'irai matelot à ton bord… Matelot ne serai pas, mais capitaine, je le veux bien ! »",
        "Un jour, l'appel fut entendu. Jeannette Le Nortman, « la plus belle fille de Plogoff », gardait les moutons sur l'Étrave du Raz avec sa compagne Marie Bourdon quand des hommes vêtus de rouge et de noir, l'épée au côté, débarquèrent à Bestrée. Jeannette s'enfuit par le Vieux Carn et la crête des Fossés, mais la courroie de sa galoche cassa. « Si j'avais pu atteindre la Mare aux blaireaux, jamais païen ne m'eût prise. »",
        "En pleine mer, le capitaine lui offrit une bague d'argent et promit de l'épouser en Hollande. Elle répondit : « Mieux vaudrait, pour moi, aller à la mort, qu'avec toi, païen, dans ton pays. » En breton, dans la chanson recueillie par Le Carguet : « Gueloc'h-ve, ganin, mont d'ar maro, / Evit ganid-le, paian, d'az bro » (traduit du breton par Le Carguet). La chanson la montre pourtant, plus tard, dansant sur le pavé de la Hollande, couverte d'or. Revenue un jour à Lescoff avec son mari, elle supplia sa mère de la suivre. Celle-ci refusa : « Je veux ma tombe au cimetière de Plogoff. »",
        "Aux veillées, on ajoutait ce que la chanson ne dit pas : Marie Bourdon n'échappa aux ravisseurs que parce qu'elle était tombée en courant, son aiguille à tricoter plantée dans la joue. La vue du sang la fit s'évanouir, et on l'abandonna."
      ],
      "quote": {
        "text": "Batimantik ! Batimantik, deud en od !",
        "lang": "br",
        "translation": "« Petit navire ! Petit navire, aborde ici ! », l’appel des bergères de Lescoff."
      },
      "truth": "L'héroïne a bien existé : Le Carguet a retrouvé dans les registres de Plogoff le baptême de « Janna », fille de Pierre Ormant, le 27 avril 1609, et la naissance de Marie Bourdon, le 27 juin 1606. Il pense que les ravisseurs étaient des marins protestants du temps des guerres de religion, d'où le mot « païen » de la chanson. C'est une hypothèse.",
      "teller": "Chanson à danser recueillie par Hyacinthe Le Carguet auprès de Lissen Jadé, 9 ans, à Kériolet en Cléden (1885), et de Marie-Josèphe Pansel à Lescoff (1889)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1907, p. 324-339",
        "url": "https://documents.cap-sizun.com/146-enlevement-d-une-jeune-fille-a-la-pointe-du-raz-par-les-hollandais-au-commencement-du-xviie-siecle.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Pourquoi le Trou de l'Enfer porte ce nom",
      "paragraphs": [
        "Selon une légende de l'île de Sein, un jeune seigneur riche et beau, M. de Kerglaz, s'éprit d'une jeune Îlienne et la demanda en mariage. Elle alla consulter François Le Sù, un sage de l'île, qui l'avertit : née parmi les pêcheurs, elle devait épouser l'un d'eux, sinon une malédiction la suivrait partout. Elle passa outre.",
        "Après les fiançailles, le couple débarqua à la pointe et partit à cheval de Lescoff vers le château. Là-bas, la famille du seigneur se moqua de la fiancée, de son costume et de sa langue, et il dut la ramener.",
        "À Lescoff, personne ne voulut leur faire repasser le raz : le vent soufflait de l'ouest, les éclairs déchiraient le ciel. « C'est la colère de Dieu qui se montre, leur disait-on, car il ne veut pas d'unions mal assorties. » Par dépit, le seigneur prit la mer seul avec elle, en jurant. Une lame poussa la barque vers la pointe, un tourbillon l'entraîna dans une faille des rochers, et on ne les revit jamais. Seules quelques planches revinrent, longtemps après, sur l'île. Depuis, cette faille s'appelle le Trou de l'Enfer."
      ],
      "teller": "Contée par M. Guilcher, maire de l'île de Sein, à Hyacinthe Le Carguet, 1888",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1888, p. 192-194",
        "url": "https://documents.cap-sizun.com/122-l-enfer-de-plogoff-legende-de-l-ile-de-sein.html"
      }
    },
    {
      "kind": "Tradition",
      "title": "La peste de Lescoff",
      "paragraphs": [
        "Selon la tradition, un navire sans équipage dériva un jour dans le raz, venant du nord. Une fumée blanche sortait de son pont. Le vent du sud la rabattit sur la côte, dans le vallon de Bestrée, et elle s'étendit sur Lescoff. Le mal était arrivé : on l'appelle encore Klenved Lescon, « la maladie de Lescoff ».",
        "Des gardes coupèrent la pointe du reste du pays. Dans les maisons, tant qu'il restait un vivant, la fumée montait de la cheminée ; quand elle cessait, on accourait murer portes et fenêtres. À Kervaroc, un petit enfant, seul survivant de sa famille, partit en roulant un petit gâteau devant lui et en chantant qu'il cherchait ses neuf frères. Il mourut avant d'atteindre le bourg.",
        "À Mesmeur, Adélice Rozen et sa fille, malades, s'étaient cachées dans un champ d'avoine. La fille mourut et fut enterrée sur place. La mère supplia qu'on ne la laisse pas, elle aussi, « parmi l'avoine ». Un serviteur lui promit le cimetière de Plogoff et l'eau bénite du dimanche. À sa mort, il la porta sur son dos, de nuit, vers le bourg. Les gardes avaient ordre de tirer sur quiconque passait : il fut tué avant d'arriver.",
        "Enfin, une voix venue du ciel révéla le remède : le plantain des chemins. Le mal cessa. Mais sept villages avaient disparu, et Lescoff avait perdu plus des trois quarts de ses habitants."
      ],
      "quote": {
        "text": "Ruill, ruill, ma goastellic, ken a mo kaved ma nao brearic !",
        "lang": "br",
        "translation": "« Roule, roule, mon petit gâteau, jusqu’à ce que j’aie retrouvé mes neuf petits frères ! »"
      },
      "truth": "Le Carguet y voit une vraie épidémie de peste, apportée par un navire contaminé à la dérive. Les registres de Plogoff, qui commencent en 1600, n'en parlent pas : il la situe donc à la fin du XVIe siècle. On trouvait encore de son temps, à l'emplacement des villages disparus, des pans de murs et des poteries du Moyen Âge. Il nomme ces sept villages : Kergarn, Kerveur, Kereign, Kervaroc, Kôtiès, Kervassé et Foss-ar-Grill. Selon lui, les premiers morts furent enterrés dans la chapelle Saint-Collodan, à Lescoff, où des travaux avaient mis au jour de nombreux ossements sous le dallage. Les noms des victimes viennent du chant, que Le Carguet a mis plusieurs années à recueillir et dont il ne restait que des bribes.",
      "teller": "Tradition et chant (gwerz) recueillis à Lescoff par Hyacinthe Le Carguet, publiés en 1899",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1899, p. 15-25",
        "url": "https://documents.cap-sizun.com/132-les-epidemies-du-cap-sizun-suite.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Les Îliens, seigneurs de la pointe ?",
      "paragraphs": [
        "On a longtemps cru, dans le Cap, que les habitants de l'île de Sein avaient un droit de suzeraineté sur la pointe du Raz. On les voyait en effet traverser le raz une fois l'an pour couper des mottes sur ses landes, comme s'ils en étaient les maîtres."
      ],
      "truth": "Après la peste, la pointe dépeuplée s'est repeuplée grâce à des mariages avec des Îliens : entre 1602 et 1616, les registres de Plogoff comptent 24 unions entre hommes de la pointe et Îliennes, et 20 Îliens prennent femme à la pointe. De 1602 à 1635, 78 habitants de Sein s'unissent ainsi à des familles du continent. Dès 1602, des Îliens viennent aussi faire baptiser leurs enfants à Plogoff. Les Îliens héritèrent ainsi de terres qu'ils laissaient en friche, ne venant qu'y couper des mottes. En 1900, quelques parcelles de l'extrême pointe, Ar Staon, « l'étrave de la terre », appartenaient encore en indivision à des familles de Sein.",
      "teller": "Hyacinthe Le Carguet, d'après les registres paroissiaux de Plogoff, 1900",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1900, p. 210-214",
        "url": "https://documents.cap-sizun.com/134-les-epidemies-du-cap-sizun-le-repeuplement-de-la-pointe-du-raz-apres-la-peste-de-lescoff.html"
      }
    },
    {
      kind: 'Légende',
      title: "Quand le raz n'existait pas",
      paragraphs: [
        "Selon la tradition recueillie par Le Carguet, le raz de Sein et la baie des Trépassés n'existaient pas autrefois. Une terre occupait tout l'espace entre la Basse-Jaune, Tévennec, l'île de Sein et la pointe du Raz. Elle tenait à la pointe du Van et à la côte de Cléden. L'île de Sein serait ce qu'il en reste.",
        "C'est sur cette terre, dit une ancienne chanson, que se trouvait la ville d'Ys, avec ses dix écluses et une clef d'or pour les ouvrir. On plaçait ces écluses là où les roches du Gorlé prolongent la pointe du Raz vers l'île de Sein. D'autres situaient la ville au pied de Menez-Beziou, « la montagne des tombeaux », sur la côte de Cléden, là où se trouve aujourd'hui la Basse-Jaune.",
      ],
      truth: "Le Carguet rapporte ces traditions en 1920. Il y voit le souvenir d'un littoral bas, englouti peu à peu, et cherche l'emplacement d'Ys dans le cartulaire de Landévennec : ce sont ses hypothèses. La ville d'Ys reste une légende.",
      teller: "Traditions du Cap Sizun recueillies par Hyacinthe Le Carguet (1920)",
      source: {
        label: "Bulletin de la Société archéologique du Finistère, 1920, p. 3-25",
        url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1920.html',
      },
    },
    {
      kind: "Dicton",
      title: "Nul n'a passé le Raz sans frayeur",
      paragraphs: [
        "Entre la pointe et l'île de Sein, la passe est étroite, et une erreur de barre suffit à jeter un bateau sur les roches. Les marins en avaient fait un proverbe : personne n'a franchi le Raz sans dommage ou sans peur. Un autre ajoutait que celui qui y gouverne mal y périt à coup sûr.",
        "Avant de s'y engager, ils murmuraient une courte prière, restée célèbre dans toute la Bretagne : « Secourez-moi, grand Dieu, dans le passage du Raz ; mon navire est si petit et la mer est si grande ! »"
      ],
      quote: {
        text: "Nul n'a passé le Raz, dit un proverbe, sans mal ou sans frayeur."
      },
      truth: "Cambry note le proverbe et la prière en breton et en français vers 1794-1795. Souvestre reprend la prière en 1836 comme « la vieille prière du matelot breton », sans la rattacher au Raz : sous cette forme générale, elle est devenue une prière de marins connue bien au-delà du Cap Sizun.",
      teller: "Proverbe et prière de marins notés par Jacques Cambry (1794-1795)",
      source: {
        label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 2, p. 257-258",
        url: "https://archive.org/details/voyagedanslefini02camb/page/257/mode/1up"
      }
    },
    {
      "kind": "Récit",
      "title": "Sarah Bernhardt dans l'Enfer de Plogoff",
      "paragraphs": [
        "Dans ses mémoires, Sarah Bernhardt raconte un séjour de douze jours à Audierne, chez le père Batifoullé. Chaque jour, elle part pour la pointe du Raz et la baie des Trépassés. Elle fait cinq fois le tour de la pointe en onze jours.",
        "Elle veut descendre dans la crevasse de l'« Enfer du Plogoff ». Le gardien refuse longtemps. Elle obtient gain de cause avec cinq louis et un certificat qui le décharge de toute responsabilité. On lui attache une corde à la taille. Le gardien Lucas lui chausse les mains de sabots cloutés, pour se protéger des parois.",
        "Avant la descente, l'homme se signe et murmure : « C'est les naufragés qui sont là sous les pierres, en bas. C'est eux qui dansent au clair de lune sur la plage des Trépassés. »",
        "Au fond, elle voit des yeux partout autour d'elle. Remontée, elle raconte sa peur au gardien. Il se signe : « C'est les yeux des naufragés. Faut pas rester là. » Ce n'est qu'à l'hôtel qu'elle apprend ce qu'elle a vu : des pieuvres.",
        "Elle passe ses derniers jours de congé assise dans une encoche de rocher « qu'on a surnommée le fauteuil Sarah Bernhardt »."
      ],
      "truth": "Le récit est de Sarah Bernhardt elle-même, en 1907, avec sa part de mise en scène. Elle situe le voyage « il y a trente-cinq ans », soit au début des années 1870, mais le registre des visiteurs du phare du Raz porte sa signature le 1er août 1880, d'après Serge Duigou, Jean-Michel Le Boulanger et Henri Peuziat : le séjour date donc de l'été 1880. Le « fauteuil Sarah Bernhardt » n'est attesté ici que par ses mémoires.",
      "teller": "Sarah Bernhardt, Ma double vie (1907)",
      "source": {
        "label": "Sarah Bernhardt : Ma double vie, chapitre XXIII (1907), Wikisource",
        "url": "https://fr.wikisource.org/wiki/Ma_double_vie/23"
      }
    },
    {
      "kind": "Dicton",
      "title": "Le gouvernail ou le rocher",
      "paragraphs": [
        "Dans le raz, par temps calme, la houle du large peut porter un voilier en travers des courants. Il ne peut plus gouverner. Les marins du Cap Sizun le disent en un proverbe.",
        "En 1895, Lucien Boulain le cite. Il note aussi que les guides de la pointe montrent aux touristes des rochers à figures : un crocodile en granit, la pierre du moine couché, la grande cheminée."
      ],
      "quote": {
        "text": "Nep ne sent ket ouc'h ar stur, ouc'h ar garrec a ra zur.",
        "lang": "br",
        "translation": "« Si le navire n'obéit pas au gouvernail, il le fera sûrement au rocher » (traduction de Lucien Boulain)."
      },
      "truth": "Dicton de marins rapporté par Lucien Boulain en 1895. Les noms des rochers sont, dit-il lui-même, « des noms de convention ».",
      "teller": "Lucien Boulain, Souvenirs de la Basse Cornouaille (1895)",
      "source": {
        "label": "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource",
        "url": "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz"
      }
    },
  ],
  sources: [
    { label: "Finistère Tourisme : dépliant Pointe du Raz 2026 (site accessible toute l'année, parking payant en saison)", url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2026-05-21-TCF_FlyerPointeDuRaz-pour-web_FRGB.pdf' },
    { label: 'BreizhGo : horaires de la ligne 953 Quimper – Audierne – Plogoff', url: 'https://www.breizhgo.bzh/sites/default/files/inline-files/horaires-finistere-ligne953_0.pdf' },
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Lucien Boulain : La Croix de Pennéarc'h (1895), transcription documents.cap-sizun.com", url: 'https://documents.cap-sizun.com/108-la-croix-de-pennearc-h.html' },
    { label: "Décision du 31 juillet 2019 renouvelant le label Grand Site de France (vise le décret de classement du 21 décembre 1987)", url: 'https://aida.ineris.fr/reglementation/decision-310719-relative-renouvellement-label-grand-site-france-pointe-raz-cap-sizun' },
    { label: "Hyacinthe Le Carguet, « Le Cap-Sizun (suite). La morue du raz de Fontenoy », Bulletin de la Société archéologique du Finistère, 1910, p. 8-26", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1910.html' },
    { label: "Hyacinthe Le Carguet, « Les épidémies du Cap-Sizun. La peste de Lescoff », Bulletin de la Société archéologique du Finistère, 1899, p. 15-25", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1899.html' },
    { label: "Hyacinthe Le Carguet, « Les épidémies du Cap-Sizun. Le repeuplement de la pointe du Raz après la peste de Lescoff », Bulletin de la Société archéologique du Finistère, 1900, p. 210-214", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1900.html' },
    { label: "Hyacinthe Le Carguet, « Enlèvement d'une jeune fille à la pointe du Raz par les Hollandais au commencement du XVIIe siècle », Bulletin de la Société archéologique du Finistère, 1907, p. 324-329", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1907.html' },
    { label: "Hyacinthe Le Carguet, « La ville d'Is », Bulletin de la Société archéologique du Finistère, 1920, p. 3-25", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1920.html' },
    { label: "Département du Finistère : Balades adaptées en Finistère, le sentier de la Pointe du Raz (2026)", url: "https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/02/20260120-TCF-BaladeAdaptee_PointeDuRaz.pdf" },
    { label: 'Wikipédia : Pointe du Raz', url: 'https://fr.wikipedia.org/wiki/Pointe_du_Raz' },
    { label: "Bécédia (Gilles Simon, 2016) : La mobilisation de Plogoff", url: 'https://bcd.bzh/becedia/fr/la-mobilisation-de-plogoff' },
    { label: "Office public de la langue bretonne : les noms de lieux d'Audierne, Gwaien (2009), sens de « beg »", url: 'https://www.brezhoneg.bzh/include/viewFile.php?idtf=4089&path=c1%2F4089_936_Gwaien-2009.pdf' },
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
    {
      label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 241-243 et 257-258",
      url: "https://archive.org/details/voyagedanslefini02camb/page/241/mode/1up"
    },
    { label: "Gustave Flaubert, Par les champs et par les grèves, notes du voyage en Bretagne de 1847 (chapitre VIII), Wikisource", url: "https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne" },
    { label: "Archives du Finistère, Cléden-Cap-Sizun : registre des délibérations du conseil municipal (1885-1929), 9 E-dépôt 3 (transcription Cap-Sizun.com)", url: "https://documents.cap-sizun.com/185-cleden-cap-sizun-registre-des-deliberations-du-conseil-municipal-1885-1929.html" },
    { label: "Bécédia (Gilles Simon, 2022) : Sonerien Du, 50 ans de festoù-noz (1972-2022)", url: "https://bcd.bzh/becedia/fr/sonerien-du-50-ans-de-festou-noz-1972-2022" },
    { label: "Sarah Bernhardt : Ma double vie, chapitre XXIII (1907), Wikisource", url: "https://fr.wikisource.org/wiki/Ma_double_vie/23" },
    { label: "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource", url: "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz" },
    { label: "Wikipédia : Plogoff", url: "https://fr.wikipedia.org/wiki/Plogoff" },
    { label: "Wikipédia : Böhlen (pétrolier)", url: "https://fr.wikipedia.org/wiki/B%C3%B6hlen_(p%C3%A9trolier)" },
    { label: "Wikipédia : Audierne-Esquibien", url: "https://fr.wikipedia.org/wiki/Audierne-Esquibien" },
    { label: "Archives du Finistère, Aff mar à la Une ! : projet de centrale nucléaire à Plogoff", url: "https://archives.finistere.fr/decouvrir/expositions-virtuelles/aff-mar-la-une/projet-de-centrale-nucleaire-plogoff" },
    { label: 'Département du Finistère / Tout commence en Finistère, carte de l\'Espace naturel de la Pointe du Raz (2025) : pictogrammes « Toilettes » ; adaptation déjà connue (toilettes)', url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2025-06-20-TCF-PdR-bloc-carte-web_compressed.pdf' },
  ],
};
