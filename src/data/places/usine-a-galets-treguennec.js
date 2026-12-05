// Fiche : Usine à galets de Tréguennec, étang de Trunvel et dunes de la baie d'Audierne
// Sources lues le 4 décembre 2026 : panneau du Conservatoire du littoral et de la CCPBS sur le site
// (photographié en 2023), Conservatoire du littoral (fiche balade « Le marais de Saint-Vio »), DREAL Bretagne
// (diagnostic du site de Trunvel 2011, liste des sites classés du Finistère, avis CSRPN 2025 sur la RNR des
// dunes et paluds bigoudènes), Légifrance (Natura 2000), Infobretagne (naufrages à Plovan), Ouest-France,
// Destination Pays Bigouden, fiche d'inventaire du PCI « la pierre de saint Vio » (Nominis), et Wikipédia (Usine de concassage de galets de Tréguennec) comme base de départ.
// Veille du 5 décembre 2026 : sources en breton traduites (Office public de la langue bretonne, études toponymiques), commune de Tréguennec (site du concasseur).
import { C } from './media.js';

export default {
  id: 'usine-a-galets-treguennec',
  available: true,
  icon: 'beach',
  tags: ['histoire', 'nature', 'plage'],
  title: "L'usine à galets de Tréguennec, quand le Mur de l'Atlantique a mangé la dune",
  shortTitle: 'Usine à galets',
  commune: 'Tréguennec · Pays bigouden',
  coords: [-4.35417, 47.87556],
  category: 'Vestige de la Seconde Guerre mondiale · Site naturel',
  labels: ['Conservatoire du littoral', 'Site Ramsar (2021)'],
  protections: [
    { type: 'site-classe', detail: 'baie d\'Audierne · 1989' },
    { type: 'conservatoire' },
    { type: 'natura2000', detail: 'baie d\'Audierne · ZPS 2004, ZSC 2007' },
    { type: 'ramsar', detail: 'baie d\'Audierne · 2021' },
  ],
  teaser:
    "Au milieu des dunes, de grands silos de béton se dressent comme des totems. Ici, l'occupant a avalé environ un million de tonnes de galets pour bâtir le Mur de l'Atlantique, et la dune ne s'en est jamais remise. Aujourd'hui, les faucons nichent dans les trémies : suis le sentier entre béton, roseaux et océan.",
  hero: {
    src: `${C}/thumb/4/46/122_Tr%C3%A9guennec.jpg/1280px-122_Tr%C3%A9guennec.jpg`,
    alt: "Les silos de béton de l'usine à galets de Tréguennec, dans les dunes de la baie d'Audierne",
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1 million de t', label: 'de galets prélevés sous l\'Occupation, soit 400 000 m³', short: 'galets extraits' },
    { value: '350 à 400', label: 'ouvriers sur le chantier à partir de juin 1942', short: 'ouvriers' },
    { value: '11,9 km', label: 'de voie ferrée jusqu\'à Pont-l\'Abbé', short: 'voie ferrée' },
  ],
  funFact: {
    title: 'Des faucons dans le béton',
    text: "Le faucon crécerelle niche dans les trémies de ciment du concasseur. Le Conservatoire du littoral, qui protège le site, le signale à ses visiteurs.",
  },
  records: [
    {
      medal: 'or',
      scope: 'France',
      title: "Trunvel, la station qui a révélé la migration du phragmite aquatique",
      text: 'Première station de France à mettre en évidence la migration littorale de ce passereau menacé.',
      more: "Depuis 1986, la station de baguage de l'étang de Trunvel, tenue par Bretagne Vivante, suit la migration des petits oiseaux des roselières. Elle est la première en France à avoir mis en évidence la migration post-nuptiale, le long du littoral, du phragmite aquatique, un passereau menacé à l'échelle mondiale. Entre 1986 et 2010, on y a capturé 1 919 phragmites aquatiques, soit 35 % de tous ceux capturés en France sur la période. Avec environ 10 000 oiseaux bagués par an, c'est l'une des plus importantes stations de baguage du pays.",
    },
  ],
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Au lieu-dit Prat ar C'hastel, à Tréguennec, des blocs de béton gris surgissent des dunes de la baie d'Audierne : un mur de déchargement long d'environ 150 mètres, des silos, des trémies, des bunkers. C'est l'ancienne usine de concassage de galets construite par l'occupant allemand pour fournir le gravier du Mur de l'Atlantique.",
        "Sa matière première, c'était l'Ero Vili, « le cordon de galets » en breton, une immense levée de galets de 12 kilomètres entre la pointe de la Torche et Penhors, haute par endroits de 8 mètres et large de 40 à 80 mètres. En deux ans, environ 400 000 m³ de galets, près d'un million de tonnes, en ont été arrachés. Le cordon, qui protégeait les terres basses de la mer, en est sorti durablement affaibli.",
        "Aujourd'hui, l'usine se trouve au cœur d'un vaste espace naturel protégé : dunes, prairies humides et étangs, dont celui de Trunvel, un haut lieu de l'ornithologie. Le site appartient en grande partie au Conservatoire du littoral, il est classé depuis 1989, intégré au réseau Natura 2000 et reconnu zone humide d'importance internationale (Ramsar) depuis 2021.",
      ],
    },
    {
      id: 'chantier',
      nav: 'Le chantier',
      title: 'Un chantier Todt dans les dunes',
      paragraphs: [
        "Fin 1941, l'occupant installe à Prat ar C'hastel un grand chantier d'exploitation des galets, relié par une voie ferrée à Pont-l'Abbé. L'embranchement à voie normale, mis en chantier en août 1941, file sur près de 12 kilomètres jusqu'au plateau de Pen Enez, près de Pont-l'Abbé. À partir de juin 1942, 350 à 400 ouvriers travaillent sur le site, encadré par l'organisation Todt, chargée des grands chantiers militaires allemands.",
        "Le travail suit une chaîne bien rodée. Sur la plage, un bulldozer pousse les galets vers une pelle mécanique, qui remplit des wagonnets. Une petite locomotive les hisse par une longue rampe de sable jusqu'au sommet du quai de déchargement, haut de 8 mètres. Les galets sont basculés dans des tamis : les petits tombent directement dans les wagons qui attendent au pied du mur, les gros sont concassés puis stockés dans les silos.",
        "Quatre à six trains par jour partent vers Pont-l'Abbé puis la gare de Quimper, d'où le gravier est réparti vers les chantiers bretons du Mur de l'Atlantique. Le 4 août 1944, les Allemands abandonnent le chantier.",
      ],
    },
    {
      id: 'apres-guerre',
      nav: "Après-guerre",
      title: "Après la guerre : rebâtir Brest, puis la brèche",
      paragraphs: [
        "À la Libération, l'occupant laisse sur place des montagnes de galets : en février 1946, on en mesure encore plus de 90 000 m³. Les carrières du Finistère ne suffisent pas aux besoins de la reconstruction. En mai 1946, l'État confie le concassage du stock à une entreprise française, qui doit produire 150 tonnes de gravillons par jour, surtout pour rebâtir le port et la ville de Brest. Le gravier sert aussi au ballast de la ligne Pont-l'Abbé–Saint-Guénolé.",
        "À l'été 1947, faut-il reprendre l'extraction sur le cordon ? Le site est rentable et donne du travail, mais le service maritime répond non : « l'extraction massive a eu pour effet d'affaiblir dangereusement la dune littorale », et tout nouveau prélèvement risquerait « d'entraîner la submersion par la mer des basses terres ». Le stock épuisé, le site ferme officiellement le 21 février 1948, et le matériel est vendu aux enchères en 1949.",
        "Les prélèvements continuent pourtant, menés par des entrepreneurs. En février 1966, l'Ero Vili cède : la mer envahit les terres cultivées et la palue. Les prélèvements sont interdits sur tout le littoral en 1968, mais l'érosion, elle, continue : selon le Conservatoire du littoral, la dune a reculé d'une centaine de mètres depuis 1940 et le cordon a perdu l'essentiel de sa masse.",
      ],
    },
    {
      id: 'trunvel',
      nav: 'Trunvel',
      title: "L'étang de Trunvel et les oiseaux de la baie",
      paragraphs: [
        "Derrière le cordon de galets, les petits ruisseaux côtiers ne trouvent plus la mer : ils forment des étangs et des marais, les paluds. Trunvel, à cheval sur Tréogat et Tréguennec, et Kergalan, plus au nord, sont les deux plus grands étangs naturels du Finistère. Leurs roselières accueillent la panure à moustaches, la gorgebleue à miroir, le busard des roseaux, et parfois le butor étoilé ou le héron pourpré.",
        "Au sud de Trunvel, une station de baguage fonctionne chaque été depuis 1986. Les ornithologues y attrapent dans des filets fins les fauvettes des roselières, les baguent et les relâchent. C'est grâce à elle qu'on a compris que le phragmite aquatique, un passereau menacé, longe la côte atlantique en migrant vers l'Afrique.",
        "Plus au sud, autour de l'étang de Saint-Vio, la Maison de la baie d'Audierne présente les richesses du site. Dans les dunes, cherche l'immortelle des sables, à l'odeur de curry, et le panicaut des dunes ; dans les prés, l'orchis des marais. L'été, le guêpier d'Europe, aux couleurs éclatantes, niche dans le secteur.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Des obus dans le gravier', text: "En 1946, l'entreprise qui reprend le concassage trouve des obus de 77 non éclatés dans les tas de galets laissés par les Allemands. Deux démineurs, détecteurs en main, surveillent désormais la pelle mécanique." },
        { title: 'Le cordon pillé malgré l\'interdiction', text: "En 1956, la carrière communale voisine reprend du service : son exploitant n'a le droit de concasser qu'un reste de 8 000 m³ et de ramasser quelques galets à l'arrière de la dune. Malgré les interdictions répétées de l'administration, les ouvriers s'attaquent directement au cordon et en prélèvent environ 4 000 m³." },
        { title: '« C\'est la mer qui gagnera »', text: "Quand l'Ero Vili cède en février 1966, par une marée pourtant modeste, un journaliste écrit : « il ne fait aucun doute que la mer va reconstruire ce qu'elle a démoli. Dans combien de temps ? […] Mais de toute façon c'est la mer qui gagnera. » Aujourd'hui, le cordon de galets a pratiquement disparu." },
        { title: 'Le train qui déraille', text: "Faute d'entretien, la voie ferrée se dégrade vite après la guerre : l'herbe pousse entre les rails. Le 28 février 1947, un train de gravier déraille à un kilomètre de Pen Enez ; le 6 mars, c'est la locomotive du chantier qui sort des rails." },
        { title: 'Les blockhaus partis à la mer', text: "Sur la plage, des blockhaus construits en haut de la dune gisent aujourd'hui sur le sable, basculés et couverts de moules. Ils montrent de combien le rivage a reculé depuis la guerre." },
        { title: 'Comme une piste d\'atterrissage', text: "Vu du ciel, le long mur de béton et l'ancienne plateforme de l'usine font penser à une piste d'atterrissage perdue au milieu des dunes." },
        { title: 'Du savon pour trois paroisses', text: "Le 25 décembre 1733, La Marie, de Nantes, fait naufrage en baie d'Audierne. Sa cargaison de savon est pillée par les habitants de Plovan, Tréguennec et Tréogat. Deux ans plus tard, on emprisonne huit des plus compromis pour pousser les autres à rendre le butin ; libérés à la fin de l'année, ils pleurent de joie en quittant la prison." },
        { title: 'Une brèche creusée exprès', text: "Jusque dans les années 1990, l'étang de Trunvel se vidait dans la mer par une brèche naturelle, et les truites de mer y remontaient. En septembre 2007, dans le cadre d'un programme européen pour le phragmite aquatique, Bretagne Vivante rouvre une brèche dans le cordon pour faire baisser le niveau de l'eau et rajeunir la roselière." },
        { title: 'Des buffles dans la roselière', text: "Pour garder les prairies humides ouvertes, utiles aux oiseaux, des éleveurs y ont fait pâturer des chevaux et même des buffles d'eau, au sud de Trunvel, en 2011. Au nord, ce sont des poneys Dartmoor qui entretiennent les prés." },
        { title: '10 000 oiseaux par été', text: "La station de baguage de Trunvel capture environ 10 000 oiseaux chaque année, de juillet à octobre. Mené avec le Muséum national d'histoire naturelle, ce suivi au long cours est d'importance nationale." },
        { title: 'Une dune interdite aux carriers dès 1934', text: "Bien avant la guerre, la fragilité du cordon était connue : un arrêté préfectoral de mars 1934 interdisait déjà toute extraction sur la côte de Plovan, juste au nord." },
        { title: 'La pierre à virer le temps', text: "Près de la chapelle Saint-Vio, une stèle de l'âge du fer servait jusqu'à l'entre-deux-guerres à commander la météo. Lors des rogations, les hommes forts de Tréguennec retournaient avec des bâtons le morceau de pierre posé au sol, pour appeler la pluie ou le beau temps selon les besoins des récoltes. Henri Pérennou se souvient d'y avoir vu son père à l'ouvrage." },
        { title: 'Une fontaine pour apprendre à marcher', text: "Au pardon de Saint-Vio, le quatrième dimanche de juin, la procession relie la chapelle à la fontaine, où le prêtre bénit l'eau. Réputée contre la fièvre, la fontaine aidait aussi les enfants qui tardaient à marcher : jusque dans les années 1960, on les y plongeait." },
        { title: "Prad ar C'hastell, la prairie du château", text: "Le lieu-dit de l'usine s'écrit en breton Prad ar C'hastell (Prat ar Hastel sur les panneaux) : « la prairie du château » (traduit du breton par l'Office public de la langue bretonne). Mais quel château, au milieu des marais ? L'Office s'interroge : peut-être un souvenir des anciens habitants dont on a retrouvé le cimetière préhistorique tout proche. Certains anciens de Tréguennec pensent plutôt au manoir de Kergifineg, dont les maîtres possédaient ces terres." },
        { title: "La coupure du cordon", text: "L'Office public de la langue bretonne écrit le nom du cordon An Erv Vili : erv, « cordon », et bili, « galets ». Les anciens parlaient aussi du Troc'h an Erv Vili, « la coupure dans le cordon de galets » : le débouché de l'étang de Trunvel (Loc'h Treñvel) sur la plage, une brèche qu'on nettoyait régulièrement pour assécher l'étang. On l'appelait encore Rog al Loc'h, « la déchirure de l'étang »." },
        { title: "Des fresques sur le béton", text: "Aujourd'hui, les murs du concasseur portent deux fresques signées de l'artiste Héol, au milieu de graffitis « plus ou moins réussis », note la mairie. Et pour les plus anciens du pays, l'usine reste simplement « le chantier »." },
      ],
    },
  ],
  timeline: [
    { year: '1934', text: 'Un arrêté interdit les extractions sur la côte de Plovan.' },
    { year: '1941', text: 'Début du chantier de Prat ar C\'hastel et de la voie ferrée vers Pont-l\'Abbé.' },
    { year: '1942', text: '350 à 400 ouvriers extraient les galets de l\'Ero Vili.' },
    { year: '1944', text: 'Le 4 août, les Allemands abandonnent le chantier.' },
    { year: '1946', text: 'En juillet, la société Le Vialit relance le concasseur : le stock de galets part pour la reconstruction de Brest.' },
    { year: '1948', text: 'Fermeture officielle du site, le 21 février.' },
    { year: '1956', text: 'La carrière voisine reprend ; ses ouvriers prélèvent encore 4 000 m³ sur le cordon, malgré l\'interdiction.' },
    { year: '1966', text: 'Rupture du cordon de galets : la mer envahit la palue.' },
    { year: '1968', text: 'Les prélèvements sont interdits sur tout le littoral.' },
    { year: '1986', text: 'Ouverture de la station de baguage de Trunvel.' },
    { year: '2021', text: 'La baie d\'Audierne devient site Ramsar.' },
  ],
  archives: [
    {
      src: `${C}/thumb/f/f6/ChantierTreguennec.jpg/1280px-ChantierTreguennec.jpg`,
      year: 'fin 1943',
      caption: 'Le camp Todt de Tréguennec en activité : le quai, les silos et les baraquements.',
      credit: 'Collection Yvan Marzin, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:ChantierTreguennec.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/6/66/Tr%C3%A9guennec_Usine_de_concassage_de_galets_%281%29.jpg/1280px-Tr%C3%A9guennec_Usine_de_concassage_de_galets_%281%29.jpg`,
      caption: 'Le grand quai de déchargement et les silos, vus du sud-est.',
      credit: 'Heinrich Stürzl, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tr%C3%A9guennec_Usine_de_concassage_de_galets_(1).jpg',
    },
    {
      src: `${C}/thumb/0/0d/123_Tr%C3%A9guennec.jpg/1280px-123_Tr%C3%A9guennec.jpg`,
      caption: 'Un silo de béton dressé sur ses piliers, au milieu des dunes.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:123_Tr%C3%A9guennec.jpg',
    },
    {
      src: `${C}/thumb/c/cd/145_Tr%C3%A9guennec.jpg/1280px-145_Tr%C3%A9guennec.jpg`,
      caption: 'Des blockhaus échoués sur la plage, témoins du recul du rivage.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:145_Tr%C3%A9guennec.jpg',
    },
    {
      src: `${C}/thumb/5/59/Cordon_de_galets_ViaOuest.jpg/1280px-Cordon_de_galets_ViaOuest.jpg`,
      caption: "L'Ero Vili, le cordon de galets de la baie d'Audierne.",
      credit: 'Viaouest, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Cordon_de_galets_ViaOuest.jpg',
    },
    {
      src: `${C}/thumb/6/6f/Tr%C3%A9ogat_01_L%27%C3%A9tang_de_Trunvel_vu_du_cordon_de_galets_du_littoral_de_la_Baie_d%27Audierne.JPG/1280px-Tr%C3%A9ogat_01_L%27%C3%A9tang_de_Trunvel_vu_du_cordon_de_galets_du_littoral_de_la_Baie_d%27Audierne.JPG`,
      caption: "L'étang de Trunvel vu du cordon de galets.",
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tr%C3%A9ogat_01_L%27%C3%A9tang_de_Trunvel_vu_du_cordon_de_galets_du_littoral_de_la_Baie_d%27Audierne.JPG',
    },
    {
      src: `${C}/thumb/6/66/Etang_de_Trunvel_%28Tr%C3%A9ogat%29_1.jpg/1280px-Etang_de_Trunvel_%28Tr%C3%A9ogat%29_1.jpg`,
      caption: 'Les roselières de Trunvel en hiver.',
      credit: 'Daieuxetdailleurs, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Etang_de_Trunvel_(Tr%C3%A9ogat)_1.jpg',
    },
    {
      src: `${C}/thumb/b/b7/Tr%C3%A9guennec_Usine_de_concassage_de_galets_%283%29.jpg/1280px-Tr%C3%A9guennec_Usine_de_concassage_de_galets_%283%29.jpg`,
      caption: "Le panneau du Conservatoire du littoral, qui explique le fonctionnement de l'usine.",
      credit: 'Heinrich Stürzl, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tr%C3%A9guennec_Usine_de_concassage_de_galets_(3).jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'car', title: 'Accès', text: "Une petite route descend du bourg de Tréguennec vers la mer et l'usine, au lieu-dit Prat ar C'hastel. Tu peux aussi te garer au parking de la Maison de la baie d'Audierne, à Saint-Vio (à 2,5 km du bourg, direction Kerguellec et Saint-Vio), et rejoindre l'usine à pied." },
    { icon: 'hike', title: 'À pied', text: "Le GR34 longe la dune entre la pointe de la Torche et Penhors. Le Conservatoire du littoral propose une balade de 1 h 30 au départ de la Maison de la baie d'Audierne, par le marais de Saint-Vio, la plage et l'usine." },
    { icon: 'clock', title: 'Maison de la baie', text: "Entrée libre, de mai à septembre l'après-midi et certains week-ends d'octobre ; conférences et sorties nature l'été. Horaires à vérifier avant de venir." },
    { icon: 'warn', title: 'Respect du site', text: "Reste sur les sentiers : la dune et les roselières sont fragiles, et des oiseaux nichent au sol sur la plage. La palue est souvent inondée de novembre à mai ; prends des bottes et des jumelles. Ne grimpe pas sur les ruines de béton." },
    { icon: 'warn', title: 'Baignade', text: "Plage très exposée à la houle : le courant latéral y creuse des baïnes dangereuses. Renseigne-toi avant de te baigner." },
  ],
  legends: [
    {
      kind: 'Légende',
      title: 'La barque de pierre de saint Vio',
      paragraphs: [
        "On raconte que saint Vio, un évêque venu d'Irlande au temps des saints fondateurs, voulut gagner l'Armorique pour s'y faire ermite. Arrivé au bord de la mer, il monta sur un grand rocher et lui commanda, selon Albert Le Grand, « de quitter ce rivage et de lui servir de navire à passer où il plairoit à Dieu ». Le rocher obéit et l'emporta sur les flots.",
        "Une fois le saint débarqué, une partie du vaisseau de pierre repartit d'où il était venu. À Tréguennec, c'est la pierre posée sur la dune, à deux pas de la chapelle élevée plus tard en son honneur, qu'on appelle la barque de saint Vio.",
        "La pierre avait d'autres pouvoirs. Les femmes qui désiraient un enfant venaient la toucher ou s'y frotter, et le père d'Henri Pérennou racontait que des korrigans peuplaient la dune qui l'entoure. Depuis sa restauration, de jeunes mariées viennent volontiers s'y faire photographier.",
      ],
      truth: "La « barque » est une stèle hémisphérique à cupules de l'âge du fer (750 à 450 avant J.-C.), haute et large d'environ un mètre. Trouvée fendue en deux dans un creux, à une vingtaine de mètres, elle a été rapprochée de la chapelle et ressoudée à la chaux en 1988 par l'association des amis de la chapelle. Elle se trouve sur un terrain du Conservatoire du littoral, à une cinquantaine de mètres de la chapelle Saint-Vio.",
      teller: "Albert Le Grand, « Les Vies des saints de la Bretagne Armorique » (1636), et tradition recueillie auprès d'Henri Pérennou, président des amis de la chapelle",
      source: {
        label: 'Fiche d\'inventaire du patrimoine culturel immatériel : la pierre de saint Vio, Tréguennec',
        url: 'https://nominis.cef.fr/contenus/st-vio.pdf',
      },
    },
  ],
  sources: [
    { label: "Archives départementales du Finistère : le concasseur de Tréguennec (fonds 1781 W de la DDTM)", url: 'https://archives.finistere.fr/bzh/node/245' },
    { label: "Conservatoire du littoral et CCPBS : panneau « L'usine de concassage à galets, Prat ar C'hastel » (photographié en 2023)", url: 'https://commons.wikimedia.org/wiki/File:Tr%C3%A9guennec_Usine_de_concassage_de_galets_(3).jpg' },
    { label: 'Conservatoire du littoral : balade « Le marais de Saint-Vio, la baie d\'Audierne »', url: 'https://www.conservatoire-du-littoral.fr/include/viewFile.php?idtf=16589&path=fa%2F16589_459_BB-Baie-d-Audierne.pdf' },
    { label: 'DREAL Bretagne : diagnostic du site de Trunvel, plan d\'actions phragmite aquatique (2011)', url: 'https://bretagne-environnement.fr/sites/default/files/imports/documentation/biblio/diagnosticsite_trunvel_2011.pdf' },
    { label: 'DREAL Bretagne : liste des sites classés du Finistère', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'CSRPN Bretagne : avis 2025-93 sur la RNR des dunes et paluds bigoudènes', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/avis_csrpn_rnr_dunes_et_paluds_bigoudenes_def.pdf' },
    { label: 'Légifrance : arrêté du 4 mai 2007, site Natura 2000 baie d\'Audierne (ZSC)', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000241454/2025-04-24' },
    { label: 'Ramsar : fiche du site n° 2460, baie d\'Audierne', url: 'https://rsis.ramsar.org/ris/2460' },
    { label: "Infobretagne : Les naufrages à Plovan (documents de l'Amirauté de Cornouaille)", url: 'https://www.infobretagne.com/plovan-naufrages.htm' },
    { label: 'Ouest-France : Tréguennec, un nouveau panneau explicatif à l\'ancienne usine à galets (2022)', url: 'https://www.ouest-france.fr/bretagne/treguennec-29720/treguennec-un-nouveau-panneau-explicatif-a-l-ancienne-usine-a-galet-52597d28-1988-11ed-8966-3007dca06e95' },
    { label: 'Destination Pays Bigouden : Maison de la baie d\'Audierne', url: 'https://www.destination-paysbigouden.com/en/things-to-see-and-do/visits/maison-de-la-baie-daudierne-treguennec-en-5425901/' },
    { label: "Fiche d'inventaire du patrimoine culturel immatériel de la France : la pierre de saint Vio ou la barque de saint Vio (Tréguennec), témoignage d'Henri Pérennou", url: 'https://nominis.cef.fr/contenus/st-vio.pdf' },
    { label: 'Wikipédia : Usine de concassage de galets de Tréguennec (d\'après Y. Marzin, A. Le Berre, J. Morvan, « Ero Vili », 2019)', url: 'https://fr.wikipedia.org/wiki/Usine_de_concassage_de_galets_de_Tr%C3%A9guennec' },
    { label: 'Wikipédia : Plovan (étangs et cordon de galets)', url: 'https://fr.wikipedia.org/wiki/Plovan' },
    { label: "Office public de la langue bretonne : Les noms de lieux de Tréguennec (2009, PDF)", url: "https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=2576&path=d9%2F2576_011_Tregeneg-2009.pdf" },
    { label: "Commune de Tréguennec : le site du concasseur à galets", url: "https://w12.treguennec.fr/le-site-du-concasseur-a-galets/" },
  ],
  pois: [
    { name: 'Station de baguage de Trunvel', coords: [-4.360358, 47.895883] },
    { name: "Maison de la baie d'Audierne", coords: [-4.33784, 47.86945] },
  ],
};
