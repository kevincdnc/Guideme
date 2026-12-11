// Fiche : Alignements de Lagatjar, ou du Toulinguet (Camaret-sur-Mer, presqu'île de Crozon)
// Sources lues le 11 décembre 2026 : POP (Mérimée PA00089853, classement de 1883 ; Inventaire IA29005049,
// alignements mégalithiques du Toulinguet ; IA29004044, manoir de Boultous ; IA29001316, batterie de
// Kerbonn et casernements de Lagatjar), Tourisme Bretagne (Camaret et Crozon), et Wikipédia (Alignements
// de Lagatjar, qui s'appuie surtout sur J. Mornand, Préhistoire et protohistoire en presqu'île de Crozon,
// 2005 ; Saint-Pol-Roux ; Camaret-sur-Mer) comme base de départ. Aucune légende populaire attachée aux
// pierres n'a été trouvée dans les sources : les « légendes » ci-dessous sont des traditions savantes.
import { C } from './media.js';

export default {
  id: 'alignements-lagatjar',
  available: true,
  icon: 'fire',
  tags: ['prehistoire', 'histoire'],
  title: 'Les alignements de Lagatjar, les menhirs du Toulinguet',
  shortTitle: 'Alignements de Lagatjar',
  commune: 'Camaret-sur-Mer · Kameled',
  coords: [-4.60983, 48.27323],
  category: 'Alignements · Menhirs · Néolithique',
  labels: ['Parc naturel régional d\'Armorique'],
  protections: [
    { type: 'mh-classe', detail: 'alignements du Toulinguet · 1883' },
  ],
  teaser:
    "Sur la lande qui domine la plage de Pen-Hat, des dizaines de menhirs de grès blanc dessinent un grand Π couché, à deux pas de la mer d'Iroise. Classés dès 1883, relevés en 1928, ils ont vu le poète Saint-Pol-Roux bâtir son manoir à leurs côtés. Suis la grande file et laisse parler les pierres.",
  hero: {
    src: `${C}/thumb/1/18/Die_Steinreihen_von_Lagatjar_im_August_2025_01.jpg/1280px-Die_Steinreihen_von_Lagatjar_im_August_2025_01.jpg`,
    alt: 'Une file de menhirs de grès sur la lande de Lagatjar, sous un ciel bleu',
    credit: 'JensKunstfreund, CC BY 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '≈ 200 m', label: 'de long pour la file principale', short: 'longueur' },
    { value: '84', label: 'monolithes ou bases de monolithes recensés par l\'Inventaire', short: 'pierres' },
    { value: '1883', label: 'classement au titre des monuments historiques', short: 'classement' },
    { value: '1928', label: 'restauration et relevage des menhirs', short: 'relevage' },
  ],
  funFact: {
    title: 'Un polissoir parti à Penmarc\'h',
    text: "Pendant les travaux de 1928, les restaurateurs mettent au jour un polissoir en grès, une pierre sur laquelle on polissait les haches. Il porte deux plages de polissage. Tu ne le verras pas sur place : il est conservé au musée préhistorique de Penmarc'h.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Les alignements de Lagatjar, appelés aussi alignements du Toulinguet, se trouvent à l'ouest du bourg de Camaret-sur-Mer, sur les hauteurs qui dominent l'anse de Pen-Hat, entre les pointes du Toulinguet et de Pen-Hir. Ils attestent une occupation humaine du bout de la presqu'île de Crozon dès le Néolithique.",
        "L'ensemble compte, selon l'Inventaire du patrimoine, quatre-vingt-quatre monolithes ou bases de monolithes, en grès quartzite blanc. Ils forment trois files qui dessinent un grand Π couché. Les alignements sont classés monument historique par arrêté du 18 juin 1883 et appartiennent à la commune ; ils ont été relevés lors d'une grande restauration en 1928.",
        "Juste à côté se dressent les ruines du manoir de Cœcilian, la maison du poète Saint-Pol-Roux. La tour Vauban et le port de Camaret, ainsi que la pointe de Pen-Hir, ont leur propre fiche.",
      ],
    },
    {
      id: 'disposition',
      nav: 'Trois files',
      title: 'Trois files en forme de Π',
      paragraphs: [
        "La file principale, orientée nord-est – sud-ouest, s'étire sur un peu plus de 200 mètres. À 30 mètres de son extrémité nord-est part, à angle droit, une deuxième file d'environ 40 mètres, qui contient le plus grand menhir du site. Quarante mètres plus au sud-ouest, une troisième file, parallèle à la deuxième, s'étend sur une cinquantaine de mètres. Au sud-est, trois menhirs isolés, dont deux alignés, complètent l'ensemble.",
        "Le dessin actuel reprend exactement le plan levé en 1910 par le commandant Alfred Devoir : c'est l'état du site après la restauration de 1928. On ignore combien de pierres manquent. Au début du XIXe siècle, des blocs étaient encore visibles jusqu'au hameau de Kerbonn, à moins de 500 mètres au sud, et deux blocs plantés sur la falaise, à l'ouest des maisons de Penhir, faisaient penser à Devoir que la grande file pouvait dépasser 1 000 mètres.",
        "Toutes les pierres sont en grès quartzite local : le sous-sol, de la pointe du Grand Gouin à celle de Pen-Hir, est fait de cette roche, et les blocs n'ont sans doute pas voyagé plus d'une centaine de mètres. La plupart sont de taille modeste : en 1910, aucun des menhirs encore debout sur la grande file n'atteignait 1,50 mètre. Paul du Châtellier signalait pourtant en 1907 qu'un menhir atteignait 4 mètres, et certains blocs couchés mesuraient de 3 à 4 mètres avant d'être redressés.",
      ],
    },
    {
      id: 'comptages',
      nav: 'Comptages',
      title: 'Deux siècles de comptages et de destructions',
      paragraphs: [
        "La première description connue est celle de l'amiral Thévenard, en 1799 : 84 « grosses masses informes de rochers » rangées sur plusieurs files, avec un croquis. En 1835, le chevalier de Fréminville compte 67 pierres. En 1882, Paul du Châtellier, venu avec H. Martin, relève le plan : une longue ligne de 49 menhirs, deux lignes perpendiculaires de 10 et de 15, et cinq pierres dispersées. Il envoie son plan à la commission des monuments mégalithiques.",
        "Le classement intervient le 18 juin 1883, mais il ne suffit pas à protéger le site. En 1903, du Châtellier signale au préfet que le maire de Camaret a dû interdire de prélever de la terre aux abords ; en 1907, il constate que les carriers ont continué à se servir et qu'il ne reste plus que 80 pierres. En 1910, Devoir ne voit plus que 18 menhirs debout sur la grande file ; les autres sont renversés.",
        "Les chiffres varient beaucoup d'un auteur à l'autre : 87 en 1908, 93 en 1929, 140 puis 65 pour Pierre-Roland Giot en 1961 et 1979. Selon Jean Mornand, ces écarts s'expliquent par le fait de compter ou non les petits blocs, restes de taille ou pierres de calage déterrées, ou par des estimations théoriques.",
      ],
    },
    {
      id: 'restauration',
      nav: '1928',
      title: 'La grande restauration de 1928',
      paragraphs: [
        "En 1928, l'administration des Beaux-Arts, soutenue par le conseil général du Finistère, la Société archéologique du Finistère et l'Institut finistérien d'études préhistoriques, décide de restaurer le site. Les travaux sont conduits en 1927-1928 par Bénard Le Pontois et Gaston Chabal, architecte des monuments historiques.",
        "Les restaurateurs recherchent les anciens calages pour replacer chaque pierre à son emplacement d'origine : selon l'Inventaire, soixante-quatre menhirs sont redressés. Lors du relevage, on recense 87 menhirs et 11 pierres de calage. Les calages sont en grès rouge ferrugineux, bien différent du quartzite blanc des menhirs, sauf un, en quartz, dont la base portait des traces de rubéfaction, signe d'un passage au feu.",
        "Le site restauré est inauguré en présence du poète Saint-Pol-Roux, le voisin du manoir de Cœcilian, qui y prononce un discours. C'est cet état de 1928 que tu découvres aujourd'hui.",
      ],
    },
    {
      id: 'datation',
      nav: 'Datation',
      fold: true,
      title: 'Quel âge ont les pierres ?',
      paragraphs: [
        "Aucune datation scientifique n'existe pour Lagatjar. Le seul matériel archéologique connu est une hache en bronze, qui aurait été recueillie à la base d'un menhir renversé et brisé en deux, et le polissoir en grès découvert en 1928. Quelques charbons de bois ont bien été trouvés pendant la restauration, mais on ne savait pas encore les dater.",
        "En 1916, un amas de coquillages découvert au sommet de la dune de Lagatjar a livré quelques tessons qualifiés de « céramique néolithique » ; Georges du Plessix l'a publié en 1920. Pour l'archéologue Jean Mornand, le monument date « vraisemblablement du Néolithique final ». L'Inventaire du patrimoine le dit contemporain des alignements de Carnac, mais sans datation propre au site, cela reste une comparaison.",
        "Au nord-est, trois dolmens très ruinés sont mentionnés par les auteurs anciens. Deux d'entre eux, près du moulin de Lannic, ont été détruits au début du XXe siècle ; le troisième était en réalité deux menhirs appuyés l'un contre l'autre, relevés séparément en 1928.",
      ],
    },
    {
      id: 'saint-pol-roux',
      nav: 'Saint-Pol-Roux',
      title: 'Le manoir du poète magnifique',
      paragraphs: [
        "Le poète symboliste Saint-Pol-Roux, surnommé « le Magnifique », s'installe d'abord à Roscanvel en 1898, puis veut se rapprocher des artistes de Camaret. En 1903, il achète sur la crête de Pen-Hat une maison de pêcheurs ou de douaniers, tout près des alignements. À partir de 1904, sur les conseils de l'architecte Jean-Jacques Philippe, il la transforme en un « manoir » baroque à tourelles, où la famille s'installe en 1905. Il le nomme manoir de Boultous, « la baudroie » en breton, puis manoir de Cœcilian, en mémoire de son fils tombé près de Verdun.",
        "Le prestige du poète attire chaque été à Camaret André Breton, Max Jacob, Paul Sérusier, Victor Segalen ou encore Jean Moulin, alors sous-préfet de Châteaulin vers 1930. Une carte postale ancienne montre les menhirs de Lagatjar avec, au fond, le manoir du poète.",
        "En juin 1940, quelques jours après l'arrivée de l'armée allemande, un soldat entre de nuit dans le manoir, blesse la fille du poète, Divine, et tue leur servante. Le manoir est pillé, les manuscrits détruits, et Saint-Pol-Roux meurt à Brest le 18 octobre 1940. Réquisitionné comme poste de commandement d'une unité antiaérienne de la marine allemande, près de la batterie de Kerbonn, le manoir est bombardé par les Alliés en 1944 et ne sera jamais rebâti. On en voit encore quatre tours d'angle, des bases de colonnes et des amorces d'escaliers.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Un « temple druidique »', text: "En 1830, le voyageur Jean-François Brousmiche décrit à la pointe du Toulinguet un « temple druidique » : une rangée de 60 pierres espacées de 12 à 14 mètres, et deux files de 12 blocs perpendiculaires. Les druides n'y sont pour rien : les menhirs sont bien plus anciens que les Gaulois." },
        { title: 'Des canons pour lever des menhirs', text: "En 1908, le commandant Devoir propose de restaurer le site avec les engins de levage du détachement d'artillerie coloniale installé vers 1900 dans de nouveaux baraquements, juste au nord des alignements. Ce sont finalement Le Pontois et Chabal qui les relèveront, vingt ans plus tard." },
        { title: 'Des casernes devenues centre de vacances', text: "À la fin du XIXe siècle, les artilleurs des batteries de Kerbonn et du Toulinguet sont logés dans des casernements au lieu-dit Lagatjar. Ces bâtiments ont depuis été transformés en centre de vacances." },
        { title: 'L\'œil de la poule', text: "Lagatjar s'écrit aussi Lagad-yar : en breton, lagad signifie « œil » et yar « poule ». Le lieu-dit est donc « l'œil de poule »… ce qui a inspiré l'une des hypothèses racontées dans la rubrique des légendes." },
        { title: 'Le menhir qui n\'était pas un dolmen', text: "Les auteurs du XIXe siècle signalaient un dolmen très mutilé à l'est des alignements. Lors de la restauration de 1928, on s'aperçoit qu'il s'agissait en fait de deux menhirs tombés l'un contre l'autre, arc-boutés. Ils sont relevés chacun de leur côté." },
        { title: 'Une hache de bronze sous un menhir', text: "Selon Devoir, une hache en bronze aurait été recueillie au pied d'un menhir renversé et brisé en deux. C'est presque le seul objet ancien associé au site, et il est sans doute bien plus récent que l'érection des pierres." },
        { title: 'Un poète pour la chapelle aussi', text: "Saint-Pol-Roux ne s'occupait pas que des menhirs : il a aussi aidé à reconstruire la chapelle Notre-Dame-de-Rocamadour après l'incendie de 1910, aidé à l'achat d'un canot de sauvetage et offrait des cadeaux à Noël : la communauté des pêcheurs l'appréciait beaucoup." },
        { title: 'Le manoir brûlé avant la Libération', text: "Occupé par les Allemands, le manoir de Cœcilian est bombardé à plusieurs reprises par l'aviation alliée et brûle le 11 septembre 1944, sept jours avant la libération de Camaret." },
      ],
    },
  ],
  timeline: [
    { year: 'Néol.', text: 'Érection des menhirs, vraisemblablement au Néolithique final.' },
    { year: '1799', text: 'L\'amiral Thévenard décrit 84 blocs rangés en files.' },
    { year: '1835', text: 'Le chevalier de Fréminville compte 67 pierres.' },
    { year: '1882', text: 'Paul du Châtellier relève le plan du site.' },
    { year: '1883', text: 'Classement au titre des monuments historiques, le 18 juin.' },
    { year: '1903', text: 'Saint-Pol-Roux achète une maison sur la crête de Pen-Hat.' },
    { year: '1907', text: 'Du Châtellier ne compte plus que 80 pierres.' },
    { year: '1910', text: 'Plan précis du commandant Alfred Devoir.' },
    { year: '1916', text: 'Amas coquillier à tessons néolithiques sur la dune de Lagatjar.' },
    { year: '1928', text: 'Restauration : les menhirs sont relevés sur leurs calages.' },
    { year: '1940', text: 'Drame au manoir de Cœcilian ; mort de Saint-Pol-Roux le 18 octobre.' },
    { year: '1944', text: 'Le manoir brûle le 11 septembre.' },
  ],
  archives: [
    {
      year: '1911',
      src: `${C}/b/bc/Bulletin_de_la_Soci%C3%A9t%C3%A9_arch%C3%A9ologique_%28...%29Soci%C3%A9t%C3%A9_arch%C3%A9ologique_bpt6k207700g_76.jpg`,
      caption: 'Plan des alignements du Toulinguet dressé par le commandant Alfred Devoir (Bulletin de la Société archéologique du Finistère, 1911).',
      credit: 'Alfred Devoir, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Bulletin_de_la_Soci%C3%A9t%C3%A9_arch%C3%A9ologique_(...)Soci%C3%A9t%C3%A9_arch%C3%A9ologique_bpt6k207700g_76.jpg',
    },
    {
      year: 'XIXe s.',
      src: `${C}/6/6a/Camaret_Pierres_celtiques_-Mme_de_Lalaing_Les_c%C3%B4tes_de_France_1886-.jpg`,
      caption: '« Camaret, pierres celtiques », gravure tirée des Côtes de France de Mme de Lalaing.',
      credit: 'Auteur inconnu, domaine public',
      page: 'https://commons.wikimedia.org/wiki/File:Camaret_Pierres_celtiques_-Mme_de_Lalaing_Les_c%C3%B4tes_de_France_1886-.jpg',
    },
    {
      year: 'XXe s.',
      src: `${C}/thumb/7/7a/3Fi189-02_-_CAMARET-SUR-MER_%28FINISTERE%29_ALIGNEMENTS_DE_LAGADJAR.jpg/1280px-3Fi189-02_-_CAMARET-SUR-MER_%28FINISTERE%29_ALIGNEMENTS_DE_LAGADJAR.jpg`,
      caption: 'Les alignements de Lagatjar sur une carte postale ancienne.',
      credit: 'Auteur inconnu, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:3Fi189-02_-_CAMARET-SUR-MER_(FINISTERE)_ALIGNEMENTS_DE_LAGADJAR.jpg',
    },
    {
      year: 'XXe s.',
      src: `${C}/thumb/9/95/3Fi189-03_-_CAMARET-SUR-MER_%28FINISTERE%29_LE_MANOIR_ET_LE_LION_DU_TOULINGUET.jpg/1280px-3Fi189-03_-_CAMARET-SUR-MER_%28FINISTERE%29_LE_MANOIR_ET_LE_LION_DU_TOULINGUET.jpg`,
      caption: '« Le manoir et le lion du Toulinguet » : le manoir de Saint-Pol-Roux sur une carte postale ancienne.',
      credit: 'Auteur inconnu, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:3Fi189-03_-_CAMARET-SUR-MER_(FINISTERE)_LE_MANOIR_ET_LE_LION_DU_TOULINGUET.jpg',
    },
    {
      year: 'XXe s.',
      src: `${C}/7/72/3Fi189-06_-_SAINT-POL-ROUX.jpg`,
      caption: 'Le poète Saint-Pol-Roux. Carte postale ancienne.',
      credit: 'Auteur inconnu, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:3Fi189-06_-_SAINT-POL-ROUX.jpg',
    },
  ],
  photos: [
    {
      src: `${C}/thumb/1/1c/Alignement_de_Lagatjar_in_2025_01.jpg/1280px-Alignement_de_Lagatjar_in_2025_01.jpg`,
      caption: 'Les menhirs de quartzite blanc, couverts de lichens orangés.',
      credit: 'Unukorno, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignement_de_Lagatjar_in_2025_01.jpg',
    },
    {
      src: `${C}/thumb/f/f7/Alignement_de_Lagatjar_in_2025_02.jpg/1280px-Alignement_de_Lagatjar_in_2025_02.jpg`,
      caption: 'Une file des alignements de Lagatjar.',
      credit: 'Unukorno, CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignement_de_Lagatjar_in_2025_02.jpg',
    },
    {
      src: `${C}/thumb/9/9b/Alignements_de_Lagatjar_%28Camaret-sur-Mer%2C_29%29_-_01.jpg/1280px-Alignements_de_Lagatjar_%28Camaret-sur-Mer%2C_29%29_-_01.jpg`,
      caption: 'Les menhirs, avec Camaret à l\'arrière-plan.',
      credit: 'Thérèse Gaigé, CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignements_de_Lagatjar_(Camaret-sur-Mer,_29)_-_01.jpg',
    },
    {
      src: `${C}/thumb/7/77/Alignements_de_Lagatjar_%281%29.jpg/1280px-Alignements_de_Lagatjar_%281%29.jpg`,
      caption: 'Les alignements de Lagatjar en août 2020.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignements_de_Lagatjar_(1).jpg',
    },
    {
      src: `${C}/thumb/8/81/Alignements_de_Lagatjar_%285%29.jpg/1280px-Alignements_de_Lagatjar_%285%29.jpg`,
      caption: 'Les menhirs sur la lande de Lagatjar.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignements_de_Lagatjar_(5).jpg',
    },
    {
      src: `${C}/thumb/a/a8/Alignements_de_Lagatjar_%283%29.jpg/1280px-Alignements_de_Lagatjar_%283%29.jpg`,
      caption: 'Un menhir de Lagatjar, en grès quartzite local.',
      credit: 'Gzen92, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignements_de_Lagatjar_(3).jpg',
    },
    {
      src: `${C}/thumb/4/47/Alignements_m%C3%A9galithiques_de_Lagatjar.jpg/1280px-Alignements_m%C3%A9galithiques_de_Lagatjar.jpg`,
      caption: 'Panorama des alignements mégalithiques.',
      credit: 'Raphodon, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Alignements_m%C3%A9galithiques_de_Lagatjar.jpg',
    },
    {
      src: `${C}/thumb/1/1d/Cm_alignement_lagatjar_20060925.jpg/1280px-Cm_alignement_lagatjar_20060925.jpg`,
      caption: 'Les alignements de Lagatjar en 2006.',
      credit: 'Michael Rapp, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Cm_alignement_lagatjar_20060925.jpg',
    },
  ],
  videos: [],
  // Légendes & hypothèses : traditions savantes, à part des faits établis
  legends: [
    {
      kind: 'Tradition',
      title: 'Les six cents menhirs de Camaret',
      paragraphs: [
        "À la fin du XVIIIe siècle, dit-on, la lande de Camaret portait encore six cents menhirs. Le géographe Ogée les aurait comptés en 1776 dans son dictionnaire de Bretagne, et l'écrivain Cambry s'en serait émerveillé : Lagatjar aurait été aussi important que Carnac.",
        "Les pierres auraient ensuite disparu une à une, emportées par les carriers, les bâtisseurs et les militaires, jusqu'à n'en laisser que quelques dizaines.",
      ],
      truth: "Le chiffre vient de Georges-Gustave Toudouze, en 1956, et il a été recopié depuis, jusque dans la notice de l'Inventaire. Mais selon Jean Mornand (2005), ni Ogée ni Cambry ne parlent de 600 menhirs ; ils ne mentionnent même pas le site, absent aussi de la carte de Cassini levée en 1786. La première description, celle de Thévenard en 1799, compte 84 blocs. Pour l'archéologue Michel Le Goffic, les « 600 » pourraient venir d'une confusion avec la longueur des alignements. Les destructions, elles, sont bien réelles : du Châtellier les dénonce en 1903 et 1907.",
      teller: 'Georges-Gustave Toudouze, « Le temple mégalithique de Lagat-jar, en Camaret », Les Cahiers de l\'Iroise (1956)',
      source: { label: 'Wikipédia : Alignements de Lagatjar (d\'après J. Mornand, 2005)', url: 'https://fr.wikipedia.org/wiki/Alignements_de_Lagatjar' },
    },
    {
      kind: 'Hypothèse',
      title: 'Le temple des Pléiades',
      paragraphs: [
        "Pour le romancier Georges-Gustave Toudouze, les menhirs de Lagatjar formaient un temple tourné vers le ciel, et plus précisément vers la constellation des Pléiades.",
        "La preuve, selon lui, est dans le nom même du lieu : en breton, les Pléiades s'appellent ar yar, « la poule ». Lagad-yar, « l'œil de la poule », garderait le souvenir de cette observation des étoiles.",
      ],
      truth: "Rien ne permet de confirmer cette lecture, qui repose sur un jeu de mots. L'Inventaire du patrimoine note que l'ensemble fait un angle de 35 degrés avec la direction du soleil au solstice d'hiver, ce qui « conforterait » l'hypothèse d'un caractère astronomique, et ajoute qu'une fonction socio-religieuse « n'est pas à exclure ». Mais le plan actuel est celui de la restauration de 1928, et l'on ignore combien de pierres ont disparu.",
      teller: 'Georges-Gustave Toudouze (1956), repris par l\'Inventaire du patrimoine',
      source: { label: 'POP (Inventaire) : alignements mégalithiques du Toulinguet (IA29005049)', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29005049' },
    },
    {
      kind: 'Hypothèse',
      title: 'Le monument des deux solstices',
      paragraphs: [
        "Le 11 décembre 1908, le commandant Alfred Devoir publie sa lecture de Lagatjar : les files de pierres seraient alignées sur le soleil.",
        "L'une des directions correspondrait au solstice d'hiver, l'autre au solstice d'été. Lagatjar serait un monument « bi-solsticial », un calendrier de pierre.",
      ],
      truth: "C'est l'interprétation d'un seul auteur, et elle n'a jamais été démontrée. Le plan précis que Devoir dresse en 1910 reste en revanche un document très utile : c'est sur lui que s'est appuyée la restauration de 1928.",
      teller: 'Alfred Devoir, « Note sur le monument mégalithique de Lagatjar-Camaret » (1909) et Bulletin de la Société archéologique du Finistère (1911)',
      source: { label: 'Wikipédia : Alignements de Lagatjar', url: 'https://fr.wikipedia.org/wiki/Alignements_de_Lagatjar' },
    },
    {
      kind: 'Croyance',
      title: 'La Roche de l\'Autel',
      paragraphs: [
        "En face du village de Kerbonn se dressait autrefois un grand rocher retaillé de main d'homme. Quelques marches menaient à son sommet aplani, d'où l'on dominait toute l'anse de Pen-Hat.",
        "On l'appelait la Roche de l'Autel ou la Pierre du Sacrifice : on imaginait les druides y officier au-dessus des menhirs. Un autre auteur, J. Téphany, lui donne le nom de « Tribune des Harangues ».",
      ],
      truth: "Toudouze est le seul à le décrire, photographies à l'appui ; selon lui, le rocher a été détruit par le génie militaire lors de la construction de la batterie de Kerbonn. Rien n'indique qu'il ait eu un lien avec les alignements, et ses noms sont typiques de la celtomanie du XIXe siècle, qui voyait des druides partout.",
      teller: 'Georges-Gustave Toudouze (1956) ; Joseph Téphany',
      source: { label: 'Wikipédia : Alignements de Lagatjar (d\'après J. Mornand, 2005)', url: 'https://fr.wikipedia.org/wiki/Alignements_de_Lagatjar' },
    },
  ],
  practical: [
    { icon: 'pin', title: 'Accès', text: "Les alignements sont en accès libre, à l'ouest du bourg de Camaret, au-dessus de la plage de Pen-Hat, sur la route de la pointe de Pen-Hir. Les ruines du manoir de Saint-Pol-Roux sont toutes proches." },
    { icon: 'route', title: 'À combiner', text: "Enchaîne avec la pointe de Pen-Hir, la batterie de Kerbonn et, côté port, la tour Vauban et la chapelle Notre-Dame-de-Rocamadour." },
    { icon: 'warn', title: 'Respect du site', text: "Monument historique classé : ne grimpe pas sur les menhirs, ne déplace aucune pierre et ne creuse pas au pied des blocs. Les ruines du manoir sont fragiles : reste à distance." },
  ],
  sources: [
    { label: 'POP (Mérimée) : alignements mégalithiques du Toulinguet (PA00089853)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089853' },
    { label: 'POP (Inventaire) : alignements mégalithiques du Toulinguet, Lagatjar (IA29005049)', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29005049' },
    { label: 'POP (Inventaire) : maison dite manoir de Boultous, Lagatjar (IA29004044)', url: 'https://pop.culture.gouv.fr/notice/merimee/IA29004044' },
    { label: "POP (Inventaire) : batterie d'artillerie de Kerbonn (casernements de Lagatjar) (IA29001316)", url: 'https://pop.culture.gouv.fr/notice/merimee/IA29001316' },
    { label: 'Tourisme Bretagne : Camaret-sur-Mer et Crozon', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/brest-terres-oceanes/camaret-sur-mer-et-crozon/' },
    { label: 'Wikipédia : Alignements de Lagatjar', url: 'https://fr.wikipedia.org/wiki/Alignements_de_Lagatjar' },
    { label: 'Wikipédia : Saint-Pol-Roux', url: 'https://fr.wikipedia.org/wiki/Saint-Pol-Roux' },
    { label: 'Wikipédia : Camaret-sur-Mer', url: 'https://fr.wikipedia.org/wiki/Camaret-sur-Mer' },
  ],
};
