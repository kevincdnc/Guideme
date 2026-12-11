// Fiche : pointe de Dinan et « château de Dinan » (Kastell Dinn), Crozon ; anse de Dinan, plages de Kerloc'h
// et de Goulien, oppidum voisin de Lostmarc'h
// Sources lues le 11 décembre 2026 : G. Geffroy, Le Tour du monde (1903) et G. Flaubert, Par les champs et par
// les grèves (1847) sur Wikisource, Infobretagne (Crozon : archéologie de Dinan), POP (Mérimée PA00089901,
// oppidum et dolmens de Lostmarc'h), DREAL Bretagne (site d'intérêt géologique BRE0072, pointe de Lostmarc'h),
// Tourisme Bretagne (Camaret-sur-Mer et Crozon), et Wikipédia (Pointe de Dinan, Crozon, Morgat) comme base de départ.
import { C } from './media.js';

export default {
  id: 'pointe-de-dinan',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'legende', 'prehistoire'],
  title: 'La pointe de Dinan, le château sculpté par la mer',
  shortTitle: 'Pointe de Dinan',
  commune: 'Crozon · Presqu\'île de Crozon',
  coords: [-4.57459, 48.23435],
  category: 'Pointe · Arche naturelle · Panorama',
  labels: [],
  protections: [],
  teaser:
    "Des tours, des créneaux, un pont-levis : le « château » de Dinan n'a jamais eu de seigneur, c'est la mer qui l'a taillé dans le grès. On l'appelle aussi le château des Géants, et ses falaises cachent, dit-on, le boudoir de la Sirène et les grottes des Korrigans. Suis le sentier jusqu'au bout de la pointe.",
  hero: {
    src: `${C}/thumb/7/78/Kastell_Dinn_et_les_Tas_de_Pois_-_panoramio.jpg/1280px-Kastell_Dinn_et_les_Tas_de_Pois_-_panoramio.jpg`,
    alt: 'Le château de Dinan, rocher de grès relié à la pointe par une arche naturelle',
    credit: "Besenbinder, CC BY-SA 3.0, Wikimedia Commons",
  },
  facts: [
    { value: '480 Ma', label: 'âge du Grès armoricain de la pointe', short: 'âge de la roche' },
    { value: '64 m', label: "hauteur des falaises qui encadrent l'anse de Dinan", short: 'falaises' },
    { value: '50 pieds', label: "hauteur de l'arche au-dessus de la grève, selon Brousmiche (vers 1830)", short: "l'arche" },
    { value: '1863', label: "découverte d'un trésor de deniers romains au fond de l'anse", short: 'trésor' },
  ],
  funFact: {
    title: 'Une plage en métal',
    text: "Au sud de la pointe, dans l'anse de Kerguillé, la plage de Porzh Koubou garde une plage fossile : des galets de quartzite collés par un ciment d'oxyde de fer rouge vif, en plaques contre la falaise jusqu'à 4,50 mètres de haut. Aux temps interglaciaires, tu aurais posé ta serviette sur une plage en forme de plaque métallique !",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La pointe de Dinan, Beg Dinn en breton, marque la limite nord-ouest du cap de la Chèvre, sur la commune de Crozon, au sud de Camaret-sur-Mer. Beg veut dire « pointe » et dinn « colline ». Elle s'avance dans la mer d'Iroise, face à l'anse de Dinan et à la pointe de Pen-Hir.",
        "Son extrémité forme une forteresse naturelle à l'allure de château en ruine, reliée à la terre par une arche qui fait office de pont-levis : c'est le château de Dinan, Kastell Dinn en breton, qu'on appelle aussi le château des Géants. Il est bien visible depuis la plage de Kerloc'h, de l'autre côté de l'anse, à marée basse.",
        "Par temps clair, le panorama embrasse la mer d'Iroise, toute la côte ouest de la presqu'île jusqu'au sémaphore du cap de la Chèvre, la pointe de Pen-Hir et ses Tas de Pois au nord-ouest, et même Brest au nord.",
      ],
    },
    {
      id: 'chateau',
      nav: 'Le château',
      title: 'Un château bâti par les vagues',
      paragraphs: [
        "Vers 1830, le voyageur Jean-François Brousmiche décrit « un rocher bizarrement découpé, qui surgit au sein des eaux », joint à la terre ferme par « un autre rocher percé, formant une voûte, un pont naturel de cinquante pieds au moins d'élévation au-dessus de la grève ». Sous la voûte, écrit-il, se trouvent des grottes profondes « dont les parois ont le brillant des marbres les mieux polis ».",
        "En 1903, Gustave Geffroy y voit une forteresse « avec tours, créneaux, meurtrières, courtines », des salles à demi détruites et « un pont de deux arches resté intact ». « C'est la lame qui a fait œuvre d'architecture », conclut-il : la vague a creusé le bloc, percé des fenêtres, ouvert des portes. Le spectacle, ajoute-t-il, est encore plus saisissant en bateau, en passant sous les arches.",
        "Le mécanisme est connu : la mer agrandit les fissures du grès en grottes, les grottes deviennent des arches, puis, trop larges, les arches s'effondrent et laissent des piliers isolés, avant leur disparition. Le château de Dinan est une étape de ce lent démontage. Plus au sud, au Kador, l'arche de Beg ar Gador s'est ainsi écroulée en 1983.",
      ],
    },
    {
      id: 'geologie',
      nav: 'Géologie',
      fold: true,
      title: 'Grès, schistes et plages fossiles',
      paragraphs: [
        "La pointe est taillée dans les puissants bancs de Grès armoricain, un quartzite gris-beige clair de l'Ordovicien, vieux d'environ 480 millions d'années, qui résiste mieux à l'érosion que les roches voisines. L'anse de Dinan, elle, est creusée dans des schistes tendres du Briovérien, largement masqués par des sables dunaires ; depuis le milieu du XXe siècle, sa dune tend plutôt à s'engraisser.",
        "Vers la pointe, une faille met en contact les couches du Silurien avec des grès et des schistes noirs, eux-mêmes chevauchés par le Grès armoricain. Au sud, la plage de Porzh Koubou, dans l'anse de Kerguillé, est labellisée Espace remarquable de Bretagne pour sa falaise fracturée et sa plage fossile cimentée d'oxyde de fer, décrite dès 1877 par le géologue Charles Barrois.",
        "Juste au sud, la pointe de Lostmarc'h montre d'autres merveilles : des coulées de basalte en coussins, les « pillow lavas », nées d'éruptions sous la mer à l'Ordovicien supérieur. C'est un site d'intérêt géologique inscrit à l'inventaire national.",
      ],
    },
    {
      id: 'archeologie',
      nav: 'Archéologie',
      fold: true,
      title: 'Dolmen, trésor et forteresse gauloise',
      paragraphs: [
        "Les hommes ont fréquenté la pointe depuis longtemps. L'archéologue Paul du Châtellier y signale un dolmen en partie détruit et des « chambres à ciel ouvert », à la pointe même du château de Dinan.",
        "Au fond de l'anse, au village de Kervian, on a trouvé en 1863, près de substructions et de tuiles, un vase de bronze en forme de marmite qui contenait environ mille deniers d'argent des trois premiers siècles de notre ère ; 350 de ces monnaies ont rejoint le musée départemental. Près du village de Goulien, le chevalier de Fréminville décrivait un menhir isolé de quinze pieds, que les habitants vénéraient comme la tombe d'un chef important.",
        "À la pointe voisine de Lostmarc'h, un éperon barré, Kastell Lostmarc'h, ferme le promontoire par une double ligne de remparts de terre et deux fossés : un refuge fortifié généralement attribué à l'âge du fer. Avec les dolmens de la pointe, il est inscrit monument historique depuis le 27 mars 1980.",
      ],
    },
    {
      id: 'plages',
      nav: 'Les plages',
      title: 'Kerloc\'h, Goulien et Lostmarc\'h',
      paragraphs: [
        "L'anse de Dinan s'ouvre entre la pointe de Dinan au sud et la pointe de Portzen au nord-ouest, au pied de falaises de 64 mètres. Ses longues grèves sauvages, de Kerloc'h et de Goulien, comptent parmi les nombreuses plages de Crozon. Non loin, l'étang de Kerloc'h, un plan d'eau de 87 hectares, appartient au Conservatoire du littoral depuis 1982.",
        "Les sables coquilliers de l'anse sont exploités depuis longtemps par les agriculteurs comme amendement ; les apports naturels venus des fonds marins et des platiers rocheux compensent largement ces prélèvements.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le coton tombé du ciel', text: "En février 1847, de nombreuses balles de coton, sans doute venues d'un naufrage, s'échouent sur la côte, du pays bigouden à Camaret, et surtout dans l'anse de Dinan. Treize habitants des environs chez qui on en retrouve sont signalés au procureur du roi de Châteaulin." },
        { title: 'Flaubert dans l\'anse', text: "En 1847, Flaubert et Maxime Du Camp passent par l'anse de Dinant. Le carnet de Flaubert note la mer « bleu foncé », le sable « tout blanc et sec sous le soleil », et une « campagne large et nue à couleur rousse pâle »." },
        { title: 'Le pétrole du Boehlen', text: "Le 15 octobre 1976, le pétrolier allemand Boehlen fait naufrage au large de l'île de Sein. Ses nappes de pétrole ont atteint l'entrée de l'anse et cimenté des galets, qui se révèlent aujourd'hui très résistants." },
        { title: 'On se mariait entre soi', text: "Au début du XIXe siècle, les hameaux du bout de la presqu'île étaient si isolés que l'on s'y mariait entre voisins. Un témoignage de 1806 le dit de Rostudel et de la Palue ; d'autres disent la même chose du quartier de Dinan." },
        { title: 'Des quartz en devenir', text: "Dans les grottes en formation de Porzh Koubou, l'eau qui ruisselle en permanence laisse un dépôt blanchâtre sur la paroi : des cristaux microscopiques de silice, qui donneront un quartz si l'érosion leur en laisse le temps." },
        { title: 'Une chapelle disparue', text: "Une chapelle Saint-Michel s'élevait près de Dinan ; elle existait encore au début du XXe siècle." },
        { title: 'Une journée de marche', text: "Pour les bons marcheurs, le sentier côtier relie Morgat au château de Dinan en une journée, par le cap de la Chèvre, la pointe de Saint-Hernot et l'anse de Porz-Creguen, avec retour par la lande." },
      ],
    },
  ],
  timeline: [
    { year: '480 Ma', text: 'Dépôt du Grès armoricain, à l\'Ordovicien.' },
    { year: 'Âge du fer', text: "Éperon barré de la pointe voisine de Lostmarc'h." },
    { year: 'v. 1830', text: 'Brousmiche décrit le « château de Dînant » et son pont naturel.' },
    { year: '1847', text: "Balles de coton échouées dans l'anse ; passage de Flaubert." },
    { year: '1863', text: 'Découverte du trésor de deniers de Kervian.' },
    { year: '1877', text: 'Charles Barrois décrit la plage fossile de Porzh Koubou.' },
    { year: '1903', text: 'Gustave Geffroy décrit le château de Dinan dans Le Tour du monde.' },
    { year: '1976', text: 'Le pétrole du Boehlen atteint l\'anse.' },
    { year: '1980', text: "L'oppidum et les dolmens de Lostmarc'h sont inscrits monuments historiques." },
    { year: '1982', text: "L'étang de Kerloc'h rejoint le Conservatoire du littoral." },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/9/91/052_La_Pointe_de_Dinan_et_les_Tas_de_Pois.JPG/1280px-052_La_Pointe_de_Dinan_et_les_Tas_de_Pois.JPG`,
      caption: "La pointe de Dinan et, au loin, la pointe de Pen-Hir et les Tas de Pois",
      credit: "Moreau.henri, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:052_La_Pointe_de_Dinan_et_les_Tas_de_Pois.JPG',
    },
    {
      src: `${C}/thumb/8/81/La_Pointe_de_Dinan_Presqu%27%C3%AEle_de_Crozon_1.jpg/1280px-La_Pointe_de_Dinan_Presqu%27%C3%AEle_de_Crozon_1.jpg`,
      caption: "La pointe de Dinan",
      credit: "Selmoval, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:La_Pointe_de_Dinan_Presqu%27%C3%AEle_de_Crozon_1.jpg',
    },
    {
      src: `${C}/thumb/d/d7/Bretagne_Finistere_PointedeDinan_Felsentor_19108.jpg/1280px-Bretagne_Finistere_PointedeDinan_Felsentor_19108.jpg`,
      caption: "L'arche de la pointe de Dinan",
      credit: "S. Möller, domaine public",
      page: 'https://commons.wikimedia.org/wiki/File:Bretagne_Finistere_PointedeDinan_Felsentor_19108.jpg',
    },
    {
      src: `${C}/thumb/e/e3/20110821_Pointe_de_Dinan.jpg/1280px-20110821_Pointe_de_Dinan.jpg`,
      caption: "La pointe de Dinan en été",
      credit: "Donar Reiskoffer, CC BY 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:20110821_Pointe_de_Dinan.jpg',
    },
    {
      src: `${C}/thumb/6/62/Pointe_de_Dinan_%2836581582072%29.jpg/1280px-Pointe_de_Dinan_%2836581582072%29.jpg`,
      caption: "Une plage fossile de la pointe",
      credit: "OliBac, CC BY 2.0",
      page: 'https://commons.wikimedia.org/wiki/File:Pointe_de_Dinan_%2836581582072%29.jpg',
    },
    {
      src: `${C}/thumb/d/dc/P_20210530_La_pointe_de_Dinan.jpg/1280px-P_20210530_La_pointe_de_Dinan.jpg`,
      caption: "La côte nord de la pointe de Dinan",
      credit: "Limfjord69, CC BY-SA 4.0",
      page: 'https://commons.wikimedia.org/wiki/File:P_20210530_La_pointe_de_Dinan.jpg',
    },
    {
      src: `${C}/thumb/4/4f/Plage_de_Kerloc%27h.jpg/1280px-Plage_de_Kerloc%27h.jpg`,
      caption: "La plage de Kerloc'h, entre Camaret-sur-Mer et Crozon",
      credit: "Auregann, CC BY-SA 3.0",
      page: 'https://commons.wikimedia.org/wiki/File:Plage_de_Kerloc%27h.jpg',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Tradition',
      title: 'Le château des Géants',
      paragraphs: [
        "Pour les gens du pays, ce château n'a pas été bâti par des hommes. On l'appelle le château des Géants, comme si un peuple de colosses avait dressé ses tours au bord de l'océan avant de l'abandonner aux vagues.",
        "Ses falaises creusées de profondes anfractuosités ont reçu des noms de conte : le boudoir de la Sirène, les grottes des Korrigans, la salle des Géants. Le pont de pierre qui relie le château à la terre serait son pont-levis.",
      ],
      truth: "Ces noms sont rapportés par Gustave Geffroy en 1903 et l'appellation « château des Géants » par Wikipédia, mais aucun récit complet n'a été retrouvé dans les sources consultées : on ne sait pas quelle histoire on racontait des géants ou des korrigans de Dinan. Le château lui-même est une formation naturelle de Grès armoricain, sculptée par l'érosion marine.",
      teller: 'Noms de lieux relevés par Gustave Geffroy, Le Tour du monde (1903)',
      source: { label: 'Wikisource : G. Geffroy, La Bretagne, Le Tour du monde, 1903', url: 'https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/16' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "La pointe est à l'ouest du bourg de Crozon, au-delà du hameau de Dinan. Gare-toi uniquement sur les espaces prévus et termine à pied : la lande est fragile." },
    { icon: 'hike', title: 'Le sentier', text: "Le GR34 longe la pointe et relie la plage de Kerloc'h, au nord, à Lostmarc'h et à la Palue, au sud. Le meilleur point de vue sur le château est la pointe elle-même ; à marée basse, il se découvre aussi depuis la plage de Kerloc'h." },
    { icon: 'warn', title: 'Falaises fragiles', text: "Le grès se fracture et les arches finissent toujours par tomber : reste sur le sentier, à distance du bord, et ne grimpe pas sur le château ni sur l'arche." },
    { icon: 'warn', title: 'Baignade', text: "Les plages de l'anse et de Lostmarc'h sont grandes ouvertes sur la mer d'Iroise : renseigne-toi sur l'état de la mer avant de te baigner." },
  ],
  sources: [
    { label: 'Wikisource : G. Geffroy, La Bretagne, Le Tour du monde, 1903 (le château de Dinant)', url: 'https://fr.wikisource.org/wiki/Geffroy_-_La_Bretagne,_1902-1904/16' },
    { label: 'Wikisource : G. Flaubert, Par les champs et par les grèves (Bretagne, 1847)', url: 'https://fr.wikisource.org/wiki/Par_les_champs_et_par_les_gr%C3%A8ves/Bretagne' },
    { label: 'Infobretagne : Crozon (archéologie de Dinan, Kervian, Goulien)', url: 'https://www.infobretagne.com/crozon.htm' },
    { label: "POP (Mérimée) : oppidum et dolmens de la pointe de Lostmarc'h (PA00089901)", url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089901' },
    { label: "DREAL Bretagne : site d'intérêt géologique de la pointe de Lostmarc'h (BRE0072)", url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/bre_0072_pte_de_lostmarch.pdf' },
    { label: 'Tourisme Bretagne : Camaret-sur-Mer et Crozon (tour du cap de la Chèvre)', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/brest-terres-oceanes/camaret-sur-mer-et-crozon/' },
    { label: 'Wikipédia : Pointe de Dinan', url: 'https://fr.wikipedia.org/wiki/Pointe_de_Dinan' },
    { label: 'Wikipédia : Crozon', url: 'https://fr.wikipedia.org/wiki/Crozon' },
    { label: 'Wikipédia : Morgat (arche de Beg ar Gador)', url: 'https://fr.wikipedia.org/wiki/Morgat' },
  ],
  pois: [],
};
