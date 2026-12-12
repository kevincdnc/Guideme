// Fiche : Phare de Tévennec (raz de Sein)
import { heroOf, photosOf } from './phares-media.js';

export default {
  id: 'phare-tevennec',
  available: true,
  icon: 'lighthouse',
  tags: ['phare', 'legende'],
  title: 'Phare de Tévennec, la maison hantée du raz',
  shortTitle: 'Phare de Tévennec',
  commune: 'Île-de-Sein · Raz de Sein, au large de la pointe du Van', // îlot rattaché à la commune d'Île-de-Sein
  coords: [-4.79333, 48.06972],
  miniZoom: 9.6,
  category: 'Phare en mer',
  teaser:
    "Une petite maison toute seule sur un rocher noir, là où l'Ankou viendrait chercher les noyés. En 35 ans, 23 gardiens s'y sont succédé : certains ont fui, d'autres y ont perdu la raison. Ose pousser la porte.",
  hero: heroOf('phare-tevennec'),
  lighthouse: {
    built: '1869 à 1874',
    lit: '15 mars 1875, à minuit',
    height: '11 m',
    elevation: '29,5 m au-dessus de la mer',
    range: 'Feu de chenal à secteurs blanc et rouge',
    light: 'Secteurs blanc et rouge, pour guider le passage du raz',
    keepers: 'Gardé de 1875 à 1910 (dernier couple : les Ropart)',
    visit: 'Non visitable : îlot en mer, dans le nord du raz de Sein',
    visitors: 'Aucune : phare en mer, inaccessible',
    protection: 'Inscrit monument historique (2015)',
  },
  facts: [
    { value: '1875', label: 'mise en service, le 15 mars' },
    { value: '11 m', label: 'de hauteur de tour carrée' },
    { value: '23', label: 'gardiens et gardiennes en 35 ans' },
    { value: '1910', label: 'départ des derniers gardiens' },
  ],
  records: [
    {
      medal: 'or', scope: 'Phares de France', title: 'La seule maison-phare de France bâtie au large',
      text: 'Une habitation complète, avec sa tour, sur un rocher en mer.',
      more: "Tévennec est l'unique maison-phare construite au large : une vraie maison, avec un couloir central et deux pièces de chaque côté, et une tour carrée de 11 mètres accolée à son pignon. Ce plan, dessiné sur un modèle de Léonce Reynaud par l'ingénieur Paul Joly (celui d'Ar-Men), a permis d'y loger des couples de gardiens, et même des enfants.",
    },
    {
      medal: 'argent', scope: 'Phares en mer', title: "L'un des trois seuls phares en mer de France avec un four à pain",
      text: 'Avec Cordouan et les Triagoz.',
      more: "Tévennec est l'un des très rares phares en mer à posséder un four à pain, avec Cordouan, en Gironde, et les Triagoz, dans les Côtes-d'Armor. Il fut mis en service après le départ des Quéméré, qui recevaient leur pain de l'île de Sein, souvent rassis ou détrempé. Le four est toujours en état, mais son appentis a perdu son toit et sa cheminée.",
    },
  ],
  funFact: { title: 'Une vache sur le rocher', text: "De 1900 à 1905, le couple Quéméré améliorait l'ordinaire grâce à une vache apportée de l'île de Sein, avec son fourrage : aucune herbe ne pousse sur Tévennec." },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Le phare de Tévennec se dresse sur un rocher au nord du raz de Sein, au large de la pointe du Van. Avec le phare de la Vieille, il guide les navires dans ce passage où le courant peut dépasser 6 nœuds : en suivant de secteur blanc en secteur blanc les feux des deux phares, on franchit le raz de nuit en évitant les récifs.",
        "C'est la seule maison-phare construite au large. Allumé le 15 mars 1875, sans la moindre inauguration, il est gardé jusqu'en 1910, puis rendu automatique (son feu brûlait au gaz depuis 1898). Il est inscrit monument historique depuis 2015.",
        "La Commission des phares le réclamait dès 1860 ; le chantier, commencé en 1869, a duré cinq ans. Aujourd'hui, sa terrasse offre une vue à 360 degrés sur le raz de Sein et la mer d'Iroise.",
      ],
    },
    {
      id: 'legende',
      nav: 'La légende',
      title: "Le rocher de l'Ankou",
      paragraphs: [
        "Selon une tradition très ancienne, c'est au Tévennec que l'Ankou de la mer, à bord du bag noz, la barque de nuit, vient chercher les âmes des marins morts dans l'année. Les marins qui l'apercevaient étaient censés périr à leur tour. Les habitants de Sein, comme les navigateurs du raz, ne voulaient pas de ce chantier.",
        "On racontait aussi entendre des cris de naufragés. En 1893, un prêtre vint exorciser le rocher et y planta une croix. Elle tint plus d'un siècle, jusqu'à la tempête de 2009 ; une nouvelle croix a été posée en 2012. Dans les années 1990, une explication a été avancée : par certaines mers, les vagues traversent le rocher par une faille et provoquent des bruits sourds.",
      ],
    },
    {
      id: 'gardiens',
      nav: 'Les gardiens',
      title: '35 ans de gardiennage',
      paragraphs: [
        "Le premier gardien, le Sénan Henri Porsmoguer, prend son poste en mars 1875 et démissionne dès août, après une « nuit d'horreur » en compagnie de « l'esprit de Tévennec ». Rapporté en 1891, son témoignage, repris par Anatole Le Braz, a fait du phare le plus célèbre phare hanté de France. Deux gardiens y perdirent la raison, Henri Guézennec et Alain Menou, et trois autres y laissèrent la vie.",
        "En 1897, faute de candidats, l'administration décide d'y installer un gardien avec sa femme, payée 50 francs par mois comme auxiliaire. Les Quéméré y restent cinq ans avec leurs enfants ; Marie-Jacquette dira plus tard que ce fut la plus belle période de sa vie. Mais les démissions reprennent, et en 1910, on renonce : le feu au gaz devient permanent, rechargé tous les 18 mois.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: "15 ans de service : le record du phare", text: "Alors que la plupart des gardiens ne restaient que quelques mois, Corentin Coquet a tenu quinze ans à Tévennec, de 1881 à 1896 : le record absolu du phare. Viennent ensuite les Quéméré, cinq ans, de 1900 à 1905, avec leur vache venue de Sein." },
        { title: 'Les récits du saloir', text: "Parmi les histoires qui entourent le phare : un gardien serait mort dans les bras de sa femme, qui l'aurait conservé au saloir jusqu'à la relève ; une autre aurait accouché une nuit d'ouragan, au moment où le toit s'envolait. Des récits souvent amplifiés, mais qui ont forgé la légende." },
        { title: 'Sans inauguration', text: "Pas de ministre ni de discours : un simple avis aux navigateurs annonce que le feu sera allumé le 15 mars 1875 à minuit. Un contraste saisissant avec les fêtes données pour d'autres phares." },
        { title: '69 jours en solitaire', text: "En 2016, le président de la Société nationale pour le patrimoine des phares et balises a vécu seul sur le phare pendant 69 jours, de février à mai. Personne n'y avait plus habité longuement depuis 1910." },
        { title: '« Méfie-toi du Tévennec »', text: "Le vieil adage sénan rappelle que le plateau rocheux caché sous le rocher barre la sortie nord du raz : tout navire en panne, pris par le courant de flot, y était inévitablement porté." },
        {
          title: "Le cri du rocher expliqué",
          text: "À la fin des années 1980, deux plongeurs avancent une explication aux bruits inquiétants entendus sur l'îlot : la mer s'engouffrerait dans un tunnel sous-marin d'une vingtaine de mètres qui traverse le rocher de part en part.",
        },
        {
          title: "5,5 watts pour le raz",
          text: "Le phare fonctionne aujourd'hui grâce à un générateur solaire, installé en 1994, et à une lampe LED de 5,5 watts. Elle porte pourtant à 9,5 milles dans le secteur blanc.",
        },
        {
          title: "Un chantier de sauvetage",
          text: "En 2022, la DIRM est lauréate du FIM, un fonds pour les monuments historiques, pour restaurer le phare. Les travaux, élaborés avec la DRAC, ont commencé en 2023 et s'étalent sur plusieurs années.",
        },
        { title: "Bâti avec son propre rocher", text: "La tour carrée, de 11 mètres de haut et 2,40 mètres de côté, a été construite en grande partie avec des pierres extraites de l'îlot lui-même." },
        { title: "Les ouvriers d'Ar-Men en renfort", text: "Les chantiers de Tévennec, commencé en 1869, puis de la Vieille servaient aussi à occuper les équipes d'Ar-Men quand le mauvais temps les empêchait de travailler sur leur rocher." },
        { title: "Une maison de vacances en plein raz", text: "La maison accolée à la tour s'inspire des villas de bord de mer, un modèle bien peu adapté à un rocher aussi exposé. Pour la DRAC, cette « erreur d'appréciation » de l'administration centrale a fait de Tévennec l'un des phares les plus difficiles à vivre de Bretagne." },
        { title: "Du gaz avant l'automatisme", text: "Le feu passe au gaz le 10 novembre 1898, puis devient automatique le 7 février 1910. En 1939, un feu auxiliaire scintillant, blanc et rouge, est ajouté au sommet de la tourelle." },
        { title: "Une croix de pierre, puis de fer", text: "Selon les Archives du Finistère, la première croix dressée sur l'îlot était en pierre. Brisée par la tempête, elle a été remplacée par une croix de fer, « comme pour conjurer le site ». Depuis la mer, on monte au phare par un escalier taillé dans le rocher." },
        { title: "Dix ans pour le restaurer", text: "La Société nationale pour le patrimoine des phares et balises a signé avec l'État une convention qui l'autorise à occuper l'îlot pendant dix ans, à condition de restaurer le logement des gardiens. Selon les Archives du Finistère, le phare pourrait ensuite devenir une résidence d'artistes." },
        { title: "Le Grand Stevennet", text: "Sur les cartes du XVIIIe siècle, le rocher s'appelle « le Grand Stevennet ». Le nom « Le Tévennec » apparaît au XIXe siècle sur les cartes de Beautemps-Beaupré." },
        { title: "Le Séduisant, 1796", text: "Dans la nuit du 15 au 16 décembre 1796, une escadre quitte Brest pour l'Irlande. Pour éviter des frégates anglaises, elle file vers le raz de Sein. Le vaisseau Séduisant, 74 canons, dérive dans la tempête et les courants. Vers 18 heures, il se brise sur les Tréolet, des récifs juste à l'ouest de Tévennec. Plusieurs centaines d'hommes y meurent. Les chiffres varient selon les sources." },
        { title: "Un cargo de charbon", text: "Le 11 juillet 1897, le vapeur Jules Chagot, chargé de charbon, coule entre la Vieille et Tévennec. L'équipage est sauvé. Des pièces de l'épave sont exposées au musée de l'île de Sein." },
        { title: "L'hélicoptère de 1973", text: "Le 16 août 1973, un hélicoptère Alouette III de la base de Lanvéoc-Poulmic tombe en mer devant Tévennec. Quatre hommes disparaissent. Le seul survivant est recueilli par un plaisancier. Une plaque de marbre, dans l'escalier du phare, rappelle l'accident." },
        { title: "Une nuit filmée", text: "En octobre 2017, le youtubeur Mamytwink passe une nuit au phare avec deux amis et Marc Pointud, de l'association qui veut le sauver. La vidéo est vue plus d'un million de fois." },
      ],
    },
  ],
  timeline: [
    { year: "1796", text: "Le vaisseau Séduisant se brise sur les récifs de Tévennec, le 16 décembre." },
    { year: '1869', text: 'Début du chantier, mené par Paul Joly.' },
    { year: '1875', text: 'Mise en service du feu, le 15 mars à minuit.' },
    { year: '1881', text: 'Corentin Coquet commence 15 ans de service.' },
    { year: '1893', text: 'Un prêtre vient exorciser le rocher.' },
    { year: '1897', text: 'Le phare est désormais confié à un couple de gardiens.' },
    { year: "1898", text: "Le feu passe au gaz, le 10 novembre." },
    { year: '1910', text: 'Automatisation au gaz et départ des derniers gardiens.' },
    { year: "1973", text: "Un hélicoptère de la Marine s'abîme devant le phare, le 16 août : quatre disparus." },
    { year: "1994", text: "Le phare reçoit des panneaux solaires." },
    { year: '2016', text: '69 jours de séjour en solitaire.' },
  ],
  photos: photosOf('phare-tevennec'),
  // Accessibilité (carte d'identité) : phare en mer, fermé au public ; règle GuideMe pour le cocher « visité »
  access: { level: 'non', label: 'Phare en mer', text: "Phare en mer, inaccessible au public. Pour le compter comme visité sur GuideMe, il suffit de l'avoir vu de tes yeux, assez près pour te prendre en photo avec lui : depuis la côte ou lors d'une sortie en mer." },
  practical: [
    { icon: 'warn', title: 'Phare en mer', text: 'Inaccessible au public.' },
    { icon: 'hike', title: "Où l'apercevoir", text: 'Depuis la pointe du Van et la pointe du Raz, ou lors de la traversée vers l\'île de Sein.' },
  ],
  sources: [
    { label: 'Wikipédia : Phare du Tévennec', url: 'https://fr.wikipedia.org/wiki/Phare_du_T%C3%A9vennec' },
    { label: "DIRM Nord Atlantique-Manche Ouest : phare de Tévennec", url: "https://www.dirm.nord-atlantique-manche-ouest.developpement-durable.gouv.fr/phare-de-tevennec-a642.html?lang=fr" },
    { label: "DRAC Bretagne : protection des phares remarquables, phare de Tévennec (2016)", url: "https://www.culture.gouv.fr/content/download/132856/file/29_phare-de-tevennec.pdf" },
    { label: "Archives du Finistère, exposition Phares et balises : Tévennec", url: "https://archives.finistere.fr/histoires-animees/expositions-numeriques/phares-et-balises/tevennec" },
    { label: "Wikipédia : Île de Sein", url: "https://fr.wikipedia.org/wiki/%C3%8Ele_de_Sein" },
  ],
  pois: [],
};
