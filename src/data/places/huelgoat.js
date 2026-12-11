// Fiche : Huelgoat, la forêt et le chaos granitique (Huelgoat, Poher)
// Sources lues le 11 décembre 2026 : DREAL Bretagne (liste des sites classés du Finistère : rochers d'Huelgoat,
// arrêté du 26 octobre 1910 ; rochers de Reyer-Anilis, 22 juillet 1914), Tourisme Bretagne (la forêt de
// Huelgoat), Wikisource (François Tassart, Souvenirs sur Guy de Maupassant), et Wikipédia (Huelgoat, Roche
// tremblante de Huelgoat, Monts d'Arrée) comme base de départ.
import { C } from './media.js';

export default {
  id: 'huelgoat',
  available: true,
  icon: 'cliff',
  tags: ['nature', 'legende', 'histoire'],
  title: 'Huelgoat, la forêt des rochers géants',
  shortTitle: 'Huelgoat',
  commune: 'Huelgoat · Poher',
  coords: [-3.7452, 48.3671],
  category: 'Forêt · Chaos granitique · Légendes',
  labels: ['Site classé', 'Parc naturel régional d\'Armorique', 'Forêt domaniale'],
  protections: [
    { type: 'site-classe', detail: 'rochers d\'Huelgoat · 1910' },
    { type: 'site-classe', detail: 'rochers de Reyer-Anilis · 1914' },
  ],
  teaser:
    "Ici, des boules de granite grosses comme des maisons dorment sous les hêtres, et la rivière d'Argent disparaît en grondant sous les rochers. Gargantua les aurait jetées là, dit la légende ; toi, tu pourras faire bouger d'une seule main une roche de 137 tonnes. Entre dans la forêt et suis le sentier.",
  hero: {
    src: `${C}/thumb/e/ed/Huelgoat_-_Chaos_01.jpg/1280px-Huelgoat_-_Chaos_01.jpg`,
    alt: 'Gros blocs de granite moussus au bord de la rivière d\'Argent, sous les arbres de la forêt d\'Huelgoat',
    credit: 'Kev22, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '137 t', label: 'poids de la Roche tremblante, qui bouge d\'une seule poussée', short: 'Roche tremblante' },
    { value: '1 147 ha', label: 'de forêt domaniale, entre 80 et 210 mètres d\'altitude', short: 'la forêt' },
    { value: '30 ha', label: 'surface du camp d\'Artus, oppidum gaulois des Osismes', short: 'camp d\'Artus' },
    { value: '1910', label: 'classement des rochers d\'Huelgoat, sauvés des carriers', short: 'site classé' },
  ],
  records: [
    {
      medal: 'argent',
      scope: 'Monde',
      title: 'Deux minéraux décrits pour la première fois au monde à Huelgoat',
      text: 'La plumbogummite en 1779 et la laumontite en 1785.',
      more: "Ces deux minéraux ont été découverts dans les anciennes mines de plomb argentifère d'Huelgoat, qui ont donné son nom à la rivière d'Argent. La laumontite porte le nom de Gillet de Laumont, qui signale aussi en 1786 la première pyromorphite de Bretagne.",
    },
  ],
  funFact: {
    title: 'Une roche de 137 tonnes qui bouge sous ta main',
    text: "La Roche tremblante pèse 137 tonnes, mais elle repose sur un point d'appui si petit qu'une simple poussée la fait osciller. Le truc : caler ton dos dans le creux usé de l'un de ses angles, puis pousser. Regarde ensuite son sommet : une rangée de trous rappelle que des carriers ont essayé de la fendre.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Huelgoat, An Uhelgoad en breton, « le haut bois », est une petite ville du centre du Finistère, au pied des monts d'Arrée et dans le Parc naturel régional d'Armorique. Sa forêt domaniale de 1 147 hectares couvre les pentes de la vallée de la rivière d'Argent et de ses affluents, entre 80 et 210 mètres d'altitude.",
        "Sa célébrité, ce sont ses rochers : des boules de granite entassées dans la vallée et sous les arbres, qui forment un chaos. On y suit un chapelet de sites aux noms de conte : le chaos du Moulin, la grotte du Diable, la Roche tremblante, le Ménage de la Vierge, le gouffre, la mare aux Sangliers, la grotte d'Artus et le camp d'Artus. Le circuit commence au bourg, au bord du lac.",
        "Au début du XXe siècle, Huelgoat devient le « Fontainebleau breton », par comparaison avec le chaos de la forêt de Fontainebleau. Les rochers d'Huelgoat sont classés depuis le 26 octobre 1910, et ceux de Reyer-Anilis depuis le 22 juillet 1914.",
      ],
    },
    {
      id: 'chaos',
      nav: 'Le chaos',
      title: 'Des boules de granite nées sous les tropiques',
      paragraphs: [
        "Le granite d'Huelgoat est né d'une remontée de magma pendant la formation de la chaîne hercynienne. Le massif forme une ellipse d'environ 100 km² ; sa roche est un granite à cordiérite, de teinte blanc bleuté, aux gros cristaux de feldspath.",
        "En remontant vers la surface, le granite s'est fissuré. Au Miocène et au Pliocène, sous un climat tropical humide, l'eau s'est infiltrée dans ces fissures et a décomposé la roche en sable, l'arène, tout en épargnant le cœur des blocs, qui se sont arrondis. Pendant les époques glaciaires, des coulées de boue ont emporté l'arène : seules sont restées les boules de granite sain, qui ont glissé et se sont entassées au fond des vallons.",
        "La Roche tremblante est un tor démantelé : un bloc de sept mètres de long et trois de haut, resté posé en équilibre. Dans la vallée, le chaos du Moulin, la grotte du Diable et le rocher du Champignon sont des amoncellements de ces boules, entre lesquelles la rivière d'Argent se fraie un chemin, parfois sous les rochers.",
      ],
    },
    {
      id: 'promenade',
      nav: 'Le circuit',
      title: 'De la grotte du Diable au camp d\'Artus',
      paragraphs: [
        "Au sortir du lac, la rivière d'Argent fait tourner le moulin du Chaos, déjà connu en 1339 sous le nom de « moulin du Duc », puis plonge dans le chaos du Moulin. Un peu plus bas, la grotte du Diable s'enfonce sous les blocs, dans le bruit de l'eau. Une tradition y place une cache de Marion du Faouët, la célèbre voleuse du XVIIIe siècle.",
        "Sur le versant, la Roche tremblante, la vedette de la forêt, voisine avec le Ménage de la Vierge, un entassement de rochers où l'on s'amuse à reconnaître un chaudron, une louche, un lit ou un parapluie. Plus loin, la rivière se perd dans le gouffre, sous le promontoire du Castel Guibel, aujourd'hui appelé le Belvédère.",
        "En remontant vers le nord, on passe la mare aux Sangliers et la grotte d'Artus avant d'atteindre le camp d'Artus. Cet oppidum de 30 hectares était le plus grand établissement des Osismes, le peuple gaulois de la pointe de la Bretagne. Son rempart principal est un murus gallicus, une levée de terre armée de poutres et parementée de pierre, comme celui que décrit Jules César ; il atteint ou dépasse par endroits 4 mètres de haut.",
      ],
    },
    {
      id: 'carriers',
      nav: 'Sauvés des carriers',
      fold: true,
      title: 'Des rochers sauvés de justesse',
      paragraphs: [
        "Le granite d'Huelgoat est exploité depuis le XVe siècle, mais surtout à partir de la seconde moitié du XIXe siècle. Dès 1825, la prise de rochers pour les travaux du canal de Nantes à Brest oppose la municipalité aux entrepreneurs. À partir des années 1870, les blocs qui parsèment les abords du chaos sont débités en masse : même la Roche tremblante a failli disparaître.",
        "Cette destruction indigne des écrivains comme Anatole Le Braz et Victor Segalen. Le 1er décembre 1893, le conseil municipal décide d'acheter un « lot de rochers » pour les conserver comme curiosités. Le classement du site, en 1910, met fin à l'exploitation par les carriers dans le chaos.",
        "Le granite reste pourtant une ressource : dans les années 1930, environ 150 tailleurs de pierre travaillent dans les carrières d'Huelgoat, dont 82 Italiens venus des Dolomites pour fournir la pierre de l'École navale de Brest. Dans les années 1950, le granit bleu d'Huelgoat sert encore à la reconstruction de Brest.",
      ],
    },
    {
      id: 'mines',
      nav: 'Mines et lac',
      fold: true,
      title: 'La rivière d\'Argent et les mines de plomb',
      paragraphs: [
        "La rivière qui traverse le chaos s'appelle le Fao ; à Huelgoat, on la nomme rivière d'Argent, en souvenir des mines de plomb argentifère d'Huelgoat et de Poullaouen. Exploitées surtout entre 1750 et 1867, elles connaissent leur apogée à la fin du XVIIIe siècle, avec environ 800 ouvriers ; l'exploitation cesse en 1868.",
        "Le lac d'Huelgoat, 15 hectares, a été créé dès le XVIe siècle comme réserve d'eau pour les mines ; sa digue a été renforcée entre 1720 et 1724. Un canal de trois kilomètres conduit encore une partie de son eau vers les anciennes mines.",
        "Les conditions de travail y étaient très dures. En septembre 1834, le poète Auguste Brizeux descend dans la mine et raconte de petits enfants qui poussent des brouettes « dans cette affreuse obscurité ».",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'Le valet de Maupassant', text: "François Tassart, le valet de Guy de Maupassant, raconte dans ses souvenirs qu'il avait séjourné à Huelgoat. Il y avait vu « des rochers d'une beauté remarquable, dont un groupe qu'on nomme le Ménage de la Vierge », et, au bord d'un ruisseau, des peintres « tapis dans l'herbe » derrière leurs chevalets, comme s'ils jouaient à cache-cache." },
        { title: 'Segalen, mort au-dessus du gouffre', text: "Le 21 mai 1919, l'écrivain et médecin de marine Victor Segalen est retrouvé mort dans la forêt, sur le promontoire qui domine le gouffre, un volume de Shakespeare à la main. Une stèle marque l'endroit ; il est enterré au cimetière d'Huelgoat." },
        { title: 'Sérusier peint la forêt', text: "Le peintre Paul Sérusier séjourne à Huelgoat en 1892 et 1893. Il y peint notamment Louise, sa servante, et l'Incantation ; ses Bretons dans la forêt d'Huelgoat datent de 1893." },
        { title: 'Le Fontainebleau breton', text: "Au début du XXe siècle, Huelgoat attire une clientèle aisée et des artistes : l'hôtel de France ouvre en 1906, l'hôtel d'Angleterre en 1908. Il fallait pourtant une demi-heure de voiture depuis la gare la plus proche, à Locmaria-Berrien, à 7 kilomètres." },
        { title: 'La nuit de l\'ouragan', text: "En octobre 1987, l'ouragan qui balaie la Bretagne renverse ou casse 900 000 m³ de bois dans la forêt d'Huelgoat. Dans la zone touristique, 90 % des peuplements sont détruits ; les sites sont nettoyés et replantés. En 2023, la tempête Ciarán y fait 15 000 m³ de chablis." },
        { title: 'Wheeler au camp d\'Artus', text: "Le camp d'Artus est l'un des rares sites d'Huelgoat à avoir été fouillé : en 1938, l'archéologue britannique Mortimer Wheeler y mène des fouilles. Plus tard, la partie nord du camp a été réutilisée pour élever une motte féodale." },
        { title: 'Le rocher qui guérissait', text: "En 1798, Jacques Cambry décrit à Saint-Guinec un rocher creusé par la pluie dont l'eau « guérit toute espèce de maux, les maladies de la peau sur-tout ». Ce rocher n'existe plus : les carriers l'ont fait disparaître dans les années d'après-guerre." },
        { title: 'Le premier maire communiste de Bretagne', text: "Huelgoat a longtemps voté à gauche : entre 1921 et 1925, Louis Lallouet y devient le premier maire communiste élu en Bretagne." },
      ],
    },
  ],
  timeline: [
    { year: 'v. -50', text: 'Le camp d\'Artus, oppidum des Osismes, au temps de la guerre des Gaules.' },
    { year: '1339', text: 'Le moulin du Chaos est attesté sous le nom de « moulin du Duc ».' },
    { year: 'XVIe s.', text: 'Création du lac, réserve d\'eau pour les mines.' },
    { year: '1785', text: 'Description de la laumontite, découverte dans les mines d\'Huelgoat.' },
    { year: '1868', text: 'Fin de l\'exploitation des mines de plomb argentifère.' },
    { year: '1893', text: 'La commune achète un « lot de rochers » pour les sauver des carriers.' },
    { year: '1910', text: 'Classement des rochers d\'Huelgoat, le 26 octobre.' },
    { year: '1914', text: 'Classement des rochers de Reyer-Anilis, le 22 juillet.' },
    { year: '1919', text: 'Mort de Victor Segalen au-dessus du gouffre, le 21 mai.' },
    { year: '1938', text: 'Fouilles de Mortimer Wheeler au camp d\'Artus.' },
    { year: '1987', text: 'L\'ouragan d\'octobre abat 900 000 m³ de bois.' },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/b/bf/Huelgoat_-_Chaos.jpg/1280px-Huelgoat_-_Chaos.jpg`,
      caption: 'Boules de granite et arbres tordus : le chaos d\'Huelgoat au printemps.',
      credit: 'Kev22, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Huelgoat_-_Chaos.jpg',
    },
    {
      src: `${C}/thumb/3/38/Roche_tremblante_Huelgoat.jpg/1280px-Roche_tremblante_Huelgoat.jpg`,
      caption: 'La Roche tremblante, 137 tonnes en équilibre.',
      credit: 'Thesupermat, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Roche_tremblante_Huelgoat.jpg',
    },
    {
      src: `${C}/thumb/b/b5/2010_Huelgoat_4_Chaos_juste_en_aval_du_moulin.JPG/1280px-2010_Huelgoat_4_Chaos_juste_en_aval_du_moulin.JPG`,
      caption: 'Le moulin du Chaos et la rivière d\'Argent qui plonge dans les rochers.',
      credit: 'Moreau.henri, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:2010_Huelgoat_4_Chaos_juste_en_aval_du_moulin.JPG',
    },
    {
      src: `${C}/thumb/6/66/Huelgoat_-_dans_l%27entr%C3%A9e_de_la_grotte_du_diable.JPG/1280px-Huelgoat_-_dans_l%27entr%C3%A9e_de_la_grotte_du_diable.JPG`,
      caption: 'À l\'entrée de la grotte du Diable.',
      credit: 'GaMip, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Huelgoat_-_dans_l%27entr%C3%A9e_de_la_grotte_du_diable.JPG',
    },
    {
      src: `${C}/thumb/2/2c/Huelgoat_-_chaos_du_m%C3%A9nage_de_la_vierge%2C_l%27oreiller.JPG/1280px-Huelgoat_-_chaos_du_m%C3%A9nage_de_la_vierge%2C_l%27oreiller.JPG`,
      caption: 'Le Ménage de la Vierge : l\'un de ses blocs est surnommé l\'oreiller.',
      credit: 'GaMip, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Huelgoat_-_chaos_du_m%C3%A9nage_de_la_vierge%2C_l%27oreiller.JPG',
    },
    {
      src: `${C}/thumb/0/04/2010_Huelgoat_11_Le_gouffre_1.JPG/1280px-2010_Huelgoat_11_Le_gouffre_1.JPG`,
      caption: 'Le gouffre, où la rivière d\'Argent se perd sous les rochers.',
      credit: 'Henri Moreau, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2010_Huelgoat_11_Le_gouffre_1.JPG',
    },
    {
      src: `${C}/thumb/b/be/Huelgoat_%2829%29_La_mare_aux_sangliers_03.JPG/1280px-Huelgoat_%2829%29_La_mare_aux_sangliers_03.JPG`,
      caption: 'La mare aux Sangliers.',
      credit: 'GO69, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Huelgoat_%2829%29_La_mare_aux_sangliers_03.JPG',
    },
    {
      src: `${C}/thumb/3/36/Camp_d%27Artus_porte_nord-est.jpg/1280px-Camp_d%27Artus_porte_nord-est.jpg`,
      caption: 'La porte nord-est de l\'oppidum du camp d\'Artus, vue de l\'extérieur.',
      credit: 'Yann Gwilhoù, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Camp_d%27Artus_porte_nord-est.jpg',
    },
    {
      src: `${C}/thumb/4/43/2010_Huelgoat_16_St%C3%A8le_Victor_Segalen_1.JPG/1280px-2010_Huelgoat_16_St%C3%A8le_Victor_Segalen_1.JPG`,
      caption: 'La stèle de Victor Segalen, au-dessus du gouffre.',
      credit: 'Henri Moreau, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:2010_Huelgoat_16_St%C3%A8le_Victor_Segalen_1.JPG',
    },
    {
      src: `${C}/thumb/e/e0/Huelgoat_village_reflected_in_its_lake.jpg/1280px-Huelgoat_village_reflected_in_its_lake.jpg`,
      caption: 'Le bourg d\'Huelgoat se reflète dans son lac, créé pour les mines.',
      credit: 'Primrose2017, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Huelgoat_village_reflected_in_its_lake.jpg',
    },
  ],
  videos: [],
  // Légendes & contes : récits transmis, à part des faits établis
  legends: [
    {
      kind: 'Légende',
      title: 'Gargantua et la bouillie de blé noir',
      paragraphs: [
        "Gargantua, le géant, passait un jour par la région et demanda l'hospitalité aux habitants de la forêt. On ne lui servit qu'une maigre bouillie de blé noir.",
        "Furieux, il repartit vers le Léon. Et pour se venger, il lança sur Huelgoat tous les rochers qu'il trouvait sur sa route : ce sont eux qui forment aujourd'hui le chaos.",
      ],
      truth: "Les rochers ne viennent pas d'ailleurs : ce sont des blocs du granite d'Huelgoat lui-même, arrondis par l'altération sous un climat tropical, puis dégagés de leur arène et entassés dans les vallons pendant les époques glaciaires. La légende est l'une des nombreuses histoires de Gargantua en Bretagne.",
      teller: 'Tradition locale, rapportée par A. Nora (1929) et par Tourisme Bretagne',
      source: { label: 'Tourisme Bretagne : la forêt de Huelgoat', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/coeur-de-bretagne-kalon-breizh/la-foret-de-huelgoat/' },
    },
    {
      kind: 'Légende',
      title: 'Le roi Arthur et le trésor de Merlin',
      paragraphs: [
        "Pour les gens d'ici, la forêt d'Huelgoat est l'une des forêts du roi Arthur. Dans la grotte d'Artus, le roi des Bretons reposerait avec quelques chevaliers fidèles.",
        "Tout près, dans le camp d'Artus, dormirait un trésor que Merlin l'Enchanteur aurait confié à des esprits gardiens. Beaucoup l'ont cherché ; personne ne l'a trouvé.",
      ],
      truth: "Le camp d'Artus est un oppidum gaulois des Osismes, probablement utilisé pendant la conquête romaine, entre 56 et 51 av. J.-C. Il est donc bien antérieur au roi Arthur, dont il porte le nom à tort. La forêt d'Huelgoat est l'une des localisations proposées pour Brocéliande, la forêt de la légende arthurienne.",
      teller: 'Tradition locale, rapportée par Tourisme Bretagne',
      source: { label: 'Tourisme Bretagne : la forêt de Huelgoat', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/coeur-de-bretagne-kalon-breizh/la-foret-de-huelgoat/' },
    },
    {
      kind: 'Légende',
      title: 'Dahut et le gouffre',
      paragraphs: [
        "Le gouffre où se perd la rivière d'Argent porterait le nom de « gouffre de Dahut ». La fille du roi Gradlon, la princesse de la ville d'Ys, y aurait précipité ses amants d'une nuit.",
        "Le gouffre, dit-on encore, communiquerait par des souterrains avec la ville engloutie.",
      ],
      truth: "Ce récit rattache à Huelgoat la légende de la ville d'Ys, qui se déroule d'ordinaire en baie de Douarnenez. Le gouffre est une cavité du chaos où la rivière passe sous les blocs de granite.",
      teller: 'Tradition locale',
      source: { label: 'Wikipédia : Huelgoat (sites naturels)', url: 'https://fr.wikipedia.org/wiki/Huelgoat' },
    },
  ],
  practical: [
    { icon: 'hike', title: 'Le circuit du chaos', text: "Le circuit part du bourg, au bord du lac et du moulin du Chaos, et relie à pied la grotte du Diable, la Roche tremblante, le Ménage de la Vierge et le gouffre. Le camp d'Artus et la mare aux Sangliers demandent une marche plus longue en forêt." },
    { icon: 'warn', title: 'Prudence', text: "Les rochers et les marches sont glissants par temps humide, et la grotte du Diable s'enfonce entre les blocs : chausse-toi bien et surveille les enfants." },
    { icon: 'info', title: 'Site classé', text: "Rochers et forêt sont protégés : ne grimpe pas sur les blocs fragiles, ne grave rien, reste sur les sentiers." },
    { icon: 'pin', title: 'Dans les environs', text: "Huelgoat est une bonne porte d'entrée vers les monts d'Arrée, le mont Saint-Michel de Brasparts et le Yeun Elez." },
  ],
  sources: [
    { label: 'DREAL Bretagne : liste des sites classés du Finistère (rochers d\'Huelgoat, 1910 ; rochers de Reyer-Anilis, 1914)', url: 'https://www.bretagne.developpement-durable.gouv.fr/IMG/pdf/liste_sites_classes_finistere.pdf' },
    { label: 'Tourisme Bretagne : la forêt de Huelgoat', url: 'https://www.tourismebretagne.com/destinations/les-10-destinations/coeur-de-bretagne-kalon-breizh/la-foret-de-huelgoat/' },
    { label: 'Wikisource : François Tassart, Souvenirs sur Guy de Maupassant (le Ménage de la Vierge)', url: 'https://fr.wikisource.org/wiki/Souvenirs_sur_Guy_de_Maupassant/16' },
    { label: 'Wikipédia : Huelgoat', url: 'https://fr.wikipedia.org/wiki/Huelgoat' },
    { label: 'Wikipédia : Roche tremblante de Huelgoat', url: 'https://fr.wikipedia.org/wiki/Roche_tremblante_de_Huelgoat' },
    { label: 'Wikipédia : Monts d\'Arrée', url: 'https://fr.wikipedia.org/wiki/Monts_d%27Arr%C3%A9e' },
  ],
  pois: [
    { name: 'Roche tremblante', coords: [-3.7454, 48.3675] },
    { name: 'Grotte du Diable', coords: [-3.7463, 48.3657] },
    { name: 'Ménage de la Vierge', coords: [-3.7452, 48.3669] },
    { name: 'Mare aux Sangliers', coords: [-3.7368, 48.3706] },
    { name: 'Camp d\'Artus (porte nord-est)', coords: [-3.7428, 48.3750] },
  ],
};
