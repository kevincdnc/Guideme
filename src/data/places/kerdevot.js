// Fiche : Chapelle Notre-Dame de Kerdévot (Ergué-Gabéric) : chapelle, calvaire, fontaines et retable flamand
// Sources lues le 5 décembre 2026 : POP Mérimée PA00089920 et dossier d'Inventaire IA29005114 (Ph. Bonnet, 2008) ;
// POP Palissy PM29001203 (retable) et PM29000238 (autels latéraux) ; diocèse de Quimper, notice ERGUEGAB ;
// infobretagne (Ergué-Gabéric, d'après le chanoine Abgrall) ; Bulletin de la Société archéologique du Finistère :
// abbé Favé, « L'ancien cantique de Kerdevot » (1891), « Le Retable de Kerdévot (légende) » (1894) ;
// office de tourisme de Quimper Cornouaille ; Wikipédia (Chapelle Notre-Dame de Kerdévot) comme base de départ.
import { C } from './media.js';

export default {
  id: 'kerdevot',
  available: true,
  icon: 'church',
  tags: ['histoire'],
  title: "Kerdévot, la chapelle au retable venu d'Anvers",
  shortTitle: 'Kerdévot',
  commune: 'Ergué-Gabéric · Glazik',
  coords: [-3.98063, 48.00648],
  category: 'Chapelle · Calvaire · Retable',
  protections: [{ type: 'mh-classe', detail: 'Chapelle et calvaire · 1914' }],
  teaser:
    "Au milieu des champs, une grande chapelle gothique cache un trésor doré sculpté à Anvers il y a cinq siècles. La tradition dit que la Vierge de Kerdévot a arrêté la peste d'Elliant, et la légende qu'un attelage de bœufs mystérieux a choisi pour elle le retable. Pousse la porte, et suis les bœufs jusqu'à l'autel.",
  hero: {
    src: `${C}/thumb/f/f2/079_Kerd%C3%A9vot.JPG/1280px-079_Kerd%C3%A9vot.JPG`,
    alt: 'La chapelle Notre-Dame de Kerdévot et son calvaire, vus du sud',
    credit: 'Moreau.henri, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '1489', label: 'millésime lu sur un fragment de la maîtresse-vitre', short: 'vitrail' },
    { value: '3,36 m', label: 'de large pour le retable flamand en bois doré', short: 'retable' },
    { value: '11', label: 'statuettes volées dans la nuit du 6 au 7 novembre 1973', short: 'vol' },
  ],
  funFact: {
    title: 'La marque de la main coupée',
    text: "Au XIXe siècle, le chanoine Abgrall a examiné le sommet des têtes des personnages du retable. Sur une dizaine d'entre eux, il a trouvé, imprimée au fer rouge, une petite main coupée : la marque de contrôle des ateliers d'Anvers. Il en a même pris une empreinte à la cire.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "Notre-Dame de Kerdévot se dresse en pleine campagne, à l'est d'Ergué-Gabéric, près de l'ancien grand chemin de Quimper à Coray, héritier d'une voie romaine. C'était l'une des chapelles les plus fréquentées du diocèse : son pardon reste l'un des grands rendez-vous du pays glazik.",
        "L'édifice gothique, achevé pour l'essentiel à la fin du XVe siècle, forme avec son calvaire du XVIe siècle et ses fontaines un enclos complet. La chapelle et le calvaire sont classés monuments historiques depuis 1914, et le site est inscrit depuis 1931.",
        "Le trésor de Kerdévot est à l'intérieur : un grand retable flamand en bois doré, sculpté à Anvers vers 1500, qui raconte la vie de la Vierge. Classé dès 1898, il a été dépouillé de onze statuettes en 1973 ; trois seulement ont été retrouvées.",
      ],
    },
    {
      id: 'retable',
      nav: 'Le retable',
      title: "Un retable sculpté à Anvers",
      paragraphs: [
        "Le retable mesure 2,13 mètres de haut et 3,36 mètres de large. Ses quatre panneaux d'origine montrent l'Adoration des bergers, la Mort de la Vierge, ses Funérailles et son Couronnement. Deux scènes ont été ajoutées plus tard en haut, sur les côtés : l'Adoration des mages et la Présentation au Temple, datées du XVIIIe siècle par la notice des monuments historiques, du XVIIe par le chanoine Abgrall.",
        "En 1894, Abgrall explique que l'on a longtemps cru à une œuvre mystérieuse : pour les uns, le travail d'un jeune garçon de la campagne, pour les autres celui d'un jeune marin sculptant en secret dans la cale de son navire. C'est Louis Courajod, professeur à l'école du Louvre, qui l'identifie comme flamand. Abgrall retrouve ensuite la main coupée, marque des ateliers d'Anvers, sur une dizaine de têtes.",
        "Il faut s'approcher pour voir les détails : dans l'Adoration des bergers, un berger joue d'une cornemuse « semblable à nos binious bretons », et le bord du manteau de la Vierge porte en lettres d'or le texte de l'Ave Maria. Aux Funérailles, des soldats juifs qui voulaient renverser le cercueil y restent collés par les mains, un épisode tiré de la Légende dorée.",
        "Dans la nuit du 6 au 7 novembre 1973, des voleurs emportent onze statuettes du retable et quatre de l'autel latéral du Baptême du Christ. En avril 1978, quatre pièces sont retrouvées : l'ange agenouillé de la Nativité, un soldat des Funérailles, un ange musicien du Couronnement et le Père éternel du Baptême. Selon la notice des monuments historiques, manquent toujours deux rois mages, la Vierge et l'Enfant, saint Joseph, le berger à la cornemuse et la bergère à la lanterne de l'Adoration des bergers, ainsi que trois apôtres de la Mort de la Vierge. Le retable a été restauré en 1976, puis de nouveau en 2011.",
      ],
    },
    {
      id: 'chapelle',
      nav: 'La chapelle',
      title: 'Une chapelle de seigneurs et de pèlerins',
      paragraphs: [
        "La chapelle existe déjà en 1439 : cette année-là, le Quimpérois Jean Lemoine lui lègue par testament deux livres de cire. Les familles nobles des environs, au service des ducs de Bretagne, financent sa reconstruction, au premier rang les Tréanna, dont Yvon III, écuyer du duc en 1457 et capitaine de Concarneau en 1479. On retrouve plusieurs membres de cette famille en donateurs dans les vitraux de la cathédrale de Quimper.",
        "Le chœur est achevé en 1489, date portée par un fragment de vitrail remonté dans la maîtresse-vitre. La charpente est posée vers 1500 : une sablière de la nef porte les armes de France et de Bretagne unies, celles du temps de la duchesse Anne. La nef s'élève à 13 mètres sous son lambris. Selon René Couffon, la chapelle n'aurait été consacrée que le 26 octobre 1556.",
        "En 1701, une tempête renverse le clocher ; le recteur Ian Baudour le fait rebâtir dès 1702, comme le dit une inscription de la chambre des cloches. La sacristie porte la date de 1705. Vendue comme bien national en 1795 pour 6 000 livres à un cultivateur, la chapelle est offerte par celui-ci à la commune en 1804. Sa charpente a été restaurée en 2002-2004.",
      ],
    },
    {
      id: 'enclos',
      nav: "L'enclos",
      title: 'Calvaire, fontaines et statues',
      fold: true,
      paragraphs: [
        "Le calvaire du XVIe siècle se dresse devant la façade sud. Son socle est creusé de douze niches aujourd'hui vides ; au-dessus, les trois croix portent le Christ et les deux larrons, avec une Véronique et une Vierge de Pitié entourée de six personnages.",
        "À 300 mètres à l'est, la fontaine Notre-Dame abrite une petite Vierge à l'Enfant sous un édicule gothique. En 1894, l'abbé Favé compte plusieurs fontaines autour de la chapelle, chacune avec sa vertu : celle de saint Jean pour les maux de tête, celle de saint Fiacre pour les entrailles et les rhumatismes, celle de Notre-Dame pour les catarrhes, la fièvre et le lait des mères.",
        "À l'intérieur, Notre-Dame de Kerdévot trône entourée de sept anges musiciens. Saint Théleau chevauche un cerf. Deux autels latéraux de la fin du XVIIe siècle, classés en 1931, sont dédiés au Baptême du Christ et à la Vierge de Pitié. La maîtresse-vitre, restaurée en 1958, réunit une Passion des années 1480 et une vie de la Vierge, où sainte Anne apprend à lire à sa fille.",
      ],
    },
    {
      id: 'pardon',
      nav: 'Le pardon',
      title: 'Le pardon et le cantique de 1712',
      paragraphs: [
        "Le grand pardon de Kerdévot a lieu le dimanche qui suit le 8 septembre, fête de la Nativité de la Vierge (en pratique le deuxième dimanche de septembre). Au début du XXe siècle, le chanoine Abgrall le décrit comme le plus renommé et le plus fréquenté des environs de Quimper.",
        "Certains pèlerins y faisaient le « pardon des trois Marie », Pardon an teir Vari : ils entendaient une première messe à Notre-Dame de la Clarté, à Combrit, la grand-messe à Notre-Dame de Basse-Mer, à La Forêt-Fouesnant, et arrivaient pour les vêpres à Kerdévot. Les trois pardons tombent le même jour.",
        "En 1891, l'abbé Favé publie l'ancien cantique de Kerdévot : 56 couplets en breton, composés en 1712. Le poète y raconte la chute du clocher de 1701, les guérisons, la peste d'Elliant, et même des soldats de l'escadre de Duguay-Trouin qui, pris dans une tempête au large des Açores en revenant de Rio de Janeiro, s'étaient voués à la Vierge de Kerdévot et vinrent la remercier avec un chapelet.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'La tempête de la Chandeleur', text: "Le registre du recteur Baudour raconte qu'à la Chandeleur 1701, la foudre et un tourbillon firent tomber la tour. Allain Coetmen fut tué sur le coup sous les pierres ; François Le Gonnidec, blessé, mourut quelques heures plus tard." },
        { title: 'Les bœufs de Notre-Dame', text: "Selon la légende recueillie par l'abbé Favé, les bœufs qui avaient amené le retable restèrent à Kerdilès : chacun pouvait les emprunter, à condition de les rendre avant le coucher du soleil. Les vieillards situaient vers 1750-1760 le jour où Jean Guisquet voulut charger « une charretée de plus »." },
        { title: 'Le vœu contre les voleurs', text: "Le cantique de 1712 affirme qu'un objet volé, dès qu'on le voue à la Vierge de Kerdévot, ne peut plus être emporté par le voleur. Les voleurs de 1973 n'ont pas eu ce problème : sur les onze statuettes emportées, trois seulement ont été retrouvées." },
        { title: "Neige ou angoisse ?", text: "Une statue est appelée Notre-Dame des Neiges, Itron Varia an Erc'h. Pour le diocèse, il faut lire en réalité an Nec'h : « Notre-Dame de l'Angoisse ». Une lettre a suffi à changer la neige (erc'h) en angoisse (nec'h)." },
        { title: 'La date dans le vitrail', text: "La date de la maîtresse-vitre se lit en chiffres romains et en vieux français : « IIIIxx et IX CESTE VITRE », c'est-à-dire quatre-vingt-neuf, pour 1489." },
        { title: 'Une cloche de 1704', text: "La cloche de la chapelle, fondue juste après la reconstruction du clocher, porte la date de 1704 et le nom du fondeur François Le Moine." },
        { title: 'Des marins de Duguay-Trouin', text: "En février 1712, l'escadre de Duguay-Trouin rentre à Brest après la prise de Rio de Janeiro et une terrible tempête près des Açores. Un soldat quimpérois, « M. Deschamps », vient au carême suivant dire au fabricien de Kerdévot que la Vierge l'a secouru. Avec la chute du clocher onze ans plus tôt, c'est l'un des deux indices qui ont permis à l'abbé Favé de dater le cantique de 1712." },
        { title: 'Le retable du Louvre', text: "Pour Abgrall, seuls deux retables en France ressemblaient à celui de Kerdévot : l'un à la cathédrale de Rennes, l'autre à Saint-Germain-l'Auxerrois, l'église voisine du Louvre à Paris." },
        { title: 'Des cousins à Quimper', text: "Kerdévot doit beaucoup à la cathédrale de Quimper : les mêmes familles nobles ont payé les vitraux des deux édifices, et l'Inventaire du patrimoine souligne les liens étroits entre leurs chantiers." },
        { title: 'Un clocher qui devait être au milieu', text: "La tour actuelle, à l'ouest, est une reconstruction classique qui réemploie des pierres moulurées. L'Inventaire pense que le clocher était d'abord prévu au-dessus de l'arc du chœur, comme à Quilinen. On voit encore à l'intérieur les traces d'un ancien jubé." },
      ],
    },
  ],
  timeline: [
    { year: '1439', text: 'Première mention : le Quimpérois Jean Lemoine lègue deux livres de cire à la chapelle.' },
    { year: '1489', text: "Date portée par un fragment de la maîtresse-vitre : le chœur est achevé." },
    { year: 'v. 1500', text: "Charpente aux armes de France et de Bretagne ; le retable est sculpté à Anvers à la même époque." },
    { year: '1701', text: 'À la Chandeleur, la tempête renverse le clocher et tue deux hommes ; il est rebâti en 1702.' },
    { year: '1712', text: "Composition du cantique breton de Kerdévot, en 56 couplets." },
    { year: '1795', text: 'Vendue comme bien national pour 6 000 livres, la chapelle est donnée à la commune en 1804.' },
    { year: '1898', text: 'Le retable flamand est classé monument historique.' },
    { year: '1914', text: 'La chapelle et le calvaire sont classés ; le site est inscrit en 1931.' },
    { year: '1973', text: 'Nuit du 6 au 7 novembre : onze statuettes du retable et quatre de l\'autel du Baptême sont volées.' },
    { year: '2011', text: "Restauration du retable par l'atelier régional de restauration, après celle de 1976." },
  ],
  archives: [],
  photos: [
    {
      src: `${C}/thumb/4/45/Retable_de_Kerdevot_-_vue_d%27ensemble.jpg/1280px-Retable_de_Kerdevot_-_vue_d%27ensemble.jpg`,
      caption: 'Le retable flamand en bois doré, vue d\'ensemble',
      credit: 'Scrapdemonik, CC BY-SA 3.0',
      page: "https://commons.wikimedia.org/wiki/File:Retable_de_Kerdevot_-_vue_d'ensemble.jpg",
    },
    {
      src: `${C}/thumb/b/b8/Retable_de_Kerdevot_-_dormition.jpg/1280px-Retable_de_Kerdevot_-_dormition.jpg`,
      caption: 'La Mort de la Vierge, entourée des apôtres',
      credit: 'Scrapdemonik, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Retable_de_Kerdevot_-_dormition.jpg',
    },
    {
      src: `${C}/thumb/2/21/096_Kerd%C3%A9vot.JPG/1280px-096_Kerd%C3%A9vot.JPG`,
      caption: 'Les Funérailles de la Vierge : cherche les soldats aux mains collées au cercueil',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:096_Kerd%C3%A9vot.JPG',
    },
    {
      src: `${C}/thumb/b/b6/094_Kerd%C3%A9vot.JPG/1280px-094_Kerd%C3%A9vot.JPG`,
      caption: 'Le calvaire du XVIe siècle',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:094_Kerd%C3%A9vot.JPG',
    },
    {
      src: `${C}/thumb/c/c6/102_Kerd%C3%A9vot.JPG/1280px-102_Kerd%C3%A9vot.JPG`,
      caption: 'La statue de Notre-Dame de Kerdévot',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:102_Kerd%C3%A9vot.JPG',
    },
    {
      src: `${C}/thumb/3/39/Verri%C3%A8re_chevt_chapelle_Kerdevot_Ergu%C3%A9-Gab%C3%A9ric.jpg/1280px-Verri%C3%A8re_chevt_chapelle_Kerdevot_Ergu%C3%A9-Gab%C3%A9ric.jpg`,
      caption: 'La maîtresse-vitre du chevet',
      credit: 'Yann Gwilhoù, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Verri%C3%A8re_chevt_chapelle_Kerdevot_Ergu%C3%A9-Gab%C3%A9ric.jpg',
    },
    {
      src: `${C}/thumb/9/9f/080_Kerd%C3%A9vot.JPG/1280px-080_Kerd%C3%A9vot.JPG`,
      caption: 'La fontaine de Notre-Dame de Kerdévot',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:080_Kerd%C3%A9vot.JPG',
    },
    {
      src: `${C}/thumb/4/4a/Pardon_kerdevot_01.JPG/1280px-Pardon_kerdevot_01.JPG`,
      caption: 'La procession du grand pardon, en septembre 2014',
      credit: 'Yann Gwilhoù, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Pardon_kerdevot_01.JPG',
    },
  ],
  videos: [],
  legends: [
    {
      kind: 'Légende',
      title: 'Le retable venu par la mer',
      paragraphs: [
        "Un jour, la marée apporta à Lédano, un peu plus loin que Lanniron, sous Quimper, une barque sans patron ni matelots. À bord se trouvaient des tableaux sculptés et dorés, si beaux qu'on les crut l'œuvre des anges. Le Chapitre les voulait pour la cathédrale, les bourgeois pour Notre-Dame du Guéodet, et toutes les paroisses du pays envoyèrent leurs délégués. Mais personne ne put faire bouger la barque : elle semblait prise dans du plomb.",
        "Arrivèrent enfin le fabricien de Kerdévot et le recteur du Grand-Ergué. À leur approche, l'eau frémit et la barque vint d'elle-même toucher la rive. Pour départager les paroisses, on chargea le retable sur une charrette attelée de deux bœufs « venus on ne sait d'où », en laissant l'attelage choisir sa route.",
        "Les bœufs traversèrent Quimper, prirent la route de Coray et dépassèrent la Croix-Rouge sans tourner vers Kerdévot. Les gens d'Ergué désespéraient, ceux de Coray et des Montagnes Noires se moquaient déjà. Mais à Penn-Carn-Tvin, les bœufs changèrent brusquement de chemin et filèrent droit à la chapelle, pendant que les cloches sonnaient à toute volée.",
        "Les bœufs furent donnés à Notre-Dame et logés à Kerdilès : tout le monde pouvait les emprunter, à condition de les ramener avant le coucher du soleil. Un soir de moisson, Jean Guisquet voulut charger une dernière charretée de seigle : « Pour une charretée de plus, ce ne sera pas grand'chose ! » Le soleil se coucha. Le lendemain, les bœufs avaient disparu pour toujours.",
      ],
      truth: "Le retable vient bien de loin : la notice des monuments historiques le donne comme une œuvre d'Anvers du XVIe siècle, et il porte la marque au fer de cette ville. Pour le chanoine Abgrall, il a sans doute été acheté à Anvers par un seigneur ou un prêtre du pays : de là viendraient la légende et la tradition orale, encore vivante de son temps, selon laquelle le retable était arrivé par mer au port de Quimper, où le fabricien de Kerdévot était allé le recevoir.",
      teller: "Légende recueillie par l'abbé Antoine Favé auprès des anciens d'Ergué-Gabéric (1894)",
      source: { label: 'Bulletin de la Société archéologique du Finistère, 1894, p. 102-108 : « Le Retable de Kerdévot (légende) »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1894.html' },
    },
    {
      kind: 'Tradition',
      title: "La peste d'Elliant",
      paragraphs: [
        "Selon une tradition ancienne, la chapelle aurait été élevée pour remercier la Vierge d'avoir protégé le pays de la peste. La maladie ravageait la paroisse voisine d'Elliant : on y mourait si vite qu'il n'y avait plus assez de bêtes ni de charrettes pour porter les morts au cimetière.",
        "Les gens d'Elliant se vouèrent alors à Notre-Dame de Kerdévot et promirent de venir à son pardon en procession. Au moment même où ils quittaient leur paroisse pour se mettre en route, raconte le cantique de 1712, ils se trouvèrent guéris. On disait aussi que la Vierge avait arrêté le fléau à la limite du Grand-Ergué.",
      ],
      quote: {
        text: "Er moment ma partijont eus parres Elliant, / Da vonet da Kerdevot, o doa soulageamant",
        lang: 'br',
        translation: "« Au moment où ils partirent de la paroisse d'Elliant pour aller à Kerdévot, ils furent soulagés. » (traduit du breton par GuideMe)",
      },
      truth: "Les épidémies sont bien réelles : l'Inventaire du patrimoine rappelle que la peste frappe Quimper en 1349, puis en 1412, en 1472 et en 1480. Mais la chapelle est déjà mentionnée en 1439 : elle n'a donc pas été fondée après l'une des dernières vagues, et l'Inventaire reste prudent sur le lien entre la peste et sa construction.",
      teller: "Cantique breton de Kerdévot (1712), couplets 16 à 19, publié par l'abbé Favé ; tradition rapportée par le chanoine Abgrall",
      source: { label: 'Bulletin de la Société archéologique du Finistère, 1891, p. 170-183 : abbé Favé, « L\'ancien cantique de Kerdevot »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1891.html' },
    },
    {
      kind: 'Croyance',
      title: 'La fontaine des nourrices',
      paragraphs: [
        "La fontaine de Notre-Dame passait pour guérir la fièvre, le catarrhe et toutes sortes de maladies. Mais le cantique de 1712 lui prête une vertu plus précieuse encore pour les jeunes mères : il suffisait de la curer, de la nettoyer, pour avoir du lait en abondance et nourrir son enfant.",
      ],
      quote: {
        text: "Davantaich, ous e scarza e deus pep maguerez / Da vaga o c'hrouadur abondanç eus a laez",
        lang: 'br',
        translation: "« De plus, en la curant, chaque nourrice obtient de quoi nourrir son enfant d'une abondance de lait. » (traduit du breton par GuideMe)",
      },
      truth: "En 1894, l'abbé Favé relève encore autour de la chapelle plusieurs fontaines, chacune avec sa spécialité : saint Jean pour les maux de tête, saint Fiacre pour les entrailles et les rhumatismes, Notre-Dame pour les catarrhes, la fièvre et le lait des mères.",
      teller: "Cantique breton de Kerdévot (1712), couplet 50",
      source: { label: 'Bulletin de la Société archéologique du Finistère, 1891 : abbé Favé, « L\'ancien cantique de Kerdevot »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1891.html' },
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: "Au lieu-dit Kerdévot, à l'est du bourg d'Ergué-Gabéric, en direction d'Elliant. La chapelle se trouve aussi sur l'itinéraire du chemin de Saint-Jacques entre Quimper et Elliant proposé par l'office de tourisme de Quimper Cornouaille." },
    { icon: 'clock', title: 'Visite', text: "La chapelle appartient à la commune. Ses jours d'ouverture varient selon la saison : vérifie avant de venir auprès de la mairie d'Ergué-Gabéric ou de l'office de tourisme de Quimper Cornouaille (02 98 53 04 05). Le calvaire et la fontaine se voient librement." },
    { icon: 'church', title: 'Le pardon', text: "Grand pardon le dimanche qui suit le 8 septembre, avec procession l'après-midi. C'est un lieu de culte : reste discret pendant les offices." },
    { icon: 'pin', title: 'À voir aussi', text: "La fontaine Notre-Dame, à 300 mètres à l'est de la chapelle. À Ergué-Gabéric, les gorges du Stangala ; vers le nord, la chapelle de Quilinen, autre grand enclos du pays glazik." },
  ],
  sources: [
    { label: 'Ministère de la Culture, POP (Mérimée) : chapelle Notre-Dame de Kerdévot, PA00089920', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00089920' },
    { label: "Inventaire général du patrimoine culturel (Région Bretagne), POP : chapelle Notre-Dame de Kerdévot, IA29005114 (Ph. Bonnet, 2008)", url: 'https://pop.culture.gouv.fr/notice/merimee/IA29005114' },
    { label: 'Ministère de la Culture, POP (Palissy) : retable, scènes de la vie de la Vierge, PM29001203', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29001203' },
    { label: 'Ministère de la Culture, POP (Palissy) : deux autels et retables latéraux, PM29000238', url: 'https://pop.culture.gouv.fr/notice/palissy/PM29000238' },
    { label: 'Diocèse de Quimper et Léon : notice de la paroisse et des chapelles d\'Ergué-Gabéric (ERGUEGAB)', url: 'https://www.diocese-quimper.fr/wp-content/uploads/2021/01/ERGUEGAB.pdf' },
    { label: 'Infobretagne : Ergué-Gabéric, histoire et patrimoine (d\'après le chanoine Abgrall)', url: 'http://www.infobretagne.com/ergue-gaberic.htm' },
    { label: 'Bulletin de la Société archéologique du Finistère, 1891 : abbé Favé, « L\'ancien cantique de Kerdevot »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1891.html' },
    { label: 'Bulletin de la Société archéologique du Finistère, 1894 : « Le Retable de Kerdévot » et « Le Retable de Kerdévot (légende) »', url: 'https://societe-archeologique.du-finistere.org/bulletin/annee_1894.html' },
    { label: 'Bulletin de la Société archéologique du Finistère, 1894, texte intégral (PDF)', url: 'https://societe-archeologique.du-finistere.org/telechargement/telecharger_bulletin.php?fic=saf1894' },
    { label: 'Office de tourisme de Quimper Cornouaille : Ergué-Gabéric', url: 'https://www.quimper-tourisme.bzh/quimper-et-le-pays-glazik/ergue-gaberic/' },
    { label: 'Wikimedia Commons : catégorie Chapelle Notre-Dame de Kerdévot', url: 'https://commons.wikimedia.org/wiki/Category:Chapelle_Notre-Dame_de_Kerd%C3%A9vot' },
    { label: 'Wikipédia : Chapelle Notre-Dame de Kerdévot', url: 'https://fr.wikipedia.org/wiki/Chapelle_Notre-Dame_de_Kerd%C3%A9vot' },
  ],
  pois: [],
};
