// Fiche : Phare de la Jument (Ouessant)
import { heroOf, photosOf } from './phares-media.js';

export default {
  id: 'phare-jument',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire', 'legende'],
  title: 'Phare de la Jument, la star des tempêtes',
  shortTitle: 'Phare de la Jument',
  commune: 'Ouessant · Mer d\'Iroise',
  coords: [-5.13386, 48.42223],
  miniZoom: 9.8,
  category: 'Phare en mer',
  teaser:
    "Au sud-ouest d'Ouessant, une tour fissurée, haubanée au fond de la mer par des câbles d'acier. Le 21 décembre 1989, une photo de Jean Guichard la montre engloutie par une vague, le gardien sur le pas de la porte : elle a fait le tour du monde.",
  hero: heroOf('phare-jument'),
  lighthouse: {
    built: '1904 à 1911',
    lit: '15 octobre 1911',
    height: '47 m',
    elevation: '41 m au-dessus de la mer',
    range: '10 milles, environ 18 km',
    light: '3 éclats rouges toutes les 12 secondes',
    keepers: 'Gardé jusqu\'au 26 juillet 1991',
    visit: 'Non visitable : récif en mer, au sud-ouest d\'Ouessant',
    visitors: 'Aucune : phare en mer, inaccessible',
    protection: 'Classé monument historique (2017)',
  },
  facts: [
    { value: '1911', label: 'allumage, le 15 octobre' },
    { value: '47 m', label: 'de hauteur de tour' },
    { value: '18 km', label: 'de portée (10 milles)' },
    { value: '1991', label: 'départ des derniers gardiens' },
  ],
  records: [
    {
      medal: 'or', scope: 'Monde', title: 'Mondialement célèbre en photo',
      text: 'Grâce aux clichés de Jean Guichard, le 21 décembre 1989.',
      more: "Le 21 décembre 1989, le photographe Jean Guichard, à bord d'un hélicoptère, prend une série de sept clichés de la Jument balayée par une vague déferlante, alors que le gardien Théodore Malgorn se tient sur le pas de la porte. Ces images ont rendu le phare mondialement célèbre ; l'une d'elles apparaît même dans le film Les Infiltrés de Martin Scorsese, en 2006.",
    },
    {
      medal: 'argent', scope: 'Iroise', title: '31 naufrages en 16 ans',
      text: "Entre 1888 et 1904, dans le seul passage du Fromveur.",
      more: "Le phare marque l'entrée du passage du Fromveur, où trente et un navires ont été perdus entre 1888 et 1904. Le plus connu, le paquebot anglais Drummond Castle, a heurté la roche des Pierres Vertes dans la nuit du 16 au 17 juin 1896 : 258 morts, trois survivants seulement.",
    },
  ],
  funFact: { title: 'Un phare tenu par des câbles', text: "Fissurée dès sa première tempête, la tour a été cuirassée de béton armé, puis haubanée en 1934 par trois câbles d'acier d'une trentaine de mètres, ancrés au fond." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le phare de la Jument se dresse au sud-ouest d'Ouessant, sur le récif d'Ar Gazeg, « la jument » en breton. Il marque l'entrée du passage du Fromveur, aux courants violents. Il est classé monument historique depuis 2017.",
        "Il doit son existence au legs de 400 000 francs de Charles-Eugène Potron, voyageur et membre de la Société de géographie de Paris, à condition qu'il soit bâti dans les sept ans suivant sa mort, et qu'on grave son nom sur le granit.",
      ],
    },
    {
      id: 'chantier',
      nav: 'Le chantier',
      title: 'Une course contre le testament',
      paragraphs: [
        "La première année, les ouvriers ne peuvent travailler que 52 heures sur le rocher. Pour respecter le délai du testament, l'administration presse les ingénieurs et affrète plus de matériel. Le chantier est dirigé par Georges Clet Heurté, natif de Primelin, qui avait travaillé à l'île Vierge.",
        "Le phare est achevé avec sept mois de retard, sur une assise plus petite que prévu. Le feu est allumé le 15 octobre 1911. Dès la tempête du 21 au 23 décembre suivant, la tour vibre, le mercure déborde de sa cuve et les vitres de la lanterne se fendent. Le fût restera fissuré.",
      ],
    },
    {
      id: 'tempetes',
      nav: 'Les tempêtes',
      title: 'Au cœur des tempêtes',
      paragraphs: [
        "En septembre 1974, une vague brise la lanterne, emporte la lampe et dévale l'escalier. Les gardiens Jean-Claude Roger et Noël Violant se réfugient dans la cuisine après avoir ouvert la porte pour évacuer l'eau, puis passent la nuit à récupérer le mercure échappé de la cuve.",
        "Le phare est automatisé le 26 juillet 1991. En 2014, la cuve de mercure déborde encore pendant une tempête ; la lanterne est remplacée en 2015 par une optique à LED, et un panneau solaire est installé en 2023.",
      ],
    },
    {
      id: 'anecdotes-phares-en-tempete',
      nav: 'Anecdotes',
      title: 'Anecdotes',
      anecdotes: [
        { title: "Allumé en cachette des héritiers", text: "Le testament de Charles Eugène Potron, ouvert le 27 mars 1904, fixe un délai : si le phare n'est pas construit dans les six à sept ans, les 400 000 francs iront à la Société centrale de sauvetage des naufragés. Le chantier prend du retard. En 1911, on baptise même le nouveau bateau de service Eugène Potron, pour rassurer le notaire. La date limite du 28 mars 1911 passe sans que la tour soit finie. Le directeur des Phares, Ribière, fait alors allumer le feu sur la tour inachevée et cache son état aux héritiers. Le feu est inauguré le 15 octobre 1911, au milieu des maçons, serruriers et charpentiers encore au travail.", note: 9 },
        { title: "Dix-sept accostages en une saison", text: "Sur la roche de la Jument, on ne peut travailler que par mer calme. Lors de la première campagne, à la fin de l'été 1904, les ouvriers n'accostent que 17 fois. En 1905, une soixantaine de sorties donnent 206 heures de travail, juste de quoi commencer le soubassement. En 1906, on ne compte que 39 accostages. Les bateaux de travaux attendent les accalmies au port de Lampaul, à Ouessant.", note: 5 },
        { title: "Au départ, une simple tourelle", text: "Après le naufrage du Drummond Castle, en 1896, la commission des Phares veut entourer l'archipel d'Ouessant de feux. Le premier projet ne prévoit que de simples tourelles en béton, à feu automatique, sur les roches de la Jument, des Pierres-Vertes et de Men-Tensel. Le legs de Charles Eugène Potron change tout : comme les travaux préparatoires sont déjà faits à la Jument, on y construit un phare de premier ordre.", note: 6 },
        { title: "Les deux derniers gardiens", text: "Le 26 juillet 1991, les deux derniers gardiens de la Jument, Théo Malgorn et Jean Grunweiser, quittent le phare pour la dernière fois. La tour avait été renforcée de 1912 à 1924, puis fixée à la roche en 1934 par trois câbles intérieurs scellés sous tension.", note: 4 },
      ],
    },
  ],
  timeline: [
    { year: '1896', text: 'Naufrage du Drummond Castle, 258 morts.' },
    { year: '1911', text: 'Allumage du feu, le 15 octobre.' },
    { year: '1917', text: 'Feu éteint pour cuirasser la base de béton armé.' },
    { year: '1934', text: 'La tour est haubanée par trois câbles d\'acier.' },
    { year: '1989', text: 'Les photos de Jean Guichard, le 21 décembre.' },
    { year: '1991', text: 'Automatisation, le 26 juillet.' },
  ],
  photos: photosOf('phare-jument'),
  // Accessibilité (carte d'identité) : phare en mer, fermé au public ; règle GuideMe pour le cocher « visité »
  access: { level: 'non', label: 'Phare en mer', text: "Phare en mer, inaccessible au public. Pour le compter comme visité sur GuideMe, il suffit de l'avoir vu de tes yeux, assez près pour te prendre en photo avec lui : depuis la côte ou lors d'une sortie en mer." },
  practical: [
    { icon: 'warn', title: 'Phare en mer', text: 'Inaccessible au public.' },
    { icon: 'hike', title: "Où l'apercevoir", text: "Depuis la côte sud-ouest d'Ouessant, à pied ou à vélo depuis le bourg de Lampaul." },
  ],
  sources: [{ label: 'Wikipédia : Phare de la Jument', url: 'https://fr.wikipedia.org/wiki/Phare_de_la_Jument' },
    { label: "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 10 ; p. 8 et 10" }],
  pois: [],
};
