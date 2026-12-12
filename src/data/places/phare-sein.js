// Fiche : Grand phare de l'île de Sein
import { heroOf, photosOf } from './phares-media.js';

export default {
  id: 'phare-sein',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'histoire'],
  title: "Grand phare de l'île de Sein",
  shortTitle: 'Grand phare de Sein',
  commune: 'Île-de-Sein',
  coords: [-4.8664, 48.0438],
  miniZoom: 11.5,
  category: 'Phare',
  teaser:
    "Le premier phare de Sein a été soufflé par les Allemands en 1944 : ses blocs de granit jonchent encore la lande. Le grand phare actuel, reconstruit en 1950, fournit aussi l'électricité de l'île.",
  hero: heroOf('phare-sein'),
  lighthouse: {
    built: 'novembre 1949 à février 1952 (premier phare : 1836-1839)',
    lit: '16 février 1952',
    height: '50,90 m (52,90 m au-dessus de la mer)',
    elevation: '49 m au-dessus de la mer',
    range: '29 milles, environ 54 km',
    light: '4 éclats blancs toutes les 25 secondes',
    keepers: 'Gardé, aujourd\'hui automatisé',
    visit: "Sur l'île, à l'ouest du bourg, accessible à pied",
    visitors: 'Chiffre non publié',
    protection: 'Inscrit monument historique (2015)',
  },
  facts: [
    { value: '1952', label: 'allumage du phare actuel, en février' },
    { value: '50,9 m', label: 'de hauteur de tour' },
    { value: '54 km', label: 'de portée (29 milles)' },
    { value: '1944', label: 'destruction du premier phare' },
  ],
  records: [],
  funFact: { title: 'Une pierre pour de Gaulle', text: "En août 1946, lors de sa visite sur l'île, après la remise de la croix de la Libération à la commune, les Sénans offrent au général de Gaulle une pierre de leur phare détruit." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le grand phare de l'île de Sein a été reconstruit de novembre 1949 à février 1952, sur le site d'un premier phare allumé le 15 mai 1839. Avec la pointe du Raz, ce premier feu donnait l'alignement de la chaussée de Sein, avant la construction d'Ar-Men.",
        "Ce premier phare est l'œuvre des ingénieurs Léonor Fresnel, de Kermel puis Mille, entre 1836 et 1839 : une tour cylindrique de granit rose, haute d'environ 45 mètres, posée sur un soubassement de pierre de taille où logeait le gardien. Il brûlait de l'huile de colza. Comme on craignait que l'île ne soit plus ravitaillée en hiver, une petite usine de gaz d'huile est construite à son pied en 1896.",
        "Le phare d'aujourd'hui est une tour tronconique en béton lisse, posée sur un soubassement carré de pierre de taille et de béton, flanqué des logements des gardiens. Elle mesure 50,90 mètres, son feu est placé à 46,90 mètres de hauteur et culmine à 52,90 mètres au-dessus de la mer.",
        "Dans le même enclos se trouve la centrale électrique qui fournit le courant à toute l'île : c'est elle qui a permis de garder le phare habité. Le 31 décembre 2015, l'État l'inscrit monument historique, avec la tour en totalité, les façades et toitures des bâtiments annexes et le sol du phare.",
        "En 1911, le premier phare reçoit l'un des premiers radiophares des côtes françaises, qui émet sur une longueur d'onde de 150 mètres. Détruit en août 1944, il est rebâti en béton après la guerre, et l'on peut aujourd'hui monter jusqu'à sa lanterne, en saison.",
      ],
    },
    {
      id: 'destruction',
      nav: '1944',
      title: 'Le phare soufflé',
      paragraphs: [
        "Le premier phare portait aussi l'un des premiers radiophares des côtes françaises, en 1911, avec celui du Stiff à Ouessant. Entre 1932 et 1935, on lui ajoute une centrale électrique et deux pylônes de 42 mètres, qui tiennent les antennes du radiophare et du poste de radiotéléphonie. Le feu devient électrique le 15 décembre 1935.",
        "Le 4 août 1944, les troupes allemandes battent en retraite et entassent grenades, mines et dynamite dans une cave du phare. L'explosion fait s'effondrer la tour : des pierres sont projetées à des centaines de mètres, et l'on voit encore des blocs de granit aux alentours.",
        "Les Allemands avaient pris soin de démonter l'optique : elle sort intacte de l'explosion. Un pylône métallique porte un feu provisoire dès juin 1945, puis un feu électrique en 1946.",
        "La nouvelle tour est confiée à l'entreprise brestoise Legall et Boyer, spécialiste du coffrage métallique, qui la bâtit sur les anciennes fondations. Elle est coulée selon un procédé nouveau, mis au point par l'ingénieur Ernest Scuiller : environ 1 800 m³ de béton pour moins de 40 tonnes d'armatures, une part d'acier très faible. Un escalier en vis de béton, à six révolutions, monte à la lanterne. Le feu est rallumé le 16 février 1952.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: "Un bout de phare à Lille",
          text: "La pierre offerte au général de Gaulle en 1946 sert aujourd'hui de socle à l'effigie du Général, sous les fenêtres de sa maison natale à Lille.",
        },
        {
          title: "Une tête noire",
          text: "En 1876, la partie haute du premier phare est peinte en noir, sur 12 mètres de hauteur.",
        },
        {
          title: "Le premier tout en granite",
          text: "Le phare de 1839, en granit rose, est le premier phare entièrement bâti en granite. Peint en blanc, sa partie haute est passée au noir en 1876.",
        },
        {
          title: "Un enclos grand comme un quartier",
          text: "Autour de la tour, l'enclos du phare couvre 8 375 m² : de vastes logements de gardiens, des ateliers, des locaux techniques et la centrale électrique de l'île.",
        },
        {
          title: "L'eau et la lumière de l'île",
          text: "Le phare n'éclaire pas que la mer : sa centrale électrique alimente l'île, et une station de désalinisation fournit l'eau douce aux habitants.",
        },
        {
          title: "Un nouveau chapitre",
          text: "Le phare a été confié au Conservatoire du littoral en 2020. Le projet prévoit un lieu de visite, des gîtes patrimoniaux et des logements pour les ouvriers de passage. On peut y grimper de juin à septembre : 249 marches pour une vue imprenable sur le raz de Sein.",
        },
        { title: "Quatre éclats toutes les 25 secondes", text: "Le feu blanc d'origine du phare actuel lance quatre éclats groupés toutes les 25 secondes, visibles à plus de 27 milles. Le phare est inscrit monument historique depuis le 31 décembre 2015, avec les façades et toitures de ses bâtiments annexes." },
        { title: "Le phare de Goulenez", text: "Pour le Conservatoire du littoral, le grand phare est le phare de Goulenez, à la pointe ouest de l'île. Le site qu'il gère autour couvre 25 hectares." },
        { title: "Des façades refaites avec France Relance", text: "Dans le cadre du plan France Relance, les façades du phare et des bâtiments voisins ont été réhabilitées. La partie gîte patrimonial du projet est estimée à 600 000 euros." },
        { title: "Des homards au pied du phare", text: "En 1976, la coopérative de l'île construit une écloserie à homards près du grand phare. Le site laisse de la place pour s'agrandir. Elle fonctionne de 1978 à 1986, sans atteindre ses objectifs : l'eau est trop froide." },
      ],
    },
  ],
  timeline: [
    { year: '1839', text: 'Allumage du premier phare, le 15 mai.' },
    { year: '1896', text: 'Une usine de gaz d\'huile au pied du phare.' },
    { year: '1911', text: 'L\'un des premiers radiophares de France.' },
    { year: '1935', text: 'Le feu devient électrique, le 15 décembre.' },
    { year: '1944', text: 'Les Allemands font sauter le phare, le 4 août.' },
    { year: '1946', text: 'Une pierre du phare offerte au général de Gaulle.' },
    { year: '1952', text: 'Le phare actuel est allumé, le 16 février.' },
    { year: "2015", text: "Inscription aux monuments historiques, le 31 décembre." },
    { year: "2020", text: "Le phare est confié au Conservatoire du littoral." },
  ],
  photos: photosOf('phare-sein'),
  practical: [
    { icon: 'route', title: 'Accès', text: "Vedettes au départ d'Audierne (Sainte-Évette), puis à pied depuis le bourg de Sein." },
  ],
  sources: [
    { label: "DRAC Bretagne : protection des phares remarquables, phare de l'île de Sein (2016)", url: "https://www.culture.gouv.fr/content/download/132866/file/29_Phare_Ile-Sein.pdf" },
    { label: "Wikipédia : Grand phare de l'île de Sein", url: "https://fr.wikipedia.org/wiki/Grand_phare_de_l%27%C3%AEle_de_Sein" },
    { label: "DIRM Nord Atlantique-Manche Ouest : phare de Sein", url: "https://www.dirm.nord-atlantique-manche-ouest.developpement-durable.gouv.fr/phare-de-sein-a99.html" },
    { label: "Conservatoire du littoral : restauration du phare de l'île de Sein", url: "https://www.conservatoire-du-littoral.fr/218-restauration-du-phare-de-l-ile-de-sein.htm" },
    { label: "Réserve de biosphère d'Iroise : phare de Goulénez", url: "https://www.reserve-biosphere-iroise.fr/point-d-interet/phare-de-goulenez/" },
    { label: "Inventaire du patrimoine (POP) : phare de l'île de Sein", url: "https://pop.culture.gouv.fr/notice/merimee/PA29000085" },
    { label: "Archives du Finistère, Aff mar à la Une ! : l'écloserie à homards de l'Île-de-Sein", url: "https://archives.finistere.fr/decouvrir/expositions-virtuelles/aff-mar-la-une/lecloserie-homards-de-lile-de-sein" },
  ],
  pois: [],
};
