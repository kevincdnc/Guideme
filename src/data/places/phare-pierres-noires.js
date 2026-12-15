// Fiche : Phare des Pierres Noires (Le Conquet)
import { heroOf, photosOf } from './phares-media.js';

export default {
  id: 'phare-pierres-noires',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire'],
  title: 'Phare des Pierres Noires, le feu rouge de l\'Iroise',
  shortTitle: 'Phare des Pierres Noires',
  commune: 'Le Conquet · Large de Saint-Mathieu',
  coords: [-4.9117, 48.3117],
  miniZoom: 10,
  category: 'Phare en mer',
  teaser:
    "Au large de la pointe Saint-Mathieu, sur la chaussée où la Gorgone a sombré avec ses 93 hommes, une tour de granit au feu rouge. Sa lanterne aux têtes de lion de bronze a été déposée par hélicoptère et refaite à l'identique en 2018.",
  hero: heroOf('phare-pierres-noires'),
  lighthouse: {
    built: '1867 à 1871',
    lit: '1er mai 1872',
    height: '28 m (hauteur du feu)',
    elevation: '30,50 m au-dessus de la mer',
    range: '20 milles, environ 37 km',
    light: '1 éclat rouge toutes les 5 secondes',
    keepers: 'Gardé jusqu\'à son automatisation, en 1992',
    visit: 'Non visitable : récif en mer, au sud de Molène',
    visitors: 'Aucune : phare en mer, inaccessible',
    protection: 'Classé monument historique (2017)',
  },
  facts: [
    { value: '1872', label: 'inauguration, le 1er mai' },
    { value: '28 m', label: 'de hauteur du feu' },
    { value: '37 km', label: 'de portée (20 milles)' },
    { value: '1992', label: 'départ des derniers gardiens' },
  ],
  funFact: { title: 'Des LED à la place du mercure', text: "En 2018, l'ancienne lampe halogène de 250 watts, qui tournait sur une cuve de mercure installée en 1903, a été remplacée par des LED de 36 watts." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le phare des Pierres Noires se dresse au large de la pointe Saint-Mathieu, au sud de l'archipel de Molène. Il permet aux navires qui s'engagent dans le chenal du Four d'éviter, de nuit et par brume, les écueils de la chaussée des Pierres Noires.",
        "Construit de 1867 à 1871 pour 325 000 francs-or, il est inauguré le 1er mai 1872. Automatisé en 1992, il est télécontrôlé depuis le phare du Créac'h, à Ouessant. Il est classé monument historique depuis 2017.",
        "Sa tour, très légèrement tronconique, a une base très peu évasée : une forme innovante pour l'époque, que l'on retrouve sur son jumeau, le phare du Four, construit en même temps par les mêmes ingénieurs. Elle associe le granit de l'Aber-Ildut et celui de Kersanton.",
      ],
    },
    {
      id: 'histoire',
      nav: 'Histoire',
      title: 'Après la Gorgone',
      paragraphs: [
        "Le projet est approuvé en 1862, et le chantier commence en 1867. Le 18 décembre 1869, en plein chantier, la Gorgone fait naufrage sur le récif des Pierres Noires : ses 93 hommes d'équipage se noient.",
        "Son premier feu, en 1872, lance un éclat rouge toutes les dix secondes, à l'huile minérale, puis à la vapeur de pétrole dès 1903. Le phare est électrifié en 1984. Aujourd'hui, son éclat rouge revient toutes les cinq secondes, et sa corne de brume sonne deux fois par minute.",
      ],
    },
    {
      id: 'lanterne',
      nav: 'La lanterne',
      title: 'Une lanterne refaite à l\'identique',
      paragraphs: [
        "En 2017, la lanterne historique, usée par la mer, tombe trop souvent en panne. Elle est déposée par hélicoptère et confiée à une entreprise de métallerie d'art d'Ille-et-Vilaine, qui la modélise en 3D et restaure sa frise et ses têtes de lion en bronze.",
        "La nouvelle lanterne est remise en place en juillet 2018. Les travaux ont coûté 0,4 million d'euros.",
      ],
    },
    {
      id: 'anecdotes-phares-en-tempete',
      nav: 'Anecdotes',
      title: 'Anecdotes',
      anecdotes: [
        { title: "D'abord sur le Diamant", text: "Le phare ne devait pas se dresser là où il est. En 1866, un premier chantier commence sur la roche du Diamant. Mais l'écueil est trop bas sur l'eau et trop petit pour porter une tour. Le 29 juin 1867, une décision transfère le phare sur la roche voisine de la Grande-Pierre.", note: 7 },
        { title: "« Il faut faire lourd »", text: "Pour cette tour en pleine chaussée de récifs, les ingénieurs abandonnent la base évasée alors en usage. Leur mot d'ordre : « Il faut faire lourd ». Le diamètre de la base et le volume de maçonnerie atteignent presque le double des normes de l'époque. Aucun entrepreneur n'aurait accepté le chantier : l'administration le mène elle-même, en régie.", note: 8 },
        { title: "Peint en blanc pour être vu", text: "En août 1924, on trouve que la tour des Pierres-Noires se voit mal depuis la mer. Elle est donc peinte en blanc. Son jumeau, le phare du Four, garde au contraire la couleur de sa pierre.", note: 6 },
        { title: "Les trois premiers gardiens", text: "Le 1er mai 1872, le premier feu des Pierres-Noires s'allume : un éclat rouge toutes les dix secondes. Trois gardiens sont nommés pour le servir : Nicolas Kerfriden, Jules Connan et Étienne Wimmel.", note: 4 },
        { title: "Des vagues de plus de 18 mètres", text: "La bouée de mesure des Pierres-Noires enregistre la houle au large du phare. Selon les relevés cités par le livre, elle a mesuré 16,70 mètres le 6 janvier 2014, puis 18,90 mètres le 5 février 2014, pendant la tempête Petra, avec des vagues isolées jusqu'à 23 mètres.", note: 7 },
      ],
    },
  ],
  timeline: [
    { year: '1867', text: 'Début du chantier.' },
    { year: '1869', text: 'Naufrage de la Gorgone, 93 morts, le 18 décembre.' },
    { year: '1872', text: 'Inauguration, le 1er mai.' },
    { year: '1992', text: 'Automatisation.' },
    { year: '2018', text: 'Nouvelle lanterne et feu à LED.' },
  ],
  photos: photosOf('phare-pierres-noires'),
  // Accessibilité (carte d'identité) : phare en mer, fermé au public ; règle GuideMe pour le cocher « visité »
  access: { level: 'non', label: 'Phare en mer', text: "Phare en mer, inaccessible au public. Pour le compter comme visité sur GuideMe, il suffit de l'avoir vu de tes yeux, assez près pour te prendre en photo avec lui : depuis la côte ou lors d'une sortie en mer." },
  practical: [
    { icon: 'warn', title: 'Phare en mer', text: 'Inaccessible au public.' },
    { icon: 'hike', title: "Où l'apercevoir", text: 'Depuis la pointe Saint-Mathieu et la côte du Conquet.' },
  ],
  sources: [{ label: 'Wikipédia : Phare des Pierres Noires', url: 'https://fr.wikipedia.org/wiki/Phare_des_Pierres_Noires' },
    { label: "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 50 ; p. 53" }],
  pois: [],
};
