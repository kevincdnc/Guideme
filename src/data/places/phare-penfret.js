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
    "protection": "Inscrit monument historique (2015)"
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
        "Construit à partir de la fin 1836, il est allumé le 1er octobre 1838. Automatisé le 30 avril 1993, il est télécontrôlé depuis Concarneau. Le phare et le fort sont inscrits monuments historiques depuis le 31 décembre 2015."
      ]
    },
    {
      "id": "histoire",
      "nav": "Histoire",
      "title": "Un phare dans un fort",
      "paragraphs": [
        "Penfret intéresse très tôt les marins : l'île a des puits d'eau douce et des mouillages abrités. En 1795, Jacques Cambry note déjà : « Au milieu de cette île est un puits d'eau douce. » Selon lui, la meilleure de ses quatre anses, celle de Porniqueul, offre un bon mouillage, mais devient dangereuse par coup de vent. Le phare y est le premier feu des Glénan. Son projet est dressé par l'ingénieur de Kermel et présenté le 17 janvier 1836, puis approuvé par le ministre le 7 septembre 1836. Les travaux sont confiés à l'entreprise Lavaurs. Au 1er janvier 1837, la liste officielle des phares de France montre la tour « en construction » sur « un monticule de la pointe N. » de l'île, pour un allumage prévu « vers la fin de 1838 ». Le granit des moellons vient d'une carrière ouverte sur l'île, et le terrain est cédé gratuitement par son propriétaire.",
        "Dès 1825, une commission de défense des côtes envisage un fort pour protéger le passage et les mouillages. Il est bâti de 1841 à 1847, autour du phare déjà en service : son enceinte crénelée, entourée de fossés, sert depuis de socle à la tour. En 1880, trois maisons accolées sont construites pour loger les gardiens. En 1894, le journaliste Ardouin-Dumazet décrit une tour carrée « d'un blanc éblouissant », haute de 22 mètres, dont le feu porte à 17 milles. La maison des gardiens se trouve alors au centre de l'île, à l'abri du vent.",
        "Le feu a changé plusieurs fois de combustible : huile végétale en 1838, huile minérale vers 1875, vapeur de pétrole, gaz à partir de 1937. En 1951, il passe à l'électricité, produite sur place par un groupe électrogène et une éolienne de 1 800 watts. Des panneaux solaires sont installés en octobre 1992. Depuis 2012, l'association Plein Phare sur Penfret entretient le fort."
      ]
    },
    {
      "id": "insolite",
      "nav": "Insolite",
      "title": "Anecdotes insolites",
      "anecdotes": [
        {
          "title": "Un feu blanc devenu rouge",
          "text": "En 1838, le phare montre un feu fixe blanc, varié par des éclats toutes les quatre minutes. Le 20 janvier 1899, une nouvelle optique lui donne le feu rouge à un éclat toutes les cinq secondes qu'il a gardé depuis.", note: 5, theme: 'patrimoine'
        },
        {
          "title": "Le canot des gardiens",
          "text": "Le 20 décembre 1891, le canot des gardiens du phare de Penfret fait naufrage. Trois hommes se noient : deux marins-pêcheurs et un gardien de phare.", note: 4, theme: 'drames-mer'
        },
        {
          "title": "Un second feu pour un danger",
          "text": "Le 18 avril 1938, un feu supplémentaire est ajouté pour signaler un danger dans le secteur dit « en Ero ». Aujourd'hui encore, un feu blanc directionnel éclaire un étroit secteur de 20 degrés.", note: 4, theme: 'patrimoine'
        },
        {
          "title": "Les trois derniers gardiens",
          "text": "Le 30 avril 1993, jour de l'automatisation, les trois derniers gardiens quittent le phare : Jean-Claude Amaudru, Serge Coatmeur et Guy Cajean.", note: 6, theme: 'personnages', une: true
        },
        {
          "title": "Prisonniers des Anglais à Penfret",
          "text": "Le 25 mai 1809, pendant les guerres contre l'Angleterre, les Anglais capturent un bateau de pêche de Pont-Aven. Son équipage est emmené prisonnier sur l'île de Penfret, alors tenue par eux.", note: 6, theme: 'guerres', une: true
        },
        {
          "title": "Le granit de Penfret pour un autre phare",
          "text": "En 1894, le journaliste Ardouin-Dumazet débarque à Penfret. À la cale, une grosse embarcation charge des pierres destinées à la construction d'un nouveau phare à Penmarc'h. Le granit de Penfret se débite facilement, et les abords de la cale sont devenus une carrière. Il décrit Penfret comme la plus vaste île du groupe : 1 600 mètres de long sur 500 de large.", note: 7, theme: 'patrimoine', une: true
        },
        {
          "title": "Des canons contre les sous-marins",
          "text": "En 1930, le journaliste Jean Courcuff trouve sur Penfret un phare avec ses deux gardiens, et un sémaphore avec un chef guetteur et un guetteur. Pendant la Première Guerre mondiale, raconte-t-il, une batterie destinée à tirer sur les sous-marins avait été installée dans le fort. L'un des gardiens, Louis Quéméré, est le fils du couple Quéméré de l'île aux Moutons : « l'on a la vocation dans la famille », note le journaliste.", note: 6, theme: 'guerres'
        },
        {
          "title": "Un cargo pour le Japon",
          "text": "Le 18 décembre 1943, le Pietro Orseolo, un cargo italien de 6 344 tonneaux au mouillage dans l'anse du Cabellou, en baie de Concarneau, est attaqué par une vingtaine d'avions anglais. Il transportait des conserves de Concarneau et du matériel pour le Japon : machines-outils, barres d'acier, gazole et même des véhicules blindés. En tentant de s'échapper, il coule au nord de l'île de Penfret.", note: 7, theme: 'guerres'
        },
        {
          "title": "Des gardiens maîtres d'école",
          "text": "En 1894, le journaliste Ardouin-Dumazet constate qu'il n'y a aux Glénan « ni église, ni école ». Les gardiens du phare et du sémaphore de Penfret se sont donc faits instituteurs. Ils font la classe à leurs enfants, mais aussi à ceux des fermiers et des pêcheurs nomades de l'archipel.", note: 8, theme: 'vie-autrefois'
        },
        {
          "title": "Trente-sept habitants sur Penfret",
          "text": "En 1894, d'après Ardouin-Dumazet, trente-sept personnes vivent sur Penfret : treize à la ferme, onze au sémaphore et treize dans la maison des gardiens du phare. Les enfants sont nombreux et ont, écrit-il, « une mine superbe faisant honneur à l'air et au lait de Penfret ». Sept ou huit vaches paissent dans une prairie, et l'ajonc couvre une grande partie de l'île.", note: 7, theme: 'vie-autrefois'
        },
        {
          "title": "Un repère pour les capitaines anglais",
          "text": "En 1877, les instructions nautiques anglaises de l'éditeur Imray décrivent Penfret : une tour carrée de 72 pieds, environ 22 mètres, dont le feu blanc fixe lance un éclat toutes les quatre minutes, visible à 15 milles. Les capitaines s'en servent comme d'un alignement pour entrer à Bénodet. Il les aide aussi à éviter les écueils de la Basse an Ero, du Pignon et du banc de la Jument.", note: 7, theme: 'patrimoine'
        },
        {
          "title": "Un phare annoncé jusqu'à Washington",
          "text": "Le 8 novembre 1838, un mois après l'allumage, un journal militaire de Washington, l'Army and Navy Chronicle, publie l'avis aux navigateurs transmis par le consulat de France. Il décrit le nouveau feu de Penfret : des éclats de 8 à 10 secondes toutes les 4 minutes, visibles à 5 lieues.", note: 7, theme: 'insolite'
        }
      ]
    }
  ],
  "timeline": [
    {
      "year": "1809",
      "text": "Des pêcheurs de Pont-Aven sont retenus prisonniers par les Anglais sur l'île."
    },
    {
      "year": "1838",
      "text": "Allumage, le 1er octobre."
    },
    {
      "year": "1841",
      "text": "Début de la construction du fort autour du phare, achevé en 1847."
    },
    {
      "year": "1880",
      "text": "Construction de trois maisons pour les gardiens."
    },
    {
      "year": "1891",
      "text": "Le canot des gardiens fait naufrage, le 20 décembre : trois noyés."
    },
    {
      "year": "1898",
      "text": "Premier brûleur à vapeur de pétrole."
    },
    {
      "year": "1899",
      "text": "Nouvelle optique : le feu devient rouge, le 20 janvier."
    },
    {
      "year": "1943",
      "text": "Le cargo italien Pietro Orseolo coule au nord de l'île, le 18 décembre."
    },
    {
      "year": "1951",
      "text": "Électrification, avec un groupe électrogène et une éolienne."
    },
    {
      "year": "1993",
      "text": "Automatisation, le 30 avril."
    },
    {
      "year": "2012",
      "text": "L'association Plein Phare sur Penfret prend en charge l'entretien du fort."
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
    },
    {
      "label": "POP (Mérimée) : phare et fort de Penfret (PA29000090)",
      "url": "https://pop.culture.gouv.fr/notice/merimee/PA29000090"
    },
    {
      "label": "POP (Inventaire) : phare de Penfret, établissement de signalisation maritime n° 741/000 (IA56000334)",
      "url": "https://pop.culture.gouv.fr/notice/merimee/IA56000334"
    },
    {
      "label": "Wikipédia : Archipel des Glénan (naufrage du canot des gardiens, 1891)",
      "url": "https://fr.wikipedia.org/wiki/Archipel_des_Gl%C3%A9nan"
    },
    {
      "label": "Wikipédia : Pont-Aven (pêcheurs prisonniers à Penfret, 1809)",
      "url": "https://fr.wikipedia.org/wiki/Pont-Aven"
    },
    {
      "label": "Wikipédia : Concarneau (naufrage du Pietro Orseolo, 1943)",
      "url": "https://fr.wikipedia.org/wiki/Concarneau"
    },
    {
      "label": "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. III, p. 71-72 (île de Penfret)",
      "url": "https://archive.org/details/voyagedanslefini03camb"
    },
    {
      "label": "Victor-Eugène Ardouin-Dumazet, Voyage en France, 4e série : Les îles de l'Atlantique, I, Paris et Nancy, Berger-Levrault, 1895, ch. X, p. 203-204 et 212-213 (Penfret en 1894)",
      "url": "https://archive.org/details/voyageenfrance04ardouoft"
    },
    {
      "label": "Ponts et Chaussées, Description sommaire des phares et fanaux, Paris, 1838 (allumage de Penfret), et avis aux navigateurs repris par l'Army and Navy Chronicle, Washington, 8 novembre 1838",
      "url": "https://archive.org/details/ENPC02_OUV_8_6636_C389_1838"
    },
    {
      "label": "Ponts et Chaussées, Phares et fanaux allumés ou en construction sur les côtes de France (état au 1er janvier 1837), Paris, Imprimerie royale, 1837, p. 27 (Penfret en construction)",
      "url": "https://archive.org/details/ENPC02_OUV_8_6636_C389_1837"
    },
    {
      "label": "Imray, Laurie, Norie & Wilson, Sailing directions for the Bay of Biscay, Londres, 1877, p. 14-15 (phare de Penfret)",
      "url": "https://archive.org/details/sailingdirectio00ltdgoog"
    }
  ],
  "hero": heroOf('phare-penfret'),
  "photos": [...photosOf('phare-penfret'), ...UNSPLASH],
  "pois": []
};
