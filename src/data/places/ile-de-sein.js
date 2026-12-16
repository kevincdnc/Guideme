// Fiche : Île de Sein
import { C } from './media.js';

export default {
  id: 'ile-de-sein',
  available: true,
  icon: 'port',
  tags: ['nature', 'histoire', 'legende'],
  title: 'Île de Sein, l\'île au ras de l\'eau',
  shortTitle: 'Île de Sein',
  commune: 'Île-de-Sein · Enez-Sun',
  coords: [-4.85, 48.03333333],
  category: 'Île · Histoire',
  labels: ['Île sans voiture', 'Croix de la Libération'],
  protections: [{ type: 'mh-classe', detail: 'menhirs les Causeurs · 1901' }, { type: 'liberation', detail: '1946' }],
  teaser:
    "Deux kilomètres de terre posés à 1,5 mètre au-dessus des vagues, sans une seule voiture. En juin 1940, ses hommes ont rejoint de Gaulle parmi les premiers, et sous la mer dorment des murs vieux de 7 000 ans. Monte à bord, on te raconte tout.",
  hero: {
    src: `${C}/thumb/9/9d/Aerial_image_of_%C3%8Ele-de-Sein_%28view_from_the_southeast%29.jpg/1280px-Aerial_image_of_%C3%8Ele-de-Sein_%28view_from_the_southeast%29.jpg`,
    alt: 'L\'île de Sein vue du ciel, étroite et plate au milieu des récifs',
    credit: 'Carsten Steger, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1940', label: '128 îliens rallient de Gaulle', short: 'ralliement à Londres' },
    { value: '1,5 m', label: 'altitude moyenne de l\'île', short: "d'altitude moyenne" },
    { value: '0,56 km²', label: 'de terre, sans voiture' },
    { value: '1958', label: 'tournage de « La Mer et les Jours »' },
  ],
  film: {
    title: 'La Mer et les Jours',
    year: '1958',
    embed: 'https://player.vimeo.com/video/187300715?title=0&byline=0&portrait=0',
    page: 'https://vimeo.com/187300715',
    details: [
      { label: 'Réalisation', value: 'Raymond Vogel et Alain Kaminker' },
      { label: 'Année', value: '1958' },
      { label: 'Format', value: '16 mm, noir et blanc, sonore' },
      { label: 'Durée', value: '21 min 59 s' },
      { label: 'Source', value: 'Cinémathèque de Bretagne' },
    ],
    summary: [
      "Une journée à l'île de Sein : le travail des hommes en mer, celui des femmes et des enfants sur l'île. Raymond Vogel et son assistant Alain Kaminker, frère de l'actrice Simone Signoret, voulaient montrer la dure vie des îliens, et pour cela partager leur quotidien. Après quelques réticences, ils furent acceptés et accueillis dans tous les foyers.",
      "Ils participèrent à un sauvetage en mer et à la relève des gardiens de phare par gros temps. Un naufrage réel a été filmé pendant le tournage. Puis vint le drame : pris par le mal de mer, Alain Kaminker refusa de rentrer, s'entêta, et fut emporté par une lame de fond.",
    ],
  },
  records: [
    { medal: 'or', scope: 'France', title: 'La commune de France la plus décorée de 1939-1945', text: 'Croix de la Libération, croix de guerre et médaille de la Résistance.' },
    { medal: 'or', scope: 'France', title: 'La seule commune de France avec plus de morts en 1939-1945 qu\'en 1914-1918', text: '27 contre 21.' },
    { medal: 'argent', scope: 'France', title: 'Première station de France à recevoir le nouveau canot tous temps', text: 'En 2017, l\'Yves et François Olivaux (SNS 001).' },
  ],
  funFact: { title: 'Un mur de 7 000 ans sous la mer', text: 'Par 9 mètres de fond, des archéologues ont étudié un mur de granit de 120 mètres, bâti quand la mer était plus basse.' },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "L'île de Sein, Enez-Sun en breton, s'étire sur 1,8 kilomètre à 7,2 kilomètres à l'ouest de la pointe du Raz, de l'autre côté du raz de Sein. Elle dessine un S inversé large de 30 à 800 mètres, pour une superficie d'à peine 0,56 kilomètre carré.",
        "Son point culminant, le rocher du Kador, ne dépasse pas 15 mètres, et son altitude moyenne est d'un mètre et demi. L'île émerge à peine et la mer la submerge régulièrement : en 1919, lors d'une tempête mémorable, les vagues l'ont recouverte entièrement. Les maisons se serrent donc autour du port, et les ruelles étroites s'entremêlent pour que s'y perdent le vent et les embruns.",
        "Il n'y a pas de voiture sur l'île. On y vient en bateau depuis Audierne, au port de Sainte-Evette, en une heure environ.",
        "L'île est à 23 kilomètres d'Audierne à vol d'oiseau. Ses habitants ont souvent porté secours aux naufragés : le 18 septembre 1835, quatre îliens, dont le recteur, sauvèrent huit marins du brick anglais Bellissima en formant une chaîne humaine, encordés les uns aux autres.",
      ],
    },
    {
      id: 'histoire',
      nav: '1940',
      title: '« Le quart de la France »',
      paragraphs: [
        "Le 22 juin 1940, les Sénans rassemblés autour d'un poste de radio entendent l'appel du général de Gaulle, rediffusé par la BBC. Le soir même, deux bateaux quittent l'île avec 90 personnes, dont 57 îliens. Le 26 juin, trois bateaux de pêche emmènent 57 autres îliens. Fin juin 1940, 128 hommes de Sein sont en Angleterre et s'engagent dans les Forces navales françaises libres.",
        "Le 6 juillet, en passant en revue ses premiers volontaires à Londres, de Gaulle est frappé par le nombre de Sénans. Il aurait dit : « L'île de Sein est donc le quart de la France ! » Au total, 133 îliens rejoindront l'Angleterre ; 18 d'entre eux mourront au combat.",
        "Sein est la commune de France la plus décorée au titre de la Seconde Guerre mondiale : croix de la Libération, croix de guerre 1939-1945 et médaille de la Résistance. C'est aussi la seule commune à avoir perdu plus de soldats pendant la Seconde Guerre mondiale que pendant la Première.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        {
          title: '« Qui voit Sein voit sa fin »',
          text: "Ce dicton de marins rappelle les récifs qui entourent l'île. Depuis 2017, le sauvetage y est assuré par le canot tous temps Yves et François Olivaux : Sein a été la première station de France à recevoir ce nouveau modèle.", note: 5, theme: 'langue',
        },
        {
          title: 'Neuf prêtresses et un oracle',
          text: "Au Ier siècle, le géographe romain Pomponius Mela parle de Sena, célèbre pour l'oracle d'une divinité gauloise servi par neuf prêtresses. On leur prêtait le pouvoir de prédire l'avenir, de guérir les maux incurables et de déchaîner la mer et les vents. Que Sena soit bien Sein reste discuté : un article de 1882 penchait plutôt pour Ouessant.", note: 7, theme: 'croyances',
        },
        {
          title: 'Un mur de 7 000 ans sous la mer',
          text: "Au large de l'île, par neuf mètres de fond, des archéologues ont étudié entre 2022 et 2024 onze structures de granit construites quand la mer était plus basse, entre 5800 et 5300 avant notre ère. La plus grande est un mur de 120 mètres ; certaines semblent être des barrages à poissons. C'est un géologue originaire de l'île, Yves Fouquet, ancien de l'Ifremer, qui les avait repérées dès 2017 sur des relevés lidar du fond marin, avant de faire vérifier ses intuitions par des plongeurs. L'étude, publiée en 2025, en fait l'une des plus anciennes constructions de pierre connues en Bretagne.", note: 3, theme: 'patrimoine',
        },
        {
          title: 'Les Causeurs',
          text: "Sur la place de l'église, deux menhirs classés monuments historiques, surnommés les Causeurs, se dressent toujours au milieu des maisons.", note: 6, theme: 'patrimoine',
        },
        {
          title: 'Un canot baptisé par le maire de Paris',
          text: "Le canot de sauvetage précédent, le Ville de Paris, mis en service en 1980, avait été financé par la capitale : Jacques Chirac, alors maire de Paris, est venu en personne assister à son baptême.", note: 6, theme: 'personnages',
        },
        {
          title: "Prévenus par le gardien d'Ar-Men",
          text: "C'est le gardien du phare d'Ar-Men qui apprend aux Sénans, le 22 juin 1940, que l'appel d'un général français sera rediffusé le soir même sur la BBC. À l'écoute du message, la décision de partir est vite prise.", note: 7, theme: 'guerres',
        },
        {
          title: "Cinq bateaux vers l'Angleterre",
          text: "Le Velleda, le Rouanez ar Mor, le Corbeau des mers, le Marius Stella et le Rouanez ar Péoc'h emmènent les volontaires, âgés de 14 à 54 ans. Le plus jeune, Louis Fouquet, servira sur le contre-torpilleur Léopard, qui escortait les convois de l'Atlantique.", note: 7, theme: 'guerres',
        },
        {
          title: "Cinq ans de deuil",
          text: "Pendant l'Occupation, les femmes de Sein font le vœu de porter le deuil de la France. Elles le tiennent cinq ans. En 1946, le général de Gaulle vient leur rendre hommage en remettant la croix de la Libération à l'île.", note: 9, theme: 'guerres', une: true,
        },
        { title: "L'abri du marin", text: "L'ethnographe et photographe Jacques de Thézac crée les Abris du marin pour offrir aux pêcheurs bretons un lieu d'accueil, de réunion et d'éducation, loin de l'alcool. Celui de Sein ouvre en 1900 ; un second bâtiment s'y ajoute en 1906, avec salles de jeux, atelier pour les voiles et logement du gardien. Il abrite aujourd'hui le musée des Sénans.", note: 7, theme: 'vie-autrefois' },
        { title: "« Plutôt mourir »", text: "Le 7 septembre 1960, de Gaulle revient sur l'île pour inaugurer le monument aux Forces françaises libres : un Sénan debout devant une croix de Lorraine en granit, sous la devise bretonne « Kentoc'h mervel », plutôt mourir.", note: 8, theme: 'guerres' },
        { title: "Le trésor du prêtre irlandais", text: "Dans la nuit du 17 au 18 janvier 1724, la Sara, navire de Bantry en Irlande chargé de laine et de beurre, s'échoue sur l'îlot de Kilaourou. Environ 350 habitants courent à la côte. Un prêtre irlandais mort dans le naufrage, François Morphy, est enterré dans l'église. Le bruit court qu'il portait un trésor : le 12 novembre 1727, on ouvre sa tombe et on y trouve cinq pièces d'or, dont deux portugaises, une anglaise de 1716 et une française de 1664. Elles seront échangées à Quimper en 1769 pour 146 livres, qui serviront à réparer le toit de l'église.", note: 9, theme: 'drames-mer', une: true },
        { title: "Molla Coustance, la sage-femme légendaire", text: "Constance Le Spinec, dite Molla Coustance, était la sage-femme de l'île dans la première moitié du XVIIIe siècle. En 1901, sa mémoire était encore si vive qu'au chevet d'un malade, la phrase « Molla Coustance aurait fait comme ceci » valait plus qu'une ordonnance de médecin.", note: 7, theme: 'personnages' },
        { title: "Autant de mères que de nourrices", text: "Au XVIIIe siècle, un enfant qui perdait sa mère n'était pas abandonné : il retrouvait parmi les femmes de l'île « autant de mères qu'il y avait de nourrices ». Chacune avait son jour pour l'allaiter et le soigner.", note: 6, theme: 'vie-autrefois' },
        { title: "La verveine contre le mauvais œil", text: "Les seuls remèdes connus sur l'île étaient le bouillon de poulet et le vin d'épave : tant qu'un malade prenait du vin, on gardait espoir. Seule plante utilisée, la verveine soignait les entorses et protégeait du mauvais œil. On allait la cueillir sur le continent, à la pointe de Lervily, en Esquibien.", note: 7, theme: 'vie-autrefois' },
        { title: "Pas d’impôt, sauf sur les chiens", text: "En 1880, l'île compte 727 habitants, plus environ 350 pêcheurs paimpolais l'été. Ils ne paient ni impôt foncier, ni impôt mobilier, ni patente : la seule contribution inscrite au budget de la commune est la taxe municipale des chiens.", note: 7, theme: 'insolite' },
        { title: "Le congre de Sein, plat de fête en Andorre", text: "Le congre séché au soleil a longtemps été l'une des grandes exportations de l'île. En 1910, il partait par Bordeaux jusqu'au val d'Andorre : les Andorrains ne concevaient pas un dîner de fête sans une brandade de congre sec.", note: 7, theme: 'vie-autrefois' },
        { title: "Les « chevaux de l’île »", text: "Le monument mégalithique surmonté de la croix de 1776 a été démoli peu à peu : ses tables servaient à tailler les meules des braou, les moulins à bras de l'île, et les piliers restés debout étaient surnommés les « chevaux de l'île ». Au XVIIIe siècle, un dolmen servit de poudrière aux garde-côtes ; selon Serge Duigou et Jean-Michel Le Boulanger, les Anglais le firent sauter sous le Premier Empire. La destruction s'est achevée en 1897 pour construire une citerne.", note: 7, theme: 'patrimoine' },
        { title: "Trois écus et des panais frits", text: "Un dicton garde le souvenir de l'offre du duc d'Aiguillon, au XVIIIe siècle, d'installer les Îliens sur le continent : trois écus, une culotte de toile et deux écuelles de soupe aux panais pour les hommes, une paire de bas et de vieux habits pour les femmes. Quelques-uns partirent, puis revinrent, pris par le mal du pays. Selon Lucien Boulain, en 1756, après une marée qui faillit engloutir l'île, on promit aussi aux familles des terres au nom du roi : elles refusèrent de quitter leurs rochers. L'île reçut ensuite des vivres chaque hiver jusqu'en 1810. En 1893, les Îliens font leurs provisions à la foire de novembre de Pont-Croix, qu'on appelle la « foire des Îliens ».", note: 8, theme: 'vie-autrefois' },
        { title: "La noce sans les mariés", text: "Le décret qui décerne à l'île de Sein la croix de la Libération date du 1er janvier 1946. Mais le jour de la remise de la croix, fin août, la frégate Surprise qui doit amener le général de Gaulle et son épouse reste bloquée à Brest par un violent coup de vent. Drapeaux, fanions à croix de Lorraine et arc de triomphe en casiers attendent, et le repas d'apparat doit être mangé sans eux : les Îliens ont « fait la noce sans les mariés », écrit le journaliste Jean-Pierre Vivet dans Combat. Le Général arrive enfin le 30 août 1946, avec deux jours de retard, sous une pluie battante ; le vin d'honneur est servi à l'Abri du marin.", note: 8, theme: 'guerres' },
        { title: "Un moulin à bras dans chaque maison", text: "Jusqu'à la construction du moulin à vent de l'île, vers 1875, chaque maison avait son braou, un moulin à bras. Après la prière du matin, le premier travail de la ménagère était de moudre la farine du pain de la journée. Le levier prenait appui dans une planche du plafond, et les pierres des braou venaient des coffres de pierre du tumulus de l'Efvran, sous la croix de l'île. Le moulin à vent, au centre de l'île, a été bâti par l'ancien maire Milliner, un « nom prédestiné », note Lucien Boulain, puisqu'il veut dire meunier.", note: 6, theme: 'vie-autrefois' },
        { title: "Le maïs, abandonné faute de moulin", text: "En 1825, on essaie de cultiver le maïs sur l'île. La récolte est bonne, mais on y renonce vite : les braou, les moulins à bras, ne pouvaient pas moudre ce grain.", note: 6, theme: 'vie-autrefois' },
        { title: "Le Böhlen, octobre 1976", text: "Le 14 octobre 1976, le pétrolier est-allemand Böhlen coule dans la tempête au large de Sein. 25 marins meurent. Les pêcheurs de l'île n'ont pas été prévenus du naufrage. Ils sortent en voyant une chaloupe vide à la dérive. Le Patience, bateau d'un Sénan, recueille deux survivants. Au total, sept bateaux de l'île ramènent deux rescapés et les corps de huit personnes, deux femmes et six hommes. « On avait déjà vu des oiseaux mazoutés, mais pas encore des êtres humains… », confie un marin sénan au journal Mouez Enez Sun.", note: 8, theme: 'drames-mer' },
        { title: "La marée noire arrive d'abord à Sein", text: "Le pétrole du Böhlen touche d'abord les rivages de l'île, puis la côte. Trois jours après le naufrage, le maire, Alain Leroy, s'oppose aux produits dispersants, jugés nocifs. Au printemps 1977, le navire de forage Pétrel pompe les 2 500 tonnes de fioul restées dans l'épave. Les 40 tonnes de pétrole ramassées sur l'île sont enfouies près de Quimper, à Toulven. Elles polluent la nappe d'eau des agriculteurs et doivent être déterrées puis brûlées.", note: 7, theme: 'drames-mer' },
        { title: "Des bébés homards près du phare", text: "En 1950, il fallait 20 casiers pour prendre 20 homards autour de l'île. En 1975, il en faut 500. Cette année-là, l'île compte 835 habitants, et 173 des 180 hommes sont marins-pêcheurs. Une coopérative lance une écloserie, construite en 1976 près du grand phare. Elle vise 300 000 jeunes homards par an. L'eau est trop froide : en 1980, la production est nulle. On pense même utiliser l'eau chaude de la future centrale de Plogoff. L'écloserie fonctionne de 1978 à 1986.", note: 7, theme: 'vie-autrefois' },
        { title: "La coiffe noire", text: "Pendant l'hiver 1885-1886, le choléra qui ravage le Finistère frappe aussi l'île : 24 morts, selon Serge Duigou et Jean-Michel Le Boulanger. Avant, les coiffes des Sénanes étaient blanches. Après l'épidémie, la coiffe de deuil, noire, devient la coiffe de tous les jours. En 1893, Lucien Boulain la décrit : la chupelienn, une cape de drap noir à deux battants qui retombent sur les épaules. Une coiffe blanche, dit-il, n'est jamais celle d'une femme de l'île.", note: 7, theme: 'vie-autrefois' },
        { title: "Une église portée sur la tête", text: "L'église de l'île est bâtie de 1898 à 1901 et consacrée en 1902. Les hommes extraient la pierre de la grève, les femmes la portent sur leur tête jusqu'au chantier. Au-dessus de la porte ouest, une devise latine le rappelle : « Stat virtute Dei et sudore plebis », « elle tient debout par la force de Dieu et la sueur du peuple ».", note: 10, theme: 'patrimoine', une: true },
        { title: "Une musaraigne qui n'existe qu'ici", text: "Une sous-espèce de musaraigne ne vit que sur l'île : la crocidure de l'île de Sein (Crocidura suaveolens enez-sizunensis).", note: 6, theme: 'insolite' },
        { title: "Une maison sous le sable", text: "En 1868, au début des travaux d'Ar-Men, le conducteur de travaux Lacroix fait creuser les grèves du sud de l'île pour en tirer du remblai. Sous une couche de sable d'un mètre, que baignent les grandes marées, il découvre, raconte-t-il, les restes d'une maison bâtie sur le roc. Dans un pignon, l'âtre contient encore du bois carbonisé et des cendres. Les plus vieux Îliens ignoraient tout de cette maison. Un habitant montre aussi à Lucien Boulain des escaliers de pierre qu'il descendait dans sa jeunesse, et que la mer ne découvre plus, même aux plus grandes marées. Pour Boulain, en 1893, c'est la preuve que la mer gagne : il parle d'un « affaissement du sol », pas d'une montée des eaux.", note: 8, theme: 'patrimoine' },
        { title: "Une révolte contre le phare", text: "Au XIXe siècle, l'île vit en partie des naufrages : les épaves jetées par le raz sur ses rochers apportent bois, cordages et marchandises. Pour beaucoup d'Îliens, ce que la mer envoie vient de la Providence, et le prendre n'est pas voler. Alors, quand les employés des Ponts et Chaussées débarquent pour les études préliminaires d'Ar-Men, les habitants comprennent qu'un phare, c'est moins de navires brisés sur leurs côtes. Ils simulent une révolte assez sérieuse, et seule la menace d'une répression armée les fait rentrer dans l'ordre, raconte Lucien Boulain en 1893. Ce qui n'empêche pas les mêmes hommes de risquer leur vie, l'instant d'avant, pour sauver les équipages.", note: 9, theme: 'drames-mer' },
        { title: "Saint Corentin, maître du vent", text: "Dans la chapelle Saint-Corentin, la statue du saint, en évêque, tient une crosse mobile. Par mauvais temps persistant, affirment deux Îliens à Lucien Boulain en 1893, les fidèles viennent la faire tourner pour la pointer vers le nord : « Autrou sant Korentin, avel Nord, ni o pedomp ! » (« Monsieur saint Corentin, vent du Nord, nous vous prions ! »). On racontait aussi qu'après une mauvaise pêche, certains lui lançaient leur chique au visage : Boulain lui-même n'y croit qu'à moitié. La chapelle, ensuite tombée en ruine, a été reconstruite en 1972 avec les pierres de l'ancien édifice.", note: 7, theme: 'croyances' },
        { title: "Dahut revenue en morse ?", text: "En avril 1892, après un hiver très froid, un animal marin, sans doute un morse selon Lucien Boulain, longe les côtes de l'île et cherche à accoster. Le soir, on voit sa tête dans les vagues, avec comme de longs cheveux. On dit alors que c'est Dahut, la fille du roi Gradlon, qui revient voir son ancien royaume englouti.", note: 7, theme: 'croyances' },
        { title: "« La mer mauvaise ? Elle est comme de l'huile »", text: "Les marins de Sein, écrit Lucien Boulain en 1893, haussent les épaules quand on leur parle du danger. Si la mer paraît démontée : « La mer mauvaise ? Mais elle est comme de l'huile ! » ; s'il y a du vent : « Nous n'aurons pas à tirer sur la rame. » L'un d'eux lui raconte avoir vu son père se noyer à quelques mètres de son bateau, sans pouvoir le secourir. Puis il conclut : « Nous prions pour eux, car nous ne mourons pas comme des chiens, et Dieu est là pour nous attendre à notre tour. »", note: 7, theme: 'personnages' },
        { title: "Le chapeau du capitaine", text: "Au début des années 1890, au lendemain d'un ravitaillement d'Ar-Men, le canot de sauvetage de Sein sauve, après une lutte acharnée, 19 marins espagnols du Mesquidor, coulé avec son minerai de Bilbao. Leur capitaine, lui, s'est noyé en voulant rattraper son chapeau emporté par le vent. Un mois plus tard, on ramène son corps à l'île : il est enterré à la Tombe des naufragés, où reposent des marins de toutes les nations.", note: 7, theme: 'drames-mer' },
        { title: "Le pain cuit sous le goémon", text: "L'été, le pain frais arrive du continent, et un boulanger s'installe même sur l'île. L'hiver, on le cuit soi-même : la pâte est posée sur une plaque de fer chauffée, recouverte d'un chaudron, puis d'une couche de goémon brûlant que l'on renouvelle pendant deux heures. Lucien Boulain, en 1893, le trouve « savoureux, doré ».", note: 7, theme: 'vie-autrefois' },
        { title: "21 auberges pour 805 habitants", text: "En 1893, l'île compte 21 auberges pour 805 habitants l'hiver. Lucien Boulain ne s'en étonne pas : le marin y rentre après 12 à 15 heures de mer, souvent trempé, avec pour tout repas un morceau de pain et de lard froid.", note: 6, theme: 'insolite' },
        { title: "Réfugiés sur les toits", text: "L'île de Sein ne s'élève en moyenne qu'à 1,50 mètre au-dessus de la mer, et des vagues de 20 mètres se forment parfois tout près. Au XIXe siècle, pendant certaines tempêtes, les Sénans ont dû se réfugier sur leurs toits. En août 1865, la mer passe par-dessus les rochers et se précipite dans les ruelles : des maisons sont détruites, et les habitants surpris dans leur sommeil se réfugient sur les toits et dans le clocher. Sous Louis-Philippe déjà, la mer avait envahi l'île en plein jour : le recteur, l'abbé Charles, avait donné l'absolution aux Îliens réfugiés dans le clocher.", note: 8, theme: 'drames-mer' },
      ],
    },
  ],
  timeline: [
    { year: '−5500', text: 'Barrages et murs de granit, aujourd\'hui sous 9 m d\'eau.' },
    { year: 'Ier s.', text: 'Pomponius Mela évoque l\'oracle de « Sena ».' },
    { year: "1756", text: "Une grande marée, ajoutée à une tornade, manque de dévaster l'île." },
    { year: "1796", text: "Le 16 décembre, les Sénans sauvent environ 700 hommes du vaisseau Séduisant, brisé près de Tévennec (le bilan varie selon les sources)." },
    { year: "1830", text: "La mer envahit l'île en plein jour, sous Louis-Philippe : réfugiés dans le clocher et sur les toits, les Îliens reçoivent l'absolution de leur recteur." },
    { year: "1865", text: "En août, la mer déferle dans les ruelles : maisons détruites, habitants réfugiés sur les toits et dans le clocher." },
    { year: "1868", text: "En creusant les grèves, le conducteur de travaux Lacroix découvre une maison oubliée sous un mètre de sable." },
    { year: "1896", text: "Tempête des 4 et 5 décembre : l'île est presque couverte par la mer, des maisons sont évacuées." },
    { year: '1919', text: 'Une tempête submerge toute l\'île.' },
    { year: '1940', text: '128 îliens rejoignent de Gaulle en Angleterre.' },
    { year: '1944', text: 'Les Allemands quittent l\'île le 4 août, après avoir détruit le grand phare.' },
    { year: '1958', text: 'Tournage de « La Mer et les Jours » ; Alain Kaminker y perd la vie.' },
    { year: "1976", text: "Naufrage du pétrolier Böhlen, le 14 octobre : marée noire sur l'île." },
    { year: "1978", text: "Le 12 janvier, l'escorteur d'escadre Duperré talonne dans le raz. Le canot de sauvetage de Sein évacue la majeure partie de l'équipage." },
    { year: '1980', text: 'Baptême du canot de sauvetage Ville de Paris.' },
    { year: "2006", text: "Le 26 mai, l'industriel Édouard Michelin et le patron-pêcheur Guillaume Normant meurent dans le naufrage du ligneur Liberté. L'épave repose par 70 mètres de fond, à 15 km à l'ouest de l'île." },
    { year: '2017', text: 'Arrivée du canot tous temps Yves et François Olivaux.' },
  ],
  archives: [
    {
      year: '1873',
      src: `${C}/thumb/a/a8/Sein_en_1873.jpg/960px-Sein_en_1873.jpg`,
      caption: "L'île de Sein en 1873. Photographie de J. Duclos (Gallica, BnF).",
      credit: 'J. Duclos, via Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Sein_en_1873.jpg',
    },
    {
      year: '1880',
      src: `${C}/thumb/8/8a/Emile_Renouf_La_veuve_de_l%27%C3%8Ele_de_Sein.jpg/960px-Emile_Renouf_La_veuve_de_l%27%C3%8Ele_de_Sein.jpg`,
      caption: "« La veuve de l'île de Sein », tableau d'Émile Renouf.",
      credit: 'Émile Renouf, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Emile_Renouf_La_veuve_de_l%27%C3%8Ele_de_Sein.jpg',
    },
    {
      year: 'Coiffe',
      src: `${C}/thumb/9/9d/Coiffe_de_l%27%C3%AEle_de_Sein_%283%29-_mus%C3%A9e_de_Bretagne_-_986.0006.2.jpg/500px-Coiffe_de_l%27%C3%AEle_de_Sein_%283%29-_mus%C3%A9e_de_Bretagne_-_986.0006.2.jpg`,
      caption: "Une coiffe de l'île de Sein, conservée au musée de Bretagne.",
      credit: 'Pierre Tressos, musée de Bretagne, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Coiffe_de_l%27%C3%AEle_de_Sein_(3)-_mus%C3%A9e_de_Bretagne_-_986.0006.2.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/4/4c/SNS060_Ville_de_Paris.jpg/1280px-SNS060_Ville_de_Paris.jpg`,
      caption: 'Le canot tous temps Ville de Paris, en service de 1980 à 2017.',
      credit: 'Raphodon, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:SNS060_Ville_de_Paris.jpg',
    },
  ],
  videos: [
    {
      title: "Sentiers de découverte sur l'île de Sein avec Radooo",
      caption: "Balade sur les sentiers de découverte de l'île de Sein.",
      embed: 'https://www.youtube-nocookie.com/embed/E3IUz0h-B1k',
      page: 'https://www.youtube.com/watch?v=E3IUz0h-B1k',
      poster: 'https://i.ytimg.com/vi/E3IUz0h-B1k/hqdefault.jpg',
      credit: 'Nathalie Le Bihan, chaîne YouTube',
    },
    {
      title: "François Spinec, pêcheur de Sein, en breton",
      caption: "Dans la série Komzoù brezhoneg, qui recueille le breton de locuteurs natifs, François Spinec raconte en breton qu'il a appris à pêcher avec son père et son grand-père, et qu'il lui a fallu dix ans pour savoir « lire la mer ».",
      embed: 'https://player.vimeo.com/video/1121157025',
      page: 'https://bcd.bzh/becedia/fr/francois-spinec-enez-sun-ile-de-sein',
      poster: 'https://i.vimeocdn.com/video/2062180044-d75fdea10a7425295b75811b3e550fb36495270191e02fe91036c7b106e701eb-d_295x166?region=us',
      credit: 'Lors Jouin, Bretagne Culture Diversité (Bécédia)',
    },
  ],
  practical: [
    { icon: 'bus', title: 'Traversée', text: 'Compagnie Penn ar Bed toute l\'année depuis Audierne (Sainte-Evette), environ 1 h ; aussi depuis Douarnenez. Liaison d\'été avec Finist\'mer.' },
    { icon: 'hike', title: 'Sur place', text: 'Île sans voiture : tout se fait à pied, le long des ruelles et du sentier côtier.' },
    { icon: 'warn', title: 'Météo', text: 'Les traversées dépendent de la mer : vérifiez les horaires et les conditions avant de partir.' },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: "La messe inachevée sous le raz",
      paragraphs: [
        "De vieux manuscrits, rapporte Lucien Boulain, disent que la ville d'Is se trouvait sur la terre qui reliait autrefois l'île au continent. Elle fut engloutie avec tous ses habitants, punie par Dieu comme Sodome et Gomorrhe. La mer roule sur les corps des noyés, et c'est de là que viennent les courants du raz.",
        "Au moment du désastre, un prêtre disait la messe. Il est toujours au fond de l'abîme, au milieu des courants : sa messe n'est pas achevée, et il attend, les bras étendus, que quelqu'un vienne lui donner les répons.",
      ],
      truth: "Récit rapporté par Lucien Boulain en 1893, d'après de « vieux manuscrits » qu'il ne nomme pas. Les vieux Îliens disaient aussi tenir de leurs anciens que la commune possédait une partie de la pointe du Raz. Boulain note lui-même que les recherches le long du littoral n'ont rien trouvé qui prouve l'existence de la ville d'Is.",
      teller: "Lucien Boulain, Raz de Sein (1893)",
      source: { label: "Lucien Boulain : Raz de Sein. Légendes, études et monographie de l'île de Sein (1893), rééd. PyréMonde, 2007, p. 5 et 24" },
    },
    {
      "kind": "Tradition",
      "title": "Les feux de la Saint-Jean et le cercle de neuf pierres",
      "paragraphs": [
        "Dans le Cap-Sizun, le bûcher de la Saint-Jean était entouré d'un cercle de neuf pierres, le « Kelc'h an tân », le cercle du feu. On l'allumait en neuf endroits, en commençant par l'est. Les jeunes gens, torches à la main, et les jeunes filles, cheveux défaits et une tige d'orpin à la main, faisaient trois fois neuf tours du foyer.",
        "Les jeunes filles passaient leur tige au-dessus des flammes, puis la suspendaient aux poutres de la maison : sans terre et sans eau, elle devait croître et fleurir. Les garçons sautaient trois fois le feu et balançaient les filles neuf fois au-dessus, en criant « an nao ! », « les neuf ! ».",
        "À l'île de Sein, on allumait trois feux, au bord de la mer, à l'extrémité est de l'île, en inclinant toujours la flamme vers l'orient. Tant qu'ils brûlaient, disait-on, la mer et le vent restaient calmes. Le lendemain, tout travail était interdit aux jeunes filles, même celui de la maison."
      ],
      "truth": "Le Carguet dit avoir observé de vieilles personnes rallumer le feu après la fête et avoir interrogé les anciens pendant plusieurs années pour reconstituer ces rites. Il y voit un reste du culte du soleil : c'est son interprétation, pas un fait établi.",
      "teller": "Hyacinthe Le Carguet, Bulletin de la Société archéologique du Finistère (1898)",
      "source": { "label": "Le culte du soleil, la génération par le feu (Le Carguet, 1898)", "url": "https://documents.cap-sizun.com/131-le-culte-du-soleil-la-generation-par-le-feu-folklore-du-cap-sizun-et-de-l-ile-de-sein.html" }
    },
    {
      "kind": "Croyance",
      "title": "Joachim, le cormoran qui annonce le malheur",
      "paragraphs": [
        "En 1723, un nouveau recteur débarque sur l'île : Joachim-René Le Gallo. L'hiver a été terrible, le pain et le poisson sont épuisés. Quand un navire fait naufrage, toute l'île court à la côte, et le recteur aussi, coiffé de son bonnet rouge, pour secourir les naufragés et tenter d'arrêter le pillage.",
        "Les pilleurs se prévenaient entre eux : « Prenez garde de passer par tel endroit, parce que le bonnet rouge y est ! » Le procès-verbal d'enquête de l'Amirauté a gardé la phrase.",
        "Or, selon une croyance du Cap et de l'île, toute personne qui a joué un grand rôle sur terre doit, après sa mort, être « conjurée ». Les enfants de l'île chantaient donc que Joachim avait été mis dans un sabot et envoyé faire pénitence sur la roche d'Ifliskou. Et quand un cormoran noir étend ses ailes au vent sur une pointe de rocher, on disait : « C'est Joachim qui apparaît ! Un malheur est proche ! »"
      ],
      "quote": {
        "text": "Joachin a so bed conjured, laked en eur votez, ac kased d’an Ifliskou, da ober he binijen.",
        "lang": "br",
        "translation": "« Joachim a été conjuré, mis dans un sabot, et transporté sur la roche Ifliskou, pour y faire sa pénitence. »"
      },
      "truth": "Joachim-René Le Gallo a bien existé : recteur de l'île de 1723 à 1734, il est mort recteur de Primelin et a été inhumé le 23 février 1753. Le Carguet suggère que les pilleurs devaient s'écrier de même en le voyant arriver : « Voilà Joachim ! Malheur à nous ! Il va faire cesser le pillage ! »",
      "teller": "Mélopée chantée par les enfants de l'île, recueillie par Hyacinthe Le Carguet (1901)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1901, p. 318-337",
        "url": "https://documents.cap-sizun.com/135-l-ile-de-sein-au-xviiieme-siecle-messire-joachim-rene-le-gallo-recteur-de-l-isle-saint-1723-1734.html"
      }
    },
    {
      "kind": "Légende",
      "title": "Les deux corbeaux gardiens de l’île",
      "paragraphs": [
        "Deux corbeaux avaient l'habitude de se poser sur une roche du Gador. Ils firent leur nid tout près, dans les rochers qui entourent le tumulus de la croix, et revinrent au même endroit pendant de nombreuses années.",
        "Frappés par ce retour fidèle, les Îliens en firent des esprits chargés de garder l'île. La roche du Gador prit le nom de Carrek-ar-Vran, « la roche du corbeau », et l'endroit du nid celui d'an Nioran, « le nid du corbeau »."
      ],
      "truth": "Le Carguet raconte cette légende pour démonter une autre histoire : par ressemblance de sons, le nom Nivran avait été compris comme « l'offrande », et certains y voyaient l'autel où des druides auraient fait des sacrifices humains. Sa conclusion : « Ainsi se créent les légendes. »",
      "teller": "Hyacinthe Le Carguet, Audierne, 26 août 1897",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1897, p. 357-368",
        "url": "https://documents.cap-sizun.com/130-l-ile-de-sein-aux-temps-prehistoriques.html"
      }
    },
    {
      "kind": "Tradition",
      "title": "La Veuve que toute l’île adopte",
      "paragraphs": [
        "Sur l'île, les veufs se remariaient, mais les veuves non. On croyait que la femme qui a perdu son mari ne doit plus avoir que deux pensées : la tombe où elle l'a conduit, et le ciel où elle le retrouvera.",
        "Alors, à la mort du mari, toute l'île adoptait la Veuve. Son champ était labouré, sa récolte faite, son grain moulu, son goémon mis en tas. Pas de fête dans une famille sans qu'on lui en porte sa part. Malheur à qui lui manquait de respect : Dieu la vengerait. Mais sa bénédiction irait à celui qui l'avait aidée.",
        "On l'appelait la Tinnti, « la vénérable par-dessus toutes les femmes »."
      ],
      "truth": "Le Carguet écrit en 1902 que cette croyance, ce respect et cette entraide existaient toujours à l'île de Sein. Le tableau d'Émile Renouf, « La veuve de l'île de Sein », est montré dans les photos de cette fiche.",
      "teller": "Hyacinthe Le Carguet, d'après les registres paroissiaux et la tradition de l'île (1902)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1902, p. 268-282",
        "url": "https://documents.cap-sizun.com/137-l-ile-de-sein-au-xviiieme-siecle-suite.html"
      }
    },
    {
      "kind": "Croyance",
      "title": "Siffler saint Antoine pour faire lever le vent",
      "paragraphs": [
        "Pour pêcher le lieu à la traîne dans le raz, il fallait de la brise. Quand le calme tombait, le bateau restait en panne et on disait qu'on « donnait la chique aux lieus ».",
        "Pour retrouver le vent, on invoquait saint Antoine : « Freska, Anton, freska ! », « Saint Antoine barbe d'or, fraîchis donc ! », et l'on sifflait pour appeler la brise. Si le vent tardait, le saint se faisait insulter, et l'on prenait les avirons.",
        "Faute de pouvoir couper le courant par le nord, il fallait alors rentrer en contournant toute l'île par le sud. Cela s'appelait « faire le tour des rats », et celui qui l'avait fait devenait la risée de l'île. Beaucoup d'équipages préféraient risquer les courants contraires plutôt que de s'y résoudre."
      ],
      "quote": {
        "text": "Freska, Anton, freska, freska !",
        "lang": "br",
        "translation": "« Saint Antoine barbe d’or, fraîchis donc, fraîchis ! »"
      },
      "teller": "Hyacinthe Le Carguet (1910)",
      "source": {
        "label": "Bulletin de la Société archéologique du Finistère, 1910, p. 8-26",
        "url": "https://documents.cap-sizun.com/153-le-cap-sizun-suite-la-morue-du-raz-de-fontenay.html"
      }
    },
    {
      kind: "Dicton",
      title: "Le cimetière des hommes",
      paragraphs: [
        "Sur l'île, le cimetière est minuscule, serré entre les maisons. Quand un visiteur s'en étonnait, les femmes de Sein avaient une réponse toute prête, un dicton breton aussi bref que terrible.",
        "Le vrai cimetière des hommes de l'île n'est pas sur la terre : il est dans la mer, entre l'île et la pointe du Raz. C'est là, dans les courants du raz de Sein, que tant de pêcheurs ont disparu sans jamais revenir."
      ],
      quote: {
        text: "Entre l'île et la Pointe (du Raz) est le cimetière des hommes."
      },
      truth: "Le dicton a été transmis à Anatole Le Braz par un correspondant d'Audierne, Le Bour, et publié en 1902. Le cimetière de l'île est en effet très petit, et le raz de Sein compte parmi les passages les plus dangereux des côtes françaises.",
      teller: "Communiqué par Le Bour, d'Audierne, à Anatole Le Braz",
      source: {
        label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. G. Dottin, Paris, Champion, 1902, t. 2, « Les noyés », p. 13",
        url: "https://archive.org/details/lalgendedelamor00dottgoog/page/13/mode/1up"
      }
    },
    {
      kind: "Croyance",
      title: "Les Crierien, les cris des naufragés",
      paragraphs: [
        "À Sein, on ne fermait les portes qu'à l'approche de la tempête. Elle s'annonçait par des sifflements, par un murmure lointain que les anciens reconnaissaient aussitôt : « Fermons les portes ! Écoutez les Crierien, le tourbillon les suit. »",
        "Les Crierien, c'étaient les ombres des naufragés, leurs ossements restés sans sépulture. Ballottés par les éléments depuis leur mort, ils criaient leur désespoir et réclamaient une tombe."
      ],
      quote: {
        text: "Ces Crierien sont les ombres, les ossemens des naufragés qui demandent la sépulture, désespérés d'être, depuis leur mort, balotés par les élémens."
      },
      truth: "Jacques Cambry note cette croyance lors de son enquête de 1794-1795. C'est le plus ancien témoignage écrit sur les croyances de l'île. On y retrouve une idée commune à toute la Basse-Bretagne : les noyés sans sépulture errent et se font entendre jusqu'à ce qu'on leur rende les devoirs funèbres.",
      teller: "Rapporté par Jacques Cambry (enquête de 1794-1795, publiée en 1799)",
      source: {
        label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 252-253",
        url: "https://archive.org/details/voyagedanslefini02camb/page/253/mode/1up"
      }
    },
    {
      kind: "Croyance",
      title: "Le bateau-sorcier des veuves",
      paragraphs: [
        "On racontait à Sein que certaines veuves étaient nées avec le « don de vouer » : elles pouvaient vouer un homme à la mer, c'est-à-dire à la mort. Personne ne les nommait tout haut, mais chacun savait qui elles étaient.",
        "La nuit, disait-on, elles rejoignaient les esprits mauvais des eaux aux « sabbats de la mer ». Pour y aller, elles s'accroupissaient dans une manne d'osier à goémon, le bag sorcerez, avec pour seul aviron le petit bâton qui sert à tenir la charge. Les pêcheurs qui les croisaient au large se gardaient bien d'en parler.",
        "Celui qui voulait se venger allait trouver l'une d'elles, souvent derrière le gros rocher appelé An Iliz, « l'église ». Il donnait un nom et un délai. Le terme venu, l'ennemi ne rentrait pas de la pêche."
      ],
      quote: {
        text: "Il y a dans l'île un certain nombre de veuves réputées pour avoir reçu en naissant le don de vouer."
      },
      truth: "C'est une croyance, recueillie en 1898 auprès d'une matrone de l'île. Le Braz la présente comme une pratique de vengeance dans une île où la propriété est très morcelée. En note, il la rapproche des prêtresses de Sena qui, selon Pomponius Mela, déchaînaient les tempêtes : c'est un rapprochement d'auteur, pas une filiation prouvée.",
      teller: "Conté par Cheffa, matrone à l'île de Sein, en 1898, à Anatole Le Braz",
      source: {
        label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, Paris, Champion, 1902, t. 1, ch. V, « Le bateau-sorcier », p. 175 (éd. 1923, t. 1, p. 207-209)",
        url: "https://archive.org/details/lalgendedelamo01lebruoft/page/207/mode/1up"
      }
    },
    {
      "kind": "Croyance",
      "title": "Le buveur pétrifié",
      "paragraphs": [
        "Sur la côte ouest de l'île se dresse une énorme pierre branlante. Elle a, écrit Lucien Boulain en 1895, « la configuration complète d'un homme tirant la langue d'un pied vers la mer ».",
        "Pour lui, « ce doit être un buveur pétrifié condamné au supplice de Tantale » : il a la mer à ses pieds, sans pouvoir boire."
      ],
      "truth": "C'est un jeu d'imagination de l'auteur, comme les rochers à figures de la pointe du Raz. Le texte ne situe pas précisément la pierre.",
      "teller": "Lucien Boulain, Souvenirs de la Basse Cornouaille (1895)",
      "source": {
        "label": "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource",
        "url": "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz"
      }
    },
  ],
  sources: [
    { label: "Serge Duigou et Jean-Michel Le Boulanger : Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Palantines, 2005" },
    { label: "Diocèse de Quimper et Léon : notice de l'église de l'île de Sein", url: "https://www.diocese-quimper.fr/wp-content/uploads/2021/01/ILESEIN.pdf" },
    { label: "Lucien Boulain : Raz de Sein. Légendes, études et monographie de l'île de Sein (1893), rééd. PyréMonde, 2007" },
    { label: "H. Le Carguet : Le culte du soleil, la génération par le feu, Bulletin de la Société archéologique du Finistère (1898)", url: 'https://documents.cap-sizun.com/131-le-culte-du-soleil-la-generation-par-le-feu-folklore-du-cap-sizun-et-de-l-ile-de-sein.html' },
    { label: "L'île de Sein ou de Sizun, Bulletin de la Société archéologique du Finistère (1882)", url: 'https://documents.cap-sizun.com/116-l-ile-de-sein-ou-de-sizun.html' },
    { label: 'Ministère de la Culture, POP : menhirs dits les Causeurs (PA00090011), classés le 1er avril 1901', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090011' },
    { label: 'Figaro Nautisme : un mur géant vieux de 7 000 ans découvert au large de l\'île de Sein (déc. 2025)', url: 'https://figaronautisme.meteoconsult.fr/actus-nautisme-flash/2025-12-12/83923-un-mur-geant-vieux-de-7-000-ans-decouvert-au-large-de-l-ile-de-sein' },
    { label: 'Futura Sciences : la découverte sous-marine de l\'île de Sein et le Néolithique', url: 'https://www.futura-sciences.com/sciences/actualites/archeologie-large-bretagne-cette-decouverte-sous-marine-pourrait-bouleverser-ce-on-sait-societes-neolithique-k2m6-135227/' },
    { label: 'Wikipédia : Île de Sein', url: 'https://fr.wikipedia.org/wiki/%C3%8Ele_de_Sein' },
    { label: 'Cinémathèque de Bretagne : La Mer et les Jours (Vimeo)', url: 'https://vimeo.com/187300715' },
    { label: "Bécédia (Erwan Le Gall, 2020) : Quand l'île de Sein était le quart de la France", url: "https://bcd.bzh/becedia/fr/quand-l-ile-de-sein-etait-le-quart-de-la-france" },
    { label: "INA, L'Ouest en mémoire : hommage du général de Gaulle à l'île de Sein (1946)", url: "https://fresques.ina.fr/ouest-en-memoire/fiche-media/Region00205/hommage-du-general-de-gaulle-a-l-ile-de-sein.html" },
    { label: "Inventaire du patrimoine (POP) : ancien abri du marin, musée des Sénans", url: "https://pop.culture.gouv.fr/notice/merimee/PA29000062" },
    { label: "Inventaire du patrimoine (POP) : chapelle Saint-Corentin", url: "https://pop.culture.gouv.fr/notice/merimee/IA00006209" },
    { label: "Chemins de mémoire (ministère des Armées) : monument FFL de l'île de Sein", url: "https://www.cheminsdememoire.gouv.fr/en/monument-ffl-ile-de-sein" },
    { label: "Bécédia (Erwan Le Gall, 2020) : Quand le général de Gaulle reste à quai", url: "https://bcd.bzh/becedia/fr/quand-le-general-de-gaulle-reste-a-quai" },
    { label: "Bécédia (Erwan Le Gall, 2020) : Charles de Gaulle et l'île de Sein", url: "https://bcd.bzh/becedia/fr/charles-de-gaulle-et-l-ile-de-sein" },
    { label: "Bécédia, Komzoù brezhoneg : François Spinec, Enez Sun / île de Sein (vidéo en breton)", url: "https://bcd.bzh/becedia/fr/francois-spinec-enez-sun-ile-de-sein" },
    { label: "Office public de la langue bretonne : les noms de lieux de Cléden-Cap-Sizun (2009), Ar C'hab et Sizun", url: "https://www.brezhoneg.bzh/include/viewFile.php?idtf=3422&path=d9%2F3422_955_Anviou-lec-h-Kledenn-ar-C-hab.pdf" },
    {
      label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. G. Dottin, Paris, Champion, 1902, t. 2, « Les noyés », p. 13",
      url: "https://archive.org/details/lalgendedelamor00dottgoog/page/13/mode/1up"
    },
    {
      label: "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 252-253",
      url: "https://archive.org/details/voyagedanslefini02camb/page/253/mode/1up"
    },
    {
      label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, Paris, Champion, 1902, t. 1, ch. V, « Le bateau-sorcier », p. 175 (éd. 1923, t. 1, p. 207-209)",
      url: "https://archive.org/details/lalgendedelamo01lebruoft/page/207/mode/1up"
    },
    { label: "H. Le Carguet : Meules et molettes préhistoriques, gauloises et romaines trouvées dans le Cap-Sizun, Bulletin de la Société archéologique du Finistère (1893)", url: "https://documents.cap-sizun.com/128-meules-et-molettes-prehistoriques-gauloises-et-romaines-trouvees-dans-le-cap-sizun.html" },
    { label: "Wikipédia : Böhlen (pétrolier)", url: "https://fr.wikipedia.org/wiki/B%C3%B6hlen_(p%C3%A9trolier)" },
    { label: "Archives du Finistère, Aff mar à la Une ! : perte de l'Olympic Bravery et du Böhlen", url: "https://archives.finistere.fr/histoires-animees/expositions-numeriques/aff-mar-la-une/perte-de-lolympic-bravery-et-du-bohlen" },
    { label: "Archives du Finistère, Aff mar à la Une ! : l'écloserie à homards de l'Île-de-Sein", url: "https://archives.finistere.fr/decouvrir/expositions-virtuelles/aff-mar-la-une/lecloserie-homards-de-lile-de-sein" },
    { label: "Wikipédia : Raz de Sein", url: "https://fr.wikipedia.org/wiki/Raz_de_Sein" },
    { label: "Lucien Boulain : Souvenirs de la Basse Cornouaille, livraison 1, Cap-Sizun, d'Audierne au Bec du Raz (1895), Wikisource", url: "https://fr.wikisource.org/wiki/Souvenirs_de_la_Basse_Cornouaille/Livraison_1/Cap-Sizun._%E2%80%94_d%E2%80%99Audierne_au_Bec_du_Raz" },
    { label: "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 74-75" },
  ],
  pois: [],
};
