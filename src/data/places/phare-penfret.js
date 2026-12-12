// Fiche : Phare de Penfret, la sentinelle des Glénan
import { heroOf, photosOf } from './phares-media.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/'; // aussi lu par le pré-rendu (Node)

// Photo Unsplash fournie par l'équipe
const UNSPLASH = [
  {
    src: `${BASE}photos/archipel-glenan-penfret-unsplash.webp`,
    caption: 'Le phare de Penfret, en noir et blanc.',
    credit: 'Gwendal Bar, Unsplash',
    page: 'https://unsplash.com/photos/-5PJ03INqos',
  },
];

export default {
  "id": "phare-penfret",
  "available": true,
  "icon": "lighthouse",
  "tags": [
    "phare",
    "histoire"
  ],
  "title": "Phare de Penfret, la sentinelle des Glénan",
  "shortTitle": "Phare de Penfret",
  "commune": "Fouesnant · Archipel des Glénan",
  "coords": [
    -3.95278,
    47.72222
  ],
  "miniZoom": 11,
  "category": "Phare",
  "teaser": "Une tour blanche à lanterne rouge, accolée à une maison dans l'enceinte d'un ancien fort, à la pointe nord-est des Glénan. Elle a été la première à recevoir un brûleur à vapeur de pétrole.",
  "lighthouse": {
    "built": "1836 à 1838",
    "lit": "1er octobre 1838",
    "height": "24,25 m",
    "elevation": "38,25 m au-dessus de la mer",
    "range": "20 milles, environ 37 km",
    "light": "1 éclat rouge toutes les 5 secondes",
    "keepers": "Gardé jusqu'au 30 avril 1993",
    "visit": "Sur l'île de Penfret, extérieurs seulement",
    "visitors": "Chiffre non publié",
    "protection": "Classé monument historique (2017)"
  },
  "facts": [
    {
      "value": "1838",
      "label": "allumage, le 1er octobre"
    },
    {
      "value": "24,25 m",
      "label": "de hauteur de tour"
    },
    {
      "value": "37 km",
      "label": "de portée (20 milles)"
    },
    {
      "value": "1993",
      "label": "automatisation"
    }
  ],
  "records": [
    {
      "medal": "or",
      "scope": "Phares de France",
      "title": "Le premier phare de France à brûleur à vapeur de pétrole",
      "text": "En 1898, une lumière bien plus puissante.",
      "more": "En 1898, le phare de Penfret est le premier à être équipé d'un « brûleur à incandescence à vapeur de pétrole », qui augmente nettement la puissance lumineuse du feu. Ce système sera ensuite adopté sur de nombreux phares, comme Ar-Men en 1903."
    }
  ],
  "funFact": {
    "title": "42 000 francs",
    "text": "Le chantier a coûté 42 000 francs, un peu moins que les 43 583,91 francs autorisés."
  },
  "sections": [
    {
      "id": "essentiel",
      "nav": "L'essentiel",
      "title": "L'essentiel",
      "paragraphs": [
        "Le phare de Penfret se dresse à l'extrémité nord-est de l'île du même nom, à l'est de l'archipel des Glénan, sur la commune de Fouesnant. C'est une tour pyramidale tronquée, blanche, à lanterne rouge, accolée à une maison, dans l'enceinte d'un ancien fort.",
        "Construit à partir de la fin 1836, il est allumé le 1er octobre 1838. Automatisé le 30 avril 1993, il est télécontrôlé depuis Concarneau. Il est classé monument historique depuis 2017."
      ]
    }
  ],
  "timeline": [
    {
      "year": "1838",
      "text": "Allumage, le 1er octobre."
    },
    {
      "year": "1898",
      "text": "Premier brûleur à vapeur de pétrole."
    },
    {
      "year": "1993",
      "text": "Automatisation, le 30 avril."
    }
  ],
  "practical": [
    {
      "icon": "route",
      "title": "Accès",
      "text": "Vedettes vers les Glénan au départ de Concarneau, Bénodet ou Loctudy, en saison."
    }
  ],
  "sources": [
    {
      "label": "Wikipédia : Phare de Penfret",
      "url": "https://fr.wikipedia.org/wiki/Phare_de_Penfret"
    }
  ],
  "hero": heroOf('phare-penfret'),
  "photos": [...photosOf('phare-penfret'), ...UNSPLASH],
  "pois": []
};
