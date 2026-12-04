// Fiche : Pont-l'Abbé, château des Barons du Pont et Musée bigouden
// Sources lues le 4 décembre 2026 : notice Mérimée PA00090298 (POP), infobretagne (Pont-l'Abbé, barons du Pont,
// révolte du papier timbré), Tourisme Bretagne, Destination Pays Bigouden (château, coiffe), Ouest-France et
// Tout commence en Finistère (travaux du Musée bigouden), France 3 Bretagne (Fête des brodeuses), Ina,
// et Wikipédia (Pont-l'Abbé, Coiffe bigoudène, Révolte du papier timbré) comme base de départ.
import { C } from './media.js';

export default {
  id: 'chateau-pont-l-abbe',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: "Pont-l'Abbé, le château des barons au cœur du pays bigouden",
  shortTitle: "Pont-l'Abbé",
  commune: "Pont-l'Abbé · Pays bigouden",
  coords: [-4.222333, 47.866984],
  category: 'Château et musée',
  protections: [{ type: 'mh-inscrit', detail: '1926' }],
  teaser:
    "Un donjon du XIVe siècle incendié par les Bonnets rouges en 1675, une mairie installée dans le château et un musée qui garde les coiffes bigoudènes, des plus petites aux plus hautes. Bienvenue dans la capitale du pays bigouden. Passe la porte du donjon et remonte le temps.",
  hero: {
    src: `${C}/thumb/b/b0/063_Le_ch%C3%A2teau_de_Pont-l%27Abb%C3%A9.JPG/1280px-063_Le_ch%C3%A2teau_de_Pont-l%27Abb%C3%A9.JPG`,
    alt: "Le château des Barons du Pont, à Pont-l'Abbé, avec sa grosse tour",
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XIVe s.', label: 'construction du château par les barons du Pont', short: 'le château' },
    { value: '1675', label: 'le château est pillé et incendié pendant la révolte des Bonnets rouges', short: 'Bonnets rouges' },
    { value: '~35 cm', label: 'hauteur atteinte par la coiffe bigoudène de cérémonie au milieu du XXe siècle', short: 'la coiffe' },
  ],
  funFact: {
    title: 'Le mot « bigouden » désignait la pointe de la coiffe',
    text: "Dans les années 1830, « bigouden » (en breton ar vigoudenn) ne désignait que la petite pointe au sommet de la coiffe. Le mot s'est ensuite étendu à la coiffe entière, puis aux femmes qui la portaient, et enfin à tout le pays.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Pont-l'Abbé, Pont-n-Abad en breton, est née là où un pont franchissait la rivière, au fond de son estuaire. Le nom apparaît dès 1289 sous la forme Pons Abbatis. Capitale du pays bigouden, la ville a été le siège d'une des plus puissantes seigneuries de Cornouaille, celle des barons du Pont.",
        "Leur château, bâti au XIVe siècle au bord de l'étang, garde un grand corps de logis encadré par une grosse tour. Il a été pillé et incendié en 1675 par les paysans révoltés, puis restauré au XVIIIe siècle. Racheté par la ville en 1836, il abrite aujourd'hui la mairie. Il est inscrit monument historique depuis 1926.",
        "Dans le donjon, le Musée bigouden, ouvert au milieu des années 1950, présente les costumes, les broderies et les coiffes du pays. Il est fermé pour d'importants travaux de restauration ; sa réouverture est annoncée pour 2027.",
      ],
    },
    {
      id: 'chateau',
      nav: 'Le château',
      title: 'Le château des Barons du Pont',
      paragraphs: [
        "Au XIIIe siècle, les seigneurs du Pont ont une motte féodale au bord de l'eau. Au XIVe siècle, Hervé, baron du Pont, fait construire un château de pierre : un grand logis rectangulaire avec une grosse tour à chaque extrémité. L'une a gardé sa tourelle d'escalier, l'autre a été rasée. Les barons tiennent la ville, le port et ses pêcheries ; ils perçoivent des droits sur les bateaux qui pêchent et sèchent le poisson jusqu'à l'île Chevalier.",
        "Pendant les guerres de la Ligue, à la fin du XVIe siècle, le château est assiégé et pillé à plusieurs reprises. Puis, en juin 1675, les paysans révoltés le mettent à sac et y mettent le feu : un procès-verbal du 24 juin 1675 décrit les archives dispersées et brûlées. Les lucarnes que tu vois aujourd'hui ont été refaites à la fin du XVIIe siècle, après cet incendie ; le château est ensuite restauré au début du XVIIIe siècle.",
        "À la Révolution, le château sert de prison, puis il est vendu comme bien national et en grande partie démoli vers 1820. La ville le rachète en 1836 pour y loger la gendarmerie et la mairie. Il est inscrit monument historique par arrêté du 2 décembre 1926.",
      ],
    },
    {
      id: 'bonnets-rouges',
      nav: 'Les Bonnets rouges',
      title: '1675, la révolte des Bonnets rouges',
      paragraphs: [
        "En 1675, Louis XIV a besoin d'argent pour sa guerre contre la Hollande. De nouvelles taxes, sur le papier timbré, le tabac et la vaisselle d'étain, font éclater la colère en Bretagne. En Basse-Bretagne, les paysans coiffés de bonnets rouges se soulèvent contre les seigneurs. Le 23 juin 1675, l'insurrection éclate à Combrit, de l'autre côté de la rivière, et le manoir du Cosquer est pillé ; dans la foulée, le château du Pont est mis à sac et incendié.",
        "En juillet 1675, à la chapelle de Tréminou, près de Pont-l'Abbé, les délégués de quatorze paroisses rédigent un « Code paysan » qui réclame la fin de nombreuses corvées et redevances seigneuriales. La répression, menée par le duc de Chaulnes, gouverneur de Bretagne, est terrible : des paysans sont pendus, et plusieurs églises voient leur clocher abattu, pour punir les paroisses révoltées.",
        "À Lambour, sur l'autre rive de la rivière, le clocher de l'église Saint-Jacques est abattu et ne sera jamais reconstruit. Ses ruines restent le témoin le plus visible de la révolte à Pont-l'Abbé.",
      ],
    },
    {
      id: 'coiffe',
      nav: 'La coiffe',
      fold: true,
      title: 'La coiffe qui grandissait',
      paragraphs: [
        "La coiffe bigoudène haute, celle de toutes les cartes postales, est une coiffe de cérémonie, et elle est récente. Vers 1880, la coiffe de cérémonie du pays ne mesure que quelques centimètres ; elle atteint une dizaine de centimètres dans les années 1910, une vingtaine dans les années 1920, puis 33 à 35 centimètres dans les années 1940. Pendant l'entre-deux-guerres, elle gagne près d'un centimètre par an.",
        "Pour tous les jours, les Bigoudènes portaient une coiffe bien plus simple, le vouloutenn, un ruban de velours noir autour du peigne qui cachait le chignon. La haute coiffe de dentelle était réservée aux dimanches, aux pardons et aux noces. Le Musée bigouden en conserve toute la série, de la plus ancienne coiffe bigoudène connue, d'avant 1830, aux grandes coiffes des années 1960.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Une légende qui ne tient pas', text: "On raconte souvent que les Bigoudènes ont élevé leur coiffe pour défier le roi qui avait fait abattre leurs clochers en 1675. C'est faux : la coiffe n'est devenue haute qu'au XXe siècle, plus de deux siècles après la révolte." },
        { title: "L'horloge entendue de Concarneau", text: "En 1590, pendant la Ligue, l'horloge du château est emportée comme butin jusqu'à Concarneau. Un chroniqueur note avec ironie que l'« on ouït à Concarneau sonner l'horloge du Pont, encore qu'elle soit petite »." },
        { title: 'Une tête au sommet de la tour', text: "En 1595, toujours pendant les guerres de la Ligue, une tête fichée sur une pique fut exposée au sommet de la grosse tour du château, pour l'exemple." },
        { title: 'Le premier quai', text: "C'est un baron du Pont, Hervé IV, qui fit construire le premier quai de Pont-l'Abbé. Les barons tiraient une bonne part de leurs revenus des bateaux et des marchandises qui abordaient au port." },
        { title: 'La Fête des brodeuses', text: "Créée en 1954, la Fête des brodeuses se tient chaque année en juillet depuis 1955. On y élit chaque année une « reine des brodeuses », et cercles celtiques et musiciens en costume animent la ville. La 72e édition a eu lieu du 9 au 12 juillet 2026." },
        { title: "La plus bretonne des villes", text: "En 1879, Guy de Maupassant écrit que Pont-l'Abbé est « la ville la plus bretonne de toute cette Bretagne bretonnante qui va de la pointe du Raz au Morbihan »." },
        { title: 'Le berceau du kabig', text: "Sur le pont habité, la maison Le Minor, célèbre pour ses broderies, se présente comme la créatrice du kabig, la veste à capuche des marins et des paysans bretons. En 2026, elle a fêté ses 90 ans avec une exposition hors les murs du Musée bigouden." },
        { title: 'Un musée restauré pour la première fois', text: "Les travaux du Musée bigouden sont les premiers d'une telle ampleur depuis son ouverture, il y a 70 ans : joints à la chaux, traitement de l'humidité, et l'état du donjon impose même de déposer toute la charpente. Plus de 160 donateurs ont participé à la souscription lancée pour le restaurer." },
        { title: 'Les Bigoudènes de granit', text: "En ville, le monument aux Bigoudens, sculpté dans le granit par François Bazin, montre quatre femmes et un enfant en costume, tournés vers la mer où luttent leurs hommes." },
      ],
    },
  ],
  timeline: [
    { year: '1289', text: 'Première mention du nom latin Pons Abbatis.' },
    { year: 'XIVe s.', text: 'Hervé, baron du Pont, fait construire le château.' },
    { year: '1383', text: 'Fondation du couvent des Carmes, le 4 mai.' },
    { year: '1590', text: 'Pendant la Ligue, le château est pillé ; son horloge part à Concarneau.' },
    { year: '1675', text: 'Révolte des Bonnets rouges : le château est pillé et incendié en juin.' },
    { year: 'v. 1820', text: 'Le château, vendu comme bien national, est en grande partie démoli.' },
    { year: '1836', text: 'La ville rachète le château pour y installer la mairie.' },
    { year: '1926', text: 'Inscription du château aux monuments historiques.' },
    { year: '1954', text: 'Première Fête des brodeuses ; le Musée bigouden s\'installe dans le donjon au milieu des années 1950.' },
    { year: '2027', text: 'Réouverture annoncée du Musée bigouden, après travaux.' },
  ],
  archives: [
    {
      src: `${C}/9/98/Ch%C3%A2teau_de_Pont-l%27Abb%C3%A9_1899.jpg`,
      year: '1899',
      caption: "Le château de Pont-l'Abbé à la fin du XIXe siècle.",
      credit: 'Louis Rousselet, domaine public',
      page: "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pont-l'Abb%C3%A9_1899.jpg",
    },
    {
      src: `${C}/thumb/d/d8/Kastell_a_pont-n_abad_-_1921.jpg/1280px-Kastell_a_pont-n_abad_-_1921.jpg`,
      year: '1921',
      caption: "Le château de Pont-l'Abbé photographié par l'agence Rol.",
      credit: 'Agence Rol, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Kastell_a_pont-n_abad_-_1921.jpg',
    },
    {
      src: `${C}/thumb/c/c2/Le_ch%C3%A2teau_et_la_mairie_%C3%A0_Pont-l%27Abb%C3%A9_-_btv1b53152031d.jpg/1280px-Le_ch%C3%A2teau_et_la_mairie_%C3%A0_Pont-l%27Abb%C3%A9_-_btv1b53152031d.jpg`,
      year: '1925',
      caption: 'Le château et la mairie.',
      credit: 'Agence Rol, domaine public (Gallica, BnF)',
      page: "https://commons.wikimedia.org/wiki/File:Le_ch%C3%A2teau_et_la_mairie_%C3%A0_Pont-l'Abb%C3%A9_-_btv1b53152031d.jpg",
    },
    {
      src: `${C}/thumb/7/7d/Pont-l%27Abb%C3%A9_Jeune_bigoud%C3%A8ne_978.0064.235.jpg/1280px-Pont-l%27Abb%C3%A9_Jeune_bigoud%C3%A8ne_978.0064.235.jpg`,
      caption: "Jeune Bigoudène de Pont-l'Abbé, au temps où la coiffe était encore petite.",
      credit: 'Paul Gruyer, domaine public',
      page: "https://commons.wikimedia.org/wiki/File:Pont-l'Abb%C3%A9_Jeune_bigoud%C3%A8ne_978.0064.235.jpg",
    },
  ],
  photos: [
    {
      src: `${C}/thumb/1/1b/Chateau_de_Pont_l%27abb%C3%A9.jpg/1280px-Chateau_de_Pont_l%27abb%C3%A9.jpg`,
      caption: "Le château vu depuis l'autre rive de l'étang.",
      credit: 'Romain Cormier, CC BY-SA 3.0',
      page: "https://commons.wikimedia.org/wiki/File:Chateau_de_Pont_l'abb%C3%A9.jpg",
    },
    {
      src: `${C}/thumb/3/30/046_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_vers_1880.JPG/1280px-046_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_vers_1880.JPG`,
      caption: 'Coiffe bigoudène de cérémonie vers 1880, Musée bigouden.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:046_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_vers_1880.JPG',
    },
    {
      src: `${C}/thumb/d/de/048_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1917%29.JPG/1280px-048_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1917%29.JPG`,
      caption: 'Coiffe de cérémonie vers 1917 : elle commence à grandir.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:048_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_(vers_1917).JPG',
    },
    {
      src: `${C}/thumb/3/33/050_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1940%29.JPG/1280px-050_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1940%29.JPG`,
      caption: 'Coiffe de cérémonie vers 1940.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:050_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_(vers_1940).JPG',
    },
    {
      src: `${C}/thumb/f/f4/052_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1960%29.JPG/1280px-052_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_%28vers_1960%29.JPG`,
      caption: 'Coiffe de cérémonie vers 1960, à son plus haut.',
      credit: 'Moreau.henri, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:052_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_(vers_1960).JPG',
    },
    {
      src: `${C}/thumb/e/ea/065_La_chapelle_de_Lambour.JPG/1280px-065_La_chapelle_de_Lambour.JPG`,
      caption: 'Les ruines de Lambour, dont le clocher a été abattu après la révolte de 1675.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:065_La_chapelle_de_Lambour.JPG',
    },
    {
      src: `${C}/thumb/4/4f/F%C3%AAte_des_Brodeuses_2014_-_Bigoud%C3%A8nes_07.JPG/1280px-F%C3%AAte_des_Brodeuses_2014_-_Bigoud%C3%A8nes_07.JPG`,
      caption: 'Bigoudènes en coiffe à la Fête des brodeuses, en 2014.',
      credit: 'Kergourlay, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:F%C3%AAte_des_Brodeuses_2014_-_Bigoud%C3%A8nes_07.JPG',
    },
  ],
  videos: [
    {
      title: 'Les secrets de la coiffe bigoudène (1977)',
      caption: 'Archive de l\'Ina : comment se monte une coiffe bigoudène.',
      embed: 'https://www.youtube-nocookie.com/embed/hocaWQrbQEw',
      page: 'https://www.youtube.com/watch?v=hocaWQrbQEw',
      poster: 'https://i.ytimg.com/vi/hocaWQrbQEw/hqdefault.jpg',
    },
    {
      title: 'Les brodeurs du pays bigouden',
      caption: 'Archive de l\'Ina sur les brodeurs bigoudens.',
      embed: 'https://www.youtube-nocookie.com/embed/foEaye3MVwc',
      page: 'https://www.youtube.com/watch?v=foEaye3MVwc',
      poster: 'https://i.ytimg.com/vi/foEaye3MVwc/hqdefault.jpg',
    },
    {
      title: "À Pont-l'Abbé, costumes et coiffes bretonnes sont à la fête",
      caption: 'France 3 Bretagne à la Fête des brodeuses.',
      embed: 'https://www.youtube-nocookie.com/embed/_Y42RXfTQWg',
      page: 'https://www.youtube.com/watch?v=_Y42RXfTQWg',
      poster: 'https://i.ytimg.com/vi/_Y42RXfTQWg/hqdefault.jpg',
    },
  ],
  practical: [
    { icon: 'clock', title: 'Musée bigouden', text: "Fermé pour travaux de restauration ; réouverture annoncée pour 2027, sans date précise à ce jour. Vérifie avant de venir (02 98 66 00 40). Le château, qui abrite la mairie, se voit de l'extérieur toute l'année." },
    { icon: 'car', title: 'Accès', text: "Pont-l'Abbé est à une vingtaine de kilomètres au sud-ouest de Quimper. Le château est en centre-ville, au bord de l'étang, à deux pas du pont habité." },
    { icon: 'hike', title: 'Balade', text: "Suis le chemin de halage le long de la rivière de Pont-l'Abbé, puis le GR34 vers Loctudy. Sur l'autre rive, les ruines de Lambour sont en accès libre." },
    { icon: 'users', title: 'Marché et fêtes', text: "Le jeudi, grand marché en centre-ville. En juillet, la Fête des brodeuses remplit la ville de costumes et de musique." },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      "kind": "Légende",
      "title": "Les Sonerien Du, les sonneurs noirs",
      "paragraphs": [
        "Ils étaient deux sonneurs de Lambour, pauvres, si pauvres que leur costume n'avait aucune broderie : on les appelait les Sonerien Du, les « sonneurs noirs ». Ils animaient noces et fêtes sans demander d'autre salaire qu'à boire et à manger, et on disait que leurs noces duraient trois jours et trois nuits.",
        "Une nuit de 1786, après un vol dans une ferme de Plomeur, les gendarmes arrêtent deux brigands. Sur la route, ils trouvent les deux sonneurs ivres, endormis dans un fossé. Les vrais voleurs leur sont substitués, et ce sont les musiciens qui sont pendus à Pont-l'Abbé, sur la place du Marhallac'h. Plus tard, on disait que toucher leurs corps protégeait de la peste, et les Bigoudènes allaient jeter leurs assiettes cassées près de leur tombe, pour porter bonheur.",
      ],
      "truth": "Deux hommes de Lambour ont bien été pendus en 1786 : Pierre Canevet, qui était sonneur, et Julien Laonet, journalier. Mais ils avaient réellement participé au vol, avec sept complices, tous condamnés à mort. L'histoire de l'erreur judiciaire a été popularisée par Gabriel Puig de Ritalongi. Le groupe de fest-noz Sonerien Du, créé en 1971, leur doit son nom.",
      "teller": "Récit publié par Gabriel Puig de Ritalongi, « Les Bigoudens de Pont-l'Abbé », 1894",
      "source": {
        "label": "Steven Lecornu, Le Télégramme, cité par Wikipédia : Pont-l'Abbé, « Les Sonerien Du »",
        "url": "https://fr.wikipedia.org/wiki/Pont-l%27Abb%C3%A9"
      }
    },
  ],
  sources: [
    { label: "POP, base Mérimée : Hôtel de ville, dit aussi le Vieux Château, ou château des Barons du Pont (PA00090298)", url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090298' },
    { label: "Infobretagne : Pont-l'Abbé, histoire et patrimoine", url: 'https://www.infobretagne.com/pont-labbe.htm' },
    { label: "Infobretagne : les seigneurs et barons du Pont", url: 'https://www.infobretagne.com/pont-labbe-seigneurs-barons.htm' },
    { label: 'Infobretagne : la révolte du papier timbré', url: 'https://www.infobretagne.com/revolte-papier-timbre.htm' },
    { label: "Tourisme Bretagne : Pont-l'Abbé", url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/quimper-cornouaille/pont-labbe/' },
    { label: 'Tourisme Bretagne : Festival des brodeuses', url: 'https://www.tourismebretagne.com/preparer-mon-sejour/agenda/festival-des-brodeuses-pont-labbe-fr-6176040/' },
    { label: 'Destination Pays Bigouden : château des Barons du Pont', url: 'https://www.destination-paysbigouden.com/en/things-to-see-and-do/visits/chateau-des-barons-du-pont-pont-labbe-en-5426034/' },
    { label: 'Destination Pays Bigouden : Musée bigouden fermé pour travaux', url: 'https://www.destination-paysbigouden.com/en/things-to-see-and-do/visits/musee-bigouden-ferme-pour-travaux-pont-labbe-en-5426339/' },
    { label: 'Destination Pays Bigouden : coiffe et costume', url: 'https://www.destination-paysbigouden.com/en/discover/tradition/headdress-and-costume/' },
    { label: 'Tout commence en Finistère : le Musée bigouden fermé pour travaux', url: 'https://www.toutcommenceenfinistere.com/culture/musee-bigouden-ferme-pour-travaux/' },
    { label: 'Ouest-France : joints à la chaux, humidité traitée, pour la première fois en 70 ans le Musée bigouden est rénové', url: 'https://www.ouest-france.fr/bretagne/pont-labbe-29120/humidite-traitee-joints-a-la-chaux-pour-la-premiere-fois-en-70-ans-le-musee-bigouden-est-renove-d83770c6-71e1-11f0-8a41-8cab56b0e4bf' },
    { label: 'Ouest-France : le Musée bigouden change de visage avant sa réouverture', url: 'https://www.ouest-france.fr/bretagne/pont-labbe-29120/pas-question-de-se-louper-a-pont-labbe-le-musee-bigouden-change-de-visage-avant-sa-reouverture-f483740e-f9c9-11ef-8548-c974a9e992f2' },
    { label: "France 3 Bretagne : à Pont-l'Abbé, costumes et coiffes bretonnes sont à la fête", url: 'https://france3-regions.francetvinfo.fr/bretagne/pont-abbe-costumes-coiffes-bretonnes-sont-fete-1298323.html' },
    { label: "Ville de Pont-l'Abbé : plaquette du circuit du patrimoine", url: 'https://ville-pontlabbe.bzh/wp-content/uploads/2017/05/plaquette-du-circuit.pdf' },
    { label: "Wikipédia : Pont-l'Abbé", url: 'https://fr.wikipedia.org/wiki/Pont-l%27Abb%C3%A9' },
    { label: 'Wikipédia : Coiffe bigoudène', url: 'https://fr.wikipedia.org/wiki/Coiffe_bigoud%C3%A8ne' },
    { label: 'Wikipédia : Révolte du papier timbré', url: 'https://fr.wikipedia.org/wiki/R%C3%A9volte_du_papier_timbr%C3%A9' },
  ],
  pois: [
    { name: 'Ruines de Lambour (église Saint-Jacques)', coords: [-4.218696, 47.868977] },
    { name: 'Chapelle de Tréminou', coords: [-4.254681, 47.862777] },
  ],
};
