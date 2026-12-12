// Fiche : Île Tristan (Douarnenez)
// Sources lues le 5 décembre 2026 : Inventaire du patrimoine de Bretagne via POP (ensemble fortifié IA29002316,
// corps de garde crénelé IA00005831), Conservatoire du littoral (fiche du site et balade « L'île Tristan, une île en ville »),
// Ville de Douarnenez (présentation, accès, biodiversité, maison de maître, Cora Laparcerie, jus de pommes),
// Office de tourisme du Pays de Douarnenez, infobretagne (Douarnenez, La Ligue à Douarnenez d'après le chanoine Moreau,
// Guy Eder de La Fontenelle), diocèse de Quimper (notice Douarnenez), YouTube (Voyages en récits), et Wikipédia (Île Tristan, Pen Duick)
// comme base de départ. Veille du 5 décembre 2026 : Bulletins de la SAF 1905 (Bourde de La Rogerie) et 2007 (Chauris
// et Peuziat, résumé), Office public de la langue bretonne (noms de lieux de Douarnenez, 2005).
import { C } from './media.js';

export default {
  id: 'ile-tristan',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'histoire'],
  title: "L'île Tristan, le repaire secret de la baie de Douarnenez",
  shortTitle: 'Île Tristan',
  commune: 'Douarnenez · Penn Sardin',
  coords: [-4.33736, 48.10152],
  category: 'Île · Site naturel',
  protections: [{ type: 'site-classe', detail: '1934' }, { type: 'conservatoire', detail: 'depuis 1995' }],
  teaser:
    "C'est l'île qui a donné son nom à Douarnenez, « la terre de l'île ». Des moines, un brigand redouté, une conserverie de sardines, puis une reine des théâtres parisiens y ont vécu, et il te reste un jardin exotique, un phare et des fortins cachés sous les arbres. Attends la marée basse et traverse à pied.",
  hero: {
    src: `${C}/thumb/3/32/085_L%27%C3%8Ele_Tristan_vue_de_Douarnenez.JPG/1280px-085_L%27%C3%8Ele_Tristan_vue_de_Douarnenez.JPG`,
    alt: "L'île Tristan, ses arbres et ses grandes maisons blanches, vue de Douarnenez par mer calme",
    credit: 'Moreau.henri, CC BY-SA 3.0, Wikimedia Commons',
  },
  facts: [
    { value: '1118', label: "l'évêque de Quimper donne l'île aux moines de Marmoutier", short: 'le prieuré' },
    { value: '1595', label: 'le brigand La Fontenelle fait de l\'île son repaire', short: 'La Fontenelle' },
    { value: '158', kicker: 'Biodiversité', label: "espèces végétales recensées sur environ 7 hectares", short: 'espèces végétales' },
  ],
  funFact: {
    title: "L'île qui payait le prêtre de Sein",
    text: "En 1748, les habitants de l'île de Sein n'avaient pas de prêtre : aucun ne pouvait y vivre faute de revenus. On a trouvé la solution à Douarnenez. Le roi a confié le prieuré de l'île Tristan à l'évêque de Quimper, et ses revenus, environ 600 livres par an, ont servi à entretenir un prêtre à Sein.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au fond de la baie de Douarnenez, à l'entrée de la ria du Port-Rhu, l'île Tristan mesure environ 450 mètres sur 250 et se trouve à quelque 300 mètres du rivage. Avec ses cyprès, son phare et ses grandes maisons blanches tournées vers Tréboul, elle se découvre depuis les quais et les plages de la ville.",
        "C'est elle qui a donné son nom à Douarnenez : Douar an enez, « la terre de l'île », désignait les terres du continent qui dépendaient du prieuré fondé dans l'île au XIIe siècle. Grâce à son eau douce et à sa position, l'île a été habitée et fortifiée à presque toutes les époques. En breton, on dit Enez Tristan, mais aussi Ar Fort, « le fort », en souvenir des fortifications de La Fontenelle, selon l'Office public de la langue bretonne.",
        "Longtemps propriété privée et inaccessible, elle appartient au Conservatoire du littoral depuis 1995 et c'est la ville de Douarnenez qui l'entretient. Elle est classée au titre des sites depuis 1934. On y passe à pied par la cale du Guet à certaines marées basses, ou en visite guidée.",
      ],
    },
    {
      id: 'origines',
      nav: 'Des Gaulois aux moines',
      title: 'Des Gaulois aux moines de Marmoutier',
      paragraphs: [
        "Les hommes fréquentent ce promontoire dès l'âge du bronze. Au XIXe siècle, en défrichant et en bâtissant ses ateliers de pêche, le propriétaire, Gustave Le Guillou-Penanros, met au jour un poignard, des fragments d'épées, trois haches à ailerons, une statuette et un bas-relief en bronze, deux monnaies gauloises et des monnaies romaines, de Vespasien à Constantin. L'archéologue Le Men y voyait un oppidum, avec « un très grand nombre de petites habitations disposées comme les cases d'un échiquier ».",
        "En 1118, Robert, évêque de Quimper, se rend à l'abbaye de Marmoutier, près de Tours, et donne aux moines « l'île de saint Tutuarn évêque », avec des dîmes dans plusieurs paroisses du Cap Sizun et du pays de Douarnenez. Un prieuré bénédictin s'installe dans l'île. Le nom de saint Tutuarn s'efface au milieu du XIVe siècle : l'île devient l'île Tristan.",
        "Le prieuré est riche : en 1541, le prieur se présente comme « prieur de l'isle Tristan et Douarnenez », et au XVIIIe siècle les habitants le disent « seigneur spirituel et temporel » du bourg, avec un bénéfice qui vaut les meilleures paroisses du diocèse. Pendant la guerre de Succession de Bretagne, l'île change plusieurs fois de mains ; en 1353, les partisans de Charles de Blois y passent au fil de l'épée toute la garnison anglaise.",
      ],
    },
    {
      id: 'fontenelle',
      nav: 'Le repaire du brigand',
      title: 'La Fontenelle, le loup de l\'île',
      paragraphs: [
        "Pendant les guerres de la Ligue, Guy Eder de La Fontenelle, jeune chef de guerre surnommé « le loup », écume la Bretagne avec sa bande. Fin mai 1595, il surprend au même moment le bourg de Douarnenez et l'île Tristan, où le capitaine royaliste Jacques de Guengat est pris dans son lit. Le butin est énorme, et les prisonniers emmenés pour rançon.",
        "Ayant « reconnu l'île Tristan pour une bonne place de retraite », il revient s'y installer début juin 1595. Selon le chanoine Moreau, témoin de l'époque, il la rend imprenable et y fait bâtir tant de maisons qu'« il semblait, à voir de loin, que ce fût une ville ». Les pierres viennent des maisons de Douarnenez, démolies pour l'occasion et transportées par les paysans réquisitionnés.",
        "Depuis son île, qu'il rebaptise « île Guyon », il pille le pays et arme des navires. Trois attaques royales échouent, dont un siège mené par le marquis de Sourdéac du 25 mai à la fin août 1597. En 1598, Henri IV finit par le maintenir dans le commandement de Douarnenez. Mais les fortifications sont rasées en 1600, et La Fontenelle, accusé de complot contre le roi, est roué en place de Grève, à Paris, le 27 septembre 1602.",
        "L'île est encore fortifiée deux fois au début du XVIIe siècle, par Jacques de Névet puis par La Béraudière, gouverneur de Concarneau, et deux fois démantelée sur les plaintes de Quimper et de la province, épuisées par les corvées. Vers 1694, une batterie de côte y est installée pour défendre le port ; en 1861-1862, on lui ajoute un corps de garde crénelé pour vingt soldats. Le phare, bâti en 1856, est allumé en 1857.",
      ],
    },
    {
      id: 'richepin',
      nav: 'Sardines et années folles',
      title: 'Des sardines aux années folles',
      paragraphs: [
        "En 1854, l'île est achetée par Gustave Le Guillou-Penanros, négociant et plusieurs fois maire de Douarnenez. À l'âge d'or de la sardine, une friterie puis une presse à sardines y sont construites, avant une véritable conserverie : les bateaux accostent directement au pied de l'usine, au quai de l'île. Cinq fours sardiniers en témoignent encore.",
        "En 1911, l'écrivain Jacques Richepin, fils du poète Jean Richepin, et son épouse Cora Laparcerie, l'une des grandes figures du théâtre parisien, achètent l'île pour leurs vacances. Le bâtiment administratif de la conserverie devient une maison de maître, avec un pavillon d'angle et son bow-window aux rideaux rouges. Le tout-Paris artistique défile dans les ateliers et les logements des anciennes conserveries.",
        "Les Richepin transforment aussi l'ancien lieu de méditation, qui abritait une roseraie, en jardin exotique. Ils font élever une petite chapelle de style néobreton, dite chapelle des Aviateurs, en hommage à Dieudonné Costes, ami de Jacques Richepin, qui réussit avec Maurice Bellonte le premier vol sans escale de Paris à New York, en septembre 1930. Cora et Jacques y reposent ; la chapelle appartient toujours à la famille.",
        "La famille reste sur l'île jusque dans les années 1990. Rachetée en 1995 par le Conservatoire du littoral, l'île est restaurée peu à peu : la maison de maître a retrouvé son allure des années 1920 après des travaux menés entre 2015 et 2019. L'ancienne usine accueille aujourd'hui une salle d'exposition et, à l'étage, les bureaux du Parc naturel marin d'Iroise.",
      ],
    },
    {
      id: 'nature',
      nav: "Jardin et nature",
      fold: true,
      title: "Un jardin exotique au pays des embruns",
      paragraphs: [
        "L'île offre une mosaïque de milieux sur quelques hectares : pelouses rases et landes à bruyère cendrée face au vent, bois de cyprès, de pins maritimes, de chênes et de tilleuls à l'abri, et derrière de hauts murs un jardin exotique où poussent araucarias, myrtes du Chili, bambous, palmiers de Chine, magnolias et fuchsias de Magellan.",
        "On y a recensé 158 espèces végétales spontanées, dont certaines protégées : dans les falaises poussent le cranson officinal et la doradille marine, une fougère des fissures humides. Isolées par la mer, ces plantes se différencient peu à peu de leurs cousines du continent.",
        "Côté faune, l'île abrite l'escargot de Quimper, protégé en France et en Europe, pour qui on laisse volontairement des tas de bois. Des chauves-souris protégées vivent dans d'anciennes galeries, un dortoir de hérons cendrés se tient près du phare, et la fauvette pitchou fréquente la lande. Au centre de l'île, un verger conservatoire de variétés anciennes de pommiers, poiriers et cognassiers est en cours de création.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "« Monseigneur » de l'île Guyon", text: "Bien installé dans son île, La Fontenelle se fait appeler « Monseigneur » et rebaptise l'île Tristan à son propre nom : l'« île Guyon ». Il ne craint, écrit le chanoine Moreau, « que la famine et la trahison ». Le nom n'a pas survécu à son propriétaire." },
        { title: 'Mort sur le sable', text: "Le capitaine du Pré, qui commandait la garnison de Quimper, avait promis au roi de reprendre l'île ou d'y mourir. Le 16 février 1597, il s'avance seul à cheval sur le sable découvert entre l'île et la terre et fait caracoler sa monture pour provoquer l'ennemi. Il est tué dès les premiers coups de mousquet. « Ainsi s'acquitta-t-il de sa promesse », note Moreau." },
        { title: 'Un brigand devenu pirate', text: "Depuis l'île, La Fontenelle arme des navires « de nombre de voleurs ». Selon le chanoine Moreau, ils s'emparent de vaisseaux anglais chargés de toiles et de marchandises précieuses, et jettent les matelots à la mer." },
        { title: 'Une tête volée à Rennes', text: "Après son supplice, en 1602, la tête de La Fontenelle est exposée au sommet de la porte Toussaints, à Rennes. Elle n'y reste pas longtemps : le 8 novembre 1602, des amis inconnus l'enlèvent. Son épée est aujourd'hui conservée au Musée départemental breton, à Quimper." },
        { title: 'Un phare sur un donjon', text: "Le phare de l'île, bâti en 1856, a pris la place d'un ancien donjon, sur les hauteurs tournées vers la baie. Un dortoir de hérons cendrés se tient aujourd'hui tout près." },
        { title: 'Un fortin avec pont-levis', text: "Le corps de garde crénelé de 1861-1862 suit un modèle normalisé par le ministère de la Guerre en 1846. Un pont-levis à contrepoids fermait son entrée, et sa terrasse porte huit bretèches à mâchicoulis. Déclassé en 1889, il est devenu le logement du gardien du phare." },
        { title: 'Dix-neuf canons pour Névet', text: "Au début du XVIIe siècle, Jacques II de Névet occupe les fortifications relevées de l'île. Son arsenal compte dix-neuf canons, huit arquebuses à mèche, un grand mousquet et cinquante mousquets ordinaires. Les fortifications sont démantelées en 1619, contre une compensation financière." },
        { title: 'Vingt soldats dans des hamacs', text: "Le corps de garde crénelé abritait au rez-de-chaussée une chambrée pour vingt soldats, qui dormaient dans des hamacs, avec un magasin à vivres, un magasin d'artillerie et un magasin à poudre. Seuls le chef de poste et le gardien avaient une chambre à eux. Sous le bâtiment, une citerne recueillait l'eau de pluie tombée sur la terrasse. Le projet prévoyait au départ une « tour crénelée »." },
        { title: 'Des canons pointés sur la baie', text: "Selon l'Atlas des côtes de France de 1818-1848, la batterie de l'île était armée de quatre canons de 24 livres. En 1858, agrandie, elle reçoit trois canons de 30 livres et deux obusiers de 22 cm. Son mur de genouillère, en pierre de taille de granite, mesure près de 80 mètres." },
        { title: 'Le nid « Qu 8 »', text: "Pendant la Seconde Guerre mondiale, l'île est intégrée au mur de l'Atlantique sous le nom de « Qu 8 ». Les Allemands y bâtissent un abri pour deux groupes de combat et trois casemates pour canons antichars, et se servent de la vieille batterie comme parapet." },
        { title: 'Le voilier de Cora', text: "Jacques Richepin naviguait sur des bateaux baptisés « Cora » en l'honneur de sa femme. En 1919, il achète un cotre dessiné par William Fife en 1898 et le rebaptise Cora V. Quelques propriétaires plus tard, ce voilier deviendra le célèbre Pen Duick, sur lequel Éric Tabarly a appris à naviguer." },
        { title: 'Légion d\'honneur et 350 convives', text: "Cora Laparcerie a dirigé quatre théâtres parisiens, dont le Mogador, rebaptisé un temps Théâtre Cora Laparcerie. Quand Édouard Herriot lui remet la Légion d'honneur, en 1926, un banquet de 350 personnes célèbre l'événement. C'est pourtant sur son île bretonne qu'elle venait se reposer." },
        { title: 'Le jus de pommes de l\'île', text: "Les pommes du verger sont ramassées chaque année par les agents municipaux, des familles de l'épicerie sociale, les enfants des accueils de loisirs et un atelier d'insertion. Le jus est servi dans les cantines de la ville et vendu lors des visites de l'île." },
        { title: 'Le dîner dû au prieur', text: "En 1541, le prieur Allain Pencoet décrit tout ce que lui doit le bourg. Chaque bateau de Douarnenez, petit ou grand, lui paie cinq sous par an, et un moulin à vent lui rapporte environ cent sous. Surtout, chaque année, le dimanche qui suit la Saint-Michel, on lui doit un dîner pour lui et deux invités : bouilli, longe de bœuf, deux jambons aux choux, deux poules rôties, vin blanc et vin rouge « à suffire », servi dans une tasse d'argent. Mais gare : celui qui se lève de table avant la fin n'a plus droit ni à manger ni à boire." },
        { title: 'Les reliques en procession', text: "Toujours selon l'aveu de 1541, le seigneur du manoir de Coatanaire devait, la veille de l'Ascension, porter en procession les reliques de l'église Saint-Jacques de Pouldavid jusqu'à l'île Tristan, puis les rapporter jusqu'à une croix du bourg de Douarnenez, en s'engageant à les rendre." },
        { title: 'Une maison léguée aux moines', text: "En juillet 1264, l'évêque Guy et le chapitre de Quimper approuvent la décision de Guy Talaret, chanoine du Mans et de Quimper : les moines de Marmoutier lui avaient laissé pour sa vie les revenus de « la maison de l'île Saint-Tutuarn » ; à sa mort, elle leur reviendra libre de toutes charges, avec toutes les améliorations qu'il y aura faites." },
        { title: 'Des pierres venues par la mer', text: "Les géologues Louis Chauris et Josick Peuziat ont examiné les pierres des bâtiments de l'île. À côté de la roche locale, une trondhjémite, et des micaschistes des environs, on y trouve des pierres venues de loin : le granite clair de Locronan, le kersanton de la rade de Brest, le granite de Lanhélin. L'île est pour eux un nouvel exemple de ces carrières insulaires bretonnes qui expédiaient leur production par mer." },
        { title: 'Un gardien à l\'année', text: "Un gardien réside sur l'île toute l'année. En journée, il croise les huit agents de l'antenne du Parc naturel marin d'Iroise, installée à l'étage de l'ancienne conserverie." },
      ],
    },
  ],
  timeline: [
    { year: 'âge du bronze', text: 'Premières traces de présence humaine : poignard et haches à ailerons.' },
    { year: '1118', text: "L'évêque Robert donne l'île de saint Tutuarn aux moines de Marmoutier ; un prieuré y est fondé." },
    { year: '1264', text: "Le chanoine Guy Talaret lègue à Marmoutier la « maison de l'île Saint-Tutuarn »." },
    { year: '1353', text: 'Les partisans de Charles de Blois massacrent la garnison anglaise de l\'île.' },
    { year: '1541', text: "Aveu du prieur Allain Pencoet, « prieur de l'isle Tristan et Douarnenez »." },
    { year: '1595', text: 'Guy Eder de La Fontenelle prend l\'île et en fait son repaire fortifié.' },
    { year: '1597', text: 'Siège royal du marquis de Sourdéac, du 25 mai à la fin août : l\'île tient.' },
    { year: '1602', text: 'La Fontenelle est roué en place de Grève, à Paris, le 27 septembre.' },
    { year: '1619', text: 'Les fortifications de Jacques de Névet sont démantelées contre compensation financière.' },
    { year: 'v. 1694', text: 'Une batterie de côte est construite pour défendre le port de Douarnenez.' },
    { year: '1748', text: 'Les revenus du prieuré sont attribués à l\'entretien d\'un prêtre à l\'île de Sein.' },
    { year: '1854', text: 'Gustave Le Guillou-Penanros achète l\'île et y installe ses ateliers de sardines.' },
    { year: '1857', text: 'Allumage du phare, construit en 1856.' },
    { year: '1889', text: 'La batterie et le corps de garde crénelé sont déclassés ; le corps de garde devient le logement du gardien de phare.' },
    { year: '1911', text: 'Jacques Richepin et Cora Laparcerie achètent l\'île pour leurs vacances.' },
    { year: '1934', text: "L'île est classée au titre des sites." },
    { year: '1995', text: 'Le Conservatoire du littoral achète l\'île ; la ville de Douarnenez la gère.' },
  ],
  archives: [
    {
      src: `${C}/7/72/Douarnenez%2C_Ile_Tristan_en_1873.jpg`,
      year: '1873',
      caption: "L'île Tristan en 1873, au temps de la presse à sardines.",
      credit: 'Jules Duclos, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Douarnenez,_Ile_Tristan_en_1873.jpg',
    },
    {
      src: `${C}/c/c7/L%27%C3%8Ele_Tristan_vue_de_la_plage_du_Guet.jpg`,
      year: '1888',
      caption: "L'île Tristan vue de la plage du Guet.",
      credit: 'Jules Girard, domaine public',
      page: "https://commons.wikimedia.org/wiki/File:L'%C3%8Ele_Tristan_vue_de_la_plage_du_Guet.jpg",
    },
    {
      src: `${C}/thumb/6/60/Beach_and_Ile_de_Tristan%2C_Douarnenez%2C_France-LCCN2001698115.jpg/1280px-Beach_and_Ile_de_Tristan%2C_Douarnenez%2C_France-LCCN2001698115.jpg`,
      year: 'v. 1890-1900',
      caption: "La plage et l'île Tristan, sur un photochrome en couleurs.",
      credit: 'Photochrom Print Collection, Library of Congress, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Beach_and_Ile_de_Tristan,_Douarnenez,_France-LCCN2001698115.jpg',
    },
    {
      src: `${C}/thumb/6/61/472_%C3%8Ele_Tristan.JPG/1280px-472_%C3%8Ele_Tristan.JPG`,
      year: 'v. 1900',
      caption: "Sardiniers devant l'île Tristan, carte postale.",
      credit: 'Anglatet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:472_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/1/14/467_%C3%8Ele_Tristan.JPG/1280px-467_%C3%8Ele_Tristan.JPG`,
      year: 'déb. XXe s.',
      caption: "L'île Tristan vue de Douarnenez, carte postale.",
      credit: 'Joseph-Marie Villard, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:467_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/5/51/Douarnenez_Le_Port_Rhu_et_l%27%C3%AEle_Tristan.jpg`,
      year: 'v. 1920',
      caption: "Le Port-Rhu et l'île Tristan.",
      credit: 'Émile Hamonic, domaine public',
      page: "https://commons.wikimedia.org/wiki/File:Douarnenez_Le_Port_Rhu_et_l'%C3%AEle_Tristan.jpg",
    },
  ],
  photos: [
    {
      src: `${C}/thumb/7/74/441_%C3%8Ele_Tristan.JPG/1280px-441_%C3%8Ele_Tristan.JPG`,
      caption: "À marée basse de fort coefficient, l'île devient presqu'île.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:441_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/3/31/443_%C3%8Ele_Tristan.JPG/1280px-443_%C3%8Ele_Tristan.JPG`,
      caption: 'Les promeneurs traversent le gué découvert par la mer, face à Tréboul.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:443_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/2/20/450_%C3%8Ele_Tristan.JPG/1280px-450_%C3%8Ele_Tristan.JPG`,
      caption: 'Le phare, allumé en 1857 sur le point le plus haut de l\'île.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:450_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/d/d4/Tristan_Island_fort.JPG/1280px-Tristan_Island_fort.JPG`,
      caption: 'Le corps de garde crénelé de 1861-1862, devenu logement du gardien du phare.',
      credit: 'Ipigott, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Tristan_Island_fort.JPG',
    },
    {
      src: `${C}/thumb/c/cf/444_%C3%8Ele_Tristan.JPG/1280px-444_%C3%8Ele_Tristan.JPG`,
      caption: 'La maison de maître de la famille Richepin et son bow-window.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:444_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/3/36/457_%C3%8Ele_Tristan.JPG/1280px-457_%C3%8Ele_Tristan.JPG`,
      caption: 'La chapelle des Aviateurs, où reposent Cora Laparcerie et Jacques Richepin.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:457_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/8/83/460_%C3%8Ele_Tristan.JPG/1280px-460_%C3%8Ele_Tristan.JPG`,
      caption: 'Le jardin exotique et son grand araucaria.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:460_%C3%8Ele_Tristan.JPG',
    },
    {
      src: `${C}/thumb/7/70/882_%C3%8Ele_Tristan.jpg/1280px-882_%C3%8Ele_Tristan.jpg`,
      caption: "Fragments de tuiles, d'amphores et fibules en bronze d'époque romaine trouvés dans l'île.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:882_%C3%8Ele_Tristan.jpg',
    },
  ],
  videos: [
    {
      title: "Île Tristan, avec un ancien gardien",
      caption: "Rencontre avec Gilles Moreau, ancien gardien de l'île, et Pierre Bourgeon, de l'Office français de la biodiversité (Voyages en récits).",
      embed: 'https://www.youtube-nocookie.com/embed/3fV5sjzzpqg',
      page: 'https://www.youtube.com/watch?v=3fV5sjzzpqg',
      poster: 'https://i.ytimg.com/vi/3fV5sjzzpqg/hqdefault.jpg',
    },
  ],
  legends: [
    {
      kind: 'Légende',
      title: "L'île de Tristan et Iseut",
      paragraphs: [
        "Au XIIe siècle, le roman de Tristan et Iseut fait le tour de l'Europe : Tristan, neveu du roi Marc'h de Cornouaille, tombe amoureux d'Iseut, promise à son oncle, et les deux amants doivent fuir la colère du roi.",
        "Le nom de l'île a nourri la rêverie : certains y voient l'un des refuges du héros, ou même l'endroit où reposeraient les deux amants.",
      ],
      truth: "Aucun document ne relie l'île au roman. Les textes la nomment d'abord île de saint Tutuarn, du nom d'un saint évêque, dans la donation de 1118 ; elle ne prend le nom de Tristan qu'au milieu du XIVe siècle. Le Conservatoire du littoral présente le lien avec la légende comme une simple hypothèse.",
      teller: "Tradition littéraire évoquée par le Conservatoire du littoral et l'Office de tourisme",
      source: { label: "Conservatoire du littoral : L'île Tristan, une île en ville (balade)", url: 'https://www.conservatoire-du-littoral.fr/include/viewFile.php?idtf=1655&path=4c%2F1655_530_ETM_BRETAGNE_ILETRISTAN.pdf' },
    },
    {
      kind: 'Tradition',
      title: 'Le trésor de La Fontenelle',
      paragraphs: [
        "On raconte à Douarnenez que La Fontenelle, avant de quitter son île, aurait caché quelque part le butin de ses pillages, pris dans les manoirs du pays et sur les navires anglais.",
        "Ce « trésor de pirate », personne ne l'a jamais retrouvé.",
      ],
      truth: "Le butin du brigand est bien réel : le chanoine Moreau, témoin de l'époque, décrit les rançons et les « dépouilles de grande valeur » rapportées dans l'île. Mais rien n'indique qu'il ait été enterré sur place, et les fortifications du brigand ont été rasées dès 1600.",
      teller: "Tradition locale, reprise par l'Office de tourisme du Pays de Douarnenez",
      source: { label: "Office de tourisme du Pays de Douarnenez : l'île Tristan", url: 'https://douarnenez-tourisme.com/decouvrir/bord-de-mer/ile-tristan/' },
    },
    {
      kind: "Légende",
      title: "Les murs de Keris",
      paragraphs: [
        "Dans Le Foyer breton, Émile Souvestre fait raconter la fin de Keris, la ville d'Ys, par un vieux pêcheur. Un étranger barbu fait tourner la tête des danseurs, vole à la princesse Dahut les clefs d'argent des écluses, puis reprend sa forme de démon pour les ouvrir. La mer engloutit la ville, et le roi Grallon ne se sauve qu'en abandonnant sa fille aux flots.",
        "Dans une note, l'écrivain va plus loin que le conteur : il veut croire que la ville a vraiment existé. Pour preuve, il cite un inventaire de l'époque révolutionnaire qui décrit, sur l'île Tristan, de très vieux pans de murs faits de petits carrés de granit liés au mortier."
      ],
      quote: {
        text: "Nous soutenons que l'existence d'une grande ville entre le cap de la Chèvre et la pointe du Raz est attestée par le plus incontestable des témoignages, les ruines !"
      },
      truth: "Souvestre reconnaît lui-même que sa version « s'éloigne, en plusieurs points importants » de celle d'Albert Le Grand : c'est un conte récrit. Les vestiges de l'île sont réels (objets de l'âge du bronze, monnaies et objets romains, prieuré, fortifications de La Fontenelle), mais rien ne les relie à une ville engloutie. En 1905, Paul Sébillot juge probable qu'une agglomération a disparu sous la mer dans la baie, en s'appuyant sur un dolmen de l'ancien isthme de l'île Tristan qui ne découvre qu'aux grandes marées ; il ajoute qu'on ne sait pas si elle s'appelait Is ou Keris.",
      teller: "Conte d'Émile Souvestre, Le Foyer breton (1844)",
      source: {
        label: "Émile Souvestre, Le Foyer breton, Michel Lévy, 1853, t. I, p. 232-245 et note p. 243-244 (archive.org)",
        url: "https://archive.org/details/lefoyerbretonco02souvgoog"
      }
    },
  ],
  practical: [
    { icon: 'hike', title: 'Traversée à pied', text: "Départ de la cale du Guet, boulevard Camille-Réaud. Le passage à pied n'est autorisé qu'aux jours et heures du calendrier publié par la ville, selon les marées : c'est gratuit et sans réservation. Hors de ces créneaux, l'accès à l'île est interdit, sauf visites guidées. L'île rouvre au public à partir d'avril 2027." },
    { icon: 'users', title: 'Visites guidées', text: "L'office de tourisme propose des visites commentées d'environ 2 heures, à pied à marée basse ou en bateau (20 personnes au plus), payantes et sur réservation au 02 98 92 13 35. Vérifie les dates avant de venir." },
    { icon: 'warn', title: 'Marée et sécurité', text: "La traversée se fait sous ta responsabilité. Surveille la montée de la mer pour ne pas rester bloqué sur l'île : dès qu'il y a de l'eau dans la passe, le courant interdit de traverser. Prévois des chaussures fermées et non glissantes." },
    { icon: 'info', title: 'Sur l\'île', text: "Reste sur les chemins pour protéger la flore. Les chiens sont interdits, il est interdit de fumer, et les bâtons de marche ne sont pas admis. Pique-nique possible sur les quais pendant les portes ouvertes." },
    { icon: 'clock', title: 'Meilleur moment', text: "Au printemps et en été, pour le jardin exotique en fleurs. Depuis la plage du Guet ou le port de Tréboul, l'île se contemple à toute heure, surtout au coucher du soleil." },
  ],
  sources: [
    { label: "Inventaire du patrimoine de Bretagne (POP, Mérimée IA29002316) : ensemble fortifié de l'île Tristan", url: 'https://pop.culture.gouv.fr/notice/merimee/IA29002316' },
    { label: "Inventaire du patrimoine de Bretagne (POP, Mérimée IA00005831) : corps de garde crénelé de l'île Tristan", url: 'https://pop.culture.gouv.fr/notice/merimee/IA00005831' },
    { label: "Conservatoire du littoral : fiche du site de l'île Tristan", url: 'https://www.conservatoire-du-littoral.fr/siteLittoral/271/28-ile-tristan-29_finistere.htm' },
    { label: "Conservatoire du littoral : L'île Tristan, une île en ville (balade, PDF)", url: 'https://www.conservatoire-du-littoral.fr/include/viewFile.php?idtf=1655&path=4c%2F1655_530_ETM_BRETAGNE_ILETRISTAN.pdf' },
    { label: "Ville de Douarnenez : découvrez les multiples visages de l'île Tristan", url: 'https://www.douarnenez.bzh/presentation-de-l-ile-tristan/' },
    { label: "Ville de Douarnenez : visitez l'île Tristan (accès, passages, visites guidées)", url: 'https://www.douarnenez.bzh/actualites/acces-a-l-ile-tristan/' },
    { label: "Ville de Douarnenez : protection de la biodiversité sur l'île Tristan", url: 'https://www.douarnenez.bzh/biodiversite-a-lile-tristan/' },
    { label: "Ville de Douarnenez : la maison de maître de l'île Tristan", url: 'https://www.douarnenez.bzh/maison-de-maitre/' },
    { label: 'Ville de Douarnenez : Cora Laparcerie', url: 'https://www.douarnenez.bzh/cora-laparcerie/' },
    { label: "Ville de Douarnenez : récolte et valorisation des pommes des Plomarc'h et de l'île Tristan", url: 'https://www.douarnenez.bzh/recolte-et-valorisation-des-pommes-des-plomarch-et-de-lile-tristan/' },
    { label: "Office de tourisme du Pays de Douarnenez : l'île Tristan", url: 'https://douarnenez-tourisme.com/decouvrir/bord-de-mer/ile-tristan/' },
    { label: "Infobretagne : Douarnenez (étymologie, prieuré de Saint-Tutuarn, île Tristan)", url: 'https://www.infobretagne.com/douarnenez.htm' },
    { label: 'Infobretagne : La Ligue à Douarnenez, d\'après les mémoires du chanoine Moreau', url: 'https://www.infobretagne.com/douarnenez-ligue.htm' },
    { label: 'Infobretagne : Guy Eder de La Fontenelle', url: 'https://www.infobretagne.com/fontenelle.htm' },
    { label: 'Diocèse de Quimper et Léon : notice de Douarnenez (chapelles détruites)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/DOUARNEN.pdf' },
    { label: "YouTube, Voyages en récits : île Tristan, rencontre avec un ancien gardien et l'OFB", url: 'https://www.youtube.com/watch?v=3fV5sjzzpqg' },
    { label: "A. Bourde de La Rogerie, « Le prieuré de Saint-Tutuarn ou de l'île Tristan » (actes de 1264 et aveu de 1541), Bulletin de la Société archéologique du Finistère, 1905", url: 'https://societe-archeologique.du-finistere.org/bulletin_article/saf1905_0402_0417.html' },
    { label: "L. Chauris et J. Peuziat, « L'île Tristan à Douarnenez, examen pétrographique du bâti », Bulletin de la Société archéologique du Finistère, 2007, p. 115-123 (résumé)", url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_2007.html' },
    { label: "Office public de la langue bretonne : noms de lieux de Douarnenez, étude normative (2005), notice Enez Tristan", url: 'https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=3442&path=55%2F3442_965_Douarnenez-2005.pdf' },
    { label: 'Wikipédia : Île Tristan', url: 'https://fr.wikipedia.org/wiki/%C3%8Ele_Tristan' },
    { label: 'Wikipédia : Pen Duick (Cora V de Jacques Richepin)', url: 'https://fr.wikipedia.org/wiki/Pen_Duick' },
    {
      label: "Émile Souvestre, Le Foyer breton, Michel Lévy, 1853, t. I, p. 232-245 et note p. 243-244 (archive.org)",
      url: "https://archive.org/details/lefoyerbretonco02souvgoog"
    }
  ],
  pois: [
    { name: 'Corps de garde crénelé et batterie', coords: [-4.338148, 48.102573] },
    { name: 'Cale du Guet (départ de la traversée)', coords: [-4.33507, 48.09732] },
  ],
};
