// Fiche : Phare du Four (Porspoder)
import { heroOf, photosOf } from './phares-media.js';

export default {
  id: 'phare-four',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire'],
  title: 'Phare du Four, entre Manche et océan',
  shortTitle: 'Phare du Four',
  commune: 'Porspoder · Roches d\'Argenton',
  coords: [-4.805, 48.5233],
  miniZoom: 10.6,
  category: 'Phare en mer',
  teaser:
    "Au bout des roches d'Argenton, une tour de granit célèbre pour les déferlantes qui l'engloutissent : son rocher est réputé lever des vagues énormes. On le disait au point de séparation entre la Manche et l'océan.",
  hero: heroOf('phare-four'),
  lighthouse: {
    built: '1869 à 1874',
    lit: 'Nuit du 14 au 15 mars 1874',
    height: '28 m',
    elevation: '31 m au-dessus de la mer',
    range: '24,5 milles, environ 45 km',
    light: '5 éclats blancs toutes les 15 secondes',
    keepers: 'Gardé jusqu\'au 6 octobre 1993',
    visit: 'Non visitable : écueil en mer, au large de la presqu\'île Saint-Laurent',
    visitors: 'Aucune : phare en mer, inaccessible',
    protection: 'Classé monument historique (2017)',
  },
  facts: [
    { value: '1874', label: 'mise en service, en mars' },
    { value: '28 m', label: 'de hauteur de tour' },
    { value: '45 km', label: 'de portée (24,5 milles)' },
    { value: '1993', label: 'départ des derniers gardiens' },
  ],
  funFact: { title: "L'optique d'origine toujours là", text: "La lanterne d'origine, qui fonctionnait aux vapeurs de pétrole, et l'optique d'origine sont toujours en place dans le phare." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le phare du Four, ou « Four d'Argenton », se dresse sur un écueil de granit de 25 mètres de diamètre, à l'extrémité sud des roches d'Argenton, au début du chenal du Four. Il est connu pour les images des déferlantes impressionnantes qui s'écrasent sur lui.",
        "En 1889, Benjamin Girard le décrit comme « le point de séparation entre la Manche et l'Océan ». Il est classé monument historique depuis 2017.",
        "Construit de 1869 à 1874, le Four est le jumeau du phare des Pierres Noires, élevé en même temps au sud de l'archipel de Molène, sous la direction des mêmes ingénieurs, dont Léonce Reynaud et Victor Fénoux. Les deux tours partagent la même forme, originale pour l'époque, qui assure leur stabilité.",
      ],
    },
    {
      id: 'chantier',
      nav: 'Le chantier',
      title: 'Un chantier endeuillé',
      paragraphs: [
        "Le rocher est retenu en 1862, mais le chantier ne commence qu'en avril 1869. La mer balaie régulièrement sa surface et ne permet que rarement d'accoster ; chaque saison commence par la réparation des dégâts de l'hiver.",
        "Dans ses derniers mois, une lame fait chavirer le canot de ravitaillement : Hervé Jézéquel, François Leborgne et le contremaître Le Brelivet se noient. Le phare entre en service dans la nuit du 14 au 15 mars 1874.",
      ],
    },
    {
      id: 'interieur',
      nav: 'À l\'intérieur',
      title: 'Cinq étages, une pièce par étage',
      paragraphs: [
        "Un escalier à vis dessert cinq pièces superposées : la réserve d'huile, la citerne d'eau douce, la cuisine, une chambre à deux lits et deux placards, puis la salle technique et la chambre de service, sous la lanterne.",
        "Frappé par la foudre en 1899, le phare a aussi connu deux drames : un gardien meurt le 13 février 1913 après avoir respiré des émanations de gazole, et le 9 décembre 1978, la vedette Ouessantine chavire pendant un ravitaillement, noyant Martin Perreaux et Jean-Yves Kernoas.",
      ],
    },
    {
      id: 'anecdotes-phares-en-tempete',
      nav: 'Anecdotes',
      title: 'Anecdotes',
      anecdotes: [
        { title: "Dessiné carré, bâti rond", text: "En 1862, l'ingénieur Armand Rousseau dessine pour le Four une tour carrée, copie du phare des Triagoz, alors en construction au large de Lannion. La forme carrée devait éviter de le confondre avec la tour ronde prévue aux Pierres-Noires. Le 21 janvier 1863, le ministère refuse et demande une tour ronde. On reprend alors les plans des Pierres-Noires : les deux phares deviennent jumeaux.", note: 7 },
        { title: "Un chantier dont personne ne voulait", text: "Sur la roche du Four, les lames s'élèvent parfois à 20 mètres. Dès que la mer est un peu formée, impossible d'accoster. Aucun entrepreneur n'accepte le chantier : l'administration le mène elle-même. En 1869, on compte 27 accostages en juin, 20 en juillet, 24 en août et 5 en septembre. Le 5 juin 1870, par mer calme, une lame renverse le canot de service. Le chantier continue même pendant la guerre franco-allemande, en 1871.", note: 6 },
        { title: "Kersanton dehors, granite de l'Aber dedans", text: "La maçonnerie du Four est achevée en 1872. Les pierres de taille du parement sont en kersanton, les moellons de remplissage en granite de l'Aber. Le parapet est posé le 6 août 1872, la lanterne le 16 août.", note: 4 },
        { title: "De trois à deux gardiens", text: "Dans cette tour très étroite, trois gardiens se relaient jusqu'en 1910, puis deux. Les derniers, Louis Magueur et Bruno Gélébart, quittent le phare en octobre 1993, à l'automatisation.", note: 5 },
      ],
    },
  ],
  timeline: [
    { year: '1869', text: 'Début du chantier, en avril.' },
    { year: '1874', text: 'Mise en service, dans la nuit du 14 au 15 mars.' },
    { year: '1899', text: 'Le phare est frappé par la foudre.' },
    { year: '1978', text: 'Naufrage de la vedette de ravitaillement, deux morts.' },
    { year: '1993', text: 'Automatisation, le 6 octobre.' },
  ],
  photos: photosOf('phare-four'),
  // Accessibilité (carte d'identité) : phare en mer, fermé au public ; règle GuideMe pour le cocher « visité »
  access: { level: 'non', label: 'Phare en mer', text: "Phare en mer, inaccessible au public. Pour le compter comme visité sur GuideMe, il suffit de l'avoir vu de tes yeux, assez près pour te prendre en photo avec lui : depuis la côte ou lors d'une sortie en mer." },
  practical: [
    { icon: 'warn', title: 'Phare en mer', text: 'Inaccessible au public.' },
    { icon: 'hike', title: "Où l'apercevoir", text: "Depuis le sentier côtier de Porspoder et d'Argenton (Landunvez), surtout par gros temps." },
  ],
  sources: [{ label: 'Wikipédia : Phare du Four', url: 'https://fr.wikipedia.org/wiki/Phare_du_Four' },
    { label: "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 42 et 43 ; p. 43" }],
  pois: [],
};
