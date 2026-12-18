// Légendes communes à plusieurs fiches : écrites une seule fois ici, affichées sur chaque fiche de `places`.
// Dans une fiche, `{ shared: '<id>' }` dans `legends` place la légende à cet endroit ; sinon elle s'ajoute à la fin.
// Sur la fiche, une ligne « Cette légende se raconte aussi à : … » renvoie vers les autres fiches.
// À modifier ici uniquement (le Studio les affiche sans pouvoir les modifier).
export const SHARED_LEGENDS = {
  "ville-d-ys": {
    "shared": "ville-d-ys",
    "kind": "Légende",
    "title": "La ville d'Ys, engloutie par la mer",
    "paragraphs": [
      "On raconte qu'il y a bien longtemps, là où s'étend aujourd'hui la mer, se dressait Ys, Kêr-Is en breton (« la ville d'Is »), la cité du roi Gradlon. Plus basse que les flots, elle était protégée par une digue fermée d'écluses.",
      "Après une nuit de fête, dit-on, Dahut, la fille du roi, ouvrit les écluses, et la mer entra dans la ville. Gradlon n'eut que le temps de sauter à cheval, sa fille en croupe. Mais les vagues suivaient le cheval. Dans la version que Jacques Cambry recueille en 1794, saint Guénolé crie alors au roi de secouer « le diable qui te suit en croupe ». Gradlon repousse sa fille dans les flots, et la mer s'arrête.",
      "Dahut ne disparut pas tout à fait. Dans une complainte bretonne traduite par Lucien Boulain en 1893, elle devient Mari-Morgan, une sirène, moitié femme et moitié poisson, qui chante les nuits de lune sur les ruines de la ville. Près de la baie de Douarnenez, on disait en 1870 que c'est elle qui soulève les tempêtes.",
      "Mais où était Ys ? Chaque rivage la réclame. Au fond de la baie de Douarnenez, où Dahut se serait noyée à Poul-Dahut, devenu Pouldavid. Dans la baie des Trépassés, pour les gens de Cléden et de Plogoff : ses écluses s'ouvraient aux roches du Gorlé, qui prolongent la pointe du Raz vers l'île de Sein, et un chemin pavé bordé d'arbres menait à Laoual. « Sur la pointe du Raz, du côté qui regarde la baie de Douarnenez », écrit Fréminville en 1835. À Penmarc'h aussi, dont les ruines passaient pour celles d'Ys, ou à la pointe de la Chèvre, où l'on montrait des ruines à Cambry."
    ],
    "truth": "La ville d'Ys n'a jamais été retrouvée. Au XVe siècle, le chroniqueur Pierre Le Baud la plaçait déjà en baie de Douarnenez et la disait engloutie en 444, selon le dictionnaire d'Ogée (1778) ; en 1835, Fréminville jugeait son emplacement « fort problématique ». Pour les archéologues René Sanquer et Patrick Galliou (1972), la légende doit son origine aux constructions romaines que l'on voyait au bord de la mer, comme les cuves de salaison des Plomarc'h : aucun vestige romain n'est englouti sous le niveau des basses mers. La mer a pourtant bien gagné sur la côte depuis la préhistoire : aux grandes marées, on trouvait des troncs d'arbres loin du rivage, rappelait l'abbé Peyron. Les lieux cités viennent de Cambry (1799), Fréminville (1835), René-François Le Men (1870, la sirène des tempêtes) et Hyacinthe Le Carguet (1920, les écluses du Gorlé et le chemin de Laoual).",
    "teller": "Légende de Cornouaille, rapportée par Jacques Cambry (1799), Fréminville (1835), Le Men (1870), Lucien Boulain (1893) et Hyacinthe Le Carguet (1920)",
    "source": {
      "label": "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2",
      "url": "https://archive.org/details/voyagedanslefini02camb"
    },
    "places": [
      "pointe-du-raz",
      "baie-des-trepasses",
      "pointe-du-van",
      "phare-vieille",
      "port-musee"
    ]
  },
  "barque-des-ames": {
    "shared": "barque-des-ames",
    "kind": "Légende",
    "title": "La barque des âmes",
    "paragraphs": [
      "Au IVe siècle, le poète latin Claudien évoque un lieu, au bout de la Gaule, face à l'Océan, où Ulysse aurait appelé le peuple des morts. On y entend, écrit-il, la plainte des ombres qui volent avec un léger sifflement, et les paysans y voient passer de pâles fantômes.",
      "Des auteurs byzantins racontent une autre histoire. Sur une côte de l'Occident, des pêcheurs sont réveillés la nuit par une puissance invisible. Ils trouvent sur le rivage une barque prête, qui s'enfonce sous le poids de passagers qu'on ne voit pas. Ils la mènent jusqu'à une île où des êtres invisibles comptent et interrogent les morts. Puis les pêcheurs rentrent chez eux.",
      "En 1794, Jacques Cambry place ces deux récits ici, entre la baie des Trépassés, l'« enfer de Plogoff » et l'île de Sein. Pour lui, c'est sur cet angle de terre que les anciens plaçaient les portes de l'enfer."
    ],
    "quote": {
      "text": "C'est là, dis-je, que l'imagination des anciens plaça les bouches de l'enfer."
    },
    "truth": "Ni Claudien (Contre Rufin, fin du IVe siècle) ni les auteurs byzantins ne nomment la baie. Le récit de la barque des âmes vient de l'historien Procope (VIe siècle), repris au XIIe siècle par Jean Tzétzès, que cite Cambry : il parle d'une côte située face à l'île de « Brittia ». C'est Cambry, grand amateur d'antiquités celtiques, qui le rattache au cap Sizun. C'est son interprétation, pas une tradition recueillie sur place.",
    "teller": "Rapporté par Jacques Cambry (enquête de 1794-1795, publiée en 1799), d'après Claudien et Tzétzès",
    "source": {
      "label": "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 243-245",
      "url": "https://archive.org/details/voyagedanslefini02camb/page/243/mode/1up"
    },
    "places": [
      "baie-des-trepasses",
      "pointe-du-raz",
      "ile-de-sein"
    ]
  },
  "glenan-a-pied": {
    "shared": "glenan-a-pied",
    "kind": "Tradition",
    "title": "Quand on allait aux Glénan à pied",
    "paragraphs": [
      "On raconte que les neuf îlots des Glénan formaient jadis une seule grande île, et que l'archipel tenait au continent. Autrefois, dit-on, on allait à pied de Beg-Meil à l'île aux Moutons, et la pointe de Trévignon touchait l'île Cigogne. Dès 1799, Jacques Cambry rapporte qu'« on allait jadis à pied sec » de Beg-Meil à l'île aux Moutons. Des marins lui affirment même avoir vu, à une demi-lieue à l'ouest de l'île aux Moutons, « un mur, une grande voûte faite de main d'homme à 26 pieds de profondeur sous l'eau », visible seulement par grand calme.",
      "Chaque printemps, une procession sortait de l'église de Loctudy pour gagner l'une des îles en suivant une allée de grands arbres."
    ],
    "truth": "Il y a un fond de vérité : au Néolithique, le niveau de la mer était plus bas, d'environ six mètres en cinq mille ans, et la zone de l'archipel n'était pas insulaire, comme le montrent ses tombes du IVe millénaire avant notre ère. Mais cette époque est bien antérieure à toute procession chrétienne : la procession et l'allée d'arbres relèvent de la légende.",
    "teller": "Traditions rapportées par le géographe Élisée Reclus (1885) et le folkloriste Paul Sébillot",
    "source": {
      "label": "Wikipédia : Archipel des Glénan (citations de Reclus et de Sébillot)",
      "url": "https://fr.wikipedia.org/wiki/Archipel_des_Gl%C3%A9nan"
    },
    "places": [
      "archipel-glenan",
      "phare-penfret"
    ]
  },
  "crierien": {
    "shared": "crierien",
    "kind": "Croyance",
    "title": "Les Crierien, les cris des naufragés",
    "paragraphs": [
      "À Sein, on ne fermait les portes qu'à l'approche de la tempête. Elle s'annonçait par des sifflements, par un murmure lointain que les anciens reconnaissaient aussitôt : « Fermons les portes ! Écoutez les Crierien, le tourbillon les suit. »",
      "Les Crierien, c'étaient les ombres des naufragés, leurs ossements restés sans sépulture. Ballottés par les éléments depuis leur mort, ils criaient leur désespoir et réclamaient une tombe."
    ],
    "quote": {
      "text": "Ces Crierien sont les ombres, les ossemens des naufragés qui demandent la sépulture, désespérés d'être, depuis leur mort, balotés par les élémens."
    },
    "truth": "Jacques Cambry note cette croyance lors de son enquête de 1794-1795. C'est le plus ancien témoignage écrit sur les croyances de l'île. On y retrouve une idée commune à toute la Basse-Bretagne : les noyés sans sépulture errent et se font entendre jusqu'à ce qu'on leur rende les devoirs funèbres.",
    "teller": "Rapporté par Jacques Cambry (enquête de 1794-1795, publiée en 1799)",
    "source": {
      "label": "Jacques Cambry, Voyage dans le Finistère, ou État de ce département en 1794 et 1795, Paris, an VII (1799), t. 2, p. 252-253",
      "url": "https://archive.org/details/voyagedanslefini02camb/page/253/mode/1up"
    },
    "places": [
      "ile-de-sein",
      "phare-sein"
    ]
  },
};

// Remplace les références par la légende commune et ajoute celles de la fiche qui n'y sont pas encore
export function withSharedLegends(p) {
  const mine = Object.values(SHARED_LEGENDS).filter((l) => l.places.includes(p.id));
  const list = p.legends || [];
  if (!mine.length && !list.some((l) => l.shared)) return p;
  const used = new Set();
  const legends = list.flatMap((l) => {
    if (!l.shared) return [l];
    const s = SHARED_LEGENDS[l.shared];
    if (!s || used.has(l.shared)) return [];
    used.add(l.shared);
    return [s];
  });
  mine.forEach((s) => { if (!used.has(s.shared)) legends.push(s); });
  return { ...p, legends };
}
