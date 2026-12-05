// Fiche : Menez-Hom (sommet sur Dinéault ; site partagé avec Plomodiern, Saint-Nic et Trégarvan)
// Sources lues le 5 décembre 2026 : DREAL Bretagne (fiche « Le Menez Hom, le belvédère du phare ouest » du
// plan de paysage géologique, liste des sites classés du Finistère), POP (Mérimée : chapelle Sainte-Marie,
// arc de triomphe et calvaire), diocèse de Quimper et Léon (notice de Plomodiern), Office de tourisme
// Menez-Hom Atlantique (Menez-Hom, chapelle Sainte-Marie, festival, randonnées), R. Sanquer, Gallia 31-1
// (1973, Persée) sur la statuette de Kerguilly, et Wikipédia (Ménez Hom, Plomodiern, Dinéault, Saint-Nic)
// comme base de départ.
import { C } from './media.js';

export default {
  id: 'menez-hom',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'prehistoire', 'histoire'],
  title: 'Le Menez-Hom, la montagne sentinelle',
  shortTitle: 'Menez-Hom',
  commune: 'Dinéault · Glazik',
  coords: [-4.23389, 48.22028],
  category: 'Sommet · Panorama · Landes',
  labels: [],
  protections: [
    { type: 'site-classe', detail: 'Menez-Hom · 2004' },
    { type: 'natura2000', detail: 'complexe du Menez-Hom · 2007' },
    { type: 'mh-classe', detail: 'enclos Sainte-Marie · 1916' },
  ],
  teaser:
    "Il ne culmine qu'à 330 mètres, mais du Menez-Hom tu embrasses d'un seul tour la baie de Douarnenez, la presqu'île de Crozon, la rade de Brest et les monts d'Arrée. Ce vieux grès de 480 millions d'années fut une île, un poste de guet et une montagne sacrée où dort, dit-on, le roi Marc'h. Grimpe au Yed et ouvre grand les yeux.",
  hero: {
    src: `${C}/thumb/9/97/229_M%C3%A9nez-Hom.jpg/1280px-229_M%C3%A9nez-Hom.jpg`,
    alt: 'Le paysage de landes vu du sommet du Menez-Hom, vers Dinéault et Trégarvan',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '330 m', label: 'altitude du Yed, le sommet principal', short: 'altitude' },
    { value: '480 Ma', label: 'âge du Grès armoricain qui forme la montagne', short: 'âge de la roche' },
    { value: '360°', label: 'de panorama, de la mer aux monts d\'Arrée', short: 'panorama' },
    { value: '1959', label: 'premier festival du Menez-Hom, au sommet', short: 'le festival' },
  ],
  funFact: {
    title: 'Une île il y a 70 millions d\'années',
    text: "Regarde le flanc de la montagne : un replat court vers 200 mètres d'altitude, avec des galets marins. C'est une ancienne ligne de rivage. Selon la DREAL, le Menez-Hom était une île, sans doute au Crétacé, il y a environ 70 millions d'années.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "À l'entrée de la presqu'île de Crozon, le Menez-Hom est le sommet le plus occidental des Montagnes Noires. Il domine la baie de Douarnenez au sud et la vallée de l'Aulne au nord. Le site est à cheval sur quatre communes, Plomodiern, Saint-Nic, Dinéault et Trégarvan ; son sommet principal, le Yed, à 330 mètres, se trouve sur Dinéault.",
        "En breton, on écrit Menez C'homm, et dans le pays on prononce « Ménéom ». Menez veut dire « mont ». Pour le toponymiste Albert Deshayes, komm désigne en vieux breton la vallée, celle de l'Aulne : ce serait « le mont de la vallée ». Pour Divi Kervella, komm signifie aussi « auge », d'après la forme que dessinent les deux sommets principaux.",
        "Couvert de landes d'ajoncs et de bruyères et de tourbières, le Menez-Hom est classé depuis 2004 et appartient au réseau Natura 2000. Au pied de son versant sud, à Plomodiern, la chapelle Sainte-Marie-du-Menez-Hom, son arc de triomphe et son calvaire sont classés monuments historiques depuis 1916.",
      ],
    },
    {
      id: 'panorama',
      nav: 'Le panorama',
      title: 'Un belvédère sur tout le Finistère',
      paragraphs: [
        "Du sommet, on voit la baie de Douarnenez, la pointe du Van au Cap Sizun, la presqu'île de Crozon et la rade de Brest. Côté terre, l'Argoat, le canal de Nantes à Brest se dessine au loin, la Roche du Feu pointe vers le ciel et, par temps clair, on distingue le clocher de l'enclos paroissial de Pleyben. L'office de tourisme compte plus de cinquante clochers visibles.",
        "Ce belvédère a longtemps servi de poste de guet : le nom du sommet, Yed, signifie « guet ». En cas d'invasion, vikings, pirates ou Anglais, une vigie allumait un feu, relayé par les sommets des monts d'Arrée pour alerter les populations. La légende de Karreg an Tan, « la Roche du Feu », à Gouézec, garde le souvenir de ces feux relayés de crête en crête.",
        "Pendant la Seconde Guerre mondiale, l'armée allemande installe un poste d'observation au sommet. De septembre à octobre 1943, dix-huit aviateurs britanniques et américains se cachent dans la chapelle Sainte-Marie avant de rejoindre l'Angleterre sur des bateaux de pêche, aidés par les habitants. En 1944, les Forces françaises de l'intérieur reprennent le Menez-Hom. Près de la chapelle, une stèle honore la Résistance finistérienne.",
      ],
    },
    {
      id: 'geologie',
      nav: 'Géologie',
      title: 'Un grès de 480 millions d\'années',
      paragraphs: [
        "Le Menez-Hom est un relief résiduel taillé dans le Grès armoricain, une formation sédimentaire de l'Ordovicien, vieille de 480 millions d'années. Ce grès quartzite, ancien sable issu de l'érosion de la chaîne cadomienne, résiste très bien à l'érosion ; ici, il est en plus replié deux fois sur lui-même, ce qui l'a rendu encore plus solide.",
        "La montagne garde la trace d'un ancien rivage, vers 200 mètres d'altitude, souligné par des niveaux de galets marins : le Menez-Hom était alors une île, sans doute au Crétacé. Le grès est aussi un réservoir d'eau, d'où les nombreuses sources qui forment de petites zones humides sur ses flancs. Les pierriers qui couvrent ses pentes sont nés du gel, sous les climats froids des glaciations.",
        "Du sommet, toute l'histoire géologique de la Bretagne se lit dans le paysage : au sud, la dépression du Porzay creusée dans les schistes tendres du Briovérien, vers 600 millions d'années ; à l'horizon, les granites hercyniens de la montagne de Locronan et du Cap Sizun ; à l'ouest, les pointes de la presqu'île de Crozon armées du même grès ; au nord, la ria de l'Aulne, envahie par la mer à la dernière remontée des eaux, et au loin les monts d'Arrée.",
      ],
    },
    {
      id: 'sacree',
      nav: 'Montagne sacrée',
      fold: true,
      title: 'Une montagne sacrée et sa déesse',
      paragraphs: [
        "Au XIXe siècle, le naturaliste Bachelot de la Pylaie compte sur la montagne 21 monuments qu'il croit celtiques, en réalité préhistoriques. En 1892, Maurice Halna du Fretay décrit « les cromlechs du Menez-C'hom » ; sur le flanc sud du Yelc'h, le petit Menez-Hom, un grand cercle de pierres reste non daté. En 1935, le docteur Antoine Vourc'h signale huit mégalithes sur le versant sud, ainsi que des centaines de tombelles et cinq enceintes sur le versant nord, à Trégarvan.",
        "En mai 1913, en hersant une lande de Kerguilly, à Dinéault, à 3,2 kilomètres du sommet, le cultivateur Jean Labat met au jour une tête de bronze. Vers 1928, il retrouve le corps, debout dans une cavité d'un mètre de profondeur. La statuette, d'environ 70 centimètres, représente une déesse casquée : son casque de type celtique porte une oie. Labat comparait son collier à celui de la Légion d'honneur. L'archéologue René Sanquer l'a publiée dans la revue Gallia en 1973.",
        "René Sanquer et Donatien Laurent l'ont rapprochée de Brigit, ou Brigantia, déesse celte de la force et des hauteurs ; d'autres l'ont comparée à Athéna, Minerve ou Sequana, et le celtologue Christian-Joseph Guyonvarc'h jugeait abusif de donner un nom irlandais à une effigie gallo-romaine. Acquise en 1972 par le musée de Bretagne, à Rennes, la « déesse du Menez-Hom » a une copie à Dinéault.",
      ],
    },
    {
      id: 'sainte-marie',
      nav: 'Sainte-Marie',
      title: 'Sainte-Marie-du-Menez-Hom, la chapelle des foires',
      paragraphs: [
        "Au pied du versant sud, sur la commune de Plomodiern, la chapelle Sainte-Marie a été construite à partir de 1570 ; ses murs portent les dates de 1570, 1572, 1574 et 1591, et son clocher celle de 1668. Elle forme avec son placître, son calvaire et son arc de triomphe un enclos complet, classé monument historique par arrêté du 28 octobre 1916.",
        "Sa richesse vient en partie des foires. Au XIXe siècle, quatre fois par an, Sainte-Marie accueillait des foires au bétail qui passaient pour les plus grandes de la région, et les transactions profitaient à la chapelle. En 1850, Bachelot de la Pylaie écrit qu'« il n'y en a pas de meilleures ni de plus fortes dans le pays, en fait de foires champêtres ».",
        "À l'intérieur, trois grands retables couvrent tout le mur du chevet : au centre, la Vierge « Ste Marie de Menez-Hom », un pied posé sur le globe, entre des saints et les apôtres. Les sablières sculptées montrent une scène de labour et la Fuite en Égypte. Dehors, le calvaire à trois croix plantées en biais date de 1544, et l'arc de triomphe, qui marque l'entrée de l'enclos, de 1739. La chapelle accueille plus de 40 000 visiteurs par an.",
      ],
    },
    {
      id: 'nature',
      nav: 'Landes et vie',
      fold: true,
      title: 'Des landes fragiles et surveillées',
      paragraphs: [
        "Landes d'ajoncs et de bruyères, tourbières et sources font du Menez-Hom un milieu rare. On peut y croiser, avec de la chance, le lycopode inondé, l'escargot de Quimper, le busard Saint-Martin, l'engoulevent d'Europe ou la fauvette pitchou. Le site fait partie du Parc naturel régional d'Armorique et d'un espace naturel sensible du Département ; le programme européen Life Landes y restaure des landes et des tourbières.",
        "Le feu est la grande menace. Le 18 août 1976, un incendie criminel détruit un centre équestre, deux habitations et 1 500 hectares de pinèdes, malgré 250 pompiers. Depuis le 14 juillet 2011, des brebis de races Landes de Bretagne et avranchin pâturent l'été quelques parcelles pour limiter les risques, et le Département a ouvert des pistes de défense contre l'incendie.",
        "Le relief et les vents en font aussi un haut lieu du parapente et de l'aéromodélisme. Les activités y restent possibles, mais réglementées.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le festival de la bande de copains', text: "En 1959, une bande de copains se lance le pari un peu fou d'organiser une fête au sommet du Menez-Hom. Le succès est tel que le festival revient chaque année autour du 15 août. Il a déménagé dans le bourg de Plomodiern, mais au sommet, on voit encore la dalle de l'ancien podium." },
        { title: 'Petit Bleu, le dernier loup', text: "Le dernier loup du Menez-Hom, un vieux solitaire surnommé Petit Bleu, a été capturé le 23 janvier 1903. Pour l'attraper, un certain M. Le Bihan avait creusé une fosse dans un chemin écarté où passait la bête, l'avait recouverte de branchages et de mousse et y avait suspendu un morceau de viande." },
        { title: 'Le pas de l\'enfant', text: "Sur le sentier « Vers le sommet du Menez-Hom », un petit détour mène à la fontaine de la Chapelle Neuve. Son eau était réputée aider les enfants en retard à apprendre à marcher." },
        { title: 'Un volcan qui n\'en est pas un', text: "Certains guides présentent le Menez-Hom comme un ancien volcan. C'est faux : c'est un bloc de grès qui a mieux résisté à l'érosion que les schistes voisins. L'erreur viendrait du titre d'un mémoire du géologue Charles Barrois, en 1890, sur « les éruptions diabasiques siluriennes du Menez-Hom » : il y décrivait des coulées sous-marines très anciennes, visibles en contrebas, le long de l'Aulne à Trégarvan, pas un cratère." },
        { title: 'Le « cruc ochidient » de Nennius ?', text: "Au IXe siècle, l'Historia Brittonum de Nennius cite, parmi les limites de l'Armorique, un « sommet occidental », Cruc Ochidient. Pour l'historien Léon Fleuriot, ce pourrait être le Menez-Hom." },
        { title: 'Druides et sacrifices… imaginaires', text: "En 1778, dans son Dictionnaire historique de Bretagne, Jean-Baptiste Ogée décrit longuement les trois sommets du Menez-Hom et les sacrifices humains qu'y auraient pratiqués les druides. Les historiens ont depuis largement contesté ce récit." },
        { title: 'Un incendie pour se réchauffer', text: "Le 24 avril 1929, un berger de Trégarvan allume un petit feu de bruyère pour se réchauffer. Avec la sécheresse, le feu gagne la montagne et brûle trois jours ; seule la pluie en vient à bout, après des centaines d'hectares de landes partis en fumée." },
        { title: 'Le grès incassable', text: "La légende locale dit que le Grès armoricain du Menez-Hom est imperçable et incassable. Il a pourtant été exploité : plusieurs anciennes carrières marquent encore le paysage, et celle du Hinguer, à Cast, l'exploite toujours." },
      ],
    },
  ],
  timeline: [
    { year: '480 Ma', text: 'Dépôt du Grès armoricain, à l\'Ordovicien.' },
    { year: 'v. 70 Ma', text: 'Le Menez-Hom est une île, sans doute au Crétacé.' },
    { year: '1544', text: 'Calvaire à trois croix de Sainte-Marie-du-Menez-Hom.' },
    { year: '1570', text: 'Début de la construction de la chapelle Sainte-Marie.' },
    { year: '1739', text: 'Arc de triomphe de l\'enclos Sainte-Marie.' },
    { year: '1903', text: 'Capture de Petit Bleu, le dernier loup du Menez-Hom.' },
    { year: '1913', text: 'Découverte de la tête de la déesse à Kerguilly, en Dinéault.' },
    { year: '1916', text: 'La chapelle Sainte-Marie, son arc et son calvaire sont classés.' },
    { year: '1943', text: 'Dix-huit aviateurs alliés cachés dans la chapelle Sainte-Marie.' },
    { year: '1959', text: 'Premier festival du Menez-Hom, au sommet.' },
    { year: '1976', text: 'Incendie de 1 500 hectares de pinèdes.' },
    { year: '2004', text: 'Le Menez-Hom devient site classé, le 14 octobre.' },
    { year: '2007', text: 'Désignation au réseau Natura 2000.' },
    { year: '2011', text: 'Retour des brebis sur les landes, le 14 juillet.' },
  ],
  archives: [
    {
      year: 'v. 1900',
      src: `${C}/thumb/7/71/099_M%C3%A9nez-Hom.jpg/1280px-099_M%C3%A9nez-Hom.jpg`,
      caption: '« Le bon Vieux du Ménez-Hom ». Carte postale.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:099_M%C3%A9nez-Hom.jpg',
    },
    {
      year: '1903',
      src: `${C}/f/fc/Dernier_loup_du_M%C3%A9nez-Hom.jpg`,
      caption: 'Petit Bleu, le dernier loup du Menez-Hom, capturé le 23 janvier 1903 (Le Journal du dimanche).',
      credit: 'Le Journal du dimanche, 1903, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Dernier_loup_du_M%C3%A9nez-Hom.jpg',
    },
    {
      year: 'v. 1910',
      src: `${C}/e/e8/Faucheur_d%27ajoncs_au_M%C3%A9nez-Hom_1910.jpg`,
      caption: "Un faucheur d'ajoncs au Menez-Hom. Carte postale, collection Villard.",
      credit: 'Joseph-Marie Villard, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Faucheur_d%27ajoncs_au_M%C3%A9nez-Hom_1910.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/c/c7/01_L%27Aulne_et_le_nouveau_pont_de_T%C3%A9r%C3%A9nez_vus_du_sommet_du_M%C3%A9nez-Hom.JPG/1280px-01_L%27Aulne_et_le_nouveau_pont_de_T%C3%A9r%C3%A9nez_vus_du_sommet_du_M%C3%A9nez-Hom.JPG`,
      caption: "L'Aulne maritime et le pont de Térénez vus du sommet.",
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:01_L%27Aulne_et_le_nouveau_pont_de_T%C3%A9r%C3%A9nez_vus_du_sommet_du_M%C3%A9nez-Hom.JPG',
    },
    {
      src: `${C}/thumb/6/65/230_M%C3%A9nez-Hom.jpg/1280px-230_M%C3%A9nez-Hom.jpg`,
      caption: "Ar Bern Mein, « le tas de pierres », à l'est du sommet : la tombe du roi Marc'h selon la légende. Les promeneurs y ont beaucoup empilé de pierres.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:230_M%C3%A9nez-Hom.jpg',
    },
    {
      src: `${C}/thumb/4/47/Enclos_Yelc%27h.jpg/1280px-Enclos_Yelc%27h.jpg`,
      caption: "Une partie de l'enclos circulaire du flanc sud du Yelc'h, le petit Menez-Hom, à Saint-Nic.",
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Enclos_Yelc%27h.jpg',
    },
    {
      src: `${C}/thumb/d/db/235_M%C3%A9nez-Hom.jpg/1280px-235_M%C3%A9nez-Hom.jpg`,
      caption: "Parapentistes sur le flanc ouest ; l'Aulne à l'arrière-plan.",
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:235_M%C3%A9nez-Hom.jpg',
    },
    {
      src: `${C}/thumb/1/10/Chapelle_Sainte-Marie-du-M%C3%A9nez-Hom_-_enclos.jpg/1280px-Chapelle_Sainte-Marie-du-M%C3%A9nez-Hom_-_enclos.jpg`,
      caption: "L'enclos de Sainte-Marie-du-Menez-Hom, à Plomodiern : chapelle, calvaire et arc de triomphe.",
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chapelle_Sainte-Marie-du-M%C3%A9nez-Hom_-_enclos.jpg',
    },
    {
      src: `${C}/thumb/2/25/05_Sainte-Marie_du_M%C3%A9nez-Hom_La_chapelle_vue_d%27ensemble_du_plac%C3%AEtre.JPG/1280px-05_Sainte-Marie_du_M%C3%A9nez-Hom_La_chapelle_vue_d%27ensemble_du_plac%C3%AEtre.JPG`,
      caption: 'La chapelle Sainte-Marie vue du placître.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:05_Sainte-Marie_du_M%C3%A9nez-Hom_La_chapelle_vue_d%27ensemble_du_plac%C3%AEtre.JPG',
    },
    {
      src: `${C}/thumb/0/08/23_Sainte-Marie_du_M%C3%A9nez-Hom_Plaque_comm%C3%A9morative_r%C3%A9sistance.JPG/1280px-23_Sainte-Marie_du_M%C3%A9nez-Hom_Plaque_comm%C3%A9morative_r%C3%A9sistance.JPG`,
      caption: 'La plaque qui rappelle la cache des aviateurs alliés dans la chapelle, en 1943.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:23_Sainte-Marie_du_M%C3%A9nez-Hom_Plaque_comm%C3%A9morative_r%C3%A9sistance.JPG',
    },
    {
      src: `${C}/thumb/b/bf/087_Din%C3%A9ault_Statue_de_divinit%C3%A9_Brigitte.jpg/1280px-087_Din%C3%A9ault_Statue_de_divinit%C3%A9_Brigitte.jpg`,
      caption: 'La déesse du Menez-Hom, photographiée à Dinéault (l\'original est au musée de Bretagne, à Rennes).',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:087_Din%C3%A9ault_Statue_de_divinit%C3%A9_Brigitte.jpg',
    },
  ],
  videos: [
    {
      title: 'Les plus beaux points de vue du Menez-Hom Atlantique',
      caption: "Du sommet du Menez-Hom aux plages du Porzay, par la Roche du Feu (vidéo de l'office de tourisme Menez-Hom Atlantique).",
      embed: 'https://www.youtube-nocookie.com/embed/Pf2x5EX8kxA',
      page: 'https://www.youtube.com/watch?v=Pf2x5EX8kxA',
      poster: 'https://i.ytimg.com/vi/Pf2x5EX8kxA/hqdefault.jpg',
    },
    {
      title: 'Vue panoramique du Menez-Hom (2017)',
      caption: "D'ouest en est : Douarnenez et sa baie, la presqu'île de Crozon, Brest et le pont de Térénez (vidéo de Pierre Cuzon).",
      embed: 'https://www.youtube-nocookie.com/embed/cma5nIHUpTQ',
      page: 'https://www.youtube.com/watch?v=cma5nIHUpTQ',
      poster: 'https://i.ytimg.com/vi/cma5nIHUpTQ/hqdefault.jpg',
    },
  ],
  // Légendes & contes : récits transmis, à part des faits historiques (sources anciennes citées)
  legends: [
    {
      kind: 'Légende',
      title: 'Le roi Marc\'h et sa tombe trop basse',
      paragraphs: [
        "Un roi puissant régnait sur la Cornouaille. À la suite d'un mauvais sort, il se retrouva affublé d'oreilles de cheval, marc'h en breton. Furieux, il commit tant de crimes qu'il en mourut, condamné par Dieu à l'enfer.",
        "Mais sainte Marie, à qui il était dévoué, intercéda pour lui. Le roi Marc'h pourrait gagner le paradis le jour où sa tombe, au Menez-Hom, serait assez haute pour que l'on y aperçoive le clocher de la chapelle Sainte-Marie. Voilà pourquoi chaque passant ajoute une pierre au cairn.",
      ],
      truth: "Le « tas de pierres », Ar Bern Mein, se trouve à l'est du sommet principal. Anatole Le Braz le décrit en 1905 comme « une pyramide de pierres brutes » sous laquelle, dit-on, un roi est enterré. Son aspect a été très modifié par les promeneurs, qui y empilent des pierres.",
      teller: "Légende rapportée par l'office de tourisme Menez-Hom Atlantique ; Anatole Le Braz, Vieilles histoires du pays breton (1905)",
      source: { label: 'Office de tourisme Menez-Hom Atlantique : découvrir le Menez-Hom', url: 'https://www.menezhom-atlantique.bzh/decouvrir-menez-hom-atlantique/nos-incontournables/menez-hom/' },
    },
    {
      kind: 'Légende',
      title: 'Le dahut de la nuit du 15 août',
      paragraphs: [
        "Le dahut, un animal imaginaire proche du renard, ne sortirait que la nuit du 15 août pour errer autour du Menez-Hom. Celui qui le trouverait deviendrait très riche.",
        "Pour le reconnaître, c'est simple : deux de ses pattes sont plus courtes que les autres, pour marcher à flanc de montagne.",
      ],
      truth: "Le dahut, animal à pattes inégales, est une blague bien connue des pays de montagne, faite pour envoyer les naïfs à sa chasse. Ici, sa nuit tombe le jour même du festival du Menez-Hom, le 15 août.",
      teller: "Légende rapportée par l'office de tourisme Menez-Hom Atlantique",
      source: { label: 'Office de tourisme Menez-Hom Atlantique : découvrir le Menez-Hom', url: 'https://www.menezhom-atlantique.bzh/decouvrir-menez-hom-atlantique/nos-incontournables/menez-hom/' },
    },
    {
      kind: 'Légende',
      title: 'Saint Corentin et le poisson qui repoussait',
      paragraphs: [
        "Avant d'être le premier évêque de Quimper, saint Corentin aurait vécu en ermite sur les pentes boisées du Menez-Hom. Dieu le nourrissait par un miracle continu : chaque matin, un petit poisson se présentait dans la fontaine voisine de l'ermitage.",
        "Le saint le prenait, en coupait un morceau pour son repas et le rejetait à l'eau ; aussitôt, le poisson redevenait entier, « sans lésion ni blessure ».",
      ],
      truth: "C'est un récit hagiographique. Au XIXe siècle, Alexandre Bouët situait aussi au pied du « Ménéhom, ou montagne de Saint-Com » un monastère bâti par Corentin sur une terre donnée par le roi Gradlon. La chapelle Saint-Corentin de Leskobet, à Plomodiern, garde ce souvenir.",
      teller: 'Récit cité par les abbés H. Bossus et J. Thomas, d\'après un historien de saint Corentin',
      source: { label: 'Infobretagne : fondation du pèlerinage de Sainte-Anne-la-Palud (saint Corentin au Ménez-Hom)', url: 'https://www.infobretagne.com/sainteanne-lapalud-pelerinage.htm' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Par la D83, qui monte depuis la route de Châteaulin à Crozon. Un parking est aménagé juste sous le sommet, à quelques minutes à pied. Stationne uniquement sur les espaces prévus." },
    { icon: 'hike', title: 'Randonnées', text: "Boucle sommitale balisée en bleu : environ 3 km, 1 heure, depuis le parking principal. Pour les bons marcheurs, le circuit « Vers le sommet du Menez-Hom » (19 km, environ 5 heures, difficile) part du parking avant la chapelle Sainte-Marie." },
    { icon: 'church', title: 'Chapelle Sainte-Marie', text: "À Plomodiern, au pied du versant sud. Ouverte du 1er avril au 31 octobre, tous les jours de 9 h 30 à 18 h 30 ; visites guidées et quelques concerts d'avril à octobre." },
    { icon: 'info', title: 'Balades contées', text: "En été, l'office de tourisme propose des balades contées sur les légendes du Menez-Hom, sur inscription." },
    { icon: 'warn', title: 'Site fragile', text: "Landes et tourbières protégées : ne cueille rien, ne fais pas de feu, reste sur les chemins. Parapente et aéromodélisme sont possibles mais réglementés." },
  ],
  sources: [
    { label: 'DREAL Bretagne : « Le Menez Hom, le belvédère du phare ouest », plan de paysage pour une route géologique', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/fiche_menez-hom_rv_leger.pdf' },
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (Menez-Hom, décret du 14 octobre 2004)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'POP (Mérimée) : chapelle Sainte-Marie-du-Ménez-Hom, arc de triomphe et calvaire', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090196' },
    { label: 'Diocèse de Quimper et Léon : notice de Plomodiern (chapelle Sainte-Marie-du-Ménez-Hom)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/PLOMODIE.pdf' },
    { label: 'R. Sanquer : « La grande statuette en bronze de Kerguilly en Dinéault », Gallia 31-1 (1973), Persée', url: 'https://www.persee.fr/doc/galia_0016-4119_1973_num_31_1_2625' },
    { label: 'Office de tourisme Menez-Hom Atlantique : découvrir le Menez-Hom', url: 'https://www.menezhom-atlantique.bzh/decouvrir-menez-hom-atlantique/nos-incontournables/menez-hom/' },
    { label: 'Office de tourisme Menez-Hom Atlantique : chapelle Sainte-Marie du Menez-Hom', url: 'https://www.menezhom-atlantique.bzh/activite/chapelle-sainte-marie-du-menez-hom/' },
    { label: 'Office de tourisme Menez-Hom Atlantique : festival du Menez-Hom', url: 'https://www.menezhom-atlantique.bzh/l-agenda/les-grands-evenements/festival-du-menez-hom/' },
    { label: 'Office de tourisme Menez-Hom Atlantique : randonnée « Vers le sommet du Menez-Hom »', url: 'https://www.menezhom-atlantique.bzh/itineraire/vers-le-sommet-du-menez-hom/' },
    { label: 'Office de tourisme Menez-Hom Atlantique : Menez-Hom, boucle sommitale (balisage bleu)', url: 'https://www.menezhom-atlantique.bzh/itineraire/menez-hom-boucle-sommitale-balisage-bleu/' },
    { label: 'Office de tourisme Menez-Hom Atlantique : Dinéault (le Menez-Hom, plus de 50 clochers)', url: 'https://www.menezhom-atlantique.bzh/decouvrir-menez-hom-atlantique/nos-17-communes/dineault/' },
    { label: 'Infobretagne : Dinéault (tombeau du roi Marc\'h, déesse du Ménez-Hom)', url: 'https://www.infobretagne.com/dineault.htm' },
    { label: 'Wikipédia : Ménez Hom', url: 'https://fr.wikipedia.org/wiki/M%C3%A9nez_Hom' },
    { label: 'Wikipédia : Plomodiern', url: 'https://fr.wikipedia.org/wiki/Plomodiern' },
    { label: 'Wikipédia : Dinéault', url: 'https://fr.wikipedia.org/wiki/Din%C3%A9ault' },
  ],
  pois: [
    { name: 'Chapelle Sainte-Marie-du-Menez-Hom', coords: [-4.2349, 48.2027] },
  ],
};
