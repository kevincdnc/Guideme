// Données structurées des phares (schéma : src/data/schema/fiche.js), extraites des fiches actuelles
// le 30 novembre 2026, puis relues. Sources : celles de chaque fiche (src/data/places/<id>.js),
// sauf mention contraire dans « note ». Les valeurs douteuses portent une « note » commençant par « À vérifier ».
// Pas encore utilisé par l'affichage.

const v = (val, extra = {}) => ({ v: val, ...extra });
const NR = { etat: 'non-renseigne' };
const SO = { etat: 'sans-objet' };
const INC = (note) => ({ etat: 'inconnu', ...(note ? { note } : {}) });

// En mer : pas d'accès ni de visite, accessibilité sans objet
const EN_MER = { acces: v('interdit'), visite: v('non'), pmr: SO };

function phare(id, { commune, pays, socle = {}, protections = [], ...p }) {
  return {
    id,
    socle: {
      type: v('phare'), commune: v(commune), pays: v(pays),
      acces: NR, visite: NR, pmr: NR,
      protections: v(protections),
      ...socle,
    },
    phare: {
      premierFeu: p.premierFeu ?? p.allumage, allumage: p.allumage,
      constructionDebut: p.constructionDebut ?? NR, constructionFin: p.constructionFin ?? NR,
      hauteurTour: p.hauteurTour ?? NR, hauteurFeu: p.hauteurFeu ?? NR, portee: p.portee ?? NR,
      feuCouleurs: p.feuCouleurs ?? NR, feuRythme: p.feuRythme ?? NR, feuGroupe: p.feuGroupe ?? NR, feuPeriode: p.feuPeriode ?? NR,
      situation: p.situation ?? NR, finGardiennage: p.finGardiennage ?? NR, marches: p.marches ?? NR,
      protectionMH: p.protectionMH ?? NR, protectionAnnee: p.protectionAnnee ?? NR,
      materiau: p.materiau ?? NR, frequentation: p.frequentation ?? NR, frequentationAnnee: p.frequentationAnnee ?? NR,
    },
    sources: [],
  };
}

export const PHARES = [
  phare('phare-eckmuhl', {
    commune: 'Penmarc\'h', pays: 'pays-bigouden', socle: { acces: v('payant') }, protections: [{ type: 'mh-classe', annee: '2011' }],
    premierFeu: v('1835', { note: 'Phare de Penmarc\'h, mis en service en 1835, voisin de la tour actuelle' }),
    allumage: v('1897-10-17'), constructionDebut: v('1893'), constructionFin: v('1897'),
    hauteurTour: v(60), hauteurFeu: v(64.8), portee: v(23.5),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(5),
    situation: v('cote'), finGardiennage: v('2007-10-19'),
    marches: v(307, { note: 'À vérifier : la fiche dit 307 marches jusqu\'à la lanterne, mais aussi 290 marches jusqu\'à la salle de veille' }),
    protectionMH: v('classe'), protectionAnnee: v('2011'), materiau: v('granit de Kersanton'),
    frequentation: v(55000, { approx: true, note: 'Près de 55 000 entrées payantes' }), frequentationAnnee: v('2009'),
  }),
  phare('phare-ar-men', {
    commune: 'Île-de-Sein', pays: 'cap-sizun', socle: EN_MER, protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1881-08-30'), constructionDebut: v('1867'), constructionFin: v('1881', { note: 'Renforcé de 1897 à 1902' }),
    hauteurTour: v(33.5, { note: '37 m au total' }), hauteurFeu: v(29), portee: v(23),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(3), feuPeriode: v(20),
    situation: v('en-mer'), finGardiennage: v('1990-04-10'), marches: NR,
    protectionMH: v('classe'), protectionAnnee: v('2017'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-tevennec', {
    commune: 'Île-de-Sein', pays: 'cap-sizun', socle: { ...EN_MER }, protections: [{ type: 'mh-inscrit', annee: '2015' }],
    allumage: v('1875-03-15'), constructionDebut: v('1869'), constructionFin: v('1874'),
    hauteurTour: v(11), hauteurFeu: v(29.5),
    portee: INC('Feu de chenal à secteurs : portée non indiquée dans la fiche'),
    feuCouleurs: v(['blanc', 'rouge']), feuRythme: v('secteurs'), feuGroupe: INC(), feuPeriode: INC(),
    situation: v('ilot'), finGardiennage: v('1910', { note: 'Automatisation au gaz' }),
    protectionMH: v('inscrit'), protectionAnnee: v('2015'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-vieille', {
    commune: 'Plogoff', pays: 'cap-sizun', socle: EN_MER, protections: [{ type: 'mh-inscrit', annee: '2015' }],
    allumage: v('1887-09-15'), constructionDebut: v('1882'), constructionFin: v('1887'),
    hauteurTour: v(26.9), hauteurFeu: v(33.9), portee: v(15),
    feuCouleurs: v(['blanc', 'rouge', 'vert']), feuRythme: v('secteurs'), feuGroupe: INC(), feuPeriode: v(4),
    situation: v('en-mer'), finGardiennage: v('1995-11-14'),
    protectionMH: v('inscrit'), protectionAnnee: v('2015'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-sein', {
    commune: 'Île-de-Sein', pays: 'cap-sizun', socle: { acces: v('exterieurs') }, protections: [{ type: 'mh-inscrit', annee: '2015' }],
    premierFeu: v('1839-05-15', { note: 'Premier phare, détruit par les Allemands le 4 août 1944' }),
    allumage: v('1952-02', { precision: 'mois' }), constructionDebut: v('1950'), constructionFin: v('1951'),
    hauteurTour: v(52.9), hauteurFeu: v(49), portee: v(29),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(4), feuPeriode: v(25),
    situation: v('ile'), finGardiennage: INC('La fiche dit seulement « aujourd\'hui automatisé »'),
    protectionMH: v('inscrit'), protectionAnnee: v('2015'),
  }),
  phare('phare-kereon', {
    commune: 'Ouessant', pays: 'ouessant', socle: EN_MER, protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1916', { note: 'Premier allumage' }), constructionDebut: v('1907'), constructionFin: v('1916'),
    hauteurTour: v(48), hauteurFeu: v(44), portee: v(17, { note: 'Feu blanc' }),
    feuCouleurs: v(['blanc', 'rouge']), feuRythme: v('occultations'), feuGroupe: v(3, { note: 'Occultations groupées 2+1' }), feuPeriode: v(24),
    situation: v('en-mer'), finGardiennage: v('2004-01-29'),
    protectionMH: v('classe'), protectionAnnee: v('2017'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-jument', {
    commune: 'Ouessant', pays: 'ouessant', socle: EN_MER, protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1911-10-15'), constructionDebut: v('1904'), constructionFin: v('1911'),
    hauteurTour: v(47), hauteurFeu: v(41), portee: v(10),
    feuCouleurs: v(['rouge']), feuRythme: v('eclats'), feuGroupe: v(3), feuPeriode: v(12),
    situation: v('en-mer'), finGardiennage: v('1991-07-26'),
    protectionMH: v('classe'), protectionAnnee: v('2017'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-creach', {
    commune: 'Ouessant', pays: 'ouessant', socle: { acces: v('exterieurs'), visite: v('non', { note: 'Musée des Phares et Balises fermé pour rénovation, réouverture annoncée pour 2027' }) },
    protections: [{ type: 'mh-classe', annee: '2011' }],
    allumage: v('1863'), constructionDebut: v('1863'), constructionFin: v('1863'),
    hauteurTour: v(47), hauteurFeu: v(70), portee: v(30),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(2), feuPeriode: v(10),
    situation: v('ile'), finGardiennage: INC(),
    protectionMH: v('classe'), protectionAnnee: v('2011'),
    frequentation: v(16000, { approx: true, note: 'Visiteurs du musée des Phares et Balises, pas du phare' }), frequentationAnnee: v('2018'),
  }),
  phare('phare-stiff', {
    commune: 'Ouessant', pays: 'ouessant', socle: { visite: v('saison', { note: 'Des vacances de Pâques à fin septembre' }) }, protections: [{ type: 'mh-classe', annee: '2011' }],
    allumage: v('1702'), constructionDebut: v('1695', { note: 'À vérifier : la fiche dit 1695 à 1700, mais aussi « Vauban décide la construction en 1699 »' }), constructionFin: v('1700'),
    hauteurTour: v(32.4), hauteurFeu: v(91.8), portee: v(24),
    feuCouleurs: v(['rouge']), feuRythme: v('eclats'), feuGroupe: v(2), feuPeriode: v(20),
    situation: v('ile'), finGardiennage: v('1993'), marches: v(104),
    protectionMH: v('classe'), protectionAnnee: v('2011'),
  }),
  phare('phare-four', {
    commune: 'Porspoder', pays: 'bas-leon', socle: EN_MER, protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1874-03-15', { note: 'Nuit du 14 au 15 mars 1874' }), constructionDebut: v('1869'), constructionFin: v('1874'),
    hauteurTour: v(28), hauteurFeu: v(31), portee: v(24.5),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(5), feuPeriode: v(15),
    situation: v('en-mer'), finGardiennage: v('1993-10-06'),
    protectionMH: v('classe'), protectionAnnee: v('2017'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-pierres-noires', {
    commune: 'Le Conquet', pays: 'bas-leon', socle: EN_MER, protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1872-05-01'), constructionDebut: v('1867'), constructionFin: v('1871'),
    hauteurTour: INC('À vérifier : la fiche donne « 28 m (hauteur du feu) », pas la hauteur de la tour'), hauteurFeu: v(30.5), portee: v(20),
    feuCouleurs: v(['rouge']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(5),
    situation: v('en-mer'), finGardiennage: v('1992'),
    protectionMH: v('classe'), protectionAnnee: v('2017'), frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-ile-vierge', {
    commune: 'Plouguerneau', pays: 'pays-pagan', protections: [{ type: 'mh-classe', annee: '2011' }],
    premierFeu: v('1845-08-15', { note: 'Premier phare (1842-1845), toujours debout à côté' }),
    allumage: v('1902'), constructionDebut: v('1897'), constructionFin: v('1902'),
    hauteurTour: v(82.5), hauteurFeu: v(84, { note: 'À vérifier : la fiche donne aussi « foyer à 75 m » (au-dessus du sol ?)' }), portee: v(27),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(5),
    situation: v('ilot'), finGardiennage: v('2010-10-29'), marches: v(397),
    protectionMH: v('classe'), protectionAnnee: v('2011'),
  }),
  phare('phare-saint-mathieu', {
    commune: 'Plougonvelin', pays: 'bas-leon', socle: { visite: v('toute-annee', { note: 'Tous les jours en juillet et août, plusieurs jours par semaine le reste de l\'année' }) },
    protections: [{ type: 'mh-classe', annee: '2011' }],
    premierFeu: v('1689', { note: 'Lanterne vitrée fermée expérimentée sur la tour de l\'abbaye (médaille de la fiche)' }),
    allumage: v('1835-06-15'), constructionDebut: v('1835'), constructionFin: v('1835'),
    hauteurTour: v(37), hauteurFeu: v(56), portee: v(29),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(15),
    situation: v('cote'), finGardiennage: v('2006-02', { precision: 'mois' }), marches: v(163),
    protectionMH: v('classe'), protectionAnnee: v('2011'),
  }),
  phare('phare-petit-minou', {
    commune: 'Plouzané', pays: 'bas-leon', socle: { acces: v('exterieurs'), visite: v('non') },
    allumage: v('1848'), constructionDebut: v('1839'), constructionFin: v('1848'),
    hauteurTour: v(26), hauteurFeu: v(36), portee: v(19, { note: 'Feu blanc' }),
    feuCouleurs: v(['blanc', 'rouge']), feuRythme: v('eclats'), feuGroupe: v(2), feuPeriode: v(6),
    situation: v('cote'), finGardiennage: v('1989'),
    protectionMH: NR, protectionAnnee: NR,
  }),
  phare('phare-trezien', {
    commune: 'Plouarzel', pays: 'bas-leon', socle: { visite: v('saison', { note: 'Tous les jours en été' }) },
    allumage: v('1894'), constructionDebut: v('1894'), constructionFin: v('1894'),
    hauteurTour: v(37.2), hauteurFeu: v(86), portee: v(23),
    feuCouleurs: v(['blanc']), feuRythme: v('occultations'), feuGroupe: v(2), feuPeriode: v(6),
    situation: v('cote'), finGardiennage: v('1986'),
    protectionMH: NR, protectionAnnee: NR,
  }),
  phare('phare-batz', {
    commune: 'Île-de-Batz', pays: 'haut-leon', protections: [{ type: 'mh-classe', annee: '2017' }],
    allumage: v('1836-10-10'), constructionDebut: v('1834'), constructionFin: v('1836'),
    hauteurTour: v(44), hauteurFeu: v(71.65), portee: v(23),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(4), feuPeriode: v(25),
    situation: v('ile'), finGardiennage: v('1995-07', { precision: 'mois' }), marches: v(198),
    protectionMH: v('classe'), protectionAnnee: v('2017'),
  }),
  phare('phare-portzic', {
    commune: 'Brest', pays: 'bas-leon', socle: { acces: v('interdit', { note: 'Terrain militaire' }), visite: v('non'), pmr: SO },
    allumage: v('1848-01-01'), constructionDebut: v('1842'), constructionFin: v('1848'),
    hauteurTour: v(35), hauteurFeu: v(56), portee: v(20, { note: 'Feu blanc' }),
    feuCouleurs: INC('Feu à secteurs : couleurs non détaillées dans la fiche'), feuRythme: v('occultations'), feuGroupe: v(2), feuPeriode: v(10),
    situation: v('cote'), finGardiennage: v('1994'),
    protectionMH: NR, protectionAnnee: NR, frequentation: SO, frequentationAnnee: SO,
  }),
  phare('phare-kermorvan', {
    commune: 'Le Conquet', pays: 'bas-leon', socle: { visite: v('saison', { note: 'Ouvert à la visite depuis le 1er juillet 2022 ; saison à préciser' }) },
    allumage: v('1849'), constructionDebut: v('1847'), constructionFin: v('1849'),
    hauteurTour: v(20.35), hauteurFeu: v(22), portee: v(22),
    feuCouleurs: v(['blanc']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(5),
    situation: v('cote'), finGardiennage: v('1994'),
    protectionMH: NR, protectionAnnee: NR,
  }),
  phare('phare-nividic', {
    commune: 'Ouessant', pays: 'ouessant', socle: EN_MER,
    protections: [{ type: 'mh-classe', annee: '2017', note: 'Inscrit le 31 décembre 2015, classé le 20 avril 2017 avec ses deux pylônes' }],
    allumage: v('1936'), constructionDebut: v('1912'), constructionFin: v('1936'),
    hauteurTour: v(35.55, { note: 'Livre Phares en tempête : 35,50 m ; DRAC Bretagne : 32 m' }),
    hauteurFeu: INC('À vérifier : Mérimée IA29000452 donne 30,40 m « au-dessus de la mer » et une focale à 32,70 m'),
    portee: v(6, { note: 'DIRM 2025 et DRAC 2017 ; Wikipédia et Mérimée (2002) donnent 10 milles' }),
    feuCouleurs: v(['blanc']), feuRythme: { etat: 'non-renseigne', note: 'Scintillant (9 scintillements groupés), absent de la liste' }, feuGroupe: v(9), feuPeriode: v(10),
    situation: v('en-mer'), finGardiennage: { etat: 'sans-objet', note: 'Jamais gardé : automatisé dès sa conception' },
    protectionMH: v('classe'), protectionAnnee: v('2017'), materiau: v('béton armé'), frequentation: SO, frequentationAnnee: SO,
  }),
];

// Phares sans fiche à eux : Penfret est un chapitre de la fiche archipel-glenan (décembre 2026).
// Données gardées pour une future fiche ou une liste de tous les phares du Finistère.
export const PHARES_SANS_FICHE = [
  phare('phare-penfret', {
    commune: 'Fouesnant', pays: 'pays-de-l-aven', socle: { acces: v('exterieurs'), visite: v('non') }, protections: [{ type: 'mh-inscrit', annee: '2015' }],
    allumage: v('1838-10-01'), constructionDebut: v('1836'), constructionFin: v('1838'),
    hauteurTour: v(24.25), hauteurFeu: v(38.25), portee: v(20),
    feuCouleurs: v(['rouge']), feuRythme: v('eclats'), feuGroupe: v(1), feuPeriode: v(5),
    situation: v('ile'), finGardiennage: v('1993-04-30'),
    protectionMH: v('inscrit'), protectionAnnee: v('2015'),
  }),
];
