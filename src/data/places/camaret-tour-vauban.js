// Fiche : Camaret-sur-Mer, son port, le Sillon, la tour Vauban et la chapelle Notre-Dame-de-Rocamadour
// Sources lues le 11 décembre 2026 : POP (Mérimée PA00089855, tour Vauban ; PA00089854, chapelle
// Notre-Dame-de-Rocamadour ; Inventaire IA29004014, patrimoine maritime de Camaret ; IA29004044, manoir
// de Boultous), Tourisme Bretagne (Camaret et Crozon), et Wikipédia (Tour Vauban de Camaret-sur-Mer,
// Bataille de Camaret, Chapelle Notre-Dame-de-Rocamadour, Camaret-sur-Mer, Saint-Pol-Roux) comme base de
// départ. Le site whc.unesco.org n'était pas accessible : l'inscription de 2008 est reprise de Wikipédia
// et de Tourisme Bretagne.
import { C } from './media.js';

export default {
  id: 'camaret-tour-vauban',
  available: true,
  icon: 'port',
  tags: ['histoire', 'port'],
  title: 'Camaret et la tour Vauban, la tour dorée du goulet',
  shortTitle: 'Camaret & tour Vauban',
  commune: 'Camaret-sur-Mer · Kameled',
  coords: [-4.59167, 48.28000],
  category: 'Port · Fortification · Chapelle',
  labels: ['Patrimoine mondial de l\'UNESCO', 'Parc naturel régional d\'Armorique'],
  records: [
    { medal: 'or', scope: 'Patrimoine mondial', title: 'Inscrite au patrimoine mondial de l\'UNESCO', text: 'Depuis le 7 juillet 2008, avec onze autres sites des fortifications de Vauban.' },
    { medal: 'argent', scope: 'Pêche', title: 'Premier port langoustier de France', text: 'En 1935 et à la veille de la Seconde Guerre mondiale ; premier port européen pour la langouste en 1960.' },
  ],
  protections: [
    { type: 'mh-classe', detail: 'tour Vauban · 1907' },
    { type: 'mh-inscrit', detail: 'chapelle Notre-Dame-de-Rocamadour · 1935' },
  ],
  teaser:
    "Au bout du Sillon de Camaret, une tour couleur de brique veille sur le port depuis plus de trois siècles : la tour dorée de Vauban, inscrite au patrimoine mondial de l'UNESCO. Le 18 juin 1694, ses canons ont accueilli une flotte anglo-hollandaise venue prendre Brest. Longe le Sillon, salue la chapelle des marins et entre dans la tour.",
  hero: {
    src: `${C}/thumb/c/c9/Bateaux_devant_tour_vauban.jpg/1280px-Bateaux_devant_tour_vauban.jpg`,
    alt: 'Bateaux au mouillage dans le port de Camaret devant la tour Vauban',
    credit: 'Michael Rapp, CC BY-SA 3.0, Wikimedia Commons',
  },
  facts: [
    { value: '1693-1696', label: 'construction de la tour, sur un tracé de Vauban', short: 'construction' },
    { value: '18 m', label: 'de hauteur, sur quatre niveaux', short: 'hauteur' },
    { value: '1694', label: 'bataille de Camaret, le 18 juin', short: 'la bataille' },
    { value: '2008', label: 'inscription au patrimoine mondial de l\'UNESCO', short: 'UNESCO' },
  ],
  funFact: {
    title: 'Une victoire qui supprime l\'impôt',
    text: "Après la victoire de 1694, Camaret est récompensée d'une façon que tout le monde comprend : par décision du 23 décembre 1697, les États de Bretagne exemptent les Camarétois « totalement de contribuer aux fouages, tailles et aultres subsides ». L'exemption dure jusqu'à la Révolution.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Camaret-sur-Mer, Kameled en breton, est à l'extrémité occidentale de la presqu'île de Crozon. Son nom signifie « port courbe » : le port s'est installé au fond d'une anse tournée vers le nord, protégée de la houle par un cordon naturel de galets, le Sillon. À l'entrée du goulet de Brest, c'est un abri naturel où les voiliers attendaient le courant favorable pour entrer en rade.",
        "Au bout du Sillon se dressent la tour Vauban, ou tour dorée, classée monument historique depuis 1907 et inscrite au patrimoine mondial de l'UNESCO depuis 2008, et la chapelle Notre-Dame-de-Rocamadour, inscrite monument historique en 1935. Sur la grève dorment les carcasses des anciens langoustiers, souvenir du temps où Camaret était le premier port langoustier de France.",
        "Camaret est aussi la porte d'entrée de sites qui ont leur propre fiche : les alignements de Lagatjar, à l'ouest du bourg, et la pointe de Pen-Hir avec ses Tas de Pois, au sud-ouest.",
      ],
    },
    {
      id: 'tour',
      nav: 'La tour dorée',
      title: 'La tour dorée de Vauban',
      paragraphs: [
        "Dès son premier séjour, Vauban remarque la rade de Camaret. Dans son mémoire du 9 mai 1685, il note que des corsaires y viennent enlever impunément les navires marchands, et propose « une batterie de quatre ou cinq pièces de canon soutenue d'une tour ». Au début de 1689, Louis XIV, qui craint une attaque sur Brest, l'envoie organiser la défense : Vauban trace la tour, dont la construction, supervisée par l'ingénieur Jean-Pierre Traverse, se fait de 1693 à 1696.",
        "La tour, haute de 18 mètres, est hexagonale : un plan carré à deux pans coupés. Elle compte quatre niveaux percés de créneaux de mousqueterie, avec des salles voûtées et des parements de granit. Ses pierres ont été prises au fond du port, et son enduit de sable, de chaux et de brique pilée lui donne sa couleur orangée : on l'appelle dès l'origine la « tour dorée ». À ses pieds, une batterie basse semi-circulaire à onze embrasures, un corps de garde et un four à boulets rouges, ajouté à l'époque révolutionnaire. Le fossé, aux murs de pierres sèches, se remplit à chaque marée ; on entre par un pont-levis.",
        "La tour garde un rôle militaire jusque sous le Second Empire ; en 1861, une batterie plus basse est construite en avant, vers la chapelle. Désaffectée à la fin du XIXe siècle, elle est achetée par la commune en 1904 et classée monument historique par arrêté du 18 septembre 1907. Le 3 septembre 1944, l'aviation américaine la mitraille de balles incendiaires et détruit son toit, restauré en 1956. Depuis le 7 juillet 2008, elle fait partie des douze sites des fortifications de Vauban inscrits au patrimoine mondial ; enduit, escarpe, batterie, pont-levis et intérieur ont été restaurés entre 2007 et 2016.",
      ],
    },
    {
      id: 'bataille',
      nav: '1694',
      title: 'La bataille de Camaret, 18 juin 1694',
      paragraphs: [
        "En 1694, en pleine guerre de la Ligue d'Augsbourg, Louis XIV envoie la flotte de Tourville en Méditerranée. Brest, vidée de ses vaisseaux, semble une proie facile : Guillaume III lance une expédition. Louis XIV nomme Vauban commandant de toutes les forces de terre et de mer de Bretagne. Il arrive à Brest le 23 mai, multiplie retranchements et batteries et organise un code de signaux le long de la côte.",
        "Le soir du 17 juin, la flotte anglo-hollandaise de l'amiral John Berkeley mouille entre Bertheaume et le Toulinguet : trente-six vaisseaux de guerre, douze galiotes à bombes et quatre-vingts navires de transport. Le 18 au matin, une brume épaisse retarde l'assaut. Vers 11 heures, le marquis de Carmarthen avance avec sept navires contre la tour, encore en travaux, pendant que des chaloupes portent les soldats du général Talmash vers la plage de Trez-Rouz. La tour et les batteries voisines coulent un navire et en forcent un autre à se rendre.",
        "Sur la plage, les assaillants sont reçus par un feu nourri puis chargés par les compagnies franches et environ 1 200 miliciens garde-côtes. Talmash, blessé à la cuisse par un boulet, meurt quelques jours plus tard ; la marée descendante laisse les chaloupes à sec. Les Anglais auraient perdu 800 hommes tués ou blessés au débarquement, 400 tués sur les vaisseaux et 466 prisonniers ; les Français environ 45 blessés. Vauban, arrivé à la fin des combats, écrit : « ils ont très bien pensé, mais pas si bien exécuté ». Louis XIV fait frapper une médaille : Custos oræ Armoricæ, « gardienne du littoral de l'Armorique ».",
      ],
    },
    {
      id: 'rocamadour',
      nav: 'Rocamadour',
      title: 'Notre-Dame-de-Rocamadour, la chapelle des marins',
      paragraphs: [
        "Sur le Sillon, près de la tour, la chapelle Notre-Dame-de-Rocamadour a été commencée en 1527, d'après une date sur sa façade ; le pignon ouest porte aussi les dates de 1610, 1647 et 1683. Sa nef, bordée de deux bas-côtés, compte quatre travées et se prolonge par un chœur carré. Le clocheton du pignon a été reconstruit en 1685 et sa flèche est tronquée.",
        "Dans la nuit du 24 au 25 février 1910, un incendie détruit la toiture et presque tout le mobilier, dont le lambris du XVIe siècle ; seuls le clocher et les murs résistent. À l'initiative du poète Saint-Pol-Roux, une souscription lancée dans les journaux parisiens, et son propre argent, permettent de la rebâtir dès 1911. La chaire date de 1914-1915.",
        "Aujourd'hui, des maquettes de bateaux offertes en ex-voto pendent dans la nef, avec d'anciennes photographies du pardon et de la vie de Camaret. Le pardon de Notre-Dame-de-Rocamadour a lieu le premier dimanche de septembre. La chapelle est inscrite monument historique depuis le 4 mars 1935.",
      ],
    },
    {
      id: 'langouste',
      nav: 'La langouste',
      title: 'Le grand port de la langouste',
      paragraphs: [
        "Au XIXe siècle, Camaret est un port sardinier. Quand la sardine se fait rare, au début du XXe siècle, les marins se tournent vers la langouste, que Denis Provost pêchait déjà depuis 1877 sur un dundee à vivier. On fait souvent remonter la vocation langoustière du port à 1902 : Pierre Le Douguet, patron de L'Aventurier, part pêcher sur un bateau non ponté jusqu'aux îles Sorlingues et revient les cales pleines, alors qu'on le croyait perdu et que les femmes avaient pris le deuil. Le port, sans rivière qui adoucisse l'eau, se prête bien aux viviers.",
        "Les zones de pêche s'étendent ensuite à la péninsule Ibérique, au Maroc et à la Mauritanie. La flottille compte 197 langoustiers en juillet 1914 ; en 1935, Camaret est le premier port français pour la langouste, et le reste à la veille de la Seconde Guerre mondiale. En 1960, avec une quarantaine de langoustiers « mauritaniens », c'est le premier port européen pour cette pêche. À partir de 1963, la pêche au large du Brésil déclenche la « guerre de la langouste » entre la France et le Brésil.",
        "La crise venue, les vieux bateaux ont fini sur la grève du Sillon, souvent cédés à la commune pour un euro symbolique : c'est le célèbre cimetière de bateaux de Camaret, avec leur « moustache blanche » peinte à l'avant. Beaucoup ont été retirés à cause de leur dégradation, et les coques restantes ont été percées pour qu'elles ne flottent pas aux grandes marées. Le Castel-Din, le plus petit des mauritaniens, y a été sauvé du bulldozer par une association.",
      ],
    },
    {
      id: 'artistes',
      nav: 'Artistes',
      fold: true,
      title: 'Le port des peintres et du poète',
      paragraphs: [
        "Dès les années 1870, Eugène Boudin peint le port de Camaret ; ses toiles sont aujourd'hui dans des musées d'Angers, de Lille ou de Buenos Aires. À partir des années 1880, Camaret devient un lieu de villégiature pour des artistes et intellectuels parisiens : Charles Cottet, Gustave Toudouze, Maxime Maufra, Henri Rivière, Laurent Tailhade, ou André Antoine, fondateur du Théâtre Antoine puis directeur de l'Odéon, qui séjourne un temps dans la tour Vauban.",
        "Le plus fidèle est Saint-Pol-Roux, « le Magnifique ». En 1903, il achète une maison de pêcheurs au-dessus de la plage de Pen-Hat et la transforme en manoir à tourelles, qu'il rebaptise manoir de Cœcilian après la mort de son fils, tombé près de Verdun. Le manoir, en ruines depuis 1944, est voisin des alignements de Lagatjar, où cette histoire est racontée plus en détail.",
        "Après le pillage du manoir, le poète meurt à Brest le 18 octobre 1940. Son cercueil passe la nuit dans la chapelle Notre-Dame-de-Rocamadour qu'il avait aidé à reconstruire, puis quatre marins langoustiers le portent à bras jusqu'au cimetière de Camaret, où il repose.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un sous-marin dans la rade en 1801', text: "En août 1801, l'ingénieur américain Robert Fulton essaie son sous-marin à hélice, le Nautilus, dans la baie de Camaret, pour convaincre Bonaparte. Il tente de poser une mine sur une frégate anglaise mouillée dans la rade, mais celle-ci appareille au moment où le sous-marin s'approche lentement." },
        { title: 'La lettre de la baie de Camaret', text: "En Angleterre, on a longtemps accusé John Churchill, duc de Marlborough, d'avoir prévenu Jacques II, exilé en France, de l'attaque sur Brest : c'est la Camaret Bay letter. Winston Churchill tenait la lettre pour un faux ; l'historien David Chandler juge l'affaire si obscure qu'il laisse au duc le bénéfice du doute." },
        { title: 'Le scandale du pot de chambre', text: "Le 15 août 1903, pendant la procession de la bénédiction de la mer, l'écrivain anarchiste Laurent Tailhade pose un vase de nuit sur le rebord de sa fenêtre de l'hôtel de France. Le 28 août, 1 800 Camarétois assiègent l'hôtel en criant « À mort Tailhade ! ». Il doit quitter Camaret le lendemain, escorté jusqu'à la limite de la commune." },
        { title: 'Les Filles de Camaret', text: "La célèbre chanson paillarde Les Filles de Camaret aurait été écrite anonymement par Laurent Tailhade, pour se venger des Camarétois après le scandale de 1903. C'est une hypothèse, que rien ne prouve. Longtemps, à Camaret, un « tailhade » a désigné un personnage grossier." },
        { title: 'Vauban, absent de sa victoire', text: "Pendant la bataille, Vauban n'est pas sur place : il se trouve au fort du Mengant et n'arrive qu'à la fin des combats. « Je n'y ay eu de part que dans les ordres et la disposition », écrit-il le soir même au ministre Pontchartrain." },
        { title: 'Des impacts de boulets', text: "Regarde les arêtes de granit de la tour, côté mer : on y voit encore des impacts de boulets, que l'on rattache à la bataille de 1694." },
        { title: 'Des hydravions contre les sous-marins', text: "Fin 1916, pour lutter contre les sous-marins allemands, une base d'hydravions est installée à Camaret, près de la cale du canot de sauvetage ; elle entre en service le 5 janvier 1917. Pendant la Première Guerre mondiale, la tour Vauban sert de réservoir d'eau potable." },
        { title: 'L\'église brûlée de Cottet', text: "Le peintre Charles Cottet, habitué de Camaret, a peint en 1911 « L'église brûlée », la chapelle Notre-Dame-de-Rocamadour après l'incendie de 1910. Le tableau est conservé au musée des Beaux-Arts de Quimper." },
        { title: 'La Belle-Étoile', text: "Parmi les langoustiers du cimetière de bateaux se trouvait la Belle-Étoile. Une réplique a été construite pour le concours des bateaux des côtes de France de 1992 : elle emmène aujourd'hui les visiteurs en mer." },
        { title: 'Le phare vert', text: "Au bout du môle, après le Sillon et la tour, le petit phare vert a été construit de 1842 à 1857." },
      ],
    },
  ],
  timeline: [
    { year: '1527', text: 'Fondation de la chapelle Notre-Dame-de-Rocamadour.' },
    { year: '1685', text: 'Mémoire de Vauban sur la défense de la rade de Camaret.' },
    { year: '1693', text: 'Début de la construction de la tour, achevée en 1696.' },
    { year: '1694', text: 'Bataille de Camaret : échec du débarquement anglo-hollandais, le 18 juin.' },
    { year: '1697', text: 'Les Camarétois sont exemptés de fouages et de tailles.' },
    { year: '1801', text: 'Essais du sous-marin Nautilus de Robert Fulton.' },
    { year: '1902', text: 'Début de la grande pêche à la langouste.' },
    { year: '1904', text: 'La commune achète la tour Vauban.' },
    { year: '1907', text: 'La tour Vauban est classée monument historique.' },
    { year: '1910', text: 'Incendie de la chapelle Notre-Dame-de-Rocamadour.' },
    { year: '1935', text: 'Chapelle inscrite monument historique ; Camaret, premier port langoustier de France.' },
    { year: '1944', text: 'Le toit de la tour est détruit le 3 septembre.' },
    { year: '2008', text: 'La tour entre au patrimoine mondial de l\'UNESCO, le 7 juillet.' },
  ],
  archives: [
    {
      year: '1694',
      src: `${C}/thumb/1/10/Plan_of_the_Attack_of_Camaret_Bay.jpg/1280px-Plan_of_the_Attack_of_Camaret_Bay.jpg`,
      caption: "Plan anglais de l'attaque de la baie de Camaret, gravé par James Basire (1744).",
      credit: 'James Basire, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Plan_of_the_Attack_of_Camaret_Bay.jpg',
    },
    {
      year: '1873',
      src: `${C}/thumb/9/9e/Eugene_boudin_camaret_le_port.jpg/1280px-Eugene_boudin_camaret_le_port.jpg`,
      caption: 'Camaret, le port, par Eugène Boudin (1873).',
      credit: 'Eugène Boudin, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Eugene_boudin_camaret_le_port.jpg',
    },
    {
      year: '1903',
      src: `${C}/e/ee/Le_port_de_Camaret_en_1903.jpg`,
      caption: 'Le port de Camaret en 1903.',
      credit: 'Gustave Geffroy, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Le_port_de_Camaret_en_1903.jpg',
    },
    {
      year: '1911',
      src: `${C}/thumb/2/23/329_Eglise_brul%C3%A9e.JPG/1280px-329_Eglise_brul%C3%A9e.JPG`,
      caption: "« L'église brûlée », Charles Cottet (1911) : la chapelle Notre-Dame-de-Rocamadour après l'incendie.",
      credit: 'Charles Cottet, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:329_Eglise_brul%C3%A9e.JPG',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/f/f0/Tour_Vauban_%282%29.jpg/1280px-Tour_Vauban_%282%29.jpg`,
      caption: 'La tour dorée, son enduit de brique pilée et sa batterie basse.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Tour_Vauban_(2).jpg',
    },
    {
      src: `${C}/thumb/4/4f/Chapelle_de_Notre-Dame-de-Rocamadour_et_tour_Vauban.jpg/1280px-Chapelle_de_Notre-Dame-de-Rocamadour_et_tour_Vauban.jpg`,
      caption: 'La chapelle Notre-Dame-de-Rocamadour et la tour Vauban, au bout du Sillon.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_de_Notre-Dame-de-Rocamadour_et_tour_Vauban.jpg',
    },
    {
      src: `${C}/thumb/c/cb/Lever_du_soleil_sur_le_port_de_Camaret-sur-Mer.jpg/1280px-Lever_du_soleil_sur_le_port_de_Camaret-sur-Mer.jpg`,
      caption: 'Lever du soleil sur le port : les vieux langoustiers, la chapelle et la tour.',
      credit: 'Bruno Jargot, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Lever_du_soleil_sur_le_port_de_Camaret-sur-Mer.jpg',
    },
    {
      src: `${C}/thumb/e/e6/%C3%89pave_de_langoustier_de_1964_%28MX195448%29_sur_le_port.jpg/1280px-%C3%89pave_de_langoustier_de_1964_%28MX195448%29_sur_le_port.jpg`,
      caption: 'Épave d\'un langoustier de 1964 sur la grève du port.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:%C3%89pave_de_langoustier_de_1964_(MX195448)_sur_le_port.jpg',
    },
    {
      src: `${C}/thumb/5/5b/Port_de_Camaret-sur-Mer_%281%29.jpg/1280px-Port_de_Camaret-sur-Mer_%281%29.jpg`,
      caption: 'Le port de plaisance de Camaret.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Port_de_Camaret-sur-Mer_(1).jpg',
    },
    {
      src: `${C}/thumb/6/6a/Port_de_Camaret-sur-Mer_-_panorama.jpg/1280px-Port_de_Camaret-sur-Mer_-_panorama.jpg`,
      caption: 'Panorama du port de Camaret.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Port_de_Camaret-sur-Mer_-_panorama.jpg',
    },
    {
      src: `${C}/thumb/0/02/Tour_Vauban_-_impacts_de_boulets.JPG/1280px-Tour_Vauban_-_impacts_de_boulets.JPG`,
      caption: 'Impacts de boulets sur les chaînages de granit de la tour.',
      credit: 'Thesupermat, CC BY-SA 2.5',
      page: 'https://commons.wikimedia.org/wiki/File:Tour_Vauban_-_impacts_de_boulets.JPG',
    },
    {
      src: `${C}/thumb/5/52/216.Camaret.ND_de_Rocamadour.Vue_int%C3%A9rieure.JPG/1280px-216.Camaret.ND_de_Rocamadour.Vue_int%C3%A9rieure.JPG`,
      caption: 'Intérieur de la chapelle Notre-Dame-de-Rocamadour et ses ex-voto.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:216.Camaret.ND_de_Rocamadour.Vue_int%C3%A9rieure.JPG',
    },
    {
      src: `${C}/thumb/a/af/La_Mort_Anglaise_et_la_plage_de_Trez_Rouz.jpg/1280px-La_Mort_Anglaise_et_la_plage_de_Trez_Rouz.jpg`,
      caption: 'La Mort-Anglaise et la plage de Trez-Rouz, où débarquèrent les troupes de Talmash en 1694.',
      credit: 'Limfjord69, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:La_Mort_Anglaise_et_la_plage_de_Trez_Rouz.jpg',
    },
  ],
  videos: [],
  // Légendes & traditions : récits transmis, à part des faits historiques
  legends: [
    {
      kind: 'Légende',
      title: 'Notre-Dame renvoie le boulet',
      paragraphs: [
        "Pendant la bataille du 18 juin 1694, un boulet tiré d'un vaisseau anglo-hollandais décapite la flèche du clocher de Notre-Dame-de-Rocamadour.",
        "Alors, au plus fort du combat, la Vierge apparaît. Elle saisit le boulet et le renvoie sur le vaisseau coupable, qui coule aussitôt.",
      ],
      truth: "La flèche du clocheton est bien tronquée : la notice des monuments historiques le constate, sans en donner la cause, et précise que le clocheton avait été reconstruit en 1685. La tradition locale attribue la flèche coupée à un boulet de 1694. Quant au miracle, les récits de la bataille disent seulement que la tour et les batteries voisines coulèrent un navire ; l'auteur cité par Wikipédia s'amuse d'ailleurs à se demander si la Vierge « arma le bras d'un artilleur de Vauban ».",
      teller: 'Légende camarétoise rapportée dans l\'article « Bataille de Camaret » de Wikipédia',
      source: { label: 'Wikipédia : Bataille de Camaret (anecdotes, légende)', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Camaret' },
    },
    {
      kind: 'Tradition',
      title: 'Le sable rouge et la Mort-Anglaise',
      paragraphs: [
        "On dit que le jour de la bataille, sur la plage du débarquement, le sang coula tellement que le sable en devint rouge. Depuis, la plage s'appelle Trez Rouz, « le sable rouge ».",
        "La falaise voisine, là où Talmash mit pied à terre, porte le nom de Maro ar Saozon, « la Mort-Anglaise », et les dunes alentour auraient servi de cimetière aux marins anglais et hollandais tués au combat.",
      ],
      truth: "Les deux noms de lieux sont bien en usage, et le rocher de la Mort-Anglaise est même un site classé depuis 1910. Mais le lien entre le nom de Trez Rouz et le sang versé en 1694 n'est rapporté que sous la forme « on dit que » : aucune source ancienne n'est citée. Le cimetière des dunes n'est lui aussi connu que par la tradition.",
      teller: 'Tradition rapportée par Wikipédia (articles « Bataille de Camaret » et « Camaret-sur-Mer »)',
      source: { label: 'Wikipédia : Bataille de Camaret', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Camaret' },
    },
    {
      kind: 'Tradition',
      title: 'Rocamadour, le rocher au milieu des eaux',
      paragraphs: [
        "On raconte souvent que la chapelle doit son nom au pèlerinage d'un prêtre médiéval à Rocamadour, le grand sanctuaire marial du Quercy, et que la première chapelle aurait été bâtie en 1183.",
        "Une autre explication le fait venir du breton : Roc'h a ma dour, « le rocher au milieu des eaux », pour le socle rocheux sur lequel la chapelle se dresse, au bout du Sillon. Certains Camarétois disent d'ailleurs « Roz Madou ».",
      ],
      truth: "Aucune des deux explications n'est prouvée. L'étymologie bretonne est proposée par l'écrivain Jean Merrien, dans Le Livre des côtes de France (1960). La seule date sûre est celle de la façade : « L'an 1527 fut fondée la chapelle Notre-Dame du Roc ». Wikipédia mentionne aussi un bref du pape Grégoire XI, en 1372, qui accorderait des indulgences pour reconstruire une chapelle plus ancienne.",
      teller: 'Jean Merrien (1960) ; tradition locale',
      source: { label: 'Wikipédia : Chapelle Notre-Dame-de-Rocamadour de Camaret-sur-Mer', url: 'https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame-de-Rocamadour_de_Camaret-sur-Mer' },
    },
  ],
  practical: [
    { icon: 'hike', title: 'Le Sillon à pied', text: "Laisse la voiture et longe le Sillon depuis le port : la chapelle, la tour, le cimetière de bateaux et le phare vert se découvrent en une courte promenade." },
    { icon: 'ticket', title: 'Visiter la tour', text: "La tour Vauban abrite un centre d'interprétation de l'œuvre de Vauban en Bretagne ; des expositions y sont organisées l'été. Renseigne-toi sur les horaires avant de venir." },
    { icon: 'pin', title: 'Chapelle et pardon', text: "La chapelle Notre-Dame-de-Rocamadour est sur le Sillon. Son pardon a lieu le premier dimanche de septembre." },
    { icon: 'warn', title: 'Épaves', text: "Les carcasses du cimetière de bateaux sont fragiles et dangereuses : admire-les depuis la grève, sans monter à bord." },
  ],
  sources: [
    { label: 'POP (Mérimée) : tour Vauban (PA00089855)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089855' },
    { label: 'POP (Mérimée) : chapelle de Notre-Dame-de-Rocamadour (PA00089854)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089854' },
    { label: 'POP (Inventaire) : le patrimoine maritime de Camaret-sur-Mer (IA29004014)', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29004014' },
    { label: 'POP (Inventaire) : maison dite manoir de Boultous (IA29004044)', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29004044' },
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (Mort-Anglaise, 1910)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'Tourisme Bretagne : Camaret-sur-Mer et Crozon', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/brest-terres-oceanes/camaret-sur-mer-et-crozon/' },
    { label: 'Wikipédia : Tour Vauban (Camaret-sur-Mer)', url: 'https://fr.wikipedia.org/wiki/Tour_Vauban_(Camaret-sur-Mer)' },
    { label: 'Wikipédia : Bataille de Camaret', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Camaret' },
    { label: 'Wikipédia : Chapelle Notre-Dame-de-Rocamadour de Camaret-sur-Mer', url: 'https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame-de-Rocamadour_de_Camaret-sur-Mer' },
    { label: 'Wikipédia : Camaret-sur-Mer', url: 'https://fr.wikipedia.org/wiki/Camaret-sur-Mer' },
    { label: 'Wikipédia : Saint-Pol-Roux', url: 'https://fr.wikipedia.org/wiki/Saint-Pol-Roux' },
  ],
  pois: [
    { name: 'Chapelle Notre-Dame-de-Rocamadour', coords: [-4.59278, 48.28056] },
  ],
};
