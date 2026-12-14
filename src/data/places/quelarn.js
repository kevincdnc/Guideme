// Fiche : Ensemble mégalithique (nécropole) de Quélarn, Plobannalec-Lesconil
// Sources lues le 4 décembre 2026 : notices Mérimée (POP) des monuments mégalithiques près de Tronval et du menhir de
// Quélarn, inventaire des mégalithes de la Société archéologique du Finistère, infobretagne (Plobannalec, d'après
// H. Pérennès), Musée du patrimoine de France, The Megalithic Portal, et Wikipédia (Ensemble mégalithique de Quélarn,
// bibliographie : A. et P. du Châtellier, P.-R. Giot) comme base de départ.
// Veille du 5 décembre 2026 : sources en breton traduites (Office public de la langue bretonne, études toponymiques).
import { C } from './media.js';

export default {
  id: 'quelarn',
  available: true,
  icon: 'fire',
  tags: ['prehistoire'],
  title: 'Quélarn, la garenne des Korrigans',
  shortTitle: 'Nécropole de Quélarn',
  commune: 'Plobannalec-Lesconil · Pays bigouden',
  coords: [-4.2515, 47.814],
  category: 'Site préhistorique · Cairn néolithique',
  protections: [
    { type: 'mh-classe', detail: '1920-1921' },
  ],
  teaser:
    "Dans la campagne de Plobannalec, une longue ligne de pierres dressées cache les restes d'un cairn néolithique de 55 mètres, avec six tombes collectives alignées côte à côte. Les gens du pays l'appelaient la Garenne des Korrigans. Suis la petite route de Quélarn, et glisse-toi dans le monde des lutins.",
  hero: {
    src: `${C}/thumb/5/5a/Dolmen_de_Qu%C3%A9larn_loin.jpg/1280px-Dolmen_de_Qu%C3%A9larn_loin.jpg`,
    alt: 'Les vestiges du cairn de Quélarn vus du sud, avec la chambre couverte d\'une dalle',
    credit: 'Lemra ou pas, CC BY-SA 4.0, Wikimedia Commons',
  },
  facts: [
    { value: '55 m', label: 'longueur du cairn, pour environ 10 m de large', short: 'cairn' },
    { value: '6', label: 'chambres funéraires compartimentées, ouvertes plein sud', short: 'chambres' },
    { value: '1 500 m³', kicker: 'Pillage', label: 'de pierres, au plus, emportés par les carriers du Moyen Âge', short: 'pierres pillées' },
  ],
  funFact: {
    title: 'Vingt-sept chambres à ciel ouvert',
    text: "En 1887, Paul du Châtellier croit compter sur le site un « dolmen à galerie » et « vingt-sept chambres à ciel ouvert ». C'est ce qui lui fait parler de « nécropole ». Un siècle plus tard, les fouilles montreront qu'il s'agissait en réalité d'un seul grand cairn.",
  },
  sections: [
    {
      id: 'essentiel',
      nav: "L'essentiel",
      title: "L'essentiel",
      paragraphs: [
        "À l'ouest de Plobannalec-Lesconil, au lieu-dit Quélarn, se trouvent les vestiges d'un grand cairn du Néolithique, souvent appelé nécropole de Quélarn ou ensemble mégalithique de Quélarn. C'était un long tertre de pierres, d'environ 55 m sur 10 m, orienté est-ouest, qui abritait six chambres funéraires collectives, chacune desservie par un couloir ouvrant plein sud.",
        "Le monument a beaucoup souffert : au Moyen Âge, il a servi de carrière, et l'on estime que 1 000 à 1 500 m³ de pierres ont été emportés. Il n'en reste aujourd'hui que les dalles dressées des chambres et des couloirs. Une seule chambre a gardé une dalle de couverture, d'où le « dolmen » que l'on remarque en arrivant. Un petit menhir se dresse à une cinquantaine de mètres de l'extrémité ouest.",
        "Les monuments mégalithiques près de Tronval sont classés monuments historiques par arrêtés du 10 juin 1920 et du 26 août 1921. Le site appartient au département du Finistère, qui l'a acquis en 1987, et se visite librement.",
      ],
    },
    {
      id: 'cairn',
      nav: 'Le cairn',
      title: 'Un cairn bâti en plusieurs fois',
      paragraphs: [
        "Les six chambres sont nommées de A à F, d'est en ouest. Chacune est divisée en compartiments par des dalles plantées autour d'un passage central. La chambre E est la plus impressionnante : environ 8 m sur 8 m, avec six compartiments et un passage central pavé. La chambre F, à l'ouest, n'est qu'une petite tombe ajoutée plus tard contre le cairn.",
        "Le monument n'a pas été conçu d'un seul coup. Selon Pierre-Roland Giot, la chambre C a été construite en premier, entourée de son propre mur de parement ; la chambre B lui a été accolée à l'est, puis d'autres chambres sont venues s'aligner. Un grand mur de façade, commun à toutes, a été élevé ensuite pour unifier l'ensemble. Toutes les pierres sont un granite local à gros grain.",
        "Le mobilier découvert est assez pauvre : des tessons de céramique fine du Néolithique moyen et de poterie plus grossière du Néolithique final, dans le couloir de la chambre E. Sous le monument, des pollens montrent que le lieu était entouré de prairies pâturées avant la construction du cairn.",
      ],
    },
    {
      id: 'fouilles',
      nav: 'Les fouilles',
      title: 'Des du Châtellier à Pierre-Roland Giot',
      paragraphs: [
        "Le site est signalé dès 1850 par Armand du Châtellier, qui en publie un plan sommaire dans le Bulletin archéologique de l'Association bretonne. Son fils, Paul du Châtellier, grand collectionneur d'antiquités bretonnes, le fouille en 1887 sans en publier les résultats. Il le nomme Goarem-ar-Chorriquet ou « Tronval ouest », pour le distinguer du dolmen de Tronval voisin.",
        "De 1979 à 1983, l'archéologue Pierre-Roland Giot, avec Arthur ApSimon de l'université de Southampton, mène cinq campagnes de fouilles et publie ses résultats dans les chroniques du Bulletin de la Société archéologique du Finistère. Les fouilles révèlent le plan du cairn et sa construction en plusieurs phases, et permettent de dater sa construction du Néolithique moyen.",
        "Pierre-Roland Giot estimait pourtant que le site n'avait été que très partiellement fouillé : il aurait fallu au moins doubler la durée des fouilles pour l'explorer entièrement.",
      ],
    },
    {
      id: 'environs',
      nav: 'Les environs',
      fold: true,
      title: 'Un pays de mégalithes',
      paragraphs: [
        "Plobannalec-Lesconil est riche en mégalithes. À environ 300 m de Quélarn se trouvent le dolmen de Tronval et, sur la commune voisine de Treffiagat, le menhir de Quélarn, lui aussi classé monument historique depuis le 6 mars 1923.",
        "Plus au sud, vers Lesconil, on peut voir le dolmen de Menez-Goarem-ar-Feunten, classé en 1921, et le menhir Men Rouz, aujourd'hui encastré dans le mur de la digue de l'anse de Steir-Nibilic. C'est également près de Tronval que fut mise au jour la stèle sculptée de Kervadol, aujourd'hui exposée au Musée départemental breton de Quimper.",
      ],
    },
    {
      id: 'insolite',
      nav: 'Insolite',
      title: 'Anecdotes insolites',
      anecdotes: [
        { title: 'La Garenne des Korrigans', text: "On appelait l'endroit Goarem ar C'Horriged, la « Garenne des Korrigans ». Selon la tradition, les lutins y vivaient. La légende vient peut-être de ce qu'il fallait ramper pour entrer dans les étroits couloirs : un passage taillé pour des korrigans.", note: 5, theme: 'langue' },
        { title: 'Le lieu des renards', text: "En 1851, Armand du Châtellier proposait de voir dans le nom de Quélarn le breton ker-leern, « le lieu des renards ». Une étymologie à prendre avec prudence.", note: 2, theme: 'langue' },
        { title: 'Un cairn devenu carrière', text: "Au Moyen Âge, les paysans ont exploité le cairn comme une carrière, emportant jusqu'à 1 500 m³ de pierres.", note: 5, theme: 'patrimoine' },
        { title: 'Un dolmen qui n\'en est pas un', text: "Au XIXe siècle, on voyait à Quélarn un « dolmen ». En réalité, c'est le couloir de la chambre B, le seul qui ait gardé sa dalle de couverture. Les autres chambres étaient-elles couvertes de grandes dalles ou de voûtes en encorbellement ? Les fouilles n'ont pas permis de le dire.", note: 7, theme: 'patrimoine' },
        { title: 'Des feux de 7 000 ans', text: "Des charbons de bois trouvés avec les pierres de calage d'une fosse ont été datés d'environ 7 000 ans avant le présent, une époque antérieure à la construction du cairn : des chasseurs-cueilleurs du Mésolithique fréquentaient peut-être déjà le lieu.", note: 6, theme: 'patrimoine' },
        { title: 'Une porte de granite ?', text: "À l'entrée du couloir de la chambre B, les fouilleurs ont trouvé une fosse garnie de plaquettes de granite posées de chant et à plat. Elle pourrait être le reste d'un dispositif de fermeture du couloir, mais sa fonction reste mystérieuse.", note: 3, theme: 'patrimoine' },
        { title: 'Un tumulus disparu', text: "Paul du Châtellier signalait, au nord des « 27 chambres de Tronwal », un grand tumulus de 32 mètres de diamètre. Dans les années 1930, il n'en restait déjà plus rien.", note: 3, theme: 'patrimoine' },
        { title: 'Des visiteurs gallo-romains et médiévaux', text: "Devant le cairn, les archéologues ont ramassé des tessons de poterie gallo-romaine et médiévale : le vieux monument a été fréquenté bien après la préhistoire.", note: 4, theme: 'patrimoine' },
        { title: 'Un menhir sculpté de sept figures', text: "En juillet 1898, Paul du Châtellier fait déterrer, dans un champ au sud des monuments de Tronwal, un menhir en forme de cône tronqué, haut de 3 mètres. Sept figures d'environ 1,30 m y sont sculptées, réparties en quatre tableaux séparés par des bandes en dents de scie. Selon le recteur Henri Pérennès, la pierre se dressait en 1938 au manoir de Kernuz, en Plomeur.", note: 7, theme: 'patrimoine', une: true },
        { title: 'Des menhirs disparus', text: "Paul du Châtellier signalait à Plobannalec des menhirs à Kervintic (3,90 m), à Kerlay, au village de Tronwal (2 m) et sur les terres de Tronwal (3,50 m). En 1938, le recteur Pérennès note que ceux de Kervintic et des terres de Tronwal ont disparu. Il ajoute qu'à l'ouest de Tronwal, des cinq chambres décrites jadis, on n'en voit plus que deux.", note: 4, theme: 'patrimoine' },
        { title: "Kelern, un nom qui garde son mystère", text: "L'Office public de la langue bretonne écrit le nom Kelern (Querlorn en 1738, Quelarne en 1739) et le juge difficile à expliquer. La forme de 1738 fait pencher pour kêr, « village », suivi peut-être de lern, « renards », ce qui rejoindrait l'idée d'Armand du Châtellier. Autre piste : kael, qui veut parfois dire « haie ». L'idée d'y voir kelorn, « seau », l'étonne un peu.", note: 6, theme: 'langue', une: true },
        { title: "La commune aux mégalithes", text: "Selon Paul du Châtellier, Plobannalec-Lesconil était, de toutes les communes de l'arrondissement de Quimper, celle qui comptait le plus de monuments mégalithiques. Les villages de Quélarn, du Moustoir, de Kerviniou, de Kerfeuns et de Kervadel avaient à eux seuls « pas loin de vingt à trente dolmens ou menhirs ». À Lesconil, une vaste nécropole couvrait dix à douze hectares.", note: 4, theme: 'patrimoine' },
      ],
    },
  ],
  timeline: [
    { year: 'Néolithique moyen', text: 'Construction du cairn et de ses chambres compartimentées, en plusieurs phases.' },
    { year: 'Moyen Âge', text: 'Le cairn sert de carrière : 1 000 à 1 500 m³ de pierres sont emportés.' },
    { year: '1850', text: 'Armand du Châtellier signale le site et en publie un plan sommaire.' },
    { year: '1887', text: 'Paul du Châtellier fouille le site et y compte « vingt-sept chambres à ciel ouvert ».' },
    { year: '1920', text: 'Classement des monuments mégalithiques près de Tronval, le 10 juin (complété le 26 août 1921).' },
    { year: '1979-1983', text: 'Cinq campagnes de fouilles de Pierre-Roland Giot et Arthur ApSimon.' },
    { year: '1987', text: 'Le département du Finistère acquiert le site.' },
  ],
  photos: [
    {
      src: `${C}/thumb/6/62/Dolmen_de_Qu%C3%A9larn_1.jpg/1280px-Dolmen_de_Qu%C3%A9larn_1.jpg`,
      caption: 'La chambre B, la seule dont le couloir a gardé sa dalle de couverture.',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Dolmen_de_Qu%C3%A9larn_1.jpg',
    },
    {
      src: `${C}/thumb/a/a0/Qu%C3%A9larn%2C_vue_g%C3%A9n%C3%A9rale_01.jpg/1280px-Qu%C3%A9larn%2C_vue_g%C3%A9n%C3%A9rale_01.jpg`,
      caption: 'Vue générale des vestiges du cairn.',
      credit: 'Lemra ou pas, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Qu%C3%A9larn,_vue_g%C3%A9n%C3%A9rale_01.jpg',
    },
    {
      src: `${C}/thumb/2/25/Qu%C3%A9larn%2C_Dolmens%2C_vestiges_02.JPG/1280px-Qu%C3%A9larn%2C_Dolmens%2C_vestiges_02.JPG`,
      caption: 'Les dalles dressées de la chambre A.',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Qu%C3%A9larn,_Dolmens,_vestiges_02.JPG',
    },
    {
      src: `${C}/thumb/8/89/Dolmen_de_Qu%C3%A9larn_vu_du_Nord.jpg/1280px-Dolmen_de_Qu%C3%A9larn_vu_du_Nord.jpg`,
      caption: 'Le cairn vu du nord.',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Dolmen_de_Qu%C3%A9larn_vu_du_Nord.jpg',
    },
    {
      src: `${C}/thumb/b/be/Menhir_et_dolmen_de_Qu%C3%A9larn.jpg/1280px-Menhir_et_dolmen_de_Qu%C3%A9larn.jpg`,
      caption: 'Le petit menhir et les vestiges du cairn.',
      credit: 'Lemra ou pas, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Menhir_et_dolmen_de_Qu%C3%A9larn.jpg',
    },
    {
      src: `${C}/thumb/6/62/012_N%C3%A9cropole_de_Qu%C3%A9larn.jpg/1280px-012_N%C3%A9cropole_de_Qu%C3%A9larn.jpg`,
      caption: 'Le petit menhir, près de l\'extrémité ouest du cairn.',
      credit: 'Moreau.henri, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:012_N%C3%A9cropole_de_Qu%C3%A9larn.jpg',
    },
    {
      src: `${C}/thumb/f/fc/Plobannalec-lesconil_dlm-tronval_02.jpg/1280px-Plobannalec-lesconil_dlm-tronval_02.jpg`,
      caption: 'Le dolmen voisin de Tronval.',
      credit: 'Liberliger, CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Plobannalec-lesconil_dlm-tronval_02.jpg',
    },
    {
      src: `${C}/thumb/6/62/Menhir_de_Qu%C3%A9larn_01.jpg/1280px-Menhir_de_Qu%C3%A9larn_01.jpg`,
      caption: 'Le menhir de Quélarn, classé, sur la commune de Treffiagat.',
      credit: 'Lemra ou pas, CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Menhir_de_Qu%C3%A9larn_01.jpg',
    },
  ],
  practical: [
    { icon: 'car', title: 'Accès', text: 'À environ 2 km à l\'ouest du bourg de Plobannalec, par la route de Quélarn. Le site est fléché, avec un petit parking.' },
    { icon: 'hike', title: 'Aux alentours', text: 'Le dolmen de Tronval et le menhir de Quélarn, tous deux classés, se trouvent à quelques centaines de mètres.' },
    { icon: 'clock', title: 'Visite', text: 'Site en plein air, en accès libre toute l\'année.' },
    { icon: 'warn', title: 'Respect du site', text: 'Ne grimpe pas sur les dalles et ne déplace aucune pierre : le monument est classé et fragile.' },
  ],
  legends: [
    {
      kind: 'Légende',
      title: 'Les lutins de la garenne',
      paragraphs: [
        "Dans le pays, le site de Quélarn était connu comme la Garenne des Korrigans, Goarem ar C'Horriged en breton. On disait que les petits lutins de la lande y avaient leur demeure, entre les grandes pierres.",
      ],
      truth: "Les korrigans sont souvent associés aux mégalithes en Bretagne. Ici, l'explication avancée est que l'on ne pouvait entrer dans les couloirs du cairn qu'en rampant : des passages à la taille des lutins.",
      teller: 'Tradition rapportée par Georges Guénin (1936)',
      source: {
        label: 'G. Guénin, Le Folklore préhistorique de la Bretagne (1936), cité par Wikipédia',
        url: 'https://fr.wikipedia.org/wiki/Ensemble_m%C3%A9galithique_de_Qu%C3%A9larn',
      },
    },
    {
      kind: "Tradition",
      title: "La roche des sorcières",
      paragraphs: [
        "Au large de Lesconil, un îlot de marée s'appelle Men ar Groaz, « la pierre de la croix ». On raconte qu'une croix de mission y avait été plantée lors d'une mission prêchée par le père Julien Maunoir, au XVIIe siècle.",
        "Avec le temps, le nom serait devenu Men ar gwaz, « la roche aux fées », ou Maen ar Gwrac'hed, « la roche des sorcières ». À la nuit tombée, des femmes venaient y faire des incantations païennes pour avoir des enfants, encouragées, dit-on, par la proximité des mégalithes de Menez Goarem ar Feunteun.",
      ],
      truth: "C'est une tradition locale rapportée par Wikipédia, sans date précise. La croix de mission a disparu.",
      teller: "Tradition de Plobannalec-Lesconil",
      source: { label: "Wikipédia : Plobannalec-Lesconil, section Légendes et coutumes", url: "https://fr.wikipedia.org/wiki/Plobannalec-Lesconil" },
    },
  ],
  sources: [
    { label: 'POP (Mérimée) : monuments mégalithiques près de Tronval, classés en 1920 et 1921', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090173' },
    { label: 'POP (Mérimée) : menhir de Quélarn (Treffiagat), classé en 1923', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090458' },
    { label: 'POP (Mérimée) : dolmen de Menez-Goarem-ar-Feunten (Lesconil)', url: 'https://pop.culture.gouv.fr/notice/merimee/PA00090169' },
    { label: 'Société archéologique du Finistère : inventaire des mégalithes de Plobannalec-Lesconil', url: 'https://societe-archeologique.du-finistere.org/megalithe/plobannalec.html' },
    { label: 'Infobretagne : Plobannalec (d\'après H. Pérennès ; inventaire de P. du Châtellier)', url: 'https://www.infobretagne.com/plobannalec.htm' },
    { label: 'Musée du patrimoine de France : monuments mégalithiques près de Tronval', url: 'https://museedupatrimoine.fr/megalithic-monuments-near-tronval-finistere/41573.html?lang=en' },
    { label: 'The Megalithic Portal : Quélarn', url: 'https://www.megalithic.co.uk/article.php?sid=8949' },
    { label: 'Wikipédia : Ensemble mégalithique de Quélarn (bibliographie : A. du Châtellier 1851, P. du Châtellier 1907, chroniques de P.-R. Giot au BSAF 1979-1983)', url: 'https://fr.wikipedia.org/wiki/Ensemble_m%C3%A9galithique_de_Qu%C3%A9larn' },
    { label: "Office public de la langue bretonne : Les noms de lieux de Plobannalec-Lesconil (PDF)", url: "https://www.fr.brezhoneg.bzh/include/viewFile.php?idtf=3424&path=55%2F3424_541_Anviou-lec-h-Pornaleg-Leskonil.pdf" },
  ],
  pois: [],
};
