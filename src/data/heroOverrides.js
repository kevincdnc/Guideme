// Photos principales du Cap Sizun (lumineuses, colorées, bonnes en carré), Wikimedia Commons.
// L'ancienne photo principale est conservée en tête des autres photos.
const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/'; // aussi lu par le script de pré-rendu (Node)
const LOCAL = (f) => `${BASE}photos/${f}`;
// Photos fournies par l'équipe GuideMe.bzh (provenance et droits à préciser dans « credit »)
const TEAM = 'Photo fournie par GuideMe.bzh';

export const HERO_OVERRIDES = {
  'phare-vieille': [
    { src: LOCAL('phare-vieille-3.webp'), alt: 'Le phare de la Vieille vu du ciel, sur son rocher cerné par les remous du raz de Sein', credit: TEAM },
    { src: LOCAL('phare-vieille.webp'), alt: 'Le phare de la Vieille sur son rocher au milieu du raz de Sein, au coucher du soleil', credit: TEAM },
  ],
  // ordre demandé : photo principale, puis « la tour blanche coiffée de rouge » et « le phare au bout de la pointe »
  'phare-saint-mathieu': [
    { src: LOCAL('phare-saint-mathieu.webp'), alt: 'Le phare de Saint-Mathieu, rouge et blanc, devant les ruines de l\'abbaye', credit: TEAM },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_001.jpg/1280px-Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_001.jpg', alt: 'La tour blanche coiffée de rouge.', credit: 'Thomas_Fuhrmann_Jakobsthal, CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_001.jpg' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_002.jpg/1280px-Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_002.jpg', alt: 'Le phare au bout de la pointe.', credit: 'Thomas_Fuhrmann_Jakobsthal, CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Plougonvelin_-_phare_de_Saint-Mathieu_-_in_July_2026_002.jpg' },
  ],
  // Liste = plusieurs photos de couverture successives, dans cet ordre (respecté tel quel en couverture) : la première est la couverture, les suivantes viennent juste après dans le carrousel
  'phare-petit-minou': [
    { src: LOCAL('phare-petit-minou-2.webp'), alt: 'Le phare du Petit Minou et sa passerelle au-dessus d\'une mer turquoise, sous un ciel rose', credit: TEAM },
    { src: LOCAL('phare-petit-minou.webp'), alt: 'Le phare du Petit Minou et sa passerelle à l\'entrée du goulet de Brest', credit: TEAM },
  ],
  'locronan': { src: LOCAL('locronan.webp'), alt: 'Une ruelle de Locronan bordée d\'hortensias, avec l\'église Saint-Ronan en fond', credit: TEAM },
  'phare-sein': { src: LOCAL('phare-sein.webp'), alt: 'Le grand phare de l\'île de Sein, blanc à sommet noir', credit: TEAM },
  'phare-tevennec': { src: LOCAL('phare-tevennec.webp'), alt: 'Le phare de Tévennec sur son îlot, battu par les vagues du raz de Sein', credit: TEAM },
  'phare-jument': { src: LOCAL('phare-jument.webp'), alt: 'Le phare de la Jument enveloppé par une vague de tempête', credit: TEAM },
  // 2e image (portrait au centre de la couverture) : la coupe gravée du phare, demandée par l'équipe
  'phare-ar-men': [
    { src: LOCAL('phare-ar-men.webp'), alt: 'Le phare d\'Ar-Men au milieu de la mer, sur la chaussée de Sein', credit: TEAM },
    { src: LOCAL('phare-ar-men-gravure-2.webp'), alt: 'Coupe du phare d\'Ar-Men : les étages des gardiens empilés dans la tour, sur son rocher. Gravure du XIXe siècle.', credit: 'Dessin de Sellier, gravure du XIXe siècle, domaine public' },
  ],
  'phare-kereon': { src: LOCAL('phare-kereon.webp'), alt: 'Le phare de Kéréon en pleine mer, dans le passage du Fromveur', credit: TEAM },
  'phare-ile-vierge': { src: LOCAL('phare-ile-vierge.webp'), alt: 'Le grand phare de l\'île Vierge et l\'ancien phare blanc, face aux abers', credit: TEAM },
  'phare-eckmuhl': { src: LOCAL('phare-eckmuhl.webp'), alt: 'Le phare d\'Eckmühl au-dessus du port de Saint-Pierre à Penmarc\'h', credit: TEAM },
  'pointe-du-raz': [
    { src: LOCAL('pointe-du-raz-2.webp'), alt: 'Vue aérienne de la pointe et de ses falaises dorées avancées dans la mer', credit: TEAM },
    { src: LOCAL('pointe-du-raz-3.webp'), alt: 'La Vieille et ses rochers au milieu du raz de Sein, vus depuis la pointe', credit: TEAM },
    { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/0_La_Pointe_du_Raz_%C3%A0_Plogoff_%285%29.JPG/1280px-0_La_Pointe_du_Raz_%C3%A0_Plogoff_%285%29.JPG", alt: "La pointe du Raz, rochers et bruyère face à la mer", credit: "Jean-Pol Grandmont, CC BY 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:0_La_Pointe_du_Raz_%C3%A0_Plogoff_%285%29.JPG" },
  ],
  'baie-des-trepasses': [
    { src: LOCAL('baie-des-trepasses-1.webp'), alt: 'La plage de la baie des Trépassés au soleil couchant, entre ses deux pointes', credit: TEAM },
    { src: LOCAL('baie-des-trepasses-2.webp'), alt: "L'hôtel de la Baie des Trépassés face à la plage et à la pointe du Van", credit: TEAM },
    { src: LOCAL('baie-des-trepasses-3.webp'), alt: 'Les falaises de la pointe du Van plongeant dans une mer turquoise, au-dessus de la baie', credit: TEAM },
    { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/285_La_Baie_des_Tr%C3%A9pass%C3%A9s_vue_depuis_la_route_venant_de_la_Pointe_du_Van.JPG/1280px-285_La_Baie_des_Tr%C3%A9pass%C3%A9s_vue_depuis_la_route_venant_de_la_Pointe_du_Van.JPG", alt: "La baie des Trépassés vue depuis la route de la pointe du Van", credit: "Moreau.henri, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:285_La_Baie_des_Tr%C3%A9pass%C3%A9s_vue_depuis_la_route_venant_de_la_Pointe_du_Van.JPG" },
  ],
  'pointe-du-van': [
    { src: LOCAL('pointe-du-van-1.webp'), alt: 'Le sentier pavé de la pointe du Van dans la lande dorée, au bord des falaises', credit: TEAM },
    { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/259_Entre_Saint-They_et_Castelmeur.jpg/1280px-259_Entre_Saint-They_et_Castelmeur.jpg", alt: "Falaises et mer turquoise entre la chapelle Saint-They et Castelmeur", credit: "Moreau.henri, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:259_Entre_Saint-They_et_Castelmeur.jpg" },
  ],
  'audierne': [
    { src: LOCAL('audierne-1.webp'), alt: 'Audierne vue du ciel : la jetée, le port et les bancs de sable du Goyen', credit: TEAM },
    { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/907_Goyen_Locqu%C3%A9ran.jpg/1280px-907_Goyen_Locqu%C3%A9ran.jpg", alt: "Bateaux sur le Goyen à Locquéran, Audierne", credit: "Moreau.henri, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:907_Goyen_Locqu%C3%A9ran.jpg" },
    { src: LOCAL('audierne-3.webp'), alt: "Les quais d'Audierne et le port de plaisance sur le Goyen", credit: TEAM },
  ],
  'menez-dregan': [
    { src: LOCAL('menez-dregan-2.webp'), alt: "Le dolmen de Menez Dregan, à Plouhinec, au bord de la falaise face à l'océan", credit: TEAM },
    { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Plouhinec_-_M%C3%A9nez_Dr%C3%A9gan.jpg/1280px-Plouhinec_-_M%C3%A9nez_Dr%C3%A9gan.jpg", alt: "Le site de Menez Dregan à Plouhinec, au bord de la mer", credit: "Tilly antoine, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Plouhinec_-_M%C3%A9nez_Dr%C3%A9gan.jpg" },
  ],
  'pointe-du-millier': { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/266_Pointe_du_Millier.jpg/1280px-266_Pointe_du_Millier.jpg", alt: "La pointe du Millier et la baie de Douarnenez", credit: "Moreau.henri, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:266_Pointe_du_Millier.jpg" },
};

// Fiches dont l'ancienne photo principale ne doit plus apparaître du tout (ni en couverture ni dans le carrousel)
export const DROP_OLD_HERO = new Set(['phare-saint-mathieu']);
