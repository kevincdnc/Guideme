// Données légères partagées (accueil, carte, fiche) : bornes, catégories, territoires, ordre éditorial.
// Séparées de places.js (contenu complet des fiches, chargé seulement à l'ouverture d'une fiche).
export const FINISTERE_BOUNDS = [
  [-5.2, 47.68], // sud-ouest (Sein, Glénan)
  [-3.38, 48.78], // nord-est (Morlaix, Locquirec)
];

// Catégories (puces de navigation au-dessus des lieux)
// Type principal d'une fiche : « Villes & villages » passe avant tout autre tag, sinon le premier tag
export const primaryTagOf = (p) => { const t = p?.tags || []; return t.includes('ville') ? 'ville' : t[0]; };
export const TAGS = [
  { id: 'nature', type: 'nature', label: 'Site naturel', plural: 'Sites naturels', icon: 'tNature' },
  { id: 'prehistoire', type: 'prehistoire', label: 'Préhistoire', plural: 'Sites préhistoriques', icon: 'tPrehistoire' },
  { id: 'phare', type: 'phare', label: 'Phare', plural: 'Phares', icon: 'tPhare' },
  { id: 'histoire', type: 'histoire', label: 'Patrimoine', icon: 'tPatrimoine' },
  { id: 'ville', type: 'villes', label: 'Villes & villages', icon: 'tVille' },
  { id: 'legende', type: 'legende', label: 'Légendaire', icon: 'tLegende' }, // sélection des spots les plus extraordinaires (records, histoires hors normes)
  { id: 'plage', type: 'plage', label: 'Plage', plural: 'Plages', icon: 'tPlage' },
  { id: 'port', type: 'port', label: 'Port', plural: 'Ports', icon: 'tPort' },
];

// Territoires : deux grands pays historiques (Léon au nord, Cornouaille au sud), chacun découpé en pays
// traditionnels (découpage d'après la carte « Bretagne, pays traditionnels », Geobreizh 2020).
// Un pays sans fiche (ids vide) est prêt mais n'est affiché nulle part. flag : drapeau dans
// public/territoires/<id>.svg (false = pas encore dessiné : on affiche celui du grand pays).
// color : couleur principale du drapeau, pour la zone sur la carte (public/territoires/zones.json).
export const GRANDS_PAYS = [
  { id: 'leon', label: 'Léon', color: '#FFE003', flag: true, pays: [
    { id: 'bas-leon', label: 'Bas Léon', color: '#e0b400', flag: true, ids: ['phare-pierres-noires', 'phare-saint-mathieu', 'phare-kermorvan', 'phare-trezien', 'phare-four', 'phare-petit-minou', 'phare-portzic'] },
    { id: 'ouessant', label: 'Ouessant', color: '#e0b400', flag: true, ids: ['phare-creach', 'phare-stiff', 'phare-jument', 'phare-kereon', 'phare-nividic'] },
    { id: 'pays-pagan', label: 'Pays Pagan', color: '#e0b400', flag: true, ids: ['phare-ile-vierge'] },
    { id: 'haut-leon', label: 'Haut Léon', color: '#e0b400', flag: true, ids: ['phare-batz'] },
  ] },
  // Drapeaux des pays de Cornouaille : même format que Léon et Cornouaille (coins arrondis compris dans le dessin)
  // showEmpty : drapeau affiché même sans spot (pour le moment)
  { id: 'cornouaille', label: 'Cornouaille', color: '#2D5FF2', flag: true, pays: [
    { id: 'cap-sizun', label: 'Cap Sizun', color: '#0173BC', flag: true, ids: ['pointe-du-raz', 'phare-vieille', 'baie-des-trepasses', 'pointe-du-van', 'phare-tevennec', 'audierne', 'menez-dregan', 'pointe-du-millier', 'reserve-cap-sizun', 'pont-croix', 'ile-de-sein', 'phare-sein', 'phare-ar-men'] },
    { id: 'pays-bigouden', label: 'Pays Bigouden', color: '#E20612', flag: true, ids: ['phare-eckmuhl', 'pointe-de-la-torche', 'tronoen', 'port-du-guilvinec', 'rochers-saint-guenole', 'chateau-pont-l-abbe', 'languidou', 'usine-a-galets-treguennec', 'sainte-marine', 'quelarn'] },
    { id: 'penn-sardin', label: 'Penn Sardin', color: '#F2B705', flag: true, ids: ['ile-tristan', 'plomarch', 'douarnenez', 'allee-couverte-lesconil', 'port-musee', 'diable-du-juch'] },
    { id: 'pays-de-l-aven', label: "Pays de l'Aven", color: '#F39200', flag: true, ids: ['concarneau', 'pont-aven', 'archipel-glenan', 'quimperle'] },
    { id: 'pays-glazik', label: 'Pays Glazik', color: '#0068B4', flag: true, ids: ['quimper', 'cathedrale-quimper', 'locmaria-quimper', 'locronan', 'menez-hom', 'sainte-anne-la-palud', 'gorges-du-stangala', 'vire-court', 'kerdevot', 'quilinen'] },
    { id: 'crozon', label: 'Presqu\'île de Crozon', color: '#2E9B3E', flag: true, ids: ['pointe-de-pen-hir', 'camaret-tour-vauban', 'alignements-lagatjar', 'abbaye-landevennec', 'grottes-de-morgat', 'ile-vierge-crozon', 'pointe-de-dinan'] },
    // Poher : Cornouaille intérieure (Carhaix, Huelgoat, monts d'Arrée, Montagnes Noires, Pleyben)
    { id: 'poher', label: 'Poher', color: '#E5000C', flag: true, ids: ['huelgoat', 'mont-saint-michel-de-brasparts', 'trevarez', 'enclos-pleyben'] },
  ] },
];
GRANDS_PAYS.forEach((g) => { g.ids = g.pays.flatMap((p) => p.ids); g.pays.forEach((p) => { p.parent = g.id; }); });
export const grandPaysOf = (r) => GRANDS_PAYS.find((g) => g.id === r?.parent);
// Liste à plat des pays traditionnels (fiche, compte, studio)
export const REGIONS = GRANDS_PAYS.flatMap((g) => g.pays);
// anciens identifiants de pays (adresses déjà partagées) → identifiant actuel
export const REGION_ALIASES = { aven: 'pays-de-l-aven', glazik: 'pays-glazik' };
export const regionOf = (id) => REGIONS.find((r) => r.ids.includes(id));

// Ordre « exceptionnel → moins exceptionnel » (classement éditorial de la liste des 100, à affiner)
export const RANK = ['pointe-du-raz', 'ile-de-sein', 'phare-ile-vierge', 'phare-ar-men', 'menez-dregan', 'phare-jument', 'phare-vieille', 'locronan', 'phare-creach',
  'phare-tevennec', 'phare-eckmuhl', 'phare-kereon', 'concarneau', 'phare-saint-mathieu', 'phare-petit-minou',
  'pointe-du-van', 'baie-des-trepasses', 'pont-aven', 'phare-kermorvan', 'phare-stiff', 'phare-sein', 'douarnenez',
  'audierne', 'phare-four', 'phare-pierres-noires', 'phare-batz', 'phare-trezien', 'phare-portzic', 'pointe-du-millier'];
