// Fiche : Les Vire-Court (Plomelin, Gouesnach) : méandres encaissés de l'estuaire de l'Odet, Saut de la Pucelle
// Sources lues le 5 décembre 2026 : office de tourisme de Quimper Cornouaille (livret « Circuits Odet » : Rossulien,
// Vire-Court, légende du Saut de la Pucelle ; pages Plomelin et Vedettes de l'Odet) ; Tourisme Bretagne (Vedettes de l'Odet) ;
// infobretagne (Plomelin, d'après H. Pérennès : manoir de Rossulien et Girondins) ; Visorando (balade des Vire-Court) ;
// Wikipédia (Odet, Gouesnach : Cambry 1794, décret de pilotage de 1922, pirates espagnols) comme base de départ.
import { C } from './media.js';

export default {
  id: 'vire-court',
  available: true,
  icon: 'cliff',
  tags: ['nature'],
  title: "Les Vire-Court, là où l'Odet fait des nœuds",
  shortTitle: 'Les Vire-Court',
  commune: 'Plomelin · Glazik',
  coords: [-4.126, 47.931],
  category: 'Site naturel · Estuaire',
  protections: [],
  teaser:
    "Entre Quimper et Bénodet, l'Odet se tord soudain entre de hautes rives boisées : ce sont les Vire-Court. Une jeune fille y aurait sauté d'une rive à l'autre pour échapper à son poursuivant, et des pirates espagnols y auraient fait demi-tour. Monte à bord d'une vedette, ou descends à pied jusqu'à la cale de Rossulien.",
  hero: {
    src: `${C}/thumb/c/c2/526_Vire-Court.jpg/1280px-526_Vire-Court.jpg`,
    alt: "Une vedette de l'Odet dans le passage des Vire-Court, vue depuis la cale de Rossulien",
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '18 km', label: "d'Odet entre Quimper et Bénodet, dont les Vire-Court sont le passage le plus étroit", short: 'estuaire' },
    { value: '300', label: "tonneaux : la taille maximale des navires qui montaient jusqu'à Quimper en 1794", short: 'tonnage' },
    { value: '7', label: 'Girondins cachés à Rossulien avant leur fuite par la rivière en 1793', short: 'Girondins' },
  ],
  funFact: {
    title: 'Les pirates qui ont fait demi-tour',
    text: "On raconte que des pirates espagnols remontaient un jour l'Odet pour piller Quimper. Arrivés aux Vire-Court, ils ne virent plus que des arbres devant eux, crurent que la rivière s'arrêtait là et rebroussèrent chemin, non sans faire de l'eau à une source qu'on appelle depuis la « fontaine des Espagnols ».",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Les Vire-Court sont une succession de méandres courts et serrés de l'estuaire de l'Odet, entre Plomelin, sur la rive droite, et Gouesnach, sur la rive gauche. La rivière, soumise à la marée, y coule au fond d'une gorge aux rives hautes et boisées : on la croirait fermée à chaque virage.",
        "Le nom évoque bien ces virages serrés, où le courant forme des remous et des tourbillons. Pour l'office de tourisme, ce lieu « sauvage, grandiose », « dangereux quand le courant y fait tourbillonner l'écume, majestueux par temps calme », est « connu depuis les Romains pour protéger Quimper, décourager les envahisseurs ».",
        "Deux rochers se font face : le Saut de la Pucelle, marqué de blanc, sur la rive de Plomelin, et la Chaise de l'Évêque, sur l'autre rive. On découvre le site à pied depuis la cale de Rossulien, à Plomelin, mais c'est en bateau qu'il se montre le mieux.",
      ],
    },
    {
      id: 'navigation',
      nav: 'La navigation',
      title: 'Un verrou sur la route de Quimper',
      paragraphs: [
        "Pendant des siècles, Quimper a été ravitaillée par l'Odet. Mais la sinuosité des Vire-Court limite la taille des navires qui remontent jusqu'au port. En 1794, Jacques Cambry note que les bâtiments de 300 tonneaux remontent jusqu'à Quimper, mais que ceux de 500 à 600 tonneaux doivent s'arrêter à l'anse de Lanroz, à deux lieues de Bénodet.",
        "La rivière avait ses pilotes. Un décret du 10 septembre 1922 précise que les pilotes de l'Odet sont chargés du pilotage de la rivière et que, à leur défaut, le pilote de Bénodet peut remonter jusqu'au quai de Quimper.",
        "Aujourd'hui, ce sont surtout des bateaux de promenade qui s'y faufilent. Les Vedettes de l'Odet, qui vantent « la plus jolie rivière de France », remontent l'estuaire depuis Bénodet d'avril à fin septembre, avec des guides nature qui commentent la faune, la flore, les châteaux et les légendes.",
      ],
    },
    {
      id: 'rossulien',
      nav: 'Rossulien',
      title: 'Autour de la cale de Rossulien',
      paragraphs: [
        "La cale de Rossulien, ou Rozulien, est le seul port de Plomelin. On y trouve un ancien moulin à marée, restauré, et un four à sel. Le moulin de Rossulien faisait partie des neuf moulins de la commune recensés par infobretagne.",
        "En face, sur l'autre rive de l'anse, se dresse le château de Kerambleiz, que l'office de tourisme surnomme le « château du loup » : une demeure du XIXe siècle de style gothique, dans son parc. Les rives cachent de nombreux châteaux et manoirs privés, qui se voient surtout depuis l'eau.",
        "Le sentier qui longe la rive droite passe par « l'escalier du marquis » en amont de la cale, puis mène vers le Rocher de la Pucelle. On a trouvé à Rossulien, comme à Keraval et à Kerdour, des tuiles, des meules et des poteries romaines : les rives de l'Odet étaient déjà habitées dans l'Antiquité.",
      ],
    },
    {
      id: 'girondins',
      nav: 'Les Girondins',
      title: 'La fuite des Girondins',
      fold: true,
      paragraphs: [
        "Au début de la Révolution, le manoir de Rossulien, au bord de l'Odet, était habité par François Souchet de la Brémaudière, qui commandait un bataillon de fédérés du Finistère. En 1793, après la chute des Girondins à Paris, il cache dans son manoir sept députés et partisans proscrits : Duchâtel, Cussy, Meillan, Salles, Bourgoing, Bois-Guyon et Girey-Dupré.",
        "Dans la nuit du 21 août 1793, ils embarquent sur le sloop La Diligente, patron Seanvic, de Concarneau, et descendent l'Odet vers la mer pour gagner Bordeaux. François-Jérôme Le Déan, maire de Quimper en 1792, qui avait grandi au manoir de Penanros, à Plomelin, les aida dans leur fuite et dut lui-même se cacher.",
        "La fuite ne les sauva pas tous : l'office de tourisme rappelle que plusieurs de ces Girondins furent quand même guillotinés.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'La rivière qui s\'arrête', text: "Vu du bateau, chaque virage semble fermé par un mur d'arbres. C'est ce qui aurait trompé les pirates espagnols de la légende : persuadés que l'Odet s'arrêtait là, ils firent demi-tour. La « pointe des Espagnols » garde leur souvenir." },
        { title: 'Le rocher marqué de blanc', text: "Le Saut de la Pucelle se reconnaît depuis l'eau à la grande tache blanche qui le marque. On l'appelle aussi le « Saut du galant » ou le « Rocher du saut prodigieux »." },
        { title: 'Un nom breton', text: "L'office de tourisme donne au rocher le nom breton de Roc'h lamm ar gast. Roc'h veut dire « rocher » et lamm « saut » (traduit du breton par GuideMe) : c'est bien le rocher du saut de la légende." },
        { title: 'Le château du loup', text: "Kerambleiz, le château néogothique qui fait face à la cale de Rossulien, est surnommé le « château du loup » par l'office de tourisme. On le voit depuis le sentier de la rive et depuis le bateau." },
        { title: 'Une seule maison au bord de l\'eau', text: "Sur la rive de Plomelin, la maison de Ti Nod, près de la pointe de Kerambleiz, est la seule bâtie directement au bord de l'Odet." },
        { title: 'Les Sévigné à Plomelin', text: "Au début du XVIIe siècle, Guy de Keraldanet était seigneur de Rossulien et de Lestrémeur. Sa femme, Marguerite de Coëtnempren, épousa ensuite Charles de Sévigné, seigneur des Rochers : Lestrémeur, dont on peut voir le beau colombier, passa ainsi un temps dans la famille de la célèbre marquise." },
        { title: 'Le pilote de 1922', text: "Le décret de 1922 sur le pilotage prévoit même l'inverse : faute de pilote à Bénodet, les pilotes de l'Odet pouvaient conduire les navires sortants jusqu'à Concarneau ou aux Glénan." },
        { title: 'Des Romains au bord de l\'eau', text: "Un peu plus bas sur la rive de Plomelin, au Pérennou, l'abbé du Marc'hallac'h découvre en 1833 les ruines de bains romains de 17 mètres de long, au bord de l'Odet, et d'une villa d'environ 40 mètres. Il y recueille des enduits peints, des placages de marbre et des monnaies d'Auguste, de Tibère et de Claude." },
      ],
    },
  ],
  timeline: [
    { year: 'Antiquité', text: "Bains et villa gallo-romains au Pérennou, un peu en aval ; tuiles et poteries romaines à Rossulien." },
    { year: 'XVIIe s.', text: 'Guy de Keraldanet est seigneur de Rossulien et de Lestrémeur.' },
    { year: '1793', text: "Nuit du 21 août : sept Girondins cachés à Rossulien s'enfuient par l'Odet sur le sloop La Diligente." },
    { year: '1794', text: 'Jacques Cambry : les navires de 300 tonneaux remontent jusqu\'à Quimper, les plus gros s\'arrêtent à l\'anse de Lanroz.' },
    { year: 'XIXe s.', text: 'Construction du château néogothique de Kerambleiz, face à la cale de Rossulien.' },
    { year: 'v. 1910', text: 'Joseph-Marie Villard photographie le Vire-Court de Pors-Meillou pour ses cartes postales.' },
    { year: '1922', text: "Décret du 10 septembre réglant le pilotage sur l'Odet." },
  ],
  archives: [
    {
      src: `${C}/thumb/9/91/Gouesnach_Odet_Vire-court_Pors-Meillou.jpg/1280px-Gouesnach_Odet_Vire-court_Pors-Meillou.jpg`,
      year: 'v. 1910',
      caption: "Le Vire-Court de Pors-Meillou, rive de Gouesnach, sur une carte postale",
      credit: 'Joseph-Marie Villard, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Gouesnach_Odet_Vire-court_Pors-Meillou.jpg',
    },
    {
      src: `${C}/thumb/b/bf/Odet_Gouesnach_Rochers_de_Sainte-Barbe.jpg/1280px-Odet_Gouesnach_Rochers_de_Sainte-Barbe.jpg`,
      year: 'v. 1925',
      caption: "Les rochers de Sainte-Barbe, sur les rives de l'Odet",
      credit: 'Léon et Lévy, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Odet_Gouesnach_Rochers_de_Sainte-Barbe.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/9/92/521_Plomelin_Rossulien.jpg/1280px-521_Plomelin_Rossulien.jpg`,
      caption: "L'Odet vers l'aval et les Vire-Court, depuis l'anse de Kerambleiz",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:521_Plomelin_Rossulien.jpg',
    },
    {
      src: `${C}/thumb/c/c0/525_Plomelin_Cale_de_Rozulien.jpg/1280px-525_Plomelin_Cale_de_Rozulien.jpg`,
      caption: 'La cale de Rossulien, le seul port de Plomelin',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:525_Plomelin_Cale_de_Rozulien.jpg',
    },
    {
      src: `${C}/thumb/c/ce/527_Rossulien.jpg/1280px-527_Rossulien.jpg`,
      caption: 'Le moulin de Rossulien',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:527_Rossulien.jpg',
    },
    {
      src: `${C}/thumb/c/cc/Plomelin-101-Moulin_de_Rossulien.jpg/1280px-Plomelin-101-Moulin_de_Rossulien.jpg`,
      caption: "Le canal d'amenée du moulin de Rossulien",
      credit: "Veac'h-vad, CC BY 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:Plomelin-101-Moulin_de_Rossulien.jpg',
    },
    {
      src: `${C}/thumb/7/73/Plomelin_025_Ch%C3%A2teau_de_Kerambleiz_1.jpg/1280px-Plomelin_025_Ch%C3%A2teau_de_Kerambleiz_1.jpg`,
      caption: 'Le château de Kerambleiz, le « château du loup »',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Plomelin_025_Ch%C3%A2teau_de_Kerambleiz_1.jpg',
    },
    {
      src: `${C}/thumb/5/53/520_Plomelin_Escalier_du_marquis.jpg/1280px-520_Plomelin_Escalier_du_marquis.jpg`,
      caption: "« L'escalier du marquis », sur le sentier de la rive droite",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:520_Plomelin_Escalier_du_marquis.jpg',
    },
    {
      src: `${C}/thumb/0/04/Rivi%C3%A8re_de_l%27odet.jpg/1280px-Rivi%C3%A8re_de_l%27odet.jpg`,
      caption: "L'Odet à Plomelin",
      credit: 'Romain Cormier, CC BY-SA 3.0',
      page: "https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_de_l'odet.jpg",
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Légende',
      title: 'Le saut de la Pucelle',
      paragraphs: [
        "Une jeune fille, poursuivie par un galant trop pressant, préféra se jeter dans l'Odet plutôt que de perdre son honneur. Mais une main surnaturelle, peut-être celle de sainte Barbe, dont la chapelle est toute proche, ou celle d'un ange, lui fit franchir la rivière : elle se retrouva saine et sauve sur la rive opposée.",
        "Le galant sauta à l'eau lui aussi. Selon les uns, le bain froid calma ses ardeurs et il retourna à ses occupations. Selon les autres, il fut englouti dans le tourbillon, et c'est son ombre qui rôde la nuit sur la rivière.",
      ],
      truth: "Le rocher du saut existe bien : c'est le grand rocher marqué de blanc que l'on voit dans les Vire-Court, appelé aussi « Saut du galant » ou « Rocher du saut prodigieux ». Les tourbillons de la légende sont réels, eux aussi : ce sont ceux que le courant forme dans les méandres.",
      teller: "Légende de Plomelin, racontée par l'office de tourisme de Quimper Cornouaille",
      source: { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet », p. 11", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    },
    {
      kind: 'Croyance',
      title: 'Yannig, le passeur des noyés',
      paragraphs: [
        "L'ombre du galant englouti serait devenue l'intersigne des naufrages et des noyades sur l'Odet. Quand elle approche, on entend un « floc-floc » et le grincement saccadé de rames invisibles.",
        "C'est Yannig qui fait le passeur pour les âmes des trépassés. Malheur à celles qui n'ont pas de quoi payer : il refuse de les prendre, malgré les gémissements et les supplications.",
      ],
      truth: "En Bretagne, l'intersigne est un signe qui annonce une mort. La rivière a bien fait des victimes : le 8 février 1902, le canot Adèle, qui allait de Quimper à Bénodet, chavira sous une rafale et son pilote disparut.",
      teller: "Croyance de l'estuaire de l'Odet, rapportée par l'office de tourisme de Quimper Cornouaille",
      source: { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet », p. 11", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Depuis Quimper, prends la D20, la « route des Châteaux », vers Plomelin, puis descends jusqu'à la cale de Rossulien, où l'on peut se garer. Le site se découvre ensuite à pied le long de la rive." },
    { icon: 'hike', title: 'À pied', text: "Depuis la cale, le sentier longe la rive droite : moulin de Rossulien, vue sur Kerambleiz, puis le Rocher de la Pucelle, qui domine les Vire-Court. La commune propose aussi trois circuits balisés, dont « Au gré des marées » et « Entre deux moulins »." },
    { icon: 'warn', title: 'Prudence', text: "Le rocher du Saut de la Pucelle se rejoint par une petite sente non sécurisée, au-dessus de la rivière : tiens bien les enfants. Ne te baigne pas dans les Vire-Court, où le courant forme des tourbillons." },
    { icon: 'port', title: 'En bateau', text: "Les Vedettes de l'Odet proposent la croisière commentée sur la rivière au départ du vieux port de Bénodet (2, avenue de l'Odet), d'avril à fin septembre. Réservation conseillée : 02 98 57 00 58 ou aux offices de tourisme de Quimper et de Locronan. Vérifie horaires et marées avant de venir." },
    { icon: 'pin', title: 'Plus haut sur l\'Odet', text: "En amont de Quimper, la même rivière n'est encore qu'un torrent : va voir les gorges du Stangala, à Ergué-Gabéric." },
  ],
  sources: [
    { label: "Office de tourisme de Quimper Cornouaille : livret « Circuits Odet » (Rossulien, Vire-Court, légende du Saut de la Pucelle)", url: 'https://www.quimper-tourisme.bzh/wp-content/uploads/soazig-logeat/2026/02/Circuits_Odet.pdf' },
    { label: 'Office de tourisme de Quimper Cornouaille : Plomelin', url: 'https://www.quimper-tourisme.bzh/quimper-et-le-pays-glazik/plomelin-2/' },
    { label: "Office de tourisme de Quimper Cornouaille : Vedettes de l'Odet", url: 'https://www.quimper-tourisme.bzh/loisirs/vedettes-de-lodet/' },
    { label: "Tourisme Bretagne : Vedettes de l'Odet, Bénodet", url: 'https://www.tourismebretagne.com/preparer-mon-sejour/bouger-visiter/toutes-les-activites/vedettes-de-lodet-benodet-fr-2137699/' },
    { label: 'Infobretagne : Plomelin, histoire et patrimoine (manoirs de Rossulien, Lestrémeur et Penanros, d\'après H. Pérennès)', url: 'http://www.infobretagne.com/plomelin.htm' },
    { label: 'Visorando : balade familiale au site des Vire-Court', url: 'https://www.visorando.com/randonnee-balade-familale-au-site-des-vire-court/' },
    { label: 'Wikimedia Commons : photographies de Plomelin et des Vire-Court (Moreau.henri) et cartes postales anciennes', url: 'https://commons.wikimedia.org/wiki/File:526_Vire-Court.jpg' },
    { label: "Wikipédia : Odet (Vire-Court, pirates espagnols, Cambry, pilotage, naufrage de 1902)", url: 'https://fr.wikipedia.org/wiki/Odet' },
    { label: 'Wikipédia : Gouesnach (les Vire-Courts et le tonnage des navires)', url: 'https://fr.wikipedia.org/wiki/Gouesnach' },
  ],
  pois: [],
};
