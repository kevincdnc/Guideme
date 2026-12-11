// Réserve de contenus : idées vérifiées et rédigées, pas encore sur les fiches.
// Visible seulement dans le Studio (/admin, onglet Fiches) : chaque idée peut y être ajoutée à la fiche
// (puis publiée avec le bouton « Publier ») ou écartée. Une idée déjà présente sur la fiche s'affiche « en ligne ».
// Types : legend (item = légende complète), anecdote (item = { title, text }, va dans la partie Anecdotes),
// truth (texte qui remplace « ce qu'on en sait » de la légende `legend`), source (ajoutée aux sources),
// note (point à vérifier à la main, sans bouton).
// `sources` : ajoutées aux sources de la fiche avec l'idée. `origin` : rapport de recherche d'où vient l'idée.
// `info` : id de l'info extraite d'un document (Studio › Enrichissement) dont l'idée est tirée.
export default [
  {
    id: "audierne-gamelle-truth",
    place: "audierne",
    type: "truth",
    legend: "Les corbeaux de la Gamelle",
    title: "Ce qu'on en sait : la croyance attestée dès 1794",
    text: "La croyance est attestée plus d'un siècle avant Pilven : vers 1794, Jacques Cambry écrit qu'on voit « presque toujours sur un rocher, éloigné du rivage, sous la forme de deux corbeaux, les âmes du roi Gralon et de Dahut sa fille ». Les habitants lui disent aussi que la Gamelle est un débris d'une ville fameuse qui s'étendait de Penmarc'h jusqu'au Raz. Pour Cambry, la Gamelle n'est certainement pas l'œuvre de mains humaines.",
    sources: [
      {
        label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 2, p. 264",
        url: "https://archive.org/details/voyagedanslefini02camb/page/264/mode/1up"
      }
    ],
    origin: "design/recherche/legendes/verif-cap-bigouden.md"
  },
  {
    id: "torche-naufrageurs-truth",
    place: "pointe-de-la-torche",
    type: "truth",
    legend: "Les naufrageurs aux vaches à lanternes",
    title: "Ce qu'on en sait : un motif bien plus ancien que 1892",
    text: "Ce récit, publié en 1892 sous le pseudonyme de « Paracelse », relève de la littérature à sensation de l'époque. Le motif est bien plus ancien : vers 1794, Jacques Cambry l'attribue déjà aux riverains de la baie d'Audierne, mais « dans les tems reculés », et remarque qu'« on prête cette ruse aux habitans du Pont-Euxin ». En 1836, Émile Souvestre le reprend avec un taureau, pour la côte de Cornouaille d'« avant la révolution ». Aucun document ne prouve que ces naufrageurs aient existé, et l'explication du nom de Pors Carn est fantaisiste.",
    sources: [
      {
        label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 2, p. 263-264",
        url: "https://archive.org/details/voyagedanslefini02camb/page/263/mode/1up"
      },
      {
        label: "Émile Souvestre, Les Derniers Bretons, t. 1, Paris, Charpentier, 1836, p. 121 (Wikisource)",
        url: "https://fr.wikisource.org/wiki/Les_Derniers_Bretons/Tome_1/Texte_entier"
      }
    ],
    origin: "design/recherche/legendes/verif-cap-bigouden.md"
  },
  {
    id: "sein-secours-naufrages",
    place: "ile-de-sein",
    type: "anecdote",
    title: "« Tous volent au secours des naufragés »",
    item: {
      title: "« Tous volent au secours des naufragés »",
      text: "En 1794, le voyageur Jacques Cambry trouve les Îliens méfiants envers les étrangers qui voudraient s'installer chez eux, mais très hospitaliers. Au coup de canon d'alarme, de jour comme de nuit, tous courent au secours des naufragés. Le rescapé reçoit le meilleur lit de la maison, et ses effets ne sont pas volés : « on les respecte avec un sentiment de piété inconnue sur les côtes de la grande terre »."
    },
    sources: [
      {
        label: "Jacques Cambry, Voyage dans le Finistère, Paris, an VII (1799), t. 2, p. 255-256",
        url: "https://archive.org/details/voyagedanslefini02camb/page/255/mode/1up"
      }
    ],
    origin: "design/recherche/legendes/verif-cap-bigouden.md"
  },
  {
    id: "tevennec-source-lebraz",
    place: "phare-tevennec",
    type: "source",
    title: "Source : Le Braz, « L'Esprit du phare »",
    text: "Le récit du gardien de Tévennec vient de La Légende de la mort d'Anatole Le Braz (édition de 1923). La fiche le raconte déjà, mais sans citer ce texte.",
    sources: [
      {
        label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 225-231 (« L'Esprit du phare ») et p. 294-295 (archive.org)",
        url: "https://archive.org/details/lalgendedelamo02lebruoft/page/225"
      }
    ],
    origin: "design/recherche/legendes/verif-penn-phares.md"
  },
  {
    id: "tevennec-esprit-du-phare",
    place: "phare-tevennec",
    type: "legend",
    title: "L'Esprit du phare",
    item: {
      kind: "Légende",
      title: "L'Esprit du phare",
      paragraphs: [
        "Henri Porzmoguer, de l'île de Sein, est seul gardien sur le rocher. La nuit, il entend des pas au-dessus de sa chambre, un frôlement dans l'escalier, une voix qui l'appelle par son prénom. Il connaît les vieilles histoires : avant le phare, les morts de la mer s'agrippaient au rocher, et un marin naufragé y aurait crié à l'aide pendant quatre jours et quatre nuits avant de mourir, en laissant dans la pierre une tache couleur de sang. On disait que le phare avait enfermé son esprit.",
        "Un soir, un cousin venu de Plogoff lui tient compagnie. Au-dessus, l'esprit semble scier et raboter. Pour faire le brave, le gardien monte inviter l'inconnu à boire un verre. Il reçoit dans la poitrine un choc qui l'assomme et ne se réveille, roué de coups, qu'après minuit ; le cousin s'était caché sous le lit. Quinze jours plus tard, le gardien démissionne."
      ],
      quote: {
        text: "Du plus loin qu'on se souvienne, cette pierre à naufrages a été considérée comme un endroit hanté par les morts de la mer."
      },
      truth: "C'est le témoignage d'un gardien, publié par Anatole Le Braz dans l'édition de 1923 de La Légende de la mort, sans date. D'après l'histoire du phare, le premier gardien, Henri Porsmoguer, a démissionné dès août 1875, quelques mois après l'allumage. Les bruits du rocher ont reçu une explication à la fin des années 1980 : la mer s'engouffre dans une faille qui traverse l'îlot.",
      teller: "Conté par Henri Porzmoguer, dit « Tonton Ri », île de Sein, recueilli par Anatole Le Braz",
      source: {
        label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 225-231 (archive.org)",
        url: "https://archive.org/details/lalgendedelamo02lebruoft/page/225"
      }
    },
    origin: "design/recherche/legendes/verif-penn-phares.md",
    note: "La fiche raconte déjà cette histoire dans « Le rocher de l'Ankou » et « 35 ans de gardiennage » : vérifier que la légende ne fait pas doublon."
  },
  {
    id: "tevennec-conjures",
    place: "phare-tevennec",
    type: "legend",
    title: "Les conjurés de Tévennec",
    item: {
      kind: "Croyance",
      title: "Les conjurés de Tévennec",
      paragraphs: [
        "Au Cap Sizun, on disait qu'autrefois on emmenait au Tévennec tous les « conjurés » de la région, ces morts malfaisants qu'un prêtre avait chassés par ses prières. Une barque spéciale servait à les transporter. Les nuits de tempête, ce seraient leurs plaintes que l'on entend au loin sur la mer.",
        "Même après la construction du phare, ils n'auraient pas quitté le rocher. Une nuit, un gardien qui n'était pas de service descend pêcher à la ligne au bord de l'eau. Une main invisible le bouscule, et une voix en colère lui lance en breton : « Kerz deuz va flas ! », « Retire-toi de ma place ! »"
      ],
      quote: {
        text: "Dans le Cap-Sizun, il est de tradition constante qu'autrefois on conduisait au récif de Tévennec (Garrek Tovinok), dans le Raz de Sein, tous les conjurés de la région."
      },
      truth: "Croyance recueillie par Anatole Le Braz à Plogoff, publiée dès l'édition de 1902 de La Légende de la mort. Les « conjurés » sont, dans la tradition bretonne, des âmes en peine qu'un prêtre exorcisait en les envoyant dans un lieu désert. Rien ne permet de dater le récit du gardien.",
      teller: "Conté par Gaïd Alain, Plogoff, recueilli par Anatole Le Braz",
      source: {
        label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 294-295 (archive.org)",
        url: "https://archive.org/details/lalgendedelamo02lebruoft/page/294"
      }
    },
    origin: "design/recherche/legendes/verif-penn-phares.md",
    note: "Breton à relire sur le fac-similé : l'OCR donne « Kerz deuz va fias », lu « flas » (« place »)."
  },
  {
    id: "tevennec-1891",
    place: "phare-tevennec",
    type: "note",
    title: "À vérifier : « rapporté en 1891 »",
    text: "Le Braz ne donne aucune date et le récit n'entre dans son livre qu'en 1923. Garder 1891 seulement si une autre source le confirme, sinon écrire « recueilli par Anatole Le Braz ». L'expression « nuit d'horreur » n'est pas chez Le Braz ; « L'Esprit de Tévennec » y est bien (p. 231).",
    origin: "design/recherche/legendes/verif-penn-phares.md"
  },
  {
    "id": "biet-dz-greve-1905",
    "place": "douarnenez",
    "info": "biet-i035",
    "type": "anecdote",
    "title": "Vingt ans avant 1924, une première victoire",
    "item": {
      "title": "Vingt ans avant 1924, une première victoire",
      "text": "En février 1905, les sardinières de Douarnenez sont payées au mille de sardines mises en boîte, pour des journées qui peuvent monter jusqu'à 18 heures. Elles réclament d'être payées à l'heure, et 400 femmes du syndicat des sardinières, mené par Angelina Gonidec, les rejoignent. Malgré les licenciements, la grève gagne les autres ports de la côte : les ouvrières obtiennent le paiement à l'heure."
    },
    "sources": [
      {
        "label": "Ville de Douarnenez, dossier de presse « Pemp real a vo ! Centenaire de la grève des sardinières » (2024), p. 2",
        "url": "https://www.douarnenez.bzh/wp-content/uploads/2024/11/DP-centenaire-de-la-greve_20241108-2.pdf"
      }
    ],
    "origin": "Livre « Le Finistère d'antan » (Biet, 2020), p. 15 · recoupé"
  },
  {
    "id": "biet-ste-marine-bac-date",
    "place": "sainte-marine",
    "info": "biet-i209",
    "type": "note",
    "title": "À vérifier : premier bac en 1817 ou en 1808 ?",
    "text": "La fiche dit « premier vrai bac en 1817 ». La fiche de visite de l'office de tourisme (Destination Pays bigouden, plan de Combrit Sainte-Marine, 2024, point 2) dit « Le premier bac entre Bénodet et Sainte-Marine est apparu en 1808 ». À trancher avec une source d'archives. Le livre ajoute une rampe améliorée en 1889 et la régie confiée aux Ponts et Chaussées en 1891 : aucune deuxième source trouvée.",
    "origin": "Livre « Le Finistère d'antan » (Biet, 2020), p. 61"
  },
  {
    "id": "biet-raz-davier",
    "place": "pointe-du-raz",
    "info": "biet-i056",
    "type": "note",
    "title": "À vérifier : les daviers à goémon",
    "text": "Le livre décrit le « davier », grue à goémon sur socle de pierre en haut des falaises (pointes du Raz et du Van). Piste sérieuse : le dossier de l'Inventaire « Les daviers à goémon en Bretagne » (IA29005126, relecture.patrimoine.bzh), qui parlerait de pierres dressées encore très nombreuses dans le Cap Sizun. Le site était indisponible : à relire avant de rédiger une anecdote.",
    "origin": "Livre « Le Finistère d'antan » (Biet, 2020), p. 21"
  },
  {
    "id": "biet-pla-soule",
    "place": "chateau-pont-l-abbe",
    "info": "biet-i387",
    "type": "note",
    "title": "À vérifier : la soule mortelle de 1888",
    "text": "Le livre écrit que la soule fit des morts « à Pont-l'Abbé en 1888 ». Aucune deuxième source pour cette date. Un dossier du Festival de Cornouaille (Camille Plouzennec, 2024) dirait que la soule y fut interdite après la noyade de plus de 40 hommes, sans date : à lire avant de rédiger.",
    "origin": "Livre « Le Finistère d'antan » (Biet, 2020), p. 108"
  }
];
