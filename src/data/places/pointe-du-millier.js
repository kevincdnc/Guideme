// Fiche : Pointe du Millier
import { C } from './media.js';

export default {
  id: 'pointe-du-millier',
  available: true,
  icon: 'cliff',
  tags: ['nature'],
  title: 'Pointe du Millier, phare et moulin',
  shortTitle: 'Pointe du Millier',
  commune: 'Beuzec-Cap-Sizun',
  coords: [-4.465833, 48.098889],
  category: 'Phare · Falaises',
  labels: ['GR34', 'Conservatoire du littoral'],
  protections: [{ type: 'conservatoire' }, { type: 'pci', detail: "légende" }],
  teaser:
    "Un phare-maison de poche, un moulin à eau qui tourne encore et un bateau de pierre de vingt tonnes échoué sur la lande. Un peu plus loin, les falaises de Goulien fourmillent d'oiseaux de mer. Suis le sentier.",
  hero: {
    src: `${C}/thumb/6/61/262_Pointe_du_Millier.jpg/1280px-262_Pointe_du_Millier.jpg`,
    alt: 'La pointe du Millier et sa maison-phare au-dessus de la baie de Douarnenez',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1881', label: 'allumage de la maison-feu', short: 'allumage' },
    { value: '70 m', label: 'hauteur des falaises', short: 'de falaises' },
    { value: '1868', label: 'construction du moulin de Kériolet' },
    { value: '20 t', label: 'le bateau de pierre de saint Conogan' },
  ],
  funFact: { title: 'Un « bateau » de 20 tonnes', text: 'Sur la lande gît le bateau de pierre de saint Conogan, un bloc de granit de 8 mètres. Sa légende est inscrite à l\'Inventaire du patrimoine culturel immatériel.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Sur la côte nord du Cap Sizun, entre le pays de Douarnenez et la pointe du Van, la pointe du Millier marque avec le cap de la Chèvre, en face, l'entrée de la baie de Douarnenez. Ses falaises atteignent soixante-dix mètres. C'est un site aride, battu par le vent, d'où la vue embrasse toute la baie.",
        "On y arrive par le GR34, qui suit le bord de mer puis plonge dans un vallon boisé de châtaigniers et de robiniers. À marée basse, une petite plage de sable fin apparaît au pied des falaises.",
        "Sur l'éperon rocheux veille aussi le petit phare du Millier, allumé le 15 mars 1881, et dans le vallon voisin, le moulin à eau de Kériolet, restauré en 2008, se visite encore.",
      ],
    },
    {
      id: 'phare',
      nav: 'Le phare',
      title: 'Un phare tout petit, perché très haut',
      paragraphs: [
        "Le phare du Millier, qu'on appelle aussi la « maison-feu », s'allume pour la première fois le 15 mars 1881. Il ne mesure que 8,40 mètres : une tour semi-circulaire à demi encastrée dans la façade d'une maison de granit, coiffée d'ardoises. Mais perché sur son éperon rocheux, son feu brille à 34 mètres au-dessus de la mer et porte à 12 milles.",
        "Pas besoin d'une haute tour, donc : c'est la falaise qui fait le travail. Pendant la Seconde Guerre mondiale, les Allemands le transforment en poste d'observation. Aujourd'hui, le feu est commandé à distance depuis Brest, et la maison accueille des expositions l'été.",
      ],
    },
    {
      id: 'moulin',
      nav: 'Le moulin',
      title: 'Le moulin de Kériolet',
      paragraphs: [
        "Dans le vallon voisin, le moulin à eau de Kériolet date de 1868. Il tournait d'abord avec une petite roue horizontale, dite « pirouette ». En 1878, le meunier la remplace par une grande roue à augets de huit mètres de diamètre, alimentée par une chute d'environ cinq mètres.",
        "Le moulin a moulu jusqu'en 1958. Racheté par le Conservatoire du littoral et restauré en 2008, il est ouvert au public : au rez-de-chaussée, la trémie et les engrenages ; à l'étage, les tamis qui séparent la farine blanche du son. Et l'on peut encore y acheter de la farine.",
      ],
    },
    {
      id: 'conogan',
      nav: 'La légende',
      title: 'La légende du bateau de pierre',
      paragraphs: [
        "Sur la lande, le grand bloc de granit couché passe pour l'embarcation de saint Conogan, venu traverser la Manche pour évangéliser la région. En touchant la côte, le vaisseau de pierre aurait heurté le Garreg-Toull, le « rocher troué » en breton, que l'on voit devant la plage de Porz-Peron, puis rebondi jusqu'en haut de la falaise. Juste à côté, une pierre plus petite passe pour l'annexe du bateau ; d'autres y voient un dauphin ou un requin.",
        "Saint Conogan, aussi appelé Guénégan ou Guénoc, serait un moine venu du pays de Galles. Le seul fait historique avéré est son élection comme deuxième évêque de Quimper, après saint Corentin ; il serait mort en 456. À Beuzec-Cap-Sizun, le lieu-dit Lescogan, une fontaine et une chapelle portent son nom, et le bateau figure sur le blason de la commune.",
        "Les habitants la tiennent « de bouche à oreille, par les anciens », et le folkloriste Paul Sébillot l'a notée au début du XXe siècle. Aujourd'hui, beaucoup cherchent une explication rationnelle : les moines seraient arrivés sur des curraghs, bateaux irlandais en cuir lestés de pierres, ou portant une auge de pierre pour tenir le mât ou garder le feu. Les ethnologues de l'Inventaire du patrimoine culturel immatériel y voient une « légende savante », une nouvelle façon de raconter la même histoire.",
      ],
    },
    {
      id: 'reserve',
      nav: 'Réserve',
      fold: true,
      title: 'Plus à l\'ouest, la réserve des oiseaux de Goulien',
      paragraphs: [
        "En suivant le GR34 vers l'ouest, la côte nord du Cap Sizun mène à Goulien et à la réserve du Cap Sizun. Créée en 1959 et gérée par l'association Bretagne Vivante, c'est l'une des plus anciennes réserves d'oiseaux de France, ouverte au public depuis l'origine.",
        "Au printemps, guillemots de Troïl, fulmars boréaux, cormorans huppés et goélands bruns nichent dans les falaises de granit, aux côtés du faucon pèlerin et du crave à bec rouge. Pour garder la lande ouverte, l'association la fait pâturer par des moutons et la fauche à l'ancienne.",
        "L'accès est libre et gratuit toute l'année. En juillet et août, des bénévoles accueillent les visiteurs au kiosque du parking les dimanches et jours fériés, et l'application gratuite Ecobalade propose deux circuits de découverte.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: 'Beg ar Milier, au Cap depuis mille ans',
          text: "En breton, la pointe s'appelle Beg ar Milier, beg voulant dire « pointe ». Et sa commune, Beuzec-Cap-Sizun, porte la mention du Cap depuis la première moitié du XIe siècle, sous la forme latine Capsidum : en breton, le Cap se dit Ar C'hab, du latin caput, « tête ». Sur la pointe, au sud-ouest du phare, un minuscule vallon encaissé dans la falaise s'appelle Ar San, « le conduit » ou « le ruisseau ».", note: 4, theme: 'langue',
        },
        {
          title: 'Le bateau de pierre de saint Conogan',
          text: "Sur la lande, à environ 500 mètres de la falaise, gît un énorme bloc de granit de huit mètres de long, 2,20 mètres de haut et trois de large, posé sur une pierre en travers. Il pèse une vingtaine de tonnes. La légende en a fait le vaisseau de pierre de saint Conogan. Pour l'archéologue Pierre-Roland Giot, ce serait plutôt un menhir couché… qui n'aurait jamais été dressé. Aucun panneau ne l'indique : il faut le chercher. Sa légende est inscrite à l'Inventaire du patrimoine culturel immatériel en France.", note: 3, theme: 'patrimoine',
        },
        {
          title: 'Sorti des broussailles',
          text: "Après l'achat du site par le Conservatoire du littoral, à partir de 1984, le bateau de pierre, envahi par la végétation, a été dégagé dans les années 1990. Il fait depuis partie d'un circuit de randonnée, « le sentier des Korrigans », avec le moulin et le phare.", note: 5, theme: 'patrimoine',
        },
        {
          title: 'Des meules venues d\'ailleurs',
          text: "Les meules du moulin de Kériolet ne sont pas d'origine : elles ont été récupérées au moulin de Lochrist.", note: 5, theme: 'patrimoine',
        },
        {
          title: 'Un bois abattu pour rendre la lande',
          text: "En octobre 2020, un bois de cyprès vieillissants a été abattu au-dessus du vallon de Kériolet. Les arbres menaçaient les promeneurs et avaient obligé à dévier le GR34 en 2018. La coupe doit permettre aux landes sèches atlantiques, un milieu d'intérêt européen, de reprendre leur place.", note: 3, theme: 'patrimoine',
        },
        {
          title: "Une fougère tropicale",
          text: "À la limite des hautes mers, dans les fissures de la falaise, pousse la doradille marine, une fougère à l'écologie tropicale. Plus haut, perce-pierre et cochléaire résistent aux embruns grâce à leurs tissus épais.", note: 5, theme: 'insolite',
        },
        {
          title: "Phoques et dauphins en face",
          text: "Depuis les pointes du nord du Cap Sizun, on peut observer les mammifères marins de la baie de Douarnenez : phoque gris, dauphin commun, grand dauphin, dauphin de Risso, marsouin ou globicéphale.", note: 3, theme: 'insolite',
        },
        {
          title: "63 hectares protégés",
          text: "Le Conservatoire du littoral protège 63,59 hectares à la pointe du Millier. Les pointes du nord du Cap Sizun ont servi de refuges aux hommes à l'âge du fer.", note: 3, theme: 'patrimoine',
        },
        { title: "Un phare réclamé par les pêcheurs", text: "Dans les années 1870, les pêcheurs de Douarnenez n'avaient aucun moyen d'éviter, de nuit, les écueils du Bouc et de la Basse Vieille en rentrant au port. Ils voulaient un feu sur le cap de la Chèvre ; la commission nautique réunie en 1876 préfère la côte sud de la baie, et choisit la pointe du Millier plutôt que celle de Luguenez.", note: 6, theme: 'patrimoine' },
        { title: "Dessiné par un ingénieur de 27 ans", text: "Le plan de la maison-phare est confié au Breton Louis Harel de la Noë, jeune ingénieur des Ponts et Chaussées de 27 ans. Il servira plus tard pour un bâtiment jumeau, à Beg Léguer près de Lannion.", note: 6, theme: 'personnages' },
        { title: "Une lanterne XXL", text: "La lanterne n'est vitrée que sur la moitié de son tour, mais elle mesure 4 mètres de diamètre au lieu de 1,80 mètre habituellement. Le but : effacer au mieux les zones d'indécision entre les secteurs de couleur.", note: 7, theme: 'patrimoine' },
        { title: "Six familles de gardiens", text: "De 1880 à 1993, six familles de gardiens se succèdent au Millier. On doit aux Malgorn, en poste de 1945 à 1968, l'étage du logis : à l'été 1950, les combles deviennent habitables, éclairés par deux nouvelles lucarnes. Le phare est électrifié en 1965 et automatisé en 1993.", note: 7, theme: 'personnages', une: true },
        { title: "Bag Sant Konogan", text: "En breton, le bateau de pierre s'appelle Bag Sant Konogan, « la barque de saint Conogan ». L'Office public de la langue bretonne le décrit comme une pierre couchée qui a l'aspect d'une coque de bateau : pour les spécialistes, un menhir abandonné.", note: 3, theme: 'langue' },
        { title: "Toute une flotte de bateaux de pierre", text: "Le bateau de Conogan n'est pas le seul. En 1893, Lucien Boulain rappelle qu'on disait les apôtres bretons venus en naviguant dans des auges de pierre. À Landévennec, saint Guénolé aurait traversé les mers sur une énorme pierre. Dans l'église Saint-Houardon de Landerneau, un grand tableau de Yan' Dargent (1859) montre saint Houardon agenouillé dans une auge de pierre que deux anges aux ailes déployées guident sur les flots. Et « à Loscogan, près du fanal le Millier, on remarque encore la barque de pierre qui y amena saint Cogan ; ne dites pas au moins que cela ne ressemble pas à un canot ! »", note: 7, theme: 'croyances' },
        { title: "Le moulin de la côte", text: "En breton, le moulin de Kériolet se dit Meilh Gerioled : meilh est la forme cornouaillaise de milin, « moulin ». Selon des habitants interrogés par l'Office public de la langue bretonne, il y avait deux moulins à cet endroit, aussi appelé Meilh an Aod, « le moulin de la côte ». Kerioled pourrait venir d'un vieux nom breton, Riuuoret, formé sur uuored, « secours », comme le suggère la forme Keryoret de 1617.", note: 5, theme: 'langue' },
        { title: "95 ares de lande", text: "Pour bâtir le phare, l'État achète 95 ares de lande à la ferme voisine de Kériolet. Le chantier est confié à Eugène Guillerm (ou Guillerme), entrepreneur à Pont-l'Abbé, qui l'accepte le 2 août 1879. La réception définitive des travaux a lieu le 5 avril 1882.", note: 3, theme: 'patrimoine' },
        { title: "Une citerne et une étable", text: "Au pignon ouest, une citerne voûtée de 10 mètres cubes recueillait l'eau. Contre l'autre pignon s'adossait un petit bâtiment qui servait de lieux d'aisance et d'étable. Le garde-corps de la plate-forme du feu porte la date de 1880, et le toit de zinc de la lanterne une girouette à double flèche.", note: 4, theme: 'patrimoine' },
        { title: "Le départ du Moïse", text: "À Pors-Lanvers, petit port de Beuzec à l'est de la pointe, une plaque rappelle le départ du bateau Moïse vers l'Angleterre, dans la nuit du 23 au 24 août 1943.", note: 7, theme: 'guerres' },
        { title: "La fête de la mer", text: "Chaque été, en août, Pors-Lanvers organise la fête de la mer : sorties en mer avec la SNSM, poisson fumé, fabrication de casiers, chants de marins et randonnées sur le GR 34.", note: 3, theme: 'vie-autrefois' },
      ],
    },
  ],
  timeline: [
    { year: '1868', text: 'Construction du moulin de Kériolet.' },
    { year: "1879", text: "Le chantier du phare est adjugé, le 2 août." },
    { year: '1881', text: 'Le phare du Millier s\'allume le 15 mars.' },
    { year: '1939-45', text: 'Le phare sert de poste d\'observation à l\'armée allemande.' },
    { year: '1958', text: 'Le moulin s\'arrête.' },
    { year: "1965", text: "Le phare est électrifié." },
    { year: "1993", text: "Le phare est automatisé." },
    { year: '2008', text: 'Restauration du moulin, ouvert au public.' },
  ],
  archives: [

  ],
  photos: [
    {
      src: `${C}/thumb/d/d2/Maison_phare_de_la_pointe_du_Millier_1.jpg/1280px-Maison_phare_de_la_pointe_du_Millier_1.jpg`,
      caption: 'La maison-phare : la tour du feu est à demi encastrée dans la façade.',
      credit: 'Calcineur, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Maison_phare_de_la_pointe_du_Millier_1.jpg',
    },
    {
      src: `${C}/thumb/e/e1/277_Maison_Feu_du_Millier.jpg/1280px-277_Maison_Feu_du_Millier.jpg`,
      caption: 'La maison-feu du Millier, allumée pour la première fois en 1881.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:277_Maison_Feu_du_Millier.jpg',
    },
    {
      src: `${C}/thumb/a/a4/273_Moulin_de_Keriolet.jpg/1280px-273_Moulin_de_Keriolet.jpg`,
      caption: 'Le moulin à eau de Kériolet, restauré en 2008.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:273_Moulin_de_Keriolet.jpg',
    },
    {
      src: `${C}/thumb/7/7c/270_Moulin_de_Keriolet.jpg/1280px-270_Moulin_de_Keriolet.jpg`,
      caption: 'Les engrenages du moulin de Kériolet.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:270_Moulin_de_Keriolet.jpg',
    },
    {
      src: `${C}/thumb/d/d4/Bag_sant_Konogan_01.jpg/1280px-Bag_sant_Konogan_01.jpg`,
      caption: 'Le bateau de pierre de saint Conogan, couché sur la lande.',
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Bag_sant_Konogan_01.jpg',
    },
    {
      src: `${C}/thumb/3/3b/Barque_de_St_Conogan.JPG/1280px-Barque_de_St_Conogan.JPG`,
      caption: 'La « barque » de saint Conogan : huit mètres de granit, une vingtaine de tonnes.',
      credit: 'Raphodon, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Barque_de_St_Conogan.JPG',
    },
  ],
  videos: [],
  practical: [
    { icon: 'hike', title: 'À pied', text: 'Le GR34 relie le phare, le moulin de Kériolet et le bateau de pierre, sur la lande à 500 m de la falaise.' },
    { icon: 'warn', title: 'Sécurité', text: 'Falaises de 70 m : restez sur le sentier, surtout par vent fort.' },
  ],
  legends: [
    {
      "kind": "Légende",
      "title": "La princesse de Castel-Coz",
      "paragraphs": [
        "Sur la pointe voisine de Beuzec, l'éperon barré de Castel-Coz portait autrefois, dit-on, le château d'une princesse d'une grande beauté. Autour, des demeures somptueuses et des jardins suspendus.",
        "Un roi voisin, jaloux, l'assiège et prend la forteresse. Vaincue, la princesse se jette du haut du promontoire dans la mer. Avant de sauter, elle jette un sort sur son domaine.",
        "Quand le roi entre dans la place, il ne trouve plus qu'« un amas de cabanes sordides ». À la place des jardins, il n'y a plus « que de la fougère et de la mousse »."
      ],
      "truth": "Légende publiée par J. Courcuff dans L'Ouest-Éclair du 11 août 1930. Castel-Coz est un éperon barré, une fortification ancienne, pas un palais.",
      "teller": "J. Courcuff, L'Ouest-Éclair (1930)",
      "source": {
        "label": "Wikipédia : Beuzec-Cap-Sizun",
        "url": "https://fr.wikipedia.org/wiki/Beuzec-Cap-Sizun"
      }
    },
  ],
  sources: [
    { label: "Lucien Boulain : Raz de Sein. Légendes, études et monographie de l'île de Sein (1893), rééd. PyréMonde, 2007" },
    { label: "Wikipédia : Yan' Dargent (liste des œuvres, Saint Houardon, 1859, église Saint-Houardon de Landerneau)", url: "https://fr.wikipedia.org/wiki/Yan%27_Dargent" },
    { label: "Office public de la langue bretonne : les noms de lieux de Beuzec-Cap-Sizun, Beuzeg-ar-C'hab (Beg ar Milier, Ar San)", url: 'https://www.brezhoneg.bzh/include/viewFile.php?idtf=3423&path=18%2F3423_632_Anviou-lec-h-Beuzeg-ar-C-hab.pdf' },
    { label: 'Office de tourisme Cap Sizun : la réserve du Cap Sizun à Goulien', url: 'https://www.capsizuntourisme.fr/en/cap-sizun-pointe-du-raz/our-top-spots/cap-sizun-nature-reserve' },
    { label: 'Wikipédia : Pointe du Millier', url: 'https://fr.wikipedia.org/wiki/Pointe_du_Millier' },
    { label: 'Wikipédia : Beuzec-Cap-Sizun', url: 'https://fr.wikipedia.org/wiki/Beuzec-Cap-Sizun' },
    { label: "Inventaire du patrimoine culturel immatériel en France (PCI Lab) : le bateau de pierre de saint Conogan", url: 'https://www.pci-lab.fr/component/fichesinventaire/fiche/98' },
    { label: 'Wikipédia : Bateau de pierre de saint Conogan', url: 'https://fr.wikipedia.org/wiki/Bateau_de_pierre_de_saint_Conogan' },
    { label: "Conservatoire du littoral : pointe du Millier", url: "https://www.conservatoire-du-littoral.fr/siteLittoral/132/28-pointe-du-millier-29_finistere.htm" },
    { label: "Inventaire du patrimoine (POP) : phare du Millier, dit Tan-ar-Millier", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006112" },
    { label: "Archives du Finistère, exposition Phares et balises : le Millier", url: "https://archives.finistere.fr/histoires-animees/expositions-numeriques/phares-et-balises/le-millier" },
  ],
  pois: [],
};
