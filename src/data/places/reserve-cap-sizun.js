// Fiche : Réserve du Cap Sizun (Goulien)
// Sources lues le 30 novembre 2026 : site de la réserve (Bretagne Vivante), office de tourisme du Cap Sizun,
// OFB (Mission Nature), Bretagne Vivante (bilan oiseaux marins nicheurs 2023, annuaire des réserves 2003),
// document d'objectifs Natura 2000, et Wikipédia (Réserve du cap Sizun) comme base de départ.
import { C } from './media.js';

export default {
  id: 'reserve-cap-sizun',
  available: true,
  icon: 'cliff',
  tags: ['nature'],
  title: 'Réserve du Cap Sizun, les falaises aux oiseaux',
  shortTitle: 'Réserve du Cap Sizun',
  commune: 'Goulien',
  coords: [-4.5935, 48.0755],
  category: 'Réserve naturelle · Oiseaux',
  labels: ['Bretagne Vivante', 'Accès libre et gratuit'],
  protections: [{ type: 'natura2000', detail: 'ZPS 1990 · ZSC 2014' }],
  teaser:
    "Ici, ce sont les oiseaux qui ont gagné : en 1959, des naturalistes ont arraché ces falaises aux chasseurs pour en faire l'une des premières réserves naturelles de France. Fulmars, guillemots, craves et faucons pèlerins y nichent toujours. Prends tes jumelles et suis le sentier.",
  hero: {
    src: `${C}/thumb/2/23/397_Goulien.jpg/1280px-397_Goulien.jpg`,
    alt: 'Les hautes falaises de Goulien, couvertes de lande, plongent dans la mer d\'Iroise',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1959', label: 'inauguration de la réserve, le 14 juin', short: 'création' },
    { value: '50 ha', label: 'de falaises, d\'îlots et de landes protégés', short: 'protégés' },
    { value: '8', kicker: 'Biodiversité', label: 'espèces d\'oiseaux de mer nicheuses', short: 'oiseaux de mer' },
  ],
  funFact: {
    title: 'Des moutons au service des oiseaux',
    text: "Depuis 1986, des moutons pâturent la réserve pour garder l'herbe rase. Le crave à bec rouge, qui y cherche les insectes, est revenu nicher. Au passage, la race « Landes de Bretagne », elle-même menacée de disparition, a été sauvée.",
  },
  records: [
    { medal: 'argent', scope: 'France', title: 'L\'une des premières réserves naturelles de France', text: 'Créée en 1959 par la SEPNB, aujourd\'hui Bretagne Vivante.', more: "Selon le document d'objectifs Natura 2000 du Cap Sizun, la réserve « est une des premières réserves naturelles à avoir vu le jour en France ». Elle fut créée en 1959 à l'initiative de Michel-Hervé Julien, fondateur de l'association Bretagne Vivante, alors appelée SEPNB, pour protéger des colonies d'oiseaux menacées par la chasse de loisir." },
    { medal: 'bronze', scope: 'Finistère', title: 'L\'une des deux dernières colonies de guillemots de Troïl du Finistère', text: '4 couples à Goulien en 2023, 0 ou 1 à Camaret.' },
  ],
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Sur la côte nord du Cap Sizun, à Goulien et Cléden-Cap-Sizun, la réserve protège une cinquantaine d'hectares de hautes falaises de granit, d'îlots et de landes, face à la mer d'Iroise. Chaque printemps, les oiseaux du grand large viennent y nicher : fulmar boréal, guillemot de Troïl, océanite tempête. Sur la lande vivent toute l'année le grand corbeau, le crave à bec rouge et le faucon pèlerin, trois espèces devenues rarissimes en Bretagne.",
        "La réserve est née en 1959 de la volonté d'une poignée de naturalistes. Elle est gérée par l'association Bretagne Vivante sur des terrains qui appartiennent surtout au Département du Finistère. Le sentier de découverte est en accès libre et gratuit toute l'année.",
        "Avec sa partie marine, la réserve couvre en tout environ 560 hectares, dont 90 % en mer. En 1973, le Conseil général du Finistère, qui venait d'acquérir les terrains, en a confié la gestion à la SEPNB, devenue Bretagne Vivante.",
      ],
    },
    {
      id: 'histoire',
      nav: 'La naissance',
      title: 'Sauvée des fusils',
      paragraphs: [
        "Vers 1930, les rapports des ornithologues parlent de milliers de pingouins et de guillemots sur ces falaises. Au milieu des années 1950, la chasse de loisir fait chuter leurs effectifs, et un projet de route côtière menace le site.",
        "En juin 1954, Michel-Hervé Julien et Albert Lucas redécouvrent ces colonies d'oiseaux de mer et gardent d'abord le secret. Le 3 juillet 1957, ils assistent à un massacre de poussins et d'oiseaux adultes au nid sur les falaises de Goulien : c'est le déclic. La même année, les naturalistes de la jeune SEPNB, rassemblés autour d'eux, proposent d'en faire une réserve. Les premières opérations commencent en 1958, et la « réserve naturelle » du Cap Sizun est inaugurée le 14 juin 1959, en présence de Roger Heim, directeur du Muséum national d'histoire naturelle. Selon le document d'objectifs Natura 2000 du Cap Sizun, c'est l'une des premières réserves naturelles de France.",
        "À partir de 1972, le Département du Finistère achète les terrains au titre des espaces naturels sensibles, plus de 35 hectares jusqu'en 1979, et en confie la gestion à l'association. Celle-ci achète à son tour environ quatre hectares en 2003 et 2004, pour sauver une colline de lande avec une station d'orchidées.",
      ],
    },
    {
      id: 'oiseaux',
      nav: 'Les oiseaux',
      title: 'Qui niche dans les falaises ?',
      paragraphs: [
        "Huit espèces d'oiseaux de mer nichent sur la réserve. Les oiseaux du grand large, guillemot de Troïl, fulmar boréal, océanite tempête, côtoient ceux du bord de côte : cormoran huppé, grand cormoran, goélands argenté, brun et marin.",
        "Le guillemot de Troïl est devenu très rare ici : Goulien abritait encore quatre couples en 2023, l'une des deux dernières colonies du Finistère. Le fulmar boréal est mieux installé : de 2019 à 2023, entre 16 et 33 couples ont occupé les corniches de Goulien selon les années.",
        "Pendant 25 ans, la réserve a été un lieu d'études sur la mouette tridactyle : Jean-Yves Monnat, enseignant-chercheur à l'université de Brest, y a bagué et suivi une à une les mouettes nichant dans ces falaises. Elles étaient encore 29 couples en 2011 ; il n'en restait qu'un en 2013, et aucun depuis. Les colonies du Cap Sizun survivent à la pointe du Van et à la pointe du Raz.",
      ],
    },
    {
      id: 'gestion',
      nav: 'Moutons et poneys',
      fold: true,
      title: 'Une lande entretenue par les moutons',
      paragraphs: [
        "En 1986, la réserve lance une expérience alors originale : faire pâturer la lande, comme autrefois. Des moutons « Landes de Bretagne », puis des moutons d'Ouessant, gardent la végétation rase. Des poneys Dartmoor complètent le travail une partie de l'année.",
        "Résultat : le crave à bec rouge, qui cherche des insectes dans les pelouses rases, est revenu nicher sur la réserve après de longues années d'absence. Depuis 2025, avec l'Office français de la biodiversité, un chantier restaure six hectares de landes sèches, suivies pendant trois ans pour en mesurer l'effet.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un fourgon pour accueil', text: "Pendant des années, les visiteurs étaient accueillis dans un vieux fourgon garé à l'entrée. Il n'a été remplacé qu'en 2001 par un petit stand d'accueil, plus discret." },
        { title: 'Les boulettes du Prestige', text: "Au printemps 2003, des boulettes de fioul échappées des cuves du pétrolier Prestige ont souillé les criques de la réserve, comme Porz Hir et Porz ar Wreg. Les oiseaux de mer, eux, ont réussi leur saison." },
        { title: 'Le dernier couple de corbeaux', text: "En 2003, le dernier couple de grands corbeaux du secteur a disparu en plein élevage de ses petits. L'espèce, autrefois bien installée dans le Cap Sizun, y est devenue rarissime." },
        { title: 'De 350 à 42 000 visiteurs', text: "350 visiteurs en 1959, 11 000 en 1966, 28 000 en 1969, puis 42 000 par an dans les années 1980. Depuis, la fréquentation a baissé, à 11 300 visiteurs en 2008, à mesure que les pingouins, vedettes du site, se raréfiaient." },
        { title: '90 % de mer', text: "Avec sa partie marine, qui s'avance jusqu'à un mille nautique au large, la réserve couvre plus de 560 hectares, dont 90 % en mer. La partie terrestre, elle, compte une cinquantaine d'hectares." },
        { title: '40 ans de moutons', text: "En juin 2026, la réserve a fêté les 40 ans du pâturage par les moutons avec une grande « Fête de la lande et du mouton »." },
        { title: 'Pourquoi « Cap Sizun » ?', text: "En breton, le Cap se dit Ar C'hab, du latin caput, « tête » : la mention figure déjà dans le nom de Cléden en 1314. Sizun, lui, viendrait de l'île de Sein, Enez-Sun en breton, dont il serait la forme pleine, même si son origine reste incertaine. Les gens du Cap sont les Kapiz, les « Capistes » : ur C'haper pour un homme, ur Gapenn pour une femme." },
      ],
    },
  ],
  timeline: [
    { year: 'v. 1930', text: 'Des milliers de pingouins et de guillemots recensés sur les falaises.' },
    { year: '1957', text: 'Le 3 juillet, Michel-Hervé Julien et Albert Lucas assistent à un massacre d\'oiseaux au nid : le projet de réserve est lancé.' },
    { year: '1959', text: 'Inauguration de la réserve, le 14 juin.' },
    { year: '1972', text: 'Premiers achats de terrains par le Département du Finistère.' },
    { year: '1986', text: 'Arrivée des moutons pour entretenir la lande.' },
    { year: '2003', text: 'Boulettes de fioul du Prestige dans les criques ; disparition du dernier couple de grands corbeaux.' },
    { year: '2025', text: 'Début de la restauration de six hectares de landes avec l\'OFB.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/8/8f/388_Goulien.jpg/1280px-388_Goulien.jpg`,
      caption: 'Lande fleurie et falaises près de « Ti Félix », à Goulien.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:388_Goulien.jpg',
    },
    {
      src: `${C}/thumb/a/a1/382_Goulien.jpg/1280px-382_Goulien.jpg`,
      caption: 'Les falaises de Goulien, entre le vallon de Kerisit et « Ti Félix ».',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:382_Goulien.jpg',
    },
    {
      src: `${C}/thumb/5/5a/392_Goulien.jpg/1280px-392_Goulien.jpg`,
      caption: 'Les falaises entre Ménez Kermaden et la pointe de Penharn.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:392_Goulien.jpg',
    },
    {
      src: `${C}/thumb/b/b6/528_Beuzec-Cap-Sizun.jpg/1280px-528_Beuzec-Cap-Sizun.jpg`,
      caption: 'Îlots rocheux et falaises de la côte nord du Cap Sizun.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:528_Beuzec-Cap-Sizun.jpg',
    },
    {
      src: `${C}/thumb/6/62/455_Beuzec-Cap-Sizun.jpg/1280px-455_Beuzec-Cap-Sizun.jpg`,
      caption: 'Un îlot rocheux au pied des falaises de la côte nord.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:455_Beuzec-Cap-Sizun.jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'hike', title: 'Accès', text: 'Sentier de visite en accès libre et gratuit toute l\'année, relié au GR34. Chiens interdits, même tenus en laisse.' },
    { icon: 'users', title: 'Visites guidées', text: 'Aux vacances de printemps et en été, visites de deux heures sans réservation, le lundi à 14 h et le mercredi à 10 h, devant l\'entrée de la réserve. Groupes sur réservation auprès de Bretagne Vivante.' },
    { icon: 'warn', title: 'Bon à savoir', text: 'Les oiseaux de mer nichent au printemps : c\'est la meilleure saison. Restez sur le sentier, les falaises sont hautes.' },
  ],
  sources: [
    { label: "Office public de la langue bretonne : les noms de lieux de Cléden-Cap-Sizun, Kledenn-ar-C'hab (2009)", url: 'https://www.brezhoneg.bzh/include/viewFile.php?idtf=3422&path=d9%2F3422_955_Anviou-lec-h-Kledenn-ar-C-hab.pdf' },
    { label: 'Wikipédia : Réserve du cap Sizun', url: 'https://fr.wikipedia.org/wiki/R%C3%A9serve_du_cap_Sizun' },
    { label: 'Réserve du Cap Sizun (Bretagne Vivante) : présentation', url: 'https://www.reserve-cap-sizun.org/' },
    { label: 'Réserve du Cap Sizun : les grandes étapes', url: 'https://www.reserve-cap-sizun.org/les-grandes-etapes.php' },
    { label: 'Réserve du Cap Sizun : infos pratiques', url: 'https://www.reserve-cap-sizun.org/infos-pratiques.php' },
    { label: 'Office de tourisme Cap Sizun – Pointe du Raz : la réserve du Cap Sizun', url: 'https://www.capsizuntourisme.fr/en/cap-sizun-pointe-du-raz/our-top-spots/cap-sizun-nature-reserve' },
    { label: 'Office français de la biodiversité : restauration de landes sur la réserve associative du cap Sizun', url: 'https://ofb.gouv.fr/restauration-de-landes-sur-la-reserve-associative-du-cap-sizun' },
    { label: 'Bretagne Vivante : oiseaux marins nicheurs de Bretagne, bilan 2023', url: 'https://www.bretagne-vivante.org/wp-content/uploads/2025/03/OiseauxMarinsNicheursBretagne2023.pdf' },
    { label: 'Préfecture du Finistère : document d\'objectifs Natura 2000 du Cap Sizun (2022)', url: 'https://www.cap-sizun.bzh/wp-content/uploads/2024/11/DOCOB-Cap-Sizun-Volume-1-Cadre-2022-12-12_v2.pdf' },
    { label: 'Bretagne Vivante : annuaire des réserves 2003, Cap Sizun', url: 'https://pmb.bretagne-vivante.org/pmb/opac_css/doc_num.php?explnum_id=8670' },
  ],
  pois: [],
};
