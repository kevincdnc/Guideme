// Fiche : l'Île Vierge et la pointe de Saint-Hernot (Crozon), plage fermée au public depuis 2020
// Sources lues le 11 décembre 2026 : Conservatoire du littoral (site du Cap de la Chèvre), DREAL Bretagne
// (liste des sites classés du Finistère), Infobretagne (Crozon : tumulus de Saint-Hernot, enceinte de
// Montourgard), Tourisme Bretagne (Camaret-sur-Mer et Crozon), et Wikipédia (Presqu'île de Crozon, Crozon,
// Morgat, Surtourisme) comme base de départ.
import { C } from './media.js';

export default {
  id: 'ile-vierge-crozon',
  available: true,
  icon: 'beach',
  tags: ['nature', 'plage'],
  title: "L'Île Vierge, le lagon interdit de Crozon",
  shortTitle: 'Île Vierge',
  commune: 'Crozon · Presqu\'île de Crozon',
  coords: [-4.5145, 48.2005],
  category: 'Crique · Pointe · Sentier côtier',
  labels: ['Plage fermée au public'],
  protections: [],
  teaser:
    "Une crique de galets blancs, une eau turquoise digne de la Corse : la plage de l'Île Vierge a été sacrée parmi les plus belles d'Europe. Victime de son succès et de sa falaise qui s'effrite, elle est fermée depuis 2020. Admire-la d'en haut, depuis le sentier côtier de la pointe de Saint-Hernot.",
  hero: {
    src: `${C}/thumb/d/d0/L%27%C3%AEle_Vierge_-_Presqu%27%C3%AEle_de_Crozon.JPG/1280px-L%27%C3%AEle_Vierge_-_Presqu%27%C3%AEle_de_Crozon.JPG`,
    alt: "La crique de l'Île Vierge et son eau turquoise, vue du sentier côtier",
    credit: "MagBres, CC BY-SA 4.0, Wikimedia Commons",
  },
  facts: [
    { value: '2020', label: 'la plage est fermée au public', short: 'fermeture' },
    { value: '7e', label: "plus belle plage d'Europe pour un site de voyage, en 2014", short: 'classement' },
    { value: '15-20 min', label: 'de marche depuis le village de Saint-Hernot', short: 'accès' },
    { value: '80 m', label: 'de falaise au cap de la Chèvre voisin', short: 'cap de la Chèvre' },
  ],
  funFact: {
    title: 'Interdite même par la mer',
    text: "L'interdiction ne vaut pas que pour le sentier : il est aussi interdit d'aborder la plage en bateau ou en kayak, pour dissuader quiconque de venir prendre des risques sous la falaise. Les contrevenants s'exposent à une amende.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "L'Île Vierge, Enez Verc'h en breton, n'est pas une île mais une petite presqu'île rocheuse de la baie de Douarnenez, entre Morgat et le cap de la Chèvre, au bout de la pointe de Saint-Hernot. À son pied, au sud, s'ouvre la grève de Porzh Pesk, qu'on appelle aussi la plage de l'Île Vierge : une crique de galets blancs léchée par une eau translucide, au fond d'une falaise de Grès armoricain.",
        "En 2014, le site de voyage European Best Destinations la classe septième plus belle plage d'Europe. Les photos de son eau turquoise font le tour des réseaux, et la foule descend par un sentier raide et instable.",
        "Résultat : la falaise se dégrade, et depuis le printemps 2020 la plage est interdite au public, par la terre comme par la mer. Le site reste pourtant l'un des plus beaux points de vue de la presqu'île : le sentier côtier le domine, et c'est de là qu'il faut l'admirer.",
      ],
    },
    {
      id: 'fermeture',
      nav: 'Pourquoi fermée',
      title: 'Une plage victime de son succès',
      paragraphs: [
        "La crique n'est accessible que par la falaise, via une sorte de toboggan de terre très escarpé, où les roches risquent de tomber à tout moment. Avec l'afflux de visiteurs, le site s'est dégradé et la falaise est devenue instable.",
        "En 2020, l'accès est interdit pour raisons de sécurité et de préservation du site : une petite clôture barre le sentier à l'approche de la crique, et des panneaux rappellent l'interdiction. Elle s'applique aussi à ceux qui voudraient débarquer par la mer. Elle est souvent citée en exemple de site fermé face au surtourisme, comme la plage de Maya Bay, en Thaïlande, fermée en 2018.",
        "Des visiteurs bravent encore l'interdiction. Ne les imite pas : la falaise peut s'ébouler, le retour en remontant est périlleux, et chaque passage abîme un peu plus le site. Avant de venir, renseigne-toi sur la réglementation en vigueur : elle est affichée sur place.",
      ],
    },
    {
      id: 'sentier',
      nav: 'Le sentier',
      title: 'Admirer la crique depuis le GR34',
      paragraphs: [
        "Pour voir l'Île Vierge, on part à pied du village de Saint-Hernot : un chemin de randonnée y mène en 15 à 20 minutes. Le sentier côtier, le GR34, longe ensuite la pointe et offre de belles vues plongeantes sur la crique, sa presqu'île de grès et l'eau claire.",
        "Le Conservatoire du littoral résume l'étrangeté du lieu : « Du côté de l'Île Vierge, par une fantaisie géographique, la Corse semble soudain border les latitudes bretonnes. » Landes colorées, eaux claires de lagon : un faciès presque méditerranéen, à quelques centaines de mètres d'une côte ouest battue par le vent.",
        "Comme dans toute la baie, la mer a percé le grès : l'Île Vierge possède son tunnel et ses arches naturelles, nées de l'élargissement de grottes par les vagues.",
      ],
    },
    {
      id: 'cap',
      nav: 'Cap de la Chèvre',
      title: 'Le cap de la Chèvre, juste à côté',
      paragraphs: [
        "Au sud, la presqu'île de Crozon se termine par le cap de la Chèvre, avancée massive dans la mer d'Iroise. Ses falaises, de près de 80 mètres, figurent parmi les plus hautes de Bretagne. Le site du cap de la Chèvre est classé depuis 1983, et le Conservatoire du littoral y protège l'un de ses plus grands sites bretons : près de 500 hectares gérés par la communauté de communes.",
        "Toutes les variétés de landes littorales y poussent : bruyères cendrées, callunes, ajoncs. Les craves à bec rouge, reliques des périodes glaciaires, nichent dans les fissures des falaises ; faucons pèlerins et grands corbeaux les fréquentent, et le phoque gris passe régulièrement au large.",
        "Au bout du cap, le sémaphore actuel a été inauguré en 1971, à la place de l'ancien, détruit en 1944 pendant les combats entre Alliés et Allemands. Par temps clair, le regard porte jusqu'aux îles de Sein, de Molène et d'Ouessant.",
      ],
    },
    {
      id: 'saint-hernot',
      nav: 'Saint-Hernot',
      fold: true,
      title: 'Saint-Hernot, village des landes',
      paragraphs: [
        "Le hameau de Saint-Hernot, avec ses maisons du XVIIe siècle, était autrefois un vrai pôle de la commune : en 1874, sa section électorale comptait 2 310 habitants. Il abrite aujourd'hui la Maison des Minéraux, un lieu d'éducation à l'environnement qui présente les roches et les minéraux de Bretagne et de la presqu'île, avec une belle collection de minéraux fluorescents et une partie de la collection réunie par François Le Bail.",
        "Les environs sont riches en vestiges préhistoriques. À 300 mètres au sud du village, un tumulus de 2,50 mètres de haut, fouillé en 1883, contenait trois sépultures, des poteries, une hache en pierre polie et des silex. Entre la pointe de Morgat et celle de Saint-Hernot, Paul du Châtellier décrit en 1873 une enceinte de gros blocs bruts à Montourgard, qu'il juge « probablement unique en France ».",
        "Le hameau a sa chapelle, dédiée à saint Hernot. Elle a la forme d'une croix latine. Son clocher porte la date de 1689, le pignon du transept nord celle de 1694, et le mur du bras nord l'inscription « 1652. Y.D. ». Elle a été agrandie en 1855 et en 1874 avec les pierres des chapelles de la Palue et de Tromel, puis restaurée de 1969 à 1972. On y voit une statue en bois de saint Hernot. Une fontaine de dévotion l'accompagne.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Ni île ni vierge', text: "Malgré son nom, l'Île Vierge, Enez Verc'h, est rattachée à la terre : c'est une petite presqu'île de grès. Et ne la confonds pas avec l'île Vierge de Plouguerneau, dans le Nord-Finistère, célèbre pour son phare." },
        { title: 'Une plage au classement', text: "En 2014, le site European Best Destinations la classe septième plus belle plage d'Europe et quatorzième du monde. Ce coup de projecteur a précipité la ruée… puis la fermeture." },
        { title: 'Les pierres des murets', text: "Au cap de la Chèvre, d'innombrables murets ont été bâtis à la fin du XIXe siècle, lors du partage des anciennes terres communes. Beaucoup contiennent des morceaux de dolmens, de menhirs ou d'alignements brisés à cette occasion." },
        { title: 'Les goélands, auxiliaires de pêche', text: "Avant les sonars, les pêcheurs repéraient les bancs de poissons grâce aux mouettes et aux goélands. En 1905, inquiets de leur raréfaction, patrons et marins alertent le préfet par pétition ; en 1909, un arrêté interdit la chasse des oiseaux marins." },
        { title: 'Le tumulus aux sept dépôts', text: "Au sud de Saint-Norgat, à la pointe de la Chèvre, un tumulus de 25 mètres de diamètre fouillé en 1883 cachait une chambre en pierres sèches couverte d'une table de dolmen, avec sept dépôts d'ossements incinérés posés sur sept dalles." },
        { title: 'La maison du Curé', text: "Près de Montourgard, en 1830, le chevalier de Fréminville décrit une enceinte carrée faite d'un double rang de pierres plantées, que les gens du pays appelaient « la maison du Curé »." },
        { title: 'Ménez Guen, la Montagne Sacrée', text: "Parmi les lieux anciens du cap, le Conservatoire du littoral cite Ménez Guen, qu'il traduit par « la Montagne Sacrée ». On y célébrait, écrit-il, le printemps, le renouveau de la vie et la fertilité." },
        { title: "Les améthystes de Porz Kregwenn", text: "Sur le tour du cap, dans l'anse de Porz Kregwenn (Porz-Creguen), des veines d'améthyste, un quartz violet, parcourent les falaises, d'après le Conservatoire du littoral. Ne les prélève pas : le ramassage des roches est interdit." },
        { title: 'Le pêcheur à casquette', text: "Au nord-est du cap, un rocher appelé Sevellec kozh a la silhouette d'un « pêcheur à casquette ». Il servait de repère aux marins pour la navigation." },
        { title: 'Les macareux sont partis', text: "Le cap de la Chèvre était autrefois un site de nidification pour les macareux, les pingouins torda et les guillemots de Troïl. Ces oiseaux de mer de la famille des alcidés ne font plus que passer au large." },
        { title: 'Des minéraux qui brillent', text: "À Saint-Hernot, la Maison des Minéraux possède, selon le Conservatoire du littoral, la plus grande collection de minéraux fluorescents d'Europe : sous une lampe ultraviolette, ces pierres s'illuminent de couleurs vives." },
      ],
    },
  ],
  timeline: [
    { year: '1689', text: 'Date portée par le clocher de la chapelle Saint-Hernot.' },
    { year: '1873', text: "Paul du Châtellier décrit l'enceinte de Montourgard." },
    { year: '1874', text: 'La section de Saint-Hernot compte 2 310 habitants.' },
    { year: '1874', text: 'Agrandissement de la chapelle Saint-Hernot avec les pierres des chapelles de la Palue et de Tromel.' },
    { year: '1883', text: 'Fouille du tumulus de Saint-Hernot.' },
    { year: '1909', text: 'Arrêté interdisant la chasse des oiseaux marins.' },
    { year: '1971', text: 'Inauguration du sémaphore du cap de la Chèvre.' },
    { year: '1983', text: 'Classement du site du cap de la Chèvre, le 4 juillet.' },
    { year: '2014', text: "La plage est classée septième plus belle d'Europe par un site de voyage." },
    { year: '2020', text: 'La plage est fermée au public.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/4/4e/Crozon,_L%27%C3%AEle_Vierge.JPG/1280px-Crozon,_L%27%C3%AEle_Vierge.JPG`,
      caption: "L'anse de l'Île Vierge vue du sentier",
      credit: "Gilbert Riboulet, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:Crozon,_L%27%C3%AEle_Vierge.JPG',
    },
    {
      src: `${C}/thumb/e/e5/Crozon_L%27%C3%8Ele_Vierge.JPG/1280px-Crozon_L%27%C3%8Ele_Vierge.JPG`,
      caption: "L'eau claire de l'Île Vierge",
      credit: "Gilbert Riboulet, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:Crozon_L%27%C3%8Ele_Vierge.JPG',
    },
    {
      src: `${C}/thumb/3/3d/Ile_vierge,_pointe_de_sainte_Hernot_-_panoramio.jpg/1280px-Ile_vierge,_pointe_de_sainte_Hernot_-_panoramio.jpg`,
      caption: "Panorama de l'Île Vierge et de la pointe de Saint-Hernot",
      credit: "Olivier Latin, CC BY 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:Ile_vierge,_pointe_de_sainte_Hernot_-_panoramio.jpg',
    },
    {
      src: `${C}/thumb/5/5c/Pointe_de_Saint_Hernot-CROZON.jpg/1280px-Pointe_de_Saint_Hernot-CROZON.jpg`,
      caption: "La pointe de Saint-Hernot, entre Morgat et le cap de la Chèvre",
      credit: "Louboutinj, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:Pointe_de_Saint_Hernot-CROZON.jpg',
    },
    {
      src: `${C}/thumb/1/15/Cap_de_la_chevre_Crozon.JPG/1280px-Cap_de_la_chevre_Crozon.JPG`,
      caption: "Vers le cap de la Chèvre, depuis le même belvédère",
      credit: "Gilbert Riboulet, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:Cap_de_la_chevre_Crozon.JPG',
    },
    {
      src: `${C}/thumb/4/44/P_20210531_De_Morgat_au_cap_de_la_Ch%C3%A8vre,_la_Grande_Roche,_la_pointe_de_Saint-Hernot_et_la_pointe_de_Rostudel.jpg/1280px-P_20210531_De_Morgat_au_cap_de_la_Ch%C3%A8vre,_la_Grande_Roche,_la_pointe_de_Saint-Hernot_et_la_pointe_de_Rostudel.jpg`,
      caption: "Le littoral vers le sud, entre Morgat et le cap de la Chèvre",
      credit: "Limfjord69, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:P_20210531_De_Morgat_au_cap_de_la_Ch%C3%A8vre,_la_Grande_Roche,_la_pointe_de_Saint-Hernot_et_la_pointe_de_Rostudel.jpg',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Croyance',
      title: "L'engoulevent qui tétait les chèvres",
      paragraphs: [
        "Dans les landes du cap vit un oiseau étrange : de grands yeux, une bouche démesurée, de petites pattes et de grandes ailes. Le jour, il reste figé sur une branche, le corps bien parallèle à elle pour se fondre dans l'écorce ; la nuit, il chasse papillons et insectes d'un vol silencieux, en lançant son long ronronnement.",
        "On a longtemps prétendu que cet oiseau de nuit venait téter le lait des chèvres. Un comble, au cap de la Chèvre !",
      ],
      truth: "C'est une croyance populaire, sans fondement : l'engoulevent d'Europe chasse la nuit les papillons et les insectes. Il niche au sol dans les landes et les fourrés, où le Conservatoire le compte parmi les oiseaux remarquables du cap.",
      teller: 'Rapportée par le Conservatoire du littoral (site du Cap de la Chèvre)',
      source: { label: 'Conservatoire du littoral : Cap de la Chèvre', url: 'https://www.conservatoire-du-littoral.fr/siteLittoral/114/28-cap-de-la-chevre-29_finistere.htm' },
    },
  ],
  practical: [
    { icon: 'warn', title: 'Plage interdite', text: "Depuis 2020, la descente à la crique et le débarquement par la mer sont interdits : la falaise est instable et le sentier d'accès dangereux. Respecte la clôture et les panneaux, et vérifie sur place la réglementation en vigueur." },
    { icon: 'hike', title: 'Le bon point de vue', text: "Laisse ta voiture à Saint-Hernot et suis le chemin balisé vers la pointe (15 à 20 minutes), puis le GR34. Reste sur le sentier : les landes du cap sont fragiles et le bord des falaises s'effrite." },
    { icon: 'route', title: 'Boucle du cap', text: "Le tour du cap de la Chèvre par le sentier côtier est une grande classique : la pointe de Saint-Hernot, l'anse de Porz-Creguen, la Palue, jusqu'au château de Dinan pour les bons marcheurs." },
    { icon: 'info', title: 'Maison des Minéraux', text: "À Saint-Hernot, la Maison des Minéraux présente roches, minéraux et paysages de la presqu'île, et propose des sorties découverte." },
    { icon: 'warn', title: 'Feu interdit', text: "Landes et pinèdes s'embrasent à la moindre étincelle : n'allume aucun feu. Ne ramasse ni roches ni fossiles." },
  ],
  sources: [
    { label: 'Conservatoire du littoral : Cap de la Chèvre', url: 'https://www.conservatoire-du-littoral.fr/siteLittoral/114/28-cap-de-la-chevre-29_finistere.htm' },
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (cap de la Chèvre, décret du 4 juillet 1983)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'Infobretagne : Crozon (tumulus de Saint-Hernot, enceinte de Montourgard)', url: 'https://www.infobretagne.com/crozon.htm' },
    { label: 'Tourisme Bretagne : Camaret-sur-Mer et Crozon (tour du cap de la Chèvre)', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/brest-terres-oceanes/camaret-sur-mer-et-crozon/' },
    { label: "Wikipédia : Presqu'île de Crozon (l'Île Vierge, Maison des Minéraux)", url: "https://fr.wikipedia.org/wiki/Presqu%27%C3%AEle_de_Crozon" },
    { label: 'Wikipédia : Crozon', url: 'https://fr.wikipedia.org/wiki/Crozon' },
    { label: 'Wikipédia : Morgat (arches et tunnels de la côte)', url: 'https://fr.wikipedia.org/wiki/Morgat' },
    { label: 'Wikipédia : Surtourisme', url: 'https://fr.wikipedia.org/wiki/Surtourisme' },
    { label: "Diocèse de Quimper : notice Crozon, églises et chapelles (chapelle Saint-Hernot, L. Gaonac'h)", url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/CROZON.pdf' },
  ],
  pois: [],
};
