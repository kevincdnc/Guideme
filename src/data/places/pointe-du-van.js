// Fiche : Pointe du Van & chapelle Saint-They
import { C } from './media.js';

export default {
  id: 'pointe-du-van',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'histoire'],
  title: 'Pointe du Van & chapelle Saint-They',
  shortTitle: 'Pointe du Van',
  commune: 'Cléden-Cap-Sizun',
  coords: [-4.7149822, 48.064501],
  category: 'Site naturel · Chapelle',
  labels: ['Grand Site de France', 'Chapelle monument historique'],
  protections: [{ type: 'grand-site', detail: 'Pointe du Raz en Cap Sizun · 2004' }, { type: 'mh-classe', detail: "chapelle Saint-They · 1914" }],
  teaser:
    "La pointe du Raz sans la foule : des falaises à pic, la lande à perte de vue et une petite chapelle dont la cloche, dit-on, sonne toute seule pour prévenir les marins. Tu tends l'oreille ?",
  hero: {
    src: `${C}/thumb/1/1a/Aerial_image_of_Pointe_du_Van_%28view_from_the_east%29.jpg/1280px-Aerial_image_of_Pointe_du_Van_%28view_from_the_east%29.jpg`,
    alt: 'La pointe du Van vue du ciel, ses avancées rocheuses et la lande',
    credit: 'Carsten Steger, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: 'XVIIe s.', label: 'construction de la chapelle Saint-They', short: 'la chapelle' },
    { value: '1914', label: 'chapelle classée monument historique', short: 'classement MH' },
    { value: '1924', label: 'le cargo Trane coule au large' },
    { value: '2013', label: 'la foudre abat trois clochetons' },
  ],
  funFact: { title: 'La cloche qui sonne toute seule', text: 'On prétend que la cloche de la chapelle Saint-They sonne d\'elle-même pour avertir les bateaux du danger.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "La pointe du Van, Beg ar Vann en breton, est l'extrémité ouest de la commune de Cléden-Cap-Sizun. Elle ferme au nord la baie des Trépassés, que la pointe du Raz ferme au sud. Moins fréquentée que sa voisine, elle est souvent préférée pour son aspect plus naturel, et fait partie du même Grand Site de France.",
        "Sa roche, plus friable que celle de la pointe du Raz, résiste moins bien aux assauts de la mer. Résultat : cette pointe n'en a que le nom. Elle s'évase en nombreuses avancées rocheuses, au point qu'on a du mal à en trouver l'extrémité. Quelques rochers monumentaux s'en détachent, dont le fameux rocher Morgane, à l'ouest de la chapelle.",
        "Sur la pointe se dresse la chapelle Saint-They, classée monument historique depuis 1914 ; un peu plus bas, en direction de la baie des Trépassés, une fontaine de dévotion du XVIIe siècle est dédiée au même saint.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      title: 'Saint-They, au bord du vide',
      paragraphs: [
        "Entre la baie des Trépassés et la pointe, la chapelle Saint-They, la plus vaste des chapelles de Cléden, surplombe le raz de Sein au bord de la falaise. Elle a été bâtie au XVIIe siècle à la place d'une chapelle plus ancienne qui tombait en ruine. Elle est dédiée à saint They, un saint peu connu qui aurait été disciple de saint Guénolé à l'abbaye de Landévennec.",
        "Autour, le mur de l'enclos et une croix monumentale tronquée de 1772, ornée de deux statues de saint Jacques. À l'intérieur, un maître-autel en bois sculpté et un Christ en albâtre, protégé dans une vitrine. Un peu plus loin vers la baie, une fontaine de dévotion du XVIIe siècle.",
        "Un vieux cantique breton résume l'attachement des habitants à ce lieu : « Que demeure longtemps encore debout la petite chapelle au bord de la mer, afin que saint They, depuis sa porte, puisse voir les bateaux passer. » Depuis 1997, la commune et l'association Sant They Ar Van la restaurent pas à pas.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: 'La cloche qui sonne toute seule',
          text: "On prétend que la cloche de la chapelle sonne d'elle-même pour avertir les bateaux d'un danger, et les inviter à se placer sous la protection du saint.",
        },
        {
          title: 'Quand Sein et Cléden se donnaient l\'accolade',
          text: "Au grand pardon de juillet, le seul qui subsiste, la procession de l'île de Sein débarquait au Vorlen et retrouvait celle de Cléden le long de la falaise. Les deux croix se donnaient l'accolade, puis tout le monde revenait ensemble à la chapelle. À la nuit tombée, la foule campait autour.",
        },
        {
          title: 'Foudroyée en 2013',
          text: "Le 1er octobre 2013, peu avant 13 h 15, la foudre frappe la chapelle. Trois des cinq clochetons du clocher tombent au sol ; ils sont mis à l'abri à l'intérieur en attendant leur restauration.",
        },
        {
          title: 'Le cargo englouti sur une dune de maërl',
          text: "Le 15 mai 1924, pris dans la brume, le cargo norvégien Trane heurte les rochers près de l'île de Sein. Remorqué par le baliseur Léon-Bourdelles puis par le remorqueur Puissant, il coule à mi-chemin entre la pointe du Van et le phare de Tévennec, sur une grande dune de maërl.",
        },
        {
          title: 'L\'Arche de la Paix',
          text: "En novembre 1925, le naufrage de l'Arche de la Paix, un bateau de Douarnenez, à la pointe du Van, fait huit victimes et laisse dix orphelins.",
        },
        {
          title: 'Un décor de cinéma',
          text: "La chapelle Saint-They a servi de décor au film Qui a envie d'être aimé ?, d'Anne Giafferi, sorti en 2011.",
        },
        {
          title: "Jusqu'à Ouessant",
          text: "Du haut de ses falaises de plus de 70 mètres, la pointe du Van embrasse la pointe du Raz, la Vieille et Sein, le Menez-Hom, la baie de Douarnenez, le cap de la Chèvre et Pen-Hir. Par temps clair, on devine Saint-Mathieu, l'archipel de Molène, et même Ouessant avec la tour radar du Stiff.",
        },
        {
          title: "Moins exposée que le Raz",
          text: "Un peu plus abritée des houles de suroît que sa voisine, la pointe du Van offre un visage plus doux et moins découpé. Elle garde pourtant fièrement l'entrée de la baie de Douarnenez.",
        },
        { title: "Une chapelle devenue corps de garde", text: "En 1818, la chapelle servait de corps de garde à la batterie de Saint-They. Rendue à la commune, elle n'avait plus ni toit ni porte ; pour tout mobilier, un lit de camp, un râtelier d'armes, une table et un banc." },
        { title: "Reconstruite morceau par morceau", text: "La chapelle actuelle remplace au XVIIe siècle un édifice plus ancien qui tombait en ruine. Les dates se lisent dans la pierre : pignon est en 1612, enclos en 1660, pignon ouest et clocher en 1674, contreforts de la porte ouest en 1685." },
        { title: "Deux fontaines et deux croix", text: "Autour de la chapelle coulent deux fontaines de dévotion, Saint-They et Saint-Mathieu. Deux croix veillent : celle de Trouguer dans la lande, et celle de l'enclos, haute de quatre mètres, avec saint Jacques d'un côté et une Vierge voilée de l'autre." },
        { title: "Les moulins « kandelou »", text: "Le Cap Sizun comptait de nombreux kandelou, de petits moulins de ferme en bois tournant sur pivot, bâtis par les paysans pour se passer des meuniers. À Cléden, on dénombrait dix-huit moulins à vent en 1950, onze en 2018 ; un kandelou a été reconstruit près du moulin de Trouguer, pour montrer comment ils fonctionnaient." },
      ],
    },
  ],
  timeline: [
    { year: 'XVIIe', text: 'Construction de la chapelle Saint-They et de sa fontaine de dévotion.' },
    { year: '1914', text: 'La chapelle est classée monument historique.' },
    { year: '1924', text: 'Naufrage du cargo norvégien Trane au large de la pointe.' },
    { year: '1925', text: 'Naufrage de l\'Arche de la Paix : huit victimes.' },
    { year: '2013', text: 'La foudre abat trois clochetons.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/7/7c/Chapelle_Saint_They.jpg/1280px-Chapelle_Saint_They.jpg`,
      caption: 'La chapelle Saint-They au bord de la falaise, face au raz de Sein.',
      credit: 'Berrucomons, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_Saint_They.jpg',
    },
    {
      src: `${C}/thumb/9/9f/248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg/1280px-248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg`,
      caption: 'La chapelle et son enclos.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:248_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg',
    },
    {
      src: `${C}/thumb/2/29/251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg/1280px-251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg`,
      caption: "À l'intérieur, une bouée de sauvetage offerte en ex-voto sur un autel latéral.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:251_Cl%C3%A9den-Cap-Sizun_Chapelle_Saint-They.jpg',
    },
    {
      src: `${C}/thumb/3/33/BiacheB_PointeVan_DSC7989_DSC7992.jpg/1280px-BiacheB_PointeVan_DSC7989_DSC7992.jpg`,
      caption: 'Le bout de la pointe du Van : une pointe sans vraie pointe.',
      credit: 'BiacheB, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:BiacheB_PointeVan_DSC7989_DSC7992.jpg',
    },
    {
      src: `${C}/thumb/f/fc/PaysBigoud-Pointe-du-Van.jpg/1280px-PaysBigoud-Pointe-du-Van.jpg`,
      caption: 'La pointe du Van, la baie des Trépassés et la chapelle Saint-They.',
      credit: 'Rundvald, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:PaysBigoud-Pointe-du-Van.jpg',
    },
  ],
  videos: [],
  practical: [
    { icon: 'hike', title: 'À pied', text: 'Le GR34 relie la chapelle Saint-They à la baie des Trépassés et, au-delà, à la pointe du Raz.' },
    { icon: 'users', title: 'Visite guidée', text: 'Balade nature de 3 h (5 km) au départ du parking de la pointe, d\'avril à octobre le mardi à 9 h, avec la Maison de site de la pointe du Raz ; réservation sur place ou à l\'office de tourisme.' },
    { icon: 'warn', title: 'Sécurité', text: 'Falaises friables : restez sur les sentiers et à distance du bord.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: 'La sirène de Mary-Morgant',
      paragraphs: [
        "Sous la chapelle Saint-They, à l'extrême pointe du Van, un rocher noirâtre de trente mètres porte un nom de fée : Mary-Morgant. Couronné d'armérias séchées, ceinturé d'algues et d'anatifes, il passe pour la demeure des sirènes du Cap Sizun.",
        "On raconte qu'une sirène est venue s'ébattre plusieurs jours dans la baie des Trépassés. Du haut des falaises de Kerbuskulien, on la voyait paraître, disparaître, s'approcher des rochers sans jamais quitter la mer. Elle avait le visage d'une belle jeune fille et une longue chevelure blonde qui la gênait pour nager : alors elle sortait de l'eau ses bras terminés par des nageoires pour la remettre en ordre.",
        "De temps en temps, elle poussait un sifflement plutôt qu'un chant, d'une voix douce. Au bout de deux jours, elle s'en alla vers la Basse-Jaune, en longeant les rochers de la pointe de Brézellec jusqu'à celle du Van.",
      ],
      quote: { text: 'Eur pennad bras bleo melen', lang: 'br', translation: 'Sa longue chevelure blonde, selon le pêcheur qui l’a vue.' },
      truth: "Pour Le Carguet, la « sirène » était une bouée à signal de brume qui avait rompu sa chaîne deux ans plus tôt et dérivait dans le raz de Sein. La conque du signal, qui sonnait par intervalles, faisait sa voix ; les algues accrochées à l'épave, sa chevelure. Son interlocuteur ne fut pas convaincu : « Lui et beaucoup d'autres croiront encore longtemps, dans le Cap, à l'apparition de la Sirène. »",
      teller: "Recueillie par Hyacinthe Le Carguet auprès d'un habitant de Cléden-Cap-Sizun, 1888",
      source: { label: 'Bulletin de la Société archéologique du Finistère, 1888, p. 81-82', url: 'https://documents.cap-sizun.com/121-la-legende-de-la-sirene-du-cap-sizun.html' },
    },
  ],
  sources: [
    { label: "H. Le Carguet : La légende de la sirène du Cap-Sizun, Bulletin de la Société archéologique du Finistère (1888)", url: 'https://documents.cap-sizun.com/121-la-legende-de-la-sirene-du-cap-sizun.html' },
    { label: 'Département du Finistère : dépliant Pointe du Raz 2026 (visites guidées)', url: 'https://www.toutcommenceenfinistere.com/wp-content/uploads/2026/03/2026-05-21-TCF_FlyerPointeDuRaz-pour-web_FRGB.pdf' },
    { label: 'Wikipédia : Pointe du Van', url: 'https://fr.wikipedia.org/wiki/Pointe_du_Van' },
    { label: 'Wikipédia : Chapelle Saint-They', url: 'https://fr.wikipedia.org/wiki/Chapelle_Saint-They' },
    { label: "Cap Sizun Tourisme : la pointe du Van", url: "https://www.capsizuntourisme.fr/cap-sizun-pointe-du-raz/coups-de-coeur/pointe-du-van" },
    { label: "Inventaire du patrimoine (POP) : chapelle Saint-They", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006147" },
    { label: "Inventaire du patrimoine (POP) : les moulins de Cléden-Cap-Sizun", url: "https://pop.culture.gouv.fr/notice/merimee/IA00005987" },
  ],
  pois: [
    { name: 'Chapelle Saint-They', coords: [-4.712046, 48.060158] },
  ],
};
