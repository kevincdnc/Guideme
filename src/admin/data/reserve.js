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
  },
  {
    "id": "ptp-jument-feu",
    "place": "phare-jument",
    "info": "ptp-i012",
    "type": "note",
    "title": "À vérifier : 12 ou 15 secondes ?",
    "text": "Le livre décrit un feu rouge à trois éclats groupés toutes les 15 secondes. La fiche et Wikipédia donnent toutes les 12 secondes (Fl(3) R 12s). Le livre donne aussi 48 m de hauteur, contre 47 m sur la fiche. Garder la fiche, sauf avis contraire du livre des feux du SHOM.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 8 et 10"
  },
  {
    "id": "ptp-jument-drummond",
    "place": "phare-jument",
    "info": "ptp-i014",
    "type": "note",
    "title": "À vérifier : le bilan du Drummond Castle",
    "text": "La fiche dit 258 morts. Le livre parle de 361 personnes à bord et de trois survivants. Wikipédia en anglais donne environ 245 personnes à bord (143 passagers, 102 membres d'équipage) et 242 morts. Les trois survivants sont sûrs ; le nombre de morts est à trancher avec une source d'archives. Le livre ajoute que le navire a coulé en quinze minutes.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 8",
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 8"
      },
      {
        "label": "Wikipedia (en) : SS Drummond Castle",
        "url": "https://en.wikipedia.org/wiki/SS_Drummond_Castle"
      }
    ]
  },
  {
    "id": "ptp-creach-hauteur",
    "place": "phare-creach",
    "info": "ptp-i066",
    "type": "note",
    "title": "À vérifier : 47 ou 55 mètres, 19 ou 20 décembre 1863 ?",
    "text": "Le livre donne une tour de 55 mètres, allumée le 20 décembre 1863. La fiche donne 47 m. Wikipédia donne 47 m dans son introduction, 54,85 m dans son infobox, et une mise en service le 19 décembre 1863. Le livre situe aussi le phare tantôt au nord-ouest (texte), tantôt au sud-ouest (légende p. 28) de l'île.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 26 et 28",
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 26 et 28"
      },
      {
        "label": "Wikipédia : Phare du Créac'h",
        "url": "https://fr.wikipedia.org/wiki/Phare_du_Cr%C3%A9ac%27h"
      }
    ]
  },
  {
    "id": "ptp-kereon-marges",
    "place": "phare-kereon",
    "info": "ptp-i082",
    "type": "note",
    "title": "À vérifier : « les marges de sécurité les plus hautes du monde »",
    "text": "Le livre affirme que les marges de sécurité de Kéréon restent les plus élevées jamais atteintes pour un phare en mer dans le monde. Aucune deuxième source : ne pas en faire un record. Le livre donne aussi 47,25 m de hauteur (fiche : 48 m) et l'heure du départ des gardiens, le 29 janvier 2004 à 13 h 15.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 34 et 36"
  },
  {
    "id": "ptp-four-dates",
    "place": "phare-four",
    "info": "ptp-i096",
    "type": "note",
    "title": "À vérifier : les dates du Four",
    "text": "Le livre ne concorde ni avec la fiche ni avec lui-même. Mise en service : « avril 1874 » (légende p. 40), contre la nuit du 14 au 15 mars 1874 sur la fiche et Wikipédia. Automatisation : 26 septembre 1993 (légende p. 42) ou 7 octobre 1993 (texte p. 43), contre le 6 octobre 1993 sur la fiche. Début du chantier : premiers accostages en juillet 1868 selon le livre, avril 1869 sur la fiche. Le livre date aussi du 27 avril 1873 la noyade de Jézéquel, Leborgne et Le Brélivet.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 40, 42 et 43",
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 40, 42 et 43"
      },
      {
        "label": "Wikipédia : Phare du Four",
        "url": "https://fr.wikipedia.org/wiki/Phare_du_Four"
      }
    ]
  },
  {
    "id": "ptp-four-ouessantine",
    "place": "phare-four",
    "info": "ptp-i112",
    "type": "note",
    "title": "À vérifier : le drame de l'Ouessantine (1978)",
    "text": "La fiche dit que la vedette chavire en noyant Martin Perreaux et Jean-Yves Kernoas. Le livre dit que la vedette est balayée par la mer : le patron Auguste Tual et le matelot Jean Carval regagnent le bord, Jean-Yves « Kernoa » disparaît, et Martin Perreaux meurt quelques heures plus tard à l'hôpital des Armées de Brest. Vérifier l'orthographe du nom (Kernoa ou Kernoas) et nuancer « noyant ».",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 43",
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 43"
      },
      {
        "label": "Wikipédia : Phare du Four",
        "url": "https://fr.wikipedia.org/wiki/Phare_du_Four"
      }
    ]
  },
  {
    "id": "ptp-saint-mathieu-couleurs",
    "place": "phare-saint-mathieu",
    "info": "ptp-i124",
    "type": "note",
    "title": "À vérifier : les couleurs de 1963 et l'ingénieur Lamblardie",
    "text": "Le livre dit qu'en juin 1963 la tour est peinte « par bandes rouges et blanches ». La fiche et Wikipédia décrivent une tour blanche marquée « SAINT-MATHIEU » en rouge, avec une bande rouge au sommet : garder la fiche. Le livre attribue aussi la tour à l'ingénieur Lamblardie (sans prénom), et date de février 1821 un feu à huit réflecteurs tournants de Bordier-Marcet (Wikipédia : 1820, réflecteurs Lenoir). À vérifier avant usage.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 48",
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 48"
      },
      {
        "label": "Wikipédia : Phare de Saint-Mathieu",
        "url": "https://fr.wikipedia.org/wiki/Phare_de_Saint-Mathieu"
      }
    ]
  },
  {
    "id": "ptp-ar-men-31-aout",
    "place": "phare-ar-men",
    "info": "ptp-i334",
    "type": "note",
    "title": "À vérifier : feu allumé le 30 ou le 31 août 1881 ?",
    "text": "La fiche dit « mise en service le 30 août 1881 » (carte d'identité, chiffres clés et frise). Le livre écrit que le feu, un feu fixe blanc, est allumé le 31 août 1881. À trancher avec l'avis aux navigateurs ou les Archives du Finistère.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 64"
  },
  {
    "id": "ptp-ar-men-armorique",
    "place": "phare-ar-men",
    "info": "ptp-i330",
    "type": "note",
    "title": "À vérifier : l'Armorique part de Brest ou de Sein ?",
    "text": "La frise de la fiche dit que, le 16 mai 1867, l'Armorique « quitte Brest ». Le livre écrit que le canot de l'administration quitte le port de Sein pour rejoindre la roche. Le livre nomme aussi le responsable du chantier : le conducteur Lacroix.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 64"
  },
  {
    "id": "ptp-ar-men-accostages",
    "place": "phare-ar-men",
    "info": "ptp-i332",
    "type": "note",
    "title": "À vérifier : sept ou neuf accostages en 1867 ?",
    "text": "Le record « 14 ans de travaux » de la fiche dit que les ouvriers ne purent débarquer que neuf fois en 1867. Le livre compte sept accostages pour la même campagne (huit heures sur le rocher et quinze trous, comme la fiche).",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 64"
  },
  {
    "id": "ptp-ar-men-organeaux",
    "place": "phare-ar-men",
    "info": "ptp-i331",
    "type": "anecdote",
    "title": "Des anneaux pour accoster",
    "item": {
      "title": "Des anneaux pour accoster",
      "text": "En 1867, les quinze trous percés dans le rocher d'Ar-Men, profonds de 30 à 40 centimètres, ont un but : recevoir des organeaux, de gros anneaux de fer pour amarrer les canots aux accostages suivants. Le conducteur des travaux Lacroix note tout dans son carnet. Le 7 juillet : « temps passé sur la roche, quarante-cinq minutes, retour au port à 11 h 30 »."
    },
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 64"
      }
    ],
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 64"
  },
  {
    "id": "ptp-vieille-feu",
    "place": "phare-vieille",
    "info": "ptp-i316",
    "type": "note",
    "title": "À vérifier : rythme du feu, 4 ou 12 secondes ?",
    "text": "La carte d'identité de la fiche donne un feu « toutes les 4 secondes ». L'anecdote « Branché sur l'île de Sein » de la même fiche, et le livre, donnent trois occultations toutes les 12 secondes. Corriger la carte d'identité après vérification (livre des feux, DIRM).",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 56"
  },
  {
    "id": "ptp-vieille-dates",
    "place": "phare-vieille",
    "info": "ptp-i317",
    "type": "note",
    "title": "À vérifier : chantier dès 1881 et tour de 24 m ?",
    "text": "Le livre écrit que la tour est construite en régie entre 1881 et 1887 et qu'elle s'élève à 24 mètres au-dessus des pleines mers. La fiche dit 1882 à 1887 (maçonnerie commencée le 5 août 1882), une tour de 26,90 m et un feu à 33,90 m au-dessus de la mer. Les mesures n'ont peut-être pas la même référence.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 56"
  },
  {
    "id": "ptp-raz-marche-eau",
    "place": "pointe-du-raz",
    "info": "ptp-i328",
    "type": "anecdote",
    "title": "Une marche dans la mer",
    "item": {
      "title": "Une marche dans la mer",
      "text": "Entre le phare de la Vieille et la pointe du Raz, le courant de marée est si fort qu'il forme une « marche d'eau » : une différence de niveau bien visible à la surface de la mer."
    },
    "sources": [
      {
        "label": "Jean Guichard et Jean-Christophe Fichou, Phares en tempête, Éditions Ouest-France, 2026, p. 60"
      }
    ],
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 60"
  },
  {
    "id": "ptp-sein-gardiens",
    "place": "phare-sein",
    "info": "ptp-i349",
    "type": "note",
    "title": "À vérifier : encore des gardiens au phare ?",
    "text": "Le livre présente le phare de Sein comme l'un des rares de France encore habités par trois gardiens (texte probablement repris de l'édition de 2015). La fiche dit « aujourd'hui automatisé ». Selon bateaux.com (« Grand phare de l'île de Sein »), les derniers gardiens, Jacques Crenn et Michel Rozenn, sont partis le 23 décembre 2015. À dater précisément.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 72"
  },
  {
    "id": "ptp-sein-hauteurs",
    "place": "phare-sein",
    "info": "ptp-i345",
    "type": "note",
    "title": "À vérifier : hauteurs et dates du chantier",
    "text": "Le livre donne 43 mètres à l'ancien phare (fiche : environ 45 m) et écrit que le phare actuel domine l'île de 43 mètres « comme l'ancien » (fiche : tour de 50,90 m). Il date aussi la construction de novembre 1949 à octobre 1950, l'allumage restant le 16 février 1952, alors que la fiche écrit « reconstruit de novembre 1949 à février 1952 ». Il décrit une tour « cylindrique », la fiche une tour « tronconique ».",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 72-73"
  },
  {
    "id": "ptp-ile-vierge-hauteur",
    "place": "phare-ile-vierge",
    "info": "ptp-i379",
    "type": "note",
    "title": "À vérifier : 77 ou 82,5 mètres, 365 ou 397 marches ?",
    "text": "Le livre donne au grand phare une tour de 77 mètres, « la plus haute tour du monde construite pour porter un appareil optique », et un escalier de 365 marches jusqu'au palier de la chambre de service. La fiche donne 82,5 mètres et 397 marches jusqu'à la lanterne. Il donne aussi 31 mètres au premier phare (fiche : 33 m). Les points de mesure diffèrent sans doute : à préciser avant de toucher aux records.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 86-87"
  },
  {
    "id": "ptp-ile-vierge-releve",
    "place": "phare-ile-vierge",
    "info": "ptp-i380",
    "type": "note",
    "title": "À vérifier : dernière relève en octobre ou en novembre 2010 ?",
    "text": "La fiche date la dernière relève du 29 octobre 2010. Le livre écrit que les deux derniers gardiens, Guy Cajean et Jean-Philippe Rocher, descendent du phare en novembre 2010. Le livre donne aussi l'allumage du grand phare le 1er mars 1902 et le classement le 23 mai 2011, deux dates à ajouter si elles se confirment.",
    "origin": "Livre « Phares en tempête » (Guichard et Fichou, 2026), p. 87"
  },
  {
    "id": "qda-quimper-trains-maree",
    "place": "quimper",
    "info": "qda-i121",
    "type": "anecdote",
    "title": "Les trains de marée",
    "item": {
      "title": "Les trains de marée",
      "text": "Dès 1879, la gare de Quimper dispose d'une glacière. Les trains de marée peuvent alors emporter le poisson frais vers les grandes villes. Le maquereau du Guilvinec fait d'abord la route jusqu'à la gare, à une trentaine de kilomètres. Selon Marie-Christine Biet, 100 000 maquereaux pouvaient faire le trajet en deux heures, chargés dans 150 voitures à cheval."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 42"
      },
      {
        "label": "Commune du Guilvinec : historique de la ville (PDF)",
        "url": "https://www.leguilvinec.com/userfile/fichier-telechargement/1456412699-Historique-GV-.pdf"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 42 · recoupé"
  },
  {
    "id": "qda-quimper-likes-tunnel",
    "place": "quimper",
    "info": "qda-i055",
    "type": "anecdote",
    "title": "Un tunnel sous l'école",
    "item": {
      "title": "Un tunnel sous l'école",
      "text": "Le 13 mai 1861, le tribunal de Quimper exproprie le sous-sol du Likès, l'école des Frères. Le bénéficiaire est la Compagnie du chemin de fer Paris-Orléans. Elle doit y percer un tunnel pour prolonger la ligne Paris-Quimper jusqu'à Landerneau."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 21"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 21"
  },
  {
    "id": "qda-quimper-kereon-1552",
    "place": "quimper",
    "info": "qda-i039",
    "type": "anecdote",
    "title": "Une date qui se lit JESUS",
    "item": {
      "title": "Une date qui se lit JESUS",
      "text": "Rue Kéréon, une maison d'angle à pans de bois abrite dans une niche une Vierge appelée Notre-Dame-des-Portes. Son nom rappelle Porz-Men, l'ancien nom du lieu, qui était alors fermé par une porte. Sous le socle est gravée la date 1552. Ses chiffres ont presque la forme des lettres du mot JESUS."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 16"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 16"
  },
  {
    "id": "qda-quimper-vitesse-1908",
    "place": "quimper",
    "info": "qda-i091",
    "type": "anecdote",
    "title": "12 km/h dans Quimper",
    "item": {
      "title": "12 km/h dans Quimper",
      "text": "Au début du XXe siècle, les premières automobiles longent l'Odet, rue du Parc. Leurs moteurs effraient les chevaux, encore très nombreux, et les piétons sont en danger. En 1908, le conseil municipal limite la vitesse à 12 km/h."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 34"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 34"
  },
  {
    "id": "qda-quimper-madec-begum",
    "place": "quimper",
    "info": "qda-i068",
    "type": "anecdote",
    "title": "La bégum de Penhars",
    "item": {
      "title": "La bégum de Penhars",
      "text": "René Madec naît en 1736 dans l'auberge que tient sa mère, place Terre-au-Duc. Il est le huitième enfant de la famille. Devenu nabab en Inde, il revient en Bretagne avec une immense fortune. Il achète deux domaines à Penhars, Coatfao et Prat-an-Raz. En 1782, son épouse, la bégum, lui donne une troisième fille. Malade du paludisme, il meurt en 1784 de la gangrène, après une chute de cheval, dans son hôtel du n° 5 de la rue qui porte aujourd'hui son nom."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 25"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 25"
  },
  {
    "id": "qda-quimper-le-braz-luzel",
    "place": "quimper",
    "info": "qda-i047",
    "type": "anecdote",
    "title": "Le professeur et l'archiviste",
    "item": {
      "title": "Le professeur et l'archiviste",
      "text": "En 1886, Anatole Le Braz est nommé professeur de lettres au lycée de Quimper. Il y rencontre François-Marie Luzel, archiviste du département. Ensemble, ils recueillent des chansons populaires bretonnes auprès des paysans et des marins. En 1890, ils les publient sous le titre « Soniou Breiz-Izel », « chansons de Basse-Bretagne ». Le Braz quitte Quimper en 1901 pour l'université de Rennes."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 19"
      },
      {
        "label": "Wikipédia : Anatole Le Braz",
        "url": "https://fr.wikipedia.org/wiki/Anatole_Le_Braz"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 19 · recoupé"
  },
  {
    "id": "qda-quimper-le-braz-cours",
    "place": "quimper",
    "info": "qda-i048",
    "type": "note",
    "title": "À vérifier : le cours de breton de Le Braz",
    "text": "Le livre écrit que Le Braz a obtenu, avec l'appui d'Ernest Renan, l'autorisation de donner un cours facultatif de breton aux lycéens de Quimper, « le premier du genre en Bretagne ». Wikipédia dit l'inverse : la demande, faite après avoir consulté Renan, a été refusée. Ne pas utiliser sans une source d'archives (rectorat, lycée).",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 19"
      },
      {
        "label": "Wikipédia : Anatole Le Braz",
        "url": "https://fr.wikipedia.org/wiki/Anatole_Le_Braz"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 19"
  },
  {
    "id": "qda-quimper-max-jacob-naissance",
    "place": "quimper",
    "info": "qda-i096",
    "type": "note",
    "title": "À vérifier : la maison natale de Max Jacob",
    "text": "Le livre fait naître Max Jacob au n° 18 de la rue du Parc. La fiche dit « né rue Saint-François », puis grandi au 8 rue du Parc. Wikipédia précise : né au 14 rue du Parc, à l'entresol du café qui fait l'angle avec la rue Saint-François. La fiche peut écrire « né à l'angle de la rue du Parc et de la rue Saint-François ». Le n° 18 du livre semble faux.",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 36"
      },
      {
        "label": "Wikipédia : Max Jacob",
        "url": "https://fr.wikipedia.org/wiki/Max_Jacob"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 36"
  },
  {
    "id": "qda-quimper-tour-auvergne-1908",
    "place": "quimper",
    "info": "qda-i078",
    "type": "note",
    "title": "À vérifier : qui a inauguré le monument de La Tour d'Auvergne ?",
    "text": "Le livre dit que le monument de La Tour d'Auvergne et des morts pour la patrie, du sculpteur Hector Lemaire, a été inauguré par le président Félix Faure en 1908. C'est impossible : Félix Faure est mort en 1899. Les archives municipales de Quimper conservent une carte des fêtes d'inauguration de 1908, avec un discours du ministre de la Guerre. La date de 1908 semble juste, pas le nom du président. Le livre ajoute que le bronze a été fondu par les Allemands pendant la Seconde Guerre mondiale.",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 28"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 28"
  },
  {
    "id": "qda-quimper-buffalo-bill",
    "place": "quimper",
    "info": "qda-i102",
    "type": "note",
    "title": "À vérifier : Buffalo Bill à Quimper",
    "text": "Le livre affirme que le cirque Buffalo Bill's Wild West s'est produit à Quimper pendant sa tournée européenne. La tournée française de 1905 a bien visité environ 110 villes, mais aucune source trouvée ne cite Quimper. À chercher dans la presse locale de 1905 (Gallica, archives du Finistère). Le livre cite aussi les visites du président Félix Faure et de la reine mère d'Italie, sans date.",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 37"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 37"
  },
  {
    "id": "qda-cathedrale-classement",
    "place": "cathedrale-quimper",
    "info": "qda-i010",
    "type": "note",
    "title": "À vérifier : classée en 1847 ou en 1862 ?",
    "text": "Le livre date le classement monument historique de 1847, comme « Le Finistère d'antan » de la même autrice. La fiche et la notice Mérimée donnent 1862. Garder 1862, sauf preuve contraire. Le livre donne aussi 36 m pour les flèches (la fiche : plus de 75 m de hauteur totale, sans doute une autre mesure) et dit, p. 12, qu'elles dominent la ville « depuis 1857 » (fiche : achevées le 10 août 1856).",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 11-12"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 11-12"
  },
  {
    "id": "qda-locmaria-allees-ormes",
    "place": "locmaria-quimper",
    "info": "qda-i138",
    "type": "note",
    "title": "À vérifier : quand ont été plantées les allées de Locmaria ?",
    "text": "Le livre dit que les arbres de la promenade ont été plantés d'abord par les bénédictines au XVIe siècle, puis que la ville a planté quatre rangées d'ormes au XVIIe siècle. La fiche dit que la ville plante des ormes le long de l'Odet vers 1740. À trancher avec une source d'archives. Le livre ajoute que Flaubert, de passage en 1847 avec Maxime Du Camp, a aimé cette promenade.",
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 51"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 51"
  },
  {
    "id": "qda-quimper-blocus",
    "place": "quimper",
    "info": "qda-i502",
    "type": "anecdote",
    "title": "Le port qui profitait du blocus",
    "item": {
      "title": "Le port qui profitait du blocus",
      "text": "Sous Napoléon, la flotte anglaise bloque les grands ports militaires français. Les navires ne peuvent plus entrer ni sortir de la rade de Brest. Quimper en profite : son petit port de l'Odet devient l'entrepôt des marchands et même de la marine de guerre. La paix de 1815 met fin à cette embellie, et le trafic de l'Odet retombe."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 52"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 52"
  },
  {
    "id": "qda-quimper-cap-horn",
    "place": "quimper",
    "info": "qda-i506",
    "type": "anecdote",
    "title": "Un Cap-Horn au bord de l'Odet",
    "item": {
      "title": "Un Cap-Horn au bord de l'Odet",
      "text": "Pendant des siècles, les bateaux déchargent au confluent du Steïr et de l'Odet, au cœur de la ville. Au début du XXe siècle, le port descend d'un kilomètre vers l'aval, dans le quartier du Cap-Horn. Rien à voir avec le cap d'Amérique du Sud : selon une tradition rapportée par Marie-Christine Biet, le nom viendrait d'une veuve qui habitait le quartier. Aucune autre source ne le confirme. On y voyait aussi les gazomètres de la compagnie Lebon, qui produisaient du gaz de houille."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 53"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 53"
  },
  {
    "id": "qda-quimper-buffalo-bill-2",
    "place": "quimper",
    "info": "qda-i621",
    "type": "anecdote",
    "title": "Buffalo Bill à Quimper",
    "item": {
      "title": "Buffalo Bill à Quimper",
      "text": "En 1905, le spectacle de Buffalo Bill, avec ses cow-boys et ses Indiens, fait le tour de la France. Il passe par plus d'une centaine de villes. Selon Marie-Christine Biet, sa venue à Quimper marque durablement les esprits. Quelques années plus tard, les Quimpérois découvrent un autre spectacle : le premier meeting aérien, à l'hippodrome de Cuzon."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 91"
      },
      {
        "label": "BnF, Les arts du cirque : Buffalo Bill et le Wild West Show (tournée française de 1905)",
        "url": "https://cirque-cnac.bnf.fr/en/node/5193"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 91 · recoupé"
  },
  {
    "id": "qda-locmaria-maison-rome",
    "place": "locmaria-quimper",
    "info": "qda-i519",
    "type": "note",
    "title": "À vérifier : Bousquet et la « maison Rome »",
    "text": "Le livre cite l'acte d'inhumation de Jean-Baptiste Bousquet : enterré le 9 décembre 1708 dans l'église de Locmaria, mort la veille « dans la maison Rome », à environ 59 ans. Il explique le nom par des vestiges romains et y rattache les cabarets « Naples » et « Venise ». La fiche fait naître Rome, Naples et Venise après 1791 (guinguettes hors octroi, d'après Savina) et date l'arrivée de Bousquet de décembre 1699 ; le livre dit 1690 et « 18 ans passés à Quimper ». Vérifier l'acte dans les registres de Locmaria (archives du Finistère) avant d'écrire une anecdote : ce serait une belle preuve que le nom de Rome est bien plus ancien.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 57"
  },
  {
    "id": "qda-locmaria-pont-1725",
    "place": "locmaria-quimper",
    "info": "qda-i504",
    "type": "note",
    "title": "À vérifier : le pont détruit en 1724 ou en 1725 ?",
    "text": "La fiche dit le pont de Locmaria détruit en 1724, puis interdit de reconstruction par l'intendant. Le livre écrit 1725 et parle d'un « accident ». Il annonce aussi, au début du XXe siècle, un pont métallique tournant sur pile de pierre, alors que la fiche dit qu'aucun ouvrage n'a franchi l'Odet à Locmaria avant 1954 : ce pont du XXe siècle est sans doute ailleurs (centre-ville ?). À identifier avant usage.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 53"
  },
  {
    "id": "qda-locmaria-fondation",
    "place": "locmaria-quimper",
    "info": "qda-i514",
    "type": "note",
    "title": "À vérifier : Locmaria rattaché à Saint-Sulpice dès 1030 ?",
    "text": "Le livre dit qu'Alain Canhiart fonde le prieuré vers 1030 « avec la bénédiction » de Saint-Sulpice de Rennes. La fiche date le don à Saint-Sulpice de 1124, par Conan III. Garder la fiche.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 56"
  },
  {
    "id": "qda-stangala-saint-eloi",
    "place": "gorges-du-stangala",
    "info": "qda-i525",
    "type": "note",
    "title": "À vérifier : le Stangala, défilé de saint Éloi ?",
    "text": "Le livre écrit que le défilé du Stangala « porte le nom de Saint-Éloi ». La fiche explique le nom par saint Alar. Piste : en Bretagne, saint Alar est souvent assimilé à saint Éloi (tous deux patrons des chevaux). Si une source le confirme, cela pourrait compléter le « truth » de la légende du bond de saint Alar. Le livre donne aussi des falaises de 80 m et les rochers du Corbeau et du Commandant : à vérifier.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 60"
  },
  {
    "id": "qda-vire-court-moine",
    "place": "vire-court",
    "info": "qda-i533",
    "type": "note",
    "title": "Variante : un moine au Saut-de-la-Pucelle",
    "text": "Dans la version du livre, le poursuivant de la jeune fille n'est pas un galant mais un moine épris d'une bergère ; elle se retrouve par miracle sur l'autre rive et c'est lui qui se noie. Variante à mentionner éventuellement dans le « truth » de la légende, comme tradition, sans en faire la version principale.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 61"
  },
  {
    "id": "qda-sainte-marine-deux-maisons",
    "place": "sainte-marine",
    "info": "qda-i550",
    "type": "anecdote",
    "title": "Deux maisons face au port",
    "item": {
      "title": "Deux maisons face au port",
      "text": "Au début du XXe siècle, deux constructions neuves encadrent le petit port. Au sud, la famille de Penfentenyo fait bâtir une grande villa pour ses vacances. Au nord, Jacques de Thézac élève l'Abri du marin pour les pêcheurs. Deux façons très différentes, pour des familles nobles, de s'installer à Sainte-Marine."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 65"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 65"
  },
  {
    "id": "qda-sainte-marine-abris",
    "place": "sainte-marine",
    "info": "qda-i552",
    "type": "note",
    "title": "À vérifier : combien d'abris, et par quel architecte ?",
    "text": "Le livre dit que Thézac construit « une douzaine » d'abris « avant la guerre », sur des plans de René Darde, presque tous dans le Finistère et un à Belle-Île. La fiche dit onze abris dans le Finistère et un dans le Morbihan entre 1900 et 1933. Le total concorde, pas la période. Le nom de l'architecte René Darde et le mariage de Thézac avec Anne de Lonlay sont nouveaux : à confirmer auprès de l'association des Abris du marin.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 65"
  },
  {
    "id": "qda-pont-croix-1905",
    "place": "pont-croix",
    "info": "qda-i612",
    "type": "note",
    "title": "À vérifier : le séminaire « nationalisé en 1905 »",
    "text": "Le livre dit le petit séminaire de Pont-Croix « nationalisé en 1905 » et ajoute que Mgr Duparc, évêque à partir de 1908, voulait le racheter. La fiche date l'expulsion du 29 janvier 1907. 1905 est sans doute la loi de séparation : garder la fiche.",
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 89"
  },
  {
    "id": "qda-douarnenez-robida",
    "place": "douarnenez",
    "info": "qda-i629",
    "type": "anecdote",
    "title": "Robida n'aimait pas Douarnenez",
    "item": {
      "title": "Robida n'aimait pas Douarnenez",
      "text": "Au début du XXe siècle, le dessinateur Albert Robida ne trouve à Douarnenez « aucun intérêt » : pour lui, ce n'est qu'une « immense sardinerie » sans monuments, d'où partent quelque 800 bateaux de pêche. Les usines le désolent. Il fait une exception pour la petite crique de bains face à l'île Tristan, un coin qu'aimaient aussi Max Jacob et Picasso."
    },
    "sources": [
      {
        "label": "Marie-Christine Biet, Quimper d'antan, HC Éditions, 2012, p. 93"
      }
    ],
    "origin": "Livre « Quimper d'antan » (Biet, 2012), p. 93"
  },
  {
    "id": "dnz-ile-tristan-tutuarn",
    "place": "ile-tristan",
    "info": "dnz-i1001",
    "type": "anecdote",
    "title": "Tristan, un nom plus ancien qu'on ne croit ?",
    "item": {
      "title": "Tristan, un nom plus ancien qu'on ne croit ?",
      "text": "Les textes médiévaux appellent l'île « Saint-Tutuarn », de sa première mention en 1118 jusqu'au milieu du XIVe siècle. Tutuarn serait une forme de Tugdual, un saint très connu en Bretagne. Pour l'historien Bernard Tanguy, ce nom est « bel et bien factice » : des gens d'Église l'auraient imposé, mais il ne serait jamais entré dans la langue populaire. Le retour de Tristan au XIVe siècle ne serait alors que la réapparition du nom que les habitants employaient depuis toujours. C'est l'interprétation d'un historien, pas un fait établi par les textes."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 155"
  },
  {
    "id": "dnz-douarnenez-leones",
    "place": "douarnenez",
    "info": "dnz-i1002",
    "type": "anecdote",
    "title": "Douarnenez s'appelait-elle Leones ?",
    "item": {
      "title": "Douarnenez s'appelait-elle Leones ?",
      "text": "Dans le Roman de Tristan, le héros vient d'un pays appelé Loonois ou Leones, que des générations de chercheurs n'ont pas su situer. Pour l'historien Bernard Tanguy, ce Leones serait Legionense, un important centre romain, situé exactement à l'emplacement de Douarnenez. Il s'appuie sur les cartes d'un géographe arabe du XIIe siècle, Idrisi. Dans ce cas, inutile de chercher une autre explication au nom de l'île Tristan. La même idée éclairerait la légende d'Ys : en Cornouaille britannique, la ville engloutie s'appelle Lionesse. La disparition du centre romain et de son nom aurait nourri le mythe, avec deux appuis bien visibles : la baie, qui ressemble à une vaste plaine effondrée entre deux caps, et les grands murs de pierre des Plomarc'h, face à la mer, qu'on a pu prendre pour les restes d'une ville disparue. Jean-Michel Le Boulanger présente cette thèse comme celle de Tanguy, sans l'affirmer : « peut-être Douarnenez s'appelait-elle effectivement Leones »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 157-158 et 161"
  },
  {
    "id": "dnz-douarnenez-sacre-coeur",
    "place": "douarnenez",
    "info": "dnz-i1014",
    "type": "note",
    "title": "À vérifier : l'église du Sacré-Cœur, 1877 ou 1940 ?",
    "item": {
      "title": "À vérifier : l'église du Sacré-Cœur, 1877 ou 1940 ?",
      "text": "Le livre raconte que les industriels font bâtir une église plus grande que celle de Ploaré et que Douarnenez devient paroisse en 1875, avec un curé de rang supérieur (titre curial). Plus loin, il décrit l'église paroissiale du Sacré-Cœur comme « achevée en 1940 ». La fiche donne la consécration de l'église en 1877. Les deux dates peuvent correspondre à deux étapes (consécration, puis achèvement) : à vérifier avant de modifier la fiche."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 75 et 178"
  },
  {
    "id": "dnz-douarnenez-bolinche",
    "place": "douarnenez",
    "info": "dnz-i1020",
    "type": "anecdote",
    "title": "La guerre de la bolinche, en 1958",
    "item": {
      "title": "La guerre de la bolinche, en 1958",
      "text": "La bolinche est une senne, une grande poche de filet qui encercle les bancs de sardines. Au XXe siècle, tous les ports la adoptent, du Pays basque à la pointe bretonne, sauf Douarnenez : dans la baie, une réglementation particulière l'interdit, et l'on y garde le vieux filet droit, le filet bleu des ancêtres. Les Douarnenistes utilisent pourtant la bolinche dans d'autres ports. En 1958, de jeunes marins bigoudens et audiernais, lassés de ces pratiques jugées peu rémunératrices, entrent dans la baie avec leurs bolinches et y pêchent. Une bataille navale éclate, à coups de tangons (espars) et de mâts cassés. Les Douarnenistes ont serré leurs bateaux à l'entrée du port, reliés par des bouts et des filins, pour barrer le passage. Rien n'y fait : à la force de leurs moteurs, les Bigoudens et les Audiernais rompent le barrage et accostent dans un grand tumulte, où s'invite la haine. Toutes les sardines du jour sont renvoyées à la mer. L'année suivante, la bolinche est admise à Douarnenez, et des dizaines de vieux marins quittent le métier. Pour Jean-Michel Le Boulanger, 1958 est une date aussi importante que 1853 : un siècle de grand port de pêche s'achève."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 188-189"
  },
  {
    "id": "dnz-douarnenez-port-refuse",
    "place": "douarnenez",
    "info": "dnz-i1018",
    "type": "anecdote",
    "title": "Le grand port que Douarnenez a refusé (1919-1927)",
    "item": {
      "title": "Le grand port que Douarnenez a refusé (1919-1927)",
      "text": "De 1919 à 1927, un débat passionné parcourt les ruelles du port. L'État veut soutenir la construction d'un port industriel pour chalutiers sur la côte bretonne et choisit Douarnenez, grâce à l'influence d'un ministre originaire de la région. Mais les marins douarnenistes y voient une menace : ils travaillent en équipages artisanaux, avec un patron embarqué qui paie à la part, et craignent les armements capitalistes. Sous la houlette du maire Le Flanchec, la ville refuse les crédits, qui vont à Lorient-Keroman. Douarnenez reste sur les quais étroits et vétustes du Rosmeur. Elle décidera de bâtir un grand port dans les années 1930, mais il ne sera inauguré qu'en 1958, quarante ans après l'idée. Entre-temps, Lorient et Concarneau se lancent dans le chalutage, et Douarnenez ne rattrapera jamais son retard."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 185"
  },
  {
    "id": "dnz-douarnenez-mauritaniens",
    "place": "douarnenez",
    "info": "dnz-i1027",
    "type": "anecdote",
    "title": "Les Mauritaniens, pêcheurs de langouste au long cours",
    "item": {
      "title": "Les Mauritaniens, pêcheurs de langouste au long cours",
      "text": "À Douarnenez, les pêcheurs de langouste du large de l'Afrique s'appellent les « Mauritaniens ». Leurs campagnes durent cinq, six, huit mois. Au retour, c'est la fête et la tournée des bars ; les femmes de Mauritaniens aiment étaler la richesse nouvelle. Avant le départ, tout l'équipage emmène famille et amis passer une journée dans la baie, puis les bateaux appareillent. Un fils de Mauritanien se souvient d'avoir vu son père trois ou quatre fois par an : ces marins mal rasés lui faisaient penser à des corsaires. La langouste verte finit par s'épuiser, la flottille se tourne vers la langouste rose, puis la pêche disparaît, vaincue par les chaluts. Ces récits viennent du livre de Jean-Claude Boulard (Les Aventuriers de la langouste verte, 1996) et d'une émission de France Inter de 1993 : Jean-Michel Le Boulanger les juge plus proches de l'épopée que de la rigueur historique."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 97-102 et 114"
  },
  {
    "id": "dnz-douarnenez-journee-1919",
    "place": "douarnenez",
    "info": "dnz-i1031",
    "type": "anecdote",
    "title": "Une journée d'ouvrière, en 1919",
    "item": {
      "title": "Une journée d'ouvrière, en 1919",
      "text": "En 1993, l'émission « Là-bas si j'y suis », sur France Inter, recueille la parole de trois Douarnenistes de 87 à 91 ans. L'une raconte son premier jour de travail à l'usine, le 1er mai 1919, à 13 ans : de 8 h à midi, de 13 h 30 à 18 h, puis de 19 h à 22 h 30, debout toute la journée, soit près de douze heures. Il n'y a pas de vacances avant 1936. Cette année-là, ses quinze jours de congés servent à ramender, c'est-à-dire à réparer les filets ; il en reste un, qu'elle emploie à refaire la tapisserie de sa chambre. Il s'agit d'un témoignage oral recueilli en 1993, que le livre ne recoupe pas."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 112"
  },
  {
    "id": "dnz-douarnenez-flanchec-anarchiste",
    "place": "douarnenez",
    "info": "dnz-i1017",
    "type": "anecdote",
    "title": "Un maire passé par l'anarchisme",
    "item": {
      "title": "Un maire passé par l'anarchisme",
      "text": "Selon Jean-Michel Le Boulanger, Daniel Le Flanchec, maire de Douarnenez à partir de 1924, est un ancien anarchiste proche de la bande à Bonnot, qui a connu les geôles de la République. Borgne et tatoué, il brandit le drapeau rouge, qui lui sert, écrit l'historien, à « embrocher » les bourgeois. Généreux, rigolard, sans peur, il imprime sa marque sur toute la ville. Le 1er janvier 1925, en pleine grève des sardinières, il chante dans un bistrot du centre quand des messieurs de Paris le demandent : on tire sur lui de sang-froid. On le croit mort, il se relève. D'après le livre, le tireur était armé par les conserveurs. Leur geste fait de Le Flanchec un héros et un martyr des luttes ouvrières, et l'affaire secoue la Chambre des députés. Le lien avec la bande à Bonnot est affirmé par l'auteur sans source précisée."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 183"
  },
  {
    "id": "dnz-douarnenez-trou-mats",
    "place": "douarnenez",
    "info": "dnz-i1040",
    "type": "anecdote",
    "title": "Le trou des mâts, rue Boudoulec",
    "item": {
      "title": "Le trou des mâts, rue Boudoulec",
      "text": "Dans le vieux centre, peu de traces visibles rappellent la pêche, mais une lecture attentive des façades en révèle quelques-unes. Rue Boudoulec, au pied d'un mur, un trou dans le granit rappelle le passage des mâts de chaloupe : ils sortaient de la cave pour gagner la rue. Jean-Michel Le Boulanger y voit la preuve qu'« une écoute attentionnée des pierres » en apprend beaucoup."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 50-51"
  },
  {
    "id": "dnz-ile-tristan-chez-soi",
    "place": "ile-tristan",
    "info": "dnz-i1047",
    "type": "anecdote",
    "title": "On ne paie pas pour rentrer chez soi",
    "item": {
      "title": "On ne paie pas pour rentrer chez soi",
      "text": "Pour les Douarnenistes, l'île Tristan touche aux fondements de l'identité locale. Avant la guerre, une extraction de pierre sur l'île avait mobilisé jusqu'à l'Académie. Quand le Conservatoire du littoral rachète l'île, privée depuis plus d'un siècle (la famille Richepin en est propriétaire depuis 1911), il organise une journée portes ouvertes payante, à prix modique : peu de Douarnenistes viennent. Quelques mois plus tard, des journées gratuites attirent une foule très importante. Jean-Michel Le Boulanger en conclut que l'île appartient aux gens du pays : « On ne paye pas pour rentrer chez soi. »"
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Introduction : en visitant Douarnenez",
        "url": "https://books.openedition.org/pur/11289"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Introduction, § 30-31"
  },
  {
    "id": "dnz-douarnenez-loup-des-mers",
    "place": "douarnenez",
    "info": "dnz-i1052",
    "type": "anecdote",
    "title": "Le Loup des Mers sauve un équipage espagnol",
    "item": {
      "title": "Le Loup des Mers sauve un équipage espagnol",
      "text": "À Douarnenez, l'Espagnol exportateur de poisson à bas prix passe pour l'ennemi depuis longtemps. Michel Mazéas, ancien maire, relève qu'une lettre de 1520 (étudiée par Jean Kerhervé), les cahiers de doléances des bourgeois de 1789 et les articles de presse depuis le traité de Rome (1957) dénoncent le même adversaire. Pourtant, une nuit de tempête, le patron François Boëzennec, surnommé le Loup des Mers, sauve tout l'équipage d'un chalutier en détresse et le ramène au port. C'étaient des Espagnols. Pour Mazéas, c'est une autre constante des gens de mer : la solidarité, le courage et le sens du sauvetage au mépris du danger. Le texte ne donne pas la date du sauvetage."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Postface",
        "url": "https://books.openedition.org/pur/11306"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Postface, § 6"
  },
  {
    "id": "dnz-douarnenez-commune70",
    "place": "douarnenez",
    "info": "dnz-i2001",
    "type": "anecdote",
    "title": "Soixante-dix hectares et la baie pour jardin",
    "item": {
      "title": "Soixante-dix hectares et la baie pour jardin",
      "text": "Quand Douarnenez devient commune en 1790, elle ne compte que 70 hectares : un morceau de rocher détaché de Ploaré, la plus petite commune du Finistère après les îles. Ses habitants ne cultivent pas la terre et se contentent de leur « jardin », la baie. Sur le plan religieux, la ville reste sous la tutelle de Ploaré jusqu'en 1875."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 9"
  },
  {
    "id": "dnz-douarnenez-chambre-lecture",
    "place": "douarnenez",
    "info": "dnz-i2005",
    "type": "anecdote",
    "title": "La chambre de lecture de 1787",
    "item": {
      "title": "La chambre de lecture de 1787",
      "text": "En 1787, des bourgeois des presses fondent à Douarnenez une « chambre de lecture », à la manière des sociétés littéraires des villes. Instruits par les philosophes et informés par les revues, ils rêvent d'une commune libérée de la tutelle de Ploaré. Ils l'obtiennent en 1790. Les marins du Rosmeur, qui parlent breton, ne lisent ni Diderot ni Camille Desmoulins."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 7-9"
  },
  {
    "id": "dnz-douarnenez-pardon",
    "place": "douarnenez",
    "info": "dnz-i2006",
    "type": "anecdote",
    "title": "« Il n'y avait que des paysans »",
    "item": {
      "title": "« Il n'y avait que des paysans »",
      "text": "Une phrase célèbre, répétée avec fierté à Douarnenez : « Y avait-il du monde aujourd'hui au Pardon ? Peuh ! personne, il n'y avait que des paysans ! » Pour l'auteur, elle montre une ville née entre la mer et une campagne qu'elle ne considère pas comme la sienne. Le livre ne précise pas de quel pardon il s'agit, ni qui a lancé la phrase."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 73-74"
  },
  {
    "id": "dnz-douarnenez-cholera-1849",
    "place": "douarnenez",
    "info": "dnz-i2007",
    "type": "anecdote",
    "title": "Le choléra de 1849",
    "item": {
      "title": "Le choléra de 1849",
      "text": "En 1849, en deux mois, le choléra emporte 256 Douarnenistes. Avec Tréboul, Ploaré et Pouldavid, on compte 507 morts. Les valides soignent les malades et la ville fait venir les sœurs de Saint-Brieuc. Ce n'est qu'une des catastrophes d'une ville pauvre : l'hiver 1846 avait été marqué par le froid et la sécheresse, et en 1835 il n'y avait pas encore d'eau potable. Le texte imprime « 1949 », par erreur pour 1849."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 12-13"
  },
  {
    "id": "dnz-douarnenez-boites-bois",
    "place": "douarnenez",
    "info": "dnz-i2028",
    "type": "anecdote",
    "title": "Des sardines à l'huile dans des boîtes en bois",
    "item": {
      "title": "Des sardines à l'huile dans des boîtes en bois",
      "text": "Eugène Clairian ouvre à Tréboul la première conserverie en 1853. Selon L'Illustration (1929), elle ferme au bout de deux ans, car il avait eu l'idée de conserver la sardine à l'huile dans des boîtes en bois, qui ne sont pas hermétiques. L'historien Jean-Michel Le Boulanger trouve l'erreur trop grossière pour un négociant qui connaissait les presses. Il se demande si Clairian a voulu ménager les habitudes de Douarnenistes attachés aux barils de bois et méfiants envers le fer-blanc. Faute d'archives, ce n'est qu'une supposition. Clairian fait faillite et, le 24 décembre 1855, vend tout aux Chancerelle."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 89-98"
  },
  {
    "id": "dnz-douarnenez-lemarchand",
    "place": "douarnenez",
    "info": "dnz-i2030",
    "type": "anecdote",
    "title": "La sardine sans arête de Lemarchand",
    "item": {
      "title": "La sardine sans arête de Lemarchand",
      "text": "Jules Lemarchand ouvre une conserverie à Tréboul en 1853. Il dépose en 1855 un brevet pour fabriquer des sardines sans arête et sans incision, puis un second en 1864. Un journaliste parisien du Mois littéraire et pittoresque (1902) raconte son idée : invité à la table d'un industriel, Lemarchand aurait remarqué que les sardines grillées n'avaient pas d'arête. La cuisinière lui aurait montré comment inciser la queue et tirer d'un coup sec. L'historien Jean-Michel Le Boulanger doute de cette histoire : le cadastre décrit Lemarchand comme ferblantier à Nantes, non comme simple ouvrier."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 99-101"
  },
  {
    "id": "dnz-douarnenez-debon-cuisson",
    "place": "douarnenez",
    "info": "dnz-i2037",
    "type": "anecdote",
    "title": "Debon explique la cuisson des sardines",
    "item": {
      "title": "Debon explique la cuisson des sardines",
      "text": "En 1862, le conserveur Debon veut déplacer sa fabrique rue d'Ys. Les voisins craignent l'odeur et le feu. Dans une lettre au préfet, il décrit sa méthode : le poisson cru et lavé passe sur des grilles à roulettes, posées sur un petit chemin de fer, dans un four de 3 mètres très chauffé. Deux minutes suffisent. L'huile n'est versée qu'à froid, dans la boîte soudée aussitôt, donc sans odeur. Le préfet autorise l'usine le 28 février 1863. L'historien y voit le premier argument économique d'un ancien « presseur » en faveur de la conserve."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 134-138"
  },
  {
    "id": "dnz-ile-tristan-sans-enquete",
    "place": "ile-tristan",
    "info": "dnz-i2038",
    "type": "anecdote",
    "title": "Une usine sans formalité",
    "item": {
      "title": "Une usine sans formalité",
      "text": "En 1860, le maire de Douarnenez, Gustave Le Guillou de Pénanros, ouvre une conserverie dans son île Tristan. Deux ans plus tard, le conserveur Debon, qui demande à déplacer sa fabrique, doit passer par l'enquête publique sur les nuisances. Dans une lettre au préfet du 7 décembre 1862, il fait remarquer que le maire a établi son usine « sans aucune formalité ». Sur les trois fritures de la ville, une seule, celle de Rabot, avait connu l'enquête. Cette obligation venait d'être appliquée pour la première fois, en 1862."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 129-134"
  },
  {
    "id": "dnz-douarnenez-pereire-resistance",
    "place": "douarnenez",
    "info": "dnz-i2053",
    "type": "anecdote",
    "title": "Dix ans de résistance aux Pereire",
    "item": {
      "title": "Dix ans de résistance aux Pereire",
      "text": "Les banquiers Pereire, déjà installés à Concarneau, veulent ouvrir une conserverie à Douarnenez. Le 7 décembre 1876, leur représentant dépose une demande pour l'immeuble du pharmacien Boyer, sur le grand port. Les voisins craignent le feu et les odeurs, la commission d'hygiène juge le quartier insalubre et le préfet refuse le 27 février 1877. Une pétition de 95 habitants, dont les Chancerelle, proteste sans succès. Le préfet note en marge de la lettre rageuse de Boyer de lui répondre « sévèrement ». Les demandes suivantes sont abandonnées ou refusées. Pereire n'entre à Douarnenez qu'en 1887, en achetant une usine déjà construite. L'historien y voit une résistance de dix ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 231-254"
  },
  {
    "id": "dnz-pont-croix-pharmacien-boyer",
    "place": "pont-croix",
    "info": "dnz-i2055",
    "type": "anecdote",
    "title": "Un pharmacien de Pont-Croix devenu conserveur",
    "item": {
      "title": "Un pharmacien de Pont-Croix devenu conserveur",
      "text": "En 1881, le pharmacien Théodore Boyer écrit au préfet que son installation à Pont-Croix, quatre ans plus tôt, a tourné court. Il accuse les sœurs de charité de « droguer » les malades avant qu'ils viennent chez lui et de vendre purgatifs et fébrifuges à bas prix. Il dénonce aussi l'influence du clergé sur les maires de la région. Faute de clients, il relance son projet de transformer sa propriété de Douarnenez en conserverie : le préfet l'autorise le 30 juin 1881. L'historien Jean-Michel Le Boulanger y voit un épisode digne de Clochemerle. Ces accusations sont celles de Boyer, et aucune autre source ne les confirme."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 255-262"
  },
  {
    "id": "dnz-douarnenez-sardine-union",
    "place": "douarnenez",
    "info": "dnz-i2056",
    "type": "anecdote",
    "title": "La « Sardine Union Limited »",
    "item": {
      "title": "La « Sardine Union Limited »",
      "text": "En 1890, un « abonné fricasseur » écrit au journal Le Finistère que des financiers veulent monopoliser les conserveries : produire moins que la demande pour faire monter les prix, avec les boîtes fabriquées à Nantes pour l'est et à Douarnenez pour l'ouest. En juillet 1890, la « Sardine Union Limited », capital de 25 millions de francs, est fondée à Londres sous l'impulsion d'Eugène Pereire. 105 des 109 usines existantes y adhèrent, et la société achète 61 bateaux de pêche. Les conserveurs de Douarnenez, qui avaient refusé l'usinier Pereire dix ans plus tôt, s'unissent donc derrière lui."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 264-272"
  },
  {
    "id": "dnz-douarnenez-pereire-incendie-1877",
    "place": "douarnenez",
    "info": "dnz-i2054",
    "type": "note",
    "title": "À vérifier : l'usine Pereire de 1877",
    "text": "La fiche raconte qu'un incendie détruit, dans la nuit du 15 au 16 août 1877, l'usine de la compagnie Pereire, qui n'avait que deux mois. Le livre de Le Boulanger affirme au contraire que toutes les demandes des Pereire à Douarnenez en 1876-1877 sont refusées ou restent sans suite, et que Pereire n'ouvre une usine qu'en 1887, en rachetant celle de l'îlot Saint-Michel construite en 1879. Les deux versions ne concordent pas : aucune n'est corrigée ici.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 235-253"
  },
  {
    "id": "dnz-douarnenez-canot-1883-rescapes",
    "place": "douarnenez",
    "info": "dnz-i2051",
    "type": "note",
    "title": "À vérifier : combien de rescapés au canot de 1883 ?",
    "text": "La fiche dit que le canot de Tréboul chavire le 19 novembre 1883 avec dix-sept ouvrières mortes, ainsi qu'un jeune homme, et « trois rescapés ». Le livre parle de vingt-et-une femmes et jeunes filles à bord du « treizhour », le bateau de passage, auxquelles s'était joint un jeune homme. Dix-sept femmes se noient, ainsi que lui. Le livre ne donne pas le nombre de survivants : selon ses chiffres, il y en aurait quatre, non trois. À vérifier avant de corriger la fiche.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 229"
  },
  {
    "id": "dnz-douarnenez-grivart-incendie",
    "place": "douarnenez",
    "info": "dnz-i2050",
    "type": "anecdote",
    "title": "L'usine Grivart du Guet, brûlée le 2 août 1914",
    "item": {
      "title": "L'usine Grivart du Guet, brûlée le 2 août 1914",
      "text": "L'usine Grivart, au Guet, brûle le 2 août 1914. D'après un témoignage recueilli en breton, on voyait depuis Tréboul beaucoup de fumée noire s'en échapper. Quelqu'un était venu à la nage jusqu'au Guet pour signaler que quelque chose ne tournait pas rond, mais quand on est allé chercher de l'aide, il était trop tard. L'usine n'a jamais été reconstruite, et rien n'a été bâti depuis sur le terrain. C'est la même usine que celle où travaillaient une partie des ouvrières noyées en 1883."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 226-229"
  },
  {
    "id": "dnz-douarnenez-usine-rouge",
    "place": "douarnenez",
    "info": "dnz-i2070",
    "type": "anecdote",
    "title": "La naissance de l'« usine rouge »",
    "item": {
      "title": "La naissance de l'« usine rouge »",
      "text": "L'usine Gaston Chancerelle, que l'on appelle « l'usine rouge », est autorisée le 6 juillet 1901 pour Charles et Auguste Chancerelle. Elle est bâtie sur un terrain acheté à la ville, au petit port, en bordure du quai. Selon L'Illustration (1929), elle est construite en ciment armé et présente tous les avantages de l'usine moderne. Quelques jours plus tôt, une autre usine avait été autorisée rue Monte-au-Ciel : elle ne fonctionne que deux ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 324"
  },
  {
    "id": "dnz-douarnenez-lesteven",
    "place": "douarnenez",
    "info": "dnz-i2059",
    "type": "anecdote",
    "title": "Le bruit des chanteuses de nuit",
    "item": {
      "title": "Le bruit des chanteuses de nuit",
      "text": "En 1879, une enquête sur une future usine donne lieu à des oppositions de voisins. L'un redoute que la fumée « fasse mourir légumes et fruits » du jardin. Mme Lesteven craint pour son sommeil à cause du bruit des filles employées, « chants ou autres », qu'implique leur travail de nuit. L'historien Jean-Michel Le Boulanger juge cette phrase capable de résumer une bonne part de l'histoire sociale de Douarnenez. Un témoignage recueilli en breton ajoute : « Les femmes de Douarnenez chantent bien. Elles ont la voix aiguë, la voix haute. L'humidité de la mer ne rouille pas leur voix. »"
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 284-288"
  },
  {
    "id": "dnz-douarnenez-fritur-coat",
    "place": "douarnenez",
    "info": "dnz-i2061",
    "type": "anecdote",
    "title": "« Fritur coat », l'usine en bois",
    "item": {
      "title": "« Fritur coat », l'usine en bois",
      "text": "En 1880, un seul habitant se déplace à l'enquête publique pour l'usine de Lucien Vermillard : Wenceslas Chancerelle. Il ne s'oppose pas au projet, mais demande des murs en maçonnerie et un toit d'ardoises plutôt que de bois et de tuiles. Sa demande n'est pas retenue. L'usine, plus tard Ramell puis Leray, reste dans la mémoire des Douarnenistes sous le nom de « fritur coat », l'usine en bois."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 294"
  },
  {
    "id": "dnz-douarnenez-tempete-1879",
    "place": "douarnenez",
    "info": "dnz-i2062",
    "type": "anecdote",
    "title": "La tempête de décembre 1879",
    "item": {
      "title": "La tempête de décembre 1879",
      "text": "Les 3 et 4 décembre 1879, une tempête « subite et affreuse » venue de l'est détruit une partie de la flottille dans le port du Rosmeur : soixante bateaux sont brisés, dont quarante-cinq déjà armés pour la pêche d'hiver. Le curé Pouliquen, qui avait déjà lancé des appels à la générosité après la tempête du 3 septembre 1876, qui avait fait treize morts, ouvre de nouveau un comité de secours aux sinistrés."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 291-292"
  },
  {
    "id": "dnz-douarnenez-1884-sans-sardine",
    "place": "douarnenez",
    "info": "dnz-i2064",
    "type": "anecdote",
    "title": "1884 : pas une sardine à Douarnenez",
    "item": {
      "title": "1884 : pas une sardine à Douarnenez",
      "text": "En 1880, la sardine débarquée ne représente que le cinquième de celle de 1879, et en 1884 aucune sardine n'est débarquée à Douarnenez. Les apports restent médiocres en 1885 et 1886 : ce n'est qu'à la fin de la campagne de 1887 que la sardine revient en abondance. Entre-temps, sur la côte, le nombre d'usines passe de près de deux cents en 1881 à cent six en 1886, dont six fermées à Douarnenez."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 298-305"
  },
  {
    "id": "dnz-douarnenez-pourquoi-sardine",
    "place": "douarnenez",
    "info": "dnz-i2065",
    "type": "anecdote",
    "title": "Pourquoi la sardine disparaît-elle ?",
    "item": {
      "title": "Pourquoi la sardine disparaît-elle ?",
      "text": "Dans les années 1880, chacun a son explication. Des femmes de Sauzon, à Belle-Île, très hostiles au régime, jugent que si la République était coulée, la sardine reviendrait. En 1873, un pilote de Concarneau accuse les tirs de canon de la pointe de Gavres. En 1884, un scientifique, Couste, assure dans Le Finistère que la baie de Douarnenez restera poissonneuse « toujours », tant que durera la constitution physique du globe, et invite à dormir « sur ses deux oreilles » : le Gulf Stream ne bougera pas plus que l'axe du monde. En 1893, un journaliste du Temps rappelle que le professeur Pouchet avoue tout ignorer de la vie de la sardine."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 299-303, 328"
  },
  {
    "id": "dnz-douarnenez-recensement-1887",
    "place": "douarnenez",
    "info": "dnz-i2067",
    "type": "anecdote",
    "title": "Qui travaille dans les usines en 1887 ?",
    "item": {
      "title": "Qui travaille dans les usines en 1887 ?",
      "text": "En 1887, Douarnenez compte 26 usines, dont certaines ne tournent que par intermittence. Les quinze retenues dans les statistiques industrielles emploient 1 445 personnes : 15 contremaîtres, 48 surveillants, 278 ouvriers, 115 manœuvres, 694 femmes et 295 enfants."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 312"
  },
  {
    "id": "dnz-douarnenez-1906-sardine",
    "place": "douarnenez",
    "info": "dnz-i2072",
    "type": "anecdote",
    "title": "89 tonnes de sardines en 1906",
    "item": {
      "title": "89 tonnes de sardines en 1906",
      "text": "De 1902 à 1913, la crise de la sardine frappe toute la côte atlantique : la moyenne des apports passe de 32 300 tonnes par an (1894-1901) à 12 900 tonnes. À Douarnenez, la production ne dépasse pas 89 tonnes en 1906 et 218 tonnes en 1907. En 1902, Charles Le Goffic traduit des vers du poète H. Le Carguet qui dépeignent la faim, décharnée, arrivée en Bretagne."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 328-332"
  },
  {
    "id": "dnz-douarnenez-sardinerie-cooperative",
    "place": "douarnenez",
    "info": "dnz-i2073",
    "type": "anecdote",
    "title": "La sardinerie coopérative qui n'a jamais existé",
    "item": {
      "title": "La sardinerie coopérative qui n'a jamais existé",
      "text": "En 1903, le socialiste nantais Charles Brunellière et la Fédération socialiste bretonne projettent une sardinerie coopérative ouvrière, sans doute à Douarnenez. Brunellière le nomme le « projet grandiose ». Le capital serait de 100 000 F, en actions de 50 F, avec l'aide de coopératives belges et anglaises. En janvier 1904, il renonce à une petite coopérative, car les chalutiers à vapeur menacent les petites usines. Les soudeurs de Douarnenez, en lutte contre les machines à sertir les boîtes, abandonnent le projet. L'historien parle d'une « autre usine rouge ». Une conserverie coopérative de petits pois et de thon est fondée à Nantes en 1906."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 333-351"
  },
  {
    "id": "dnz-douarnenez-bateaux-bourgeois",
    "place": "douarnenez",
    "info": "dnz-i2046",
    "type": "anecdote",
    "title": "Les « bagoù borc'hizien », bateaux de bourgeois",
    "item": {
      "title": "Les « bagoù borc'hizien », bateaux de bourgeois",
      "text": "Au milieu du XIXe siècle, la plupart des chaloupes de Douarnenez appartiennent à des négociants : 595 sur 786 en 1865. Puis le rapport s'inverse : en 1904, sur 850 chaloupes, 776 appartiennent à des patrons qui embarquent eux-mêmes. En breton, on appelle les bateaux des armateurs « bagoù borc'hizien », bateaux de bourgeois. Les patrons ménagent la rogue, l'appât de morue, que les armateurs jettent en grande quantité, et leurs femmes et leurs filles réparent les filets. Beaucoup financent leur chaloupe grâce à la pêche d'hiver au maquereau, expédié par le train à Paris."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 214-218"
  },
  {
    "id": "dnz-douarnenez-partage-peche",
    "place": "douarnenez",
    "info": "dnz-i2047",
    "type": "note",
    "title": "À vérifier : le partage de la pêche à parts égales",
    "text": "La fiche dit que les cinq hommes d'équipage se partagent le revenu à parts égales. Le livre décrit un partage à Douarnenez plus complexe : la moitié des ventes revient au patron pour son bateau, ses filets, leur réparation et la rogue. Sur l'autre moitié, on retire la nourriture à bord et les boissons prises à terre, puis on divise en autant de parts que d'hommes (le patron compte pour un homme, le mousse pour les trois quarts), plus une part mise de côté pour les invalides de l'équipage. Le livre ne donne pas de date. À vérifier avant de corriger la fiche.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § note 18"
  },
  {
    "id": "dnz-concarneau-premieres-usines",
    "place": "concarneau",
    "info": "dnz-i2021",
    "type": "note",
    "title": "À vérifier : la première conserverie de Concarneau, 1840 ou 1851 ?",
    "text": "La fiche dit qu'à partir de 1851, les premières conserveries de sardine et de thon remplacent les presses. Le livre de Le Boulanger donne une première usine à Concarneau en 1840, celle de Lemarie, puis l'arrivée de Philippe et Canaud en 1851, d'Ouizille et de Pereire en 1854, et de Rabot en 1861. Les deux versions ne concordent pas : aucune n'est corrigée ici.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 63, 71"
  },
  {
    "id": "dnz-concarneau-pereire-palmer",
    "place": "concarneau",
    "info": "dnz-i2052",
    "type": "anecdote",
    "title": "L'usine Palmer des Pereire",
    "item": {
      "title": "L'usine Palmer des Pereire",
      "text": "En 1854, la Compagnie générale maritime des frères Pereire ouvre à Concarneau, au Passage Lanriec, un entrepôt de guano sud-américain et une fabrique de sardines à l'huile. En 1860, ils font démolir ces locaux presque neufs et transfèrent l'usine dans le quartier de la Croix. Ils la baptisent usine Palmer, du nom du château Palmer, propriété des Pereire dans le Bordelais. L'usine arme une trentaine de sardiniers, dont les noms rendent hommage aux savants : Berranger, Arago, Volta."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 231-232"
  },
  {
    "id": "dnz-port-du-guilvinec-premieres-usines",
    "place": "port-du-guilvinec",
    "info": "dnz-i2023",
    "type": "note",
    "title": "À vérifier : quand la conserve arrive-t-elle au Guilvinec ?",
    "text": "La fiche dit que les premières conserveries s'installent sur le port du Guilvinec en 1870. Le livre de Le Boulanger cite Le Guilvinec parmi les ports où des « fritures » apparaissent dans les années 1850, avant Douarnenez-Tréboul (1853), « par l'intermédiaire d'un Danois et d'un Nantais », sans date précise. À vérifier avant toute modification.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 71"
  },
  {
    "id": "dnz-quimper-visite-1858",
    "place": "quimper",
    "info": "dnz-i2035",
    "type": "note",
    "title": "À vérifier : la date de la visite impériale de 1858",
    "text": "La fiche dit que Napoléon III et l'impératrice Eugénie visitent Quimper le 2 août 1858. Le livre de Le Boulanger écrit que le commissaire de la Marine Mouflet est présenté au couple impérial « le 12 août 1858 », quand 78 embarcations de tous les ports de la région, dont douze chaloupes de Douarnenez, salueraient l'empereur sur l'Odet. Les deux dates ne concordent pas : aucune n'est corrigée ici.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 126"
  },
  {
    "id": "dnz-port-du-guilvinec-colonie-douarneniste",
    "place": "port-du-guilvinec",
    "info": "dnz-i2078",
    "type": "anecdote",
    "title": "Les Douarnenistes du Guilvinec",
    "item": {
      "title": "Les Douarnenistes du Guilvinec",
      "text": "En 1859, le patron Pencalet découvre près du Guilvinec des parages très fréquentés par le maquereau. Peu à peu, des familles de pêcheurs de Douarnenez s'y installent. Chaque année, vers mai, des camions à chevaux emportent les canots de pêche, les meubles et les enfants. La famille reste jusqu'à la mi-novembre, puis repart. Certains convertissent ce séjour temporaire en installation définitive. D'après D'Avigneau (1958), en cinquante ans, à la place d'une lande déserte, s'élève une agglomération de 4 500 habitants."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 25"
  },
  {
    "id": "dnz-douarnenez-fortunes-usiniers",
    "place": "douarnenez",
    "info": "dnz-i2080",
    "type": "anecdote",
    "title": "Deux mondes à Douarnenez",
    "item": {
      "title": "Deux mondes à Douarnenez",
      "text": "En 1870, les biens d'Auguste Chancerelle et de Mathilde Grivart atteignent 142 833 F : maisons, chevaux, barils de rogue, huile, parts de navires. En 1871, un autre mariage réunit 110 000 F entre les Chancerelle et les Granger. À la même époque, un soudeur gagne un peu plus de 500 F par an. En 1872, Joseph Chancerelle, qui avait tiré un « mauvais numéro » au tirage au sort du service militaire, se fait remplacer pour 2 000 F par Gilles-Marie Normant, maçon de Cléden-Cap-Sizun."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 32-38"
  },
  {
    "id": "dnz-douarnenez-algerie-1891",
    "place": "douarnenez",
    "info": "dnz-i2081",
    "type": "anecdote",
    "title": "Cinq chaloupes pour l'Algérie",
    "item": {
      "title": "Cinq chaloupes pour l'Algérie",
      "text": "En 1887, la chambre de commerce de Philippeville et la municipalité de Stora, en Algérie, demandent à l'État d'envoyer des pêcheurs bretons pour la pêche à la sardine. L'État refuse d'abord, puis accepte, après des pétitions de Douarnenistes. En 1891, cinq chaloupes douarnenistes sont chargées sur le pont d'un vapeur. La pêche est bonne pendant quatre ans, puis nulle la cinquième année : les pêcheurs rentrent au pays déçus. L'historien y voit une tentative de « colonisation maritime »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 46-47"
  },
  {
    "id": "dnz-douarnenez-arrete-1874",
    "place": "douarnenez",
    "info": "dnz-i2086",
    "type": "anecdote",
    "title": "Ne plus rien jeter par les fenêtres",
    "item": {
      "title": "Ne plus rien jeter par les fenêtres",
      "text": "Le 5 mars 1874, le maire Auguste Hurtel prend un arrêté sur la salubrité publique. Il interdit de jeter quoi que ce soit par les fenêtres et d'y déposer des immondices dans les rues. Le manque de latrines dans la plupart des maisons étant, dit-il, « la plus grande cause de l'intolérable malpropreté » de la ville, propriétaires et locataires ayant cour ou jardin doivent installer des fosses d'aisances avant le 1er juin 1874."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 72"
  },
  {
    "id": "dnz-plomarch-rue-1875",
    "place": "plomarch",
    "info": "dnz-i2088",
    "type": "anecdote",
    "title": "La rue des Plomarc'h et le maire exproprié",
    "item": {
      "title": "La rue des Plomarc'h et le maire exproprié",
      "text": "La rue des Plomarc'h est créée à partir de 1875 en reliant la rue du Coajou, en haut, et la rue de la Verdure, en bas. Le principe en est admis dès 1862. Mais un ancien maire, Daniélou, propriétaire de plusieurs parcelles sur le tracé, refuse de les céder. Il a été maire en 1855, puis de 1871 à 1873, il le sera encore de 1882 à 1888 et de 1892 à 1896. En 1875, son successeur Auguste Hurtel l'exproprie. La rue devient un axe extérieur qui dessert le port du Rosmeur sans passer par le centre : une sorte de rocade."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 78-79"
  },
  {
    "id": "dnz-douarnenez-tal-ar-groas",
    "place": "douarnenez",
    "info": "dnz-i2090",
    "type": "anecdote",
    "title": "Tal ar Groas, le forum de Douarnenez",
    "item": {
      "title": "Tal ar Groas, le forum de Douarnenez",
      "text": "La place de la Croix, Tal ar Groas en breton (« devant la croix »), est un carrefour de cinq routes. Selon un témoignage recueilli en breton, les manœuvres s'y asseyaient le matin avant d'aller travailler, et en cas de grève les gens s'y rassemblaient, assis au bord du trottoir, en attendant des nouvelles. En 1927, Mével la compare au forum des Romains : une petite place banale, grande comme un mouchoir de poche, avec une horloge qui sert de mur d'affichage. En 1924, Charles Tillon, pendant la grève, y affiche chaque matin les mots d'ordre de la CGTU, devant les quolibets des socialistes-libertaires."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 83-93"
  },
  {
    "id": "dnz-douarnenez-bonnomig",
    "place": "douarnenez",
    "info": "dnz-i2091",
    "type": "anecdote",
    "title": "Le Bonnomig de la place de la Croix",
    "item": {
      "title": "Le Bonnomig de la place de la Croix",
      "text": "En 1861, une fontaine publique est installée à la place d'une maison démolie, au centre de la Croix. Elle devient le principal point d'eau de la ville. Elle est surmontée du « Bonnomig », statuette d'un petit Égyptien que les Douarnenistes adoptent comme symbole. En 1888, une horloge à cinq pendules est dressée à côté. Les gens venus au marché y jetaient un coup d'œil pour voir s'ils n'avaient pas perdu trop de temps à bavarder."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 90-96"
  },
  {
    "id": "dnz-douarnenez-route-neuve",
    "place": "douarnenez",
    "info": "dnz-i2093",
    "type": "anecdote",
    "title": "« Faire la route Neuve »",
    "item": {
      "title": "« Faire la route Neuve »",
      "text": "La Route neuve, ouverte à partir de la place de la Croix, devient la promenade favorite des Douarnenistes : l'expression « faire la route Neuve » en est née. Elle passe par l'octroi, appelé « penn ar pont » (le bout du pont), et s'arrête au dernier réverbère, au Stankou. Plus tard s'ouvre près de ce réverbère le premier cinéma de la ville, la salle Venise."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 103"
  },
  {
    "id": "dnz-douarnenez-monte-au-ciel",
    "place": "douarnenez",
    "info": "dnz-i2095",
    "type": "anecdote",
    "title": "Pourquoi la rue Monte-au-Ciel ?",
    "item": {
      "title": "Pourquoi la rue Monte-au-Ciel ?",
      "text": "La rue Monte-au-Ciel s'appelait autrefois rue des Trépassés : les convois funèbres l'empruntaient pour mener les défunts de la chapelle Sainte-Hélène au cimetière de Ploaré. Selon le poète Roger Judrin, c'est « la seule rue que l'on monte en descendant ». Une école libre de filles y ouvre en 1869, au nom de Sœur Saint-Jean. Les sœurs du Saint-Esprit de Saint-Brieuc avaient été appelées par la municipalité dès 1854, avec 600 F par an."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 108"
  },
  {
    "id": "dnz-douarnenez-ecole-filles",
    "place": "douarnenez",
    "info": "dnz-i2096",
    "type": "anecdote",
    "title": "Une école pour les filles, parce qu'elles tiennent les comptes",
    "item": {
      "title": "Une école pour les filles, parce qu'elles tiennent les comptes",
      "text": "En 1829, Mlle Ducléguer ouvre à Douarnenez la première classe, avant la loi Guizot de 1833. En 1840, le maire plaide pour l'école des filles : « ce sont les femmes qui reçoivent le poisson et qui en prennent note, qui règlent le compte avec les saleuses, les ramailleuses, les tonneliers. C'est sur les femmes que repose tout le poids de l'administration. » Mlle Louise Lavaure reçoit 200 F par mois pour vingt petites filles, mais une quarantaine s'entassent parfois dans la pièce. L'école des garçons accueille 120 à 130 enfants, parfois 200 à 250 en trois classes."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 109-112"
  },
  {
    "id": "dnz-douarnenez-halles-eglise",
    "place": "douarnenez",
    "info": "dnz-i2100",
    "type": "anecdote",
    "title": "Les halles transformées en église",
    "item": {
      "title": "Les halles transformées en église",
      "text": "Le curé Yves Pouliquen fait poser la première pierre de l'église neuve le 20 avril 1873, mais les crédits manquent et la pierre reste seule pendant des mois. En 1874, le nouveau maire, Auguste Hurtel, lui prête les halles. Elles servent d'église provisoire les dimanches et jours de fête, sous le nom de Saint-Maurice, avec un autel et une chaire installés par adjudication. La première messe y est célébrée le 15 août 1875. Pendant ce temps, le curé est logé rue du Couëdic, dans une maison d'Auguste Chancerelle."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 133-143"
  },
  {
    "id": "dnz-douarnenez-tour-flastret",
    "place": "douarnenez",
    "info": "dnz-i2102",
    "type": "anecdote",
    "title": "« Tour flastret ! »",
    "item": {
      "title": "« Tour flastret ! »",
      "text": "L'église du Sacré-Cœur, consacrée en 1877, a un clocher inachevé. Selon un témoignage recueilli en breton, les gars de Tréboul criaient aux Douarnenistes : « Tour flastret ! », la tour écrasée. Les Douarnenistes répondaient : « Laer ar c'hilhog ! », voleurs de coq, car on ignorait où Tréboul avait trouvé le coq de son propre clocher. La flèche n'est construite qu'en 1939, soixante-deux ans après la consécration, par accord entre la municipalité et la paroisse. Le maire, Le Flanchec, qui avait été le plus grand pourfendeur d'ecclésiastiques du département, achève ainsi le chantier."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 149-154"
  },
  {
    "id": "dnz-douarnenez-annexion-1894",
    "place": "douarnenez",
    "info": "dnz-i2105",
    "type": "anecdote",
    "title": "Un territoire trop étroit",
    "item": {
      "title": "Un territoire trop étroit",
      "text": "Le 10 mars 1894, le maire Daniélou constate que Douarnenez, avec 69 hectares pour 11 000 habitants (14 000 en saison de pêche), a dû bâtir l'école primaire supérieure, l'abattoir, le cimetière, un lavoir et l'usine à gaz sur Ploaré. Il propose d'annexer la partie de Ploaré jusqu'au Ris. Les Ploaristes répondent d'un haussement d'épaules. Leurs maires sont des Halna du Fretay, de vieille noblesse installée au XVIIe siècle au manoir de Kerlouarnec : de 1810 à 1944, cette famille tient la mairie en alternance pendant 115 ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 164-169"
  },
  {
    "id": "dnz-douarnenez-mole-1906",
    "place": "douarnenez",
    "info": "dnz-i2108",
    "type": "anecdote",
    "title": "Le môle du Rosmeur s'écroule en 1906",
    "item": {
      "title": "Le môle du Rosmeur s'écroule en 1906",
      "text": "Le 22 et le 23 octobre 1906, une tempête fait s'effondrer une partie du môle du Rosmeur, à 90 mètres de son point d'origine. Le môle, décidé par un décret du 5 avril 1861, mesurait alors 285 mètres depuis son prolongement de 1886-1889. Les travaux de reconstruction sont menés en 1907."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 189, 198-199"
  },
  {
    "id": "dnz-douarnenez-garde-corps",
    "place": "douarnenez",
    "info": "dnz-i2109",
    "type": "anecdote",
    "title": "Huit ans pour un garde-corps",
    "item": {
      "title": "Huit ans pour un garde-corps",
      "text": "En juin 1894, le conseil municipal demande un garde-corps en fer sur le quai du petit môle, pour sécher les filets et éviter les accidents. Sans réponse, il redemande en février, le 31 mai et le 1er août 1896. Les Travaux maritimes s'y opposent, car l'ouvrage gênerait l'accostage. La décision est prise le 4 janvier 1901 et suivie d'effets en 1901-1902."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 194-195"
  },
  {
    "id": "dnz-plomarch-reserve-verte",
    "place": "plomarch",
    "info": "dnz-i2111",
    "type": "anecdote",
    "title": "Les môles refusés des Plomarc'h",
    "item": {
      "title": "Les môles refusés des Plomarc'h",
      "text": "Plusieurs fois, les marins et les élus de Douarnenez demandent un môle côté Plomarc'h. En 1892, le conseil municipal en réclame un qui parte des Plomarc'h. En 1908, les syndicats de marins-pêcheurs du Finistère en demandent un depuis la pointe du Goret. En 1911, les marins veulent un môle de 200 mètres et 350 mètres de quai à la pointe de Coataneach. L'administration refuse chaque fois. L'historien Jean-Michel Le Boulanger remarque qu'elle protège ainsi, sans le savoir, ce qui deviendra la « réserve verte » de Douarnenez : les Plomarc'h."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 190, 200-201"
  },
  {
    "id": "dnz-port-musee-port-rhu-1864",
    "place": "port-musee",
    "info": "dnz-i2112",
    "type": "anecdote",
    "title": "Le Port-Rhu en 1864 : onze types de bateaux",
    "item": {
      "title": "Le Port-Rhu en 1864 : onze types de bateaux",
      "text": "En 1864, 137 navires entrent au Port-Rhu : 65 lougres, 40 sloops, 18 goélettes, 4 bricks-goélettes, 3 chasse-marée, et un exemplaire de chaloupe, flambart, galiote, dogre, yacht et bisquine, soit onze types de bateaux. Treize navires étrangers (trois hollandais, dix norvégiens) apportent la rogue de Bergen, Christiansund ou Aalesund, ou du bois. La houille vient de Cardiff. En 1865, deux vapeurs brestois, le Paris-et-Londres et le Brestois, de l'armement Chevillote, ouvrent une ligne Brest-Bordeaux qui dure presque un siècle."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 215-224"
  },
  {
    "id": "dnz-douarnenez-theuriet-lansyer",
    "place": "douarnenez",
    "info": "dnz-i2117",
    "type": "anecdote",
    "title": "La Rome des paysagistes",
    "item": {
      "title": "La Rome des paysagistes",
      "text": "En 1881, l'écrivain André Theuriet se souvient de Douarnenez comme d'un bourg ignoré, où une vingtaine de peintres tout au plus venaient camper en été. Emmanuel Lansyer s'y installe en 1863 et y réalise l'essentiel de son œuvre. Cet été-là, il partage une maison avec toute une bande : Pablo Martinez, Georges Lafenestre, Jules Héreau, Sully Prudhomme, Hippolyte Moulin et José Maria de Hérédia. Le voyage à Douarnenez devient un pèlerinage, qu'on appelle « la Rome des paysagistes ». Virginie Demont-Breton, fille de Jules Breton, raconte que Lansyer se disait le Christophe Colomb du port, connu des industriels en sardines et des commis voyageurs en rogue de Norvège."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 237-244"
  },
  {
    "id": "dnz-douarnenez-vedeler",
    "place": "douarnenez",
    "info": "dnz-i2118",
    "type": "anecdote",
    "title": "Georges Vedeler, l'hôtelier des artistes",
    "item": {
      "title": "Georges Vedeler, l'hôtelier des artistes",
      "text": "Les artistes rencontrent la bourgeoisie locale à l'hôtel du Commerce, rue Jean-Bart. Son patron, Georges Vedeler, de nationalité norvégienne, passe pour le bienfaiteur des peintres : il pratique des prix modestes et un service à horaires spéciaux pour ces hôtes. Tout le Quartier latin connaît alors cette adresse."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 243"
  },
  {
    "id": "dnz-douarnenez-plage-des-dames",
    "place": "douarnenez",
    "info": "dnz-i2119",
    "type": "anecdote",
    "title": "La plage des Dames et le costume de bain complet",
    "item": {
      "title": "La plage des Dames et le costume de bain complet",
      "text": "La plage des Dames, à l'origine la grève du Pironic, est la première plage touristique de Douarnenez. Les demoiselles de bonne famille s'y baignent en jupon de dentelle. En 1871, le maire interdit de s'y baigner sans costume de bain complet, après des plaintes sur la tenue de certains baigneurs. Sur d'autres plages, les hommes doivent porter au moins un caleçon. Vers 1880, la revue Les Plages de France y décrit de grands arbres, des cabines de bain sur la rive et des gens qui y passent leurs matinées et leurs journées."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 245-250"
  },
  {
    "id": "dnz-douarnenez-communaux-treboul",
    "place": "douarnenez",
    "info": "dnz-i2122",
    "type": "anecdote",
    "title": "Un avis dans le porche de l'église, en juin 1872",
    "item": {
      "title": "Un avis dans le porche de l'église, en juin 1872",
      "text": "Le 16 et le 23 juin 1872, après la grand-messe, un avis est lu dans le porche de l'église de Tréboul-Poullan : tous les communaux de Tréboul seront vendus aux enchères. Ces landes (le Birou, le Rhun, le Roc'hou, Menez Poas) servaient à sécher les filets, à faire paître les vaches et les moutons, et à tirer des pierres. Les ventes ont lieu en juin 1874. Presque tous les acheteurs sont liés à la conserve : Gustave Le Guillou de Pénanros achète 46 des 109 parcelles pour 47 580 F. Les parcelles qui dominent la baie atteignent des prix très élevés. Pour l'historien, c'est ainsi que Tréboul devient une station touristique."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 262-282"
  },
  {
    "id": "dnz-douarnenez-hotels-treboul",
    "place": "douarnenez",
    "info": "dnz-i2126",
    "type": "anecdote",
    "title": "Les premiers hôtels de Tréboul",
    "item": {
      "title": "Les premiers hôtels de Tréboul",
      "text": "Au début du XXe siècle, les hôtels ouvrent un à un autour des Sables Blancs et de Saint-Jean, sur d'anciens communaux. L'hôtel des Sables Blancs est le premier, suivi de la pension de famille La Vacquinier, puis du Grand hôtel du Coteau et de la Mer en 1912. Le « bois d'Isis », lotissement huppé, est bâti sur les terres de Menez Rohou, avec des tennis. En 1898, la municipalité de Tréboul demande une recette des postes parce que les étrangers sont nombreux pendant la saison des bains."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 291-296"
  },
  {
    "id": "dnz-douarnenez-clairian-1843",
    "place": "douarnenez",
    "info": "dnz-i2025",
    "type": "anecdote",
    "title": "Clairian, installé à Tréboul dix ans avant sa conserverie",
    "item": {
      "title": "Clairian, installé à Tréboul dix ans avant sa conserverie",
      "text": "La première conserverie de Tréboul est ouverte début 1853 par le Nantais Eugène Clairian, mais il est installé dans la commune depuis longtemps. Le 19 mai 1843, sa société achète aux Chancerelle, à Nantes, un magasin qui deviendra l'usine. Il possède alors trois maisons avec presses et une ruine. En 1847, ses biens valent 31 000 F : à Douarnenez, une presse au Rosmeur et dix bateaux de pêche, dont La Proserpine, le Triton, Petit Maxime et La Fauvette, estimés ensemble 4 450 F. En 1852, il refuse avec six autres élus de prêter serment au prince-président Louis-Napoléon Bonaparte et quitte le conseil municipal."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 82-86"
  },
  {
    "id": "dnz-douarnenez-chancerelle-1868",
    "place": "douarnenez",
    "info": "dnz-i2041",
    "type": "anecdote",
    "title": "Robert Chancerelle et les pauvres",
    "item": {
      "title": "Robert Chancerelle et les pauvres",
      "text": "Robert Chancerelle, installé à Douarnenez dès 1835, meurt en 1868. Il a eu quinze enfants, dont trois morts jeunes. Selon une notice du Répertoire général de bibliographie bretonne, citée par Jean-Michel Le Boulanger, il aurait réuni ses onze enfants autour de son lit de mort pour leur demander de prélever chacun 1 000 F sur leur part d'héritage au profit des pauvres. Cette notice vante sa « probité commerciale légendaire ». C'est un récit édifiant, qu'aucune autre source ne confirme."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 154-155"
  },
  {
    "id": "dnz-douarnenez-ploare-village",
    "place": "douarnenez",
    "info": "dnz-i2099",
    "type": "anecdote",
    "title": "Ploaré, « simple village »",
    "item": {
      "title": "Ploaré, « simple village »",
      "text": "En 1869, Douarnenez demande à devenir paroisse à part entière. Le conseil municipal de Ploaré s'y oppose : son église est « des plus belles du diocèse », son clocher « un des plus beaux du Finistère », et Sainte-Hélène n'est qu'une petite chapelle de 300 places. En 1875, les Douarnenistes répondent par deux pétitions (380 et 93 signatures) : Ploaré n'est qu'un « simple village », alors que Douarnenez compte 6 000 habitants, 9 000 pendant quatre mois. Le décret du 3 juin 1875 leur donne gain de cause. Le maire Auguste Hurtel écrit sur sa note : « nous sommes paroissiens de Douarnenez »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 123-141"
  },
  {
    "id": "dnz-douarnenez-pors-laouen",
    "place": "douarnenez",
    "info": "dnz-i2039",
    "type": "anecdote",
    "title": "L'usine de Pors Laouen, 1866",
    "item": {
      "title": "L'usine de Pors Laouen, 1866",
      "text": "Le 10 décembre 1865, Wenceslas Chancerelle achète à Joséphine Delécluse, veuve Guéguen, un grand magasin appelé « la Poissonnerie », alors presse, avec son appentis et le terrain, pour 5 500 F. Il en fait en 1866 l'usine de Pors Laouen. La même année, le ferblantier Ispa et le négociant nantais Hippolyte Dubois obtiennent eux aussi l'autorisation d'ouvrir une friture au Rosmeur. Pour l'historien Jean-Michel Le Boulanger, la date de 1866 marque la naissance d'un nouveau Douarnenez."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les conserveries, naissance et développement",
        "url": "https://books.openedition.org/pur/11291"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. I, § 141-142, 154"
  },
  {
    "id": "dnz-douarnenez-macons-pouldavid",
    "place": "douarnenez",
    "info": "dnz-i2084",
    "type": "anecdote",
    "title": "Les maçons-pêcheurs de Pouldavid",
    "item": {
      "title": "Les maçons-pêcheurs de Pouldavid",
      "text": "Dans les décennies 1840 à 1860, de nombreux maçons et couvreurs, appelés par les chantiers de Douarnenez, s'installent rue de Pouldavid ou à Kérantré, à l'extérieur de la ville. À Pouldavid, ils forment bientôt un milieu social original de « maçons-pêcheurs » : ils maçonnent à terre, puis rejoignent les bateaux le temps de la saison de la sardine."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Douarnenez, ville industrielle",
        "url": "https://books.openedition.org/pur/11292"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. II, § 65"
  },
  {
    "id": "dnz-douarnenez-belugas",
    "place": "douarnenez",
    "info": "dnz-i3004",
    "type": "anecdote",
    "title": "La chasse aux « bélugas » de la baie",
    "item": {
      "title": "La chasse aux « bélugas » de la baie",
      "text": "Dans les années de crise, on accuse des « bélugas », de grands poissons de 10 à 12 pieds, de déchirer les filets et de faire fuir les sardines. Pour s'en débarrasser, on tire au fusil Lebel, on bombarde la baie, on répand du sang de bœuf sur l'eau, on lance des pétards et même une mitrailleuse lourde. Rien n'y fait, selon l'historien Jean-Michel Le Boulanger : la sardine ne revient pas."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 12"
  },
  {
    "id": "dnz-douarnenez-inscrits",
    "place": "douarnenez",
    "info": "dnz-i3010",
    "type": "anecdote",
    "title": "Le port de France qui comptait le plus de marins",
    "item": {
      "title": "Le port de France qui comptait le plus de marins",
      "text": "En 1927, Douarnenez compte 5 460 inscrits maritimes, c'est-à-dire des marins inscrits à l'administration de la Marine. C'est alors le plus grand nombre de tous les ports de France. Il ne cesse ensuite de baisser : 3 470 en 1937, 2 100 en 1954. Même à cette date, les chiffres donnés par l'historien Jean-Michel Le Boulanger placent encore Douarnenez en tête. La population vieillit : en 1938, quatre inscrits sur dix ont plus de 50 ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 44-45"
  },
  {
    "id": "dnz-douarnenez-pernes",
    "place": "douarnenez",
    "info": "dnz-i3013",
    "type": "anecdote",
    "title": "Les langoustes vertes du patron Pernes",
    "item": {
      "title": "Les langoustes vertes du patron Pernes",
      "text": "Vers 1910, le patron Pernes part du port avec son dundee Philanthrope vers les côtes du Rio de Oro, au sud du Maroc. Il y a appris que la langouste verte, peu vive, se cache dans le creux des rochers. Ses casiers ne ramènent rien. Il passe aux filets droits, retire la moitié des lièges et les lest au maximum. La pêche change : 6 langoustes le premier jour, 50 le deuxième, 600 le troisième et 1 100 le quatrième. Ce récit, tiré d'un témoignage cité en 1956, est discuté : l'historien note qu'il « semble attesté » que d'autres ont ouvert la voie (voir les pionniers Moalig Prins et Laurent Le Nouy)."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 52"
  },
  {
    "id": "dnz-douarnenez-moalig",
    "place": "douarnenez",
    "info": "dnz-i3014",
    "type": "anecdote",
    "title": "Les premiers Douarnenistes en Mauritanie",
    "item": {
      "title": "Les premiers Douarnenistes en Mauritanie",
      "text": "Qui a inauguré la pêche à la langouste sur les côtes d'Afrique ? Selon l'historien Jean-Michel Le Boulanger, il semble attesté que les premiers à partir pour la Mauritanie furent Jean-Baptiste Moallic, de Tréboul, surnommé « Moalig Prins », avec le Santez Anna, et Laurent Le Nouy, à bord de la Jeanne d'Arc. L'histoire du patron Pernes, souvent racontée, est donc à nuancer. Dès janvier 1911, un journal parle de bateaux de Douarnenez partis pêcher la langouste et la dorade vers Port-Étienne et le Cap-Blanc."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 53"
  },
  {
    "id": "dnz-douarnenez-touaregs",
    "place": "douarnenez",
    "info": "dnz-i3015",
    "type": "anecdote",
    "title": "« Les crustacés des Touaregs »",
    "item": {
      "title": "« Les crustacés des Touaregs »",
      "text": "À Douarnenez, les premières langoustes rapportées d'Afrique s'appellent « les crustacés des Touaregs ». En décembre 1911 et janvier 1912, huit navires douarnenistes partent vers ces côtes avec 64 inscrits maritimes à bord, chacun aidé d'une subvention de 19 200 F de l'État. En 1913, 33 langoustiers bretons arment pour l'Afrique de l'Ouest : 17 sont de Douarnenez."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 54 et n. 10"
  },
  {
    "id": "dnz-douarnenez-mauritanie-paye",
    "place": "douarnenez",
    "info": "dnz-i3016",
    "type": "anecdote",
    "title": "Pourquoi partir en Mauritanie ?",
    "item": {
      "title": "Pourquoi partir en Mauritanie ?",
      "text": "En 1913, la part d'un marin est de 550 F pour 45 jours à bord du Philanthrope, et de 1 000 F sur la Jeanne d'Arc. Or, la même année, un ouvrier ou un sardinier gagne à peu près 1 000 F en douze mois. L'attrait est évident. Chaque homme possède une centaine de filets. Le navire appartient au patron ou à sa famille, puis, après la guerre, à des quirataires : des actionnaires de la communauté locale qui financent le bateau."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 57-58"
  },
  {
    "id": "dnz-douarnenez-seigneurs",
    "place": "douarnenez",
    "info": "dnz-i3019",
    "type": "anecdote",
    "title": "Les « seigneurs de la mer »",
    "item": {
      "title": "Les « seigneurs de la mer »",
      "text": "Les langoustiers de Mauritanie ouvrent dès 1912-1913 l'ère des pêches non saisonnières. Avec les thoniers, les maquereautiers et les palangriers, ils font la réputation des marins de Douarnenez. En 1927, un auteur les appelle les « seigneurs de la mer ». Pour l'historien Jean-Michel Le Boulanger, cette réputation vient de leur façon d'inventer sans cesse de nouvelles pêches, sans quitter le bateau familial."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 62, 88"
  },
  {
    "id": "dnz-douarnenez-veuves",
    "place": "douarnenez",
    "info": "dnz-i3022",
    "type": "anecdote",
    "title": "Une part pour les veuves",
    "item": {
      "title": "Une part pour les veuves",
      "text": "Dans les années 1920, sur les bateaux qui pêchent le maquereau de dérive, jusqu'à 22 hommes embarquent : il vaut mieux moins de filets par homme que du chômage pour certains. Une veuve de pêcheur peut aussi faire embarquer ses filets sur un bateau. Elle reçoit alors une demi-part, l'autre demi-part allant à un homme embarqué sans filet. L'historien y voit « un vrai exemple de solidarité maritime »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 65"
  },
  {
    "id": "dnz-douarnenez-mont-war-su",
    "place": "douarnenez",
    "info": "dnz-i3025",
    "type": "anecdote",
    "title": "Mont war su : « aller sur le sud »",
    "item": {
      "title": "Mont war su : « aller sur le sud »",
      "text": "L'été, les sardiniers de Douarnenez partent dès le 15 juin pour la sardine de rogue, qu'ils pêchent dans les ports du sud : Belle-Île, Quiberon, l'île d'Yeu, les Sables-d'Olonne, La Rochelle, Royan, Arcachon. Ils disent « Mont war su », « aller sur le sud », en breton. Ils accompagnent ensuite la remontée du poisson jusqu'à la baie de Douarnenez, vers la Saint-Michel (fin septembre). La campagne s'achève en novembre ou en décembre, selon la présence de la sardine."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 72"
  },
  {
    "id": "dnz-douarnenez-criee",
    "place": "douarnenez",
    "info": "dnz-i3026",
    "type": "anecdote",
    "title": "La criée en breton, tous les jours",
    "item": {
      "title": "La criée en breton, tous les jours",
      "text": "Jusqu'en 1933, la vente du poisson se fait à Douarnenez en breton, aux enchères descendantes, dans une salle de la rue du Rosmeur louée à un conserveur, René Béziers. Elle a lieu chaque jour, même le dimanche et les jours de fête. Une seule règle pour ces jours-là : la vente ne commence pas avant la fin de la messe de 6 heures à Sainte-Hélène."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 78-79"
  },
  {
    "id": "dnz-douarnenez-marchadour",
    "place": "douarnenez",
    "info": "dnz-i3032",
    "type": "anecdote",
    "title": "Le premier moteur sur un canot de sardine",
    "item": {
      "title": "Le premier moteur sur un canot de sardine",
      "text": "Quand les petits canots reçoivent des moteurs, on proteste : « Ce n'est pas permis ! » Un marin se rappelle qu'on disait de Marc'hadour, le premier à s'équiper : « la sardine sent mauvais, il ne vendra pas son poisson ! » Mais, un jour sans vent, son petit canot pêche pendant que les autres n'avancent pas. Tous finissent par mettre un moteur. Ce souvenir est rapporté en 1988 par la revue Mémoire de la ville."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 98"
  },
  {
    "id": "dnz-douarnenez-deux-canots",
    "place": "douarnenez",
    "info": "dnz-i3033",
    "type": "anecdote",
    "title": "Un deuxième canot pour la sardine ?",
    "item": {
      "title": "Un deuxième canot pour la sardine ?",
      "text": "Avec le canot annexe, qui sert à pêcher, les pêcheurs décident qu'il n'y en aura qu'un par bateau sardinier (deux seulement aux Sables-d'Olonne). Des Tréboulistes en prennent deux et pêchent bien plus. On crie à l'indignation : « Vous allez ruiner la baie ! » Une réunion interdit le deuxième canot, et les Douarnenistes obtiennent gain de cause pour un an. L'année suivante, les deux canots se généralisent."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 99-100"
  },
  {
    "id": "dnz-douarnenez-lundi",
    "place": "douarnenez",
    "info": "dnz-i3034",
    "type": "anecdote",
    "title": "Le lundi à terre, pour protéger la baie",
    "item": {
      "title": "Le lundi à terre, pour protéger la baie",
      "text": "Dans les années 1920, les bateaux de Douarnenez doivent rester à terre le lundi, « tant le principe de limiter la pêche est sacré », écrit un témoin en 1926. Cet usage vient du souvenir d'effondrements de prix liés à la surproduction : à Douarnenez, on cherche à gérer la production au plus près et à protéger « sa » baie."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 102"
  },
  {
    "id": "dnz-douarnenez-saliou",
    "place": "douarnenez",
    "info": "dnz-i3035",
    "type": "anecdote",
    "title": "Le premier moteur d'une grande chaloupe, en 1924",
    "item": {
      "title": "Le premier moteur d'une grande chaloupe, en 1924",
      "text": "En 1924, François Saliou, patron palangrier, équipe sa chaloupe Jeanne (DZ 388) d'un moteur Bolinder. C'est un moteur à gas-oil qu'il faut chauffer avec une lampe, comme une lampe à souder : « Une grosse boule de feu », se rappelle un témoin. On le surnomme Boular Gamm. Le succès est tel que près d'une demi-douzaine de bateaux ont un moteur l'année suivante, et toute la communauté suit en deux ou trois ans. Pour économiser, on fait d'abord tourner les moteurs au pétrole, moins cher, avant de passer à l'essence."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 103-106"
  },
  {
    "id": "dnz-douarnenez-ecole",
    "place": "douarnenez",
    "info": "dnz-i3040",
    "type": "anecdote",
    "title": "L'école de pêche trop petite dès l'ouverture",
    "item": {
      "title": "L'école de pêche trop petite dès l'ouverture",
      "text": "L'École de navigation élémentaire et de pêche ouvre à Douarnenez le 20 novembre 1904. Il n'y a que 36 places, mais 58 marins adultes se présentent, avec presque autant d'enfants de 12 à 16 ans. Son directeur, M. Rivoal, organise dès le 10 décembre un cours le matin, de 8 h à 10 h, pour les marins qui ne peuvent suivre les cours du soir. Une revue y voit la preuve de l'empressement des marins pour l'étude de la navigation."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 136-138"
  },
  {
    "id": "dnz-douarnenez-abri",
    "place": "douarnenez",
    "info": "dnz-i3041",
    "type": "anecdote",
    "title": "L'Abri du marin et sa tisane d'eucalyptus",
    "item": {
      "title": "L'Abri du marin et sa tisane d'eucalyptus",
      "text": "L'Abri du marin de Douarnenez ouvre en octobre 1914, rue du Môle. Il fait partie d'une douzaine d'abris fondés par Jacques de Thézac, qui a aussi créé l'Almanach du Marin Breton. On y propose aux marins des cours de perfectionnement, des conférences, du cinéma, une bibliothèque, des ateliers et de la tisane d'eucalyptus : l'alcool y est interdit. Vers 1947, un rapport décrit l'Abri comme un lieu de repos pour les vieux marins ayant peu de ressources."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 139"
  },
  {
    "id": "dnz-douarnenez-tabarka",
    "place": "douarnenez",
    "info": "dnz-i3044",
    "type": "anecdote",
    "title": "Des pêcheurs de Douarnenez à Tabarka",
    "item": {
      "title": "Des pêcheurs de Douarnenez à Tabarka",
      "text": "En 1892, quarante pêcheurs bretons, dont huit de Douarnenez, arrivent avec femmes et enfants à La Goulette, près de Tunis, pour fonder une colonie de pêche. Chacun a reçu 100 F pour acheter des filets, mais ils n'ont ni filet ni bateau. Le consul les loge à l'hôtel, puis ils reçoivent 65 F par mois. Ils sont livrés à eux-mêmes et abandonnent Tabarka en 1892-1893. La société de pêche est liquidée en 1894, après avoir tiré quelques maigres ressources de l'élevage de porcs dans les forêts de Kroumirie. D'autres colonies bretonnes en Algérie (cap Matifou, 62 familles) n'en comptent plus que vingt en 1906."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, La grande crise",
        "url": "https://books.openedition.org/pur/11293"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. III, § 151-152, 166"
  },
  {
    "id": "dnz-douarnenez-soudeur",
    "place": "douarnenez",
    "info": "dnz-i3048",
    "type": "anecdote",
    "title": "Souder les boîtes à la main",
    "item": {
      "title": "Souder les boîtes à la main",
      "text": "Avant les machines, chaque boîte de conserve est fermée par un soudeur. Avec un fer et un petit bâton d'étain, il fait fondre le métal tout le long du couvercle. La boîte est ensuite ébouillantée : si elle siffle, il y a un trou, et elle est perdue. En été, quand la sardine arrive, les soudeurs travaillent presque nuit et jour : on leur porte leur souper le soir, et ils travaillent souvent jusqu'à 23 h 30 avant de reprendre à 6 heures. En hiver, ils n'ont pas de travail. Ce témoignage est publié dans la revue Tud ha bro en 1982."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 1-2"
  },
  {
    "id": "dnz-douarnenez-syndicat1896",
    "place": "douarnenez",
    "info": "dnz-i3053",
    "type": "anecdote",
    "title": "Un syndicat de soudeurs dès 1896",
    "item": {
      "title": "Un syndicat de soudeurs dès 1896",
      "text": "Le 5 mars 1896, les ouvriers ferblantiers-boîtiers de Douarnenez créent leur chambre syndicale, pour se défendre contre l'arrivée des machines. Le 1er avril 1896, la Fédération des ouvriers ferblantiers-boîtiers de France est fondée à Chantenay, près de Nantes, avec 1 600 membres. Les syndicats se développent ensuite sur toute la côte sud."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 26"
  },
  {
    "id": "dnz-douarnenez-greve1896",
    "place": "douarnenez",
    "info": "dnz-i3054",
    "type": "anecdote",
    "title": "La grève des soudeurs de juin 1896",
    "item": {
      "title": "La grève des soudeurs de juin 1896",
      "text": "En juin 1896, les soudeurs demandent 0,25 F de plus de l'heure et un nouveau règlement. Le 28 juin, ils déclarent la grève générale : 18 usines sur 19 s'arrêtent, avec 230 soudeurs en grève sur 232. Les conserveurs cessent d'acheter du poisson, et les pêcheurs ne travaillent plus pendant huit jours. La tension est vive : les troupes sont appelées mais n'entrent pas dans la ville, et à Tréboul, les soudeurs qui veulent manifester devant l'usine Chancerelle se retirent devant les marins hostiles. Le 6 juillet, un compromis limite l'embauche d'apprentis. Les femmes soudeuses, moins payées, sont renvoyées."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 27-32"
  },
  {
    "id": "dnz-douarnenez-masson",
    "place": "douarnenez",
    "info": "dnz-i3056",
    "type": "anecdote",
    "title": "Le saccage de l'usine Masson, 14 juillet 1902",
    "item": {
      "title": "Le saccage de l'usine Masson, 14 juillet 1902",
      "text": "Le 14 juillet 1902, 500 à 600 personnes se réunissent salle Lozac'h. Le drapeau rouge porte « Vive la main-d'œuvre » et « À bas les machines », puis il est replié. Le cortège part au son de deux clairons. Sur le port, il passe près de l'usine Masson, qui vient d'installer des machines à sertir les boîtes. En quelques minutes, sans préméditation, les soudeurs la saccagent. Plusieurs sont arrêtés et condamnés à de la prison. Les dégâts sont estimés à 75 000 F, et 250 000 boîtes ont été défoncées. Les ouvriers restent ensuite longtemps sur la place du Leurré, étonnés de leur geste, partagés entre fierté et crainte."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 38"
  },
  {
    "id": "dnz-douarnenez-poincon",
    "place": "douarnenez",
    "info": "dnz-i3059",
    "type": "anecdote",
    "title": "Le poinçon du soudeur",
    "item": {
      "title": "Le poinçon du soudeur",
      "text": "Autrefois, chaque soudeur marque ses boîtes d'un trait de poinçon personnel. Si une boîte est mal soudée ou bombée, elle est mise sur son compte. Mais elle n'est pas jetée : elle est ressoudée, puis vendue comme sardines de seconde qualité. Une sertisseuse, en 1902, ferme 300 à 400 boîtes à l'heure, contre 60 à 70 pour un bon soudeur."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 41"
  },
  {
    "id": "dnz-douarnenez-caira",
    "place": "douarnenez",
    "info": "dnz-i3063",
    "type": "anecdote",
    "title": "« Toutes les machines on les brisera »",
    "item": {
      "title": "« Toutes les machines on les brisera »",
      "text": "En 1909, les soudeurs refusent les machines à sertir. Dans les manifestations, on chante une Carmagnole adaptée : « Ça ira, ça ira, ça ira, toutes les machines on les brisera. » À Concarneau, des machines sont détruites en une nuit. Le ministre Viviani rappelle aux ouvriers qu'ils n'ont pas le droit de briser des machines, et dit aux patrons : « vous n'avez pas le droit de briser des existences humaines ». Les soudeurs seront pourtant vaincus : dès 1911, les sertisseuses arrivent à Douarnenez sans grande opposition."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 61, 64"
  },
  {
    "id": "dnz-douarnenez-1909",
    "place": "douarnenez",
    "info": "dnz-i3065",
    "type": "anecdote",
    "title": "1909, l'année terrible",
    "item": {
      "title": "1909, l'année terrible",
      "text": "En 1909, la grève des soudeurs contre les machines se mêle à celle des marins, qui protestent contre l'effondrement du prix de la sardine. Début octobre, un cortège conduit par François Stéphan, dit « Fanch Al Lagad », du syndicat des marins, veut entrer dans les usines. Le préfet et quinze gendarmes l'en empêchent. Il y a des blessés, et le maire, François Pencalet, marin-pêcheur, démissionne. Le 10 octobre, un contrat est signé entre usiniers et marins. Aux élections partielles qui suivent, deux candidats socialistes, Stéphan et Guyader, sont élus."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 68-75"
  },
  {
    "id": "dnz-douarnenez-troupes",
    "place": "douarnenez",
    "info": "dnz-i3066",
    "type": "anecdote",
    "title": "Un soldat pour dix Douarnenistes",
    "item": {
      "title": "Un soldat pour dix Douarnenistes",
      "text": "En 1909, Douarnenez, qui compte alors 13 500 habitants, accueille jusqu'à 1 400 soldats : fantassins, dragons et gendarmes. Cela fait un militaire pour dix habitants, enfants et vieillards compris. Ils sont là pour garder les usines et les machines. Tous les ports de pêche sont alors occupés par l'armée. Le général Jourdy cite ensuite à l'ordre du corps d'armée ceux qui ont maintenu l'ordre."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 84"
  },
  {
    "id": "dnz-douarnenez-heure1905",
    "place": "douarnenez",
    "info": "dnz-i3068",
    "type": "anecdote",
    "title": "1905 : le travail à l'heure",
    "item": {
      "title": "1905 : le travail à l'heure",
      "text": "Au début du XXe siècle, les ouvrières sont payées « au mille » de sardines travaillées. Mais un mille peut en compter 1 100 ou 1 200, et les femmes soupçonnent les patrons de les voler. En 1905, elles réclament d'être payées à l'heure. Le 11 février, l'usinier Charles Chancerelle accepte le principe, et ses confrères le suivent le 16. Plusieurs refusent ensuite d'appliquer l'accord, et des ouvrières sont renvoyées. Un référendum et une guerre d'affiches opposent le syndicat « rouge » à un syndicat « jaune » proche des patrons. Le 17 juillet, 965 femmes votent pour le travail à l'heure, 21 contre. Louis de Pénanros accepte le principe le 25 août 1905."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 89-93"
  },
  {
    "id": "dnz-douarnenez-belbeoch",
    "place": "douarnenez",
    "info": "dnz-i3069",
    "type": "anecdote",
    "title": "Enfant de Marie et au syndicat « rouge »",
    "item": {
      "title": "Enfant de Marie et au syndicat « rouge »",
      "text": "En 1905, des prêtres refusent l'absolution aux ouvrières qui réclament le travail à l'heure. Marie Belbéoch signe alors une affiche : « Je suis Enfant de Marie et je crois en Dieu, personne ne m'empêchera de pratiquer. Néanmoins, je suis venue à votre syndicat « rouge » parce que les patrons, qui se disent religieux, ne le sont pas. » Elle appelle les autres femmes à se syndiquer « sans renoncer à leurs croyances »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 93-95"
  },
  {
    "id": "dnz-douarnenez-gloaguen",
    "place": "douarnenez",
    "info": "dnz-i3071",
    "type": "anecdote",
    "title": "Une sardinière reçue à Moscou",
    "item": {
      "title": "Une sardinière reçue à Moscou",
      "text": "En 1927, pour les dix ans de la révolution d'octobre, Catherine Gloaguen, veuve de pêcheur de Douarnenez, est reçue à Moscou par le président de la République des Soviets, Kalinine. La CGT unitaire organise le voyage. Les autorités soviétiques et la CGTU saluent en elle la victoire des sardinières bretonnes, à l'issue de la « grève de la misère » de l'hiver 1924-1925."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 99"
  },
  {
    "id": "dnz-douarnenez-velly",
    "place": "douarnenez",
    "info": "dnz-i3073",
    "type": "anecdote",
    "title": "Le maire démis pour ne pas habiter la ville",
    "item": {
      "title": "Le maire démis pour ne pas habiter la ville",
      "text": "En décembre 1919, les socialistes prennent la mairie de Douarnenez avec Fernand Le Goïc, professeur. Après le congrès de Tours (fin 1920), la majorité du conseil rejoint le parti communiste, mais Le Goïc reste à la SFIO. Le 25 février 1921, le Conseil d'État le démet de son mandat pour non-résidence. Il vient alors habiter Douarnenez et est réélu conseiller. Les communistes, majoritaires, élisent maire Sébastien Velly, tapissier de 43 ans : la première fois en France qu'un communiste est élu maire. Velly meurt le 18 juillet 1924 d'une phtisie galopante."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 102"
  },
  {
    "id": "dnz-douarnenez-velly-date",
    "place": "douarnenez",
    "info": "dnz-i3074",
    "type": "note",
    "title": "À vérifier : quand Sébastien Velly est-il élu maire ?",
    "text": "La fiche date l'élection de Sébastien Velly de juillet 1921. Le livre de Jean-Michel Le Boulanger la place après les élections partielles qui suivent l'éviction du maire Le Goïc par le Conseil d'État (25 février 1921), sans donner de mois. À confirmer avant toute correction de la fiche.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 102"
  },
  {
    "id": "dnz-douarnenez-flanchec-bio",
    "place": "douarnenez",
    "info": "dnz-i3076",
    "type": "anecdote",
    "title": "Un maire « laissé pour compte de Lambé »",
    "item": {
      "title": "Un maire « laissé pour compte de Lambé »",
      "text": "Daniel Le Flanchec est né à Trédrez, près de Lannion, a grandi à Landerneau et s'était installé à Lambézellec, près de Brest. Avant 1914, il soutenait la Bande à Bonnot. Élu maire de Douarnenez le 7 octobre 1924, à 43 ans, il est attaqué sur une affiche comme « laissé pour compte de Lambé ». Il répond : « Ils disent : pas d'étrangers à la mairie. Tas de farceurs, alors que le recteur, le percepteur, le receveur, les mareyeurs et les voleurs sont soit de Saint-Thégonnec ou de Tombouctou, mais défendent l'intérêt de leur classe et nous autres, le nôtre. »"
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 104, 177"
  },
  {
    "id": "dnz-douarnenez-debut-greve",
    "place": "douarnenez",
    "info": "dnz-i3079",
    "type": "note",
    "title": "À vérifier : le premier jour de la grève de 1924",
    "text": "La fiche place le débrayage chez Carnaud le vendredi 21 novembre 1924. Le livre de Jean-Michel Le Boulanger dit que les femmes de chez Carnaud débrayent le 20 novembre, que le mouvement se généralise le 24 et que toutes les usines sont en grève le 25. À confirmer.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 107-108"
  },
  {
    "id": "dnz-douarnenez-nb-grevistes",
    "place": "douarnenez",
    "info": "dnz-i3082",
    "type": "note",
    "title": "À vérifier : combien de grévistes en 1924 ?",
    "text": "La fiche parle de 2 100 grévistes, dont 1 600 femmes. Le livre de Jean-Michel Le Boulanger évoque « trois mille ouvriers et ouvrières en grève » et un cortège de trois mille personnes le 15 décembre. Les chiffres peuvent compter des groupes différents (grévistes, soutiens, familles) : à confirmer.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 114"
  },
  {
    "id": "dnz-douarnenez-besoin",
    "place": "douarnenez",
    "info": "dnz-i3083",
    "type": "anecdote",
    "title": "« C'était le besoin »",
    "item": {
      "title": "« C'était le besoin »",
      "text": "Des témoins de la grève de 1924 se souviennent. « C'était le besoin. On n'arrivait pas. Douarnenez a eu beaucoup de misère. » Une enfant raconte : « Quand j'avais mangé ma soupe, ma mère m'envoyait chercher un peu de café à l'épicerie. Quand je voyais toutes les boîtes de conserve sur l'étagère ! J'avais faim, j'aurais bien mangé tout ça. » Une autre précise : « C'était une grève pour le besoin. On n'était pas politique. On allait à la messe de neuf heures. » Ces témoignages ont été recueillis par Martin (1994)."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 115-117"
  },
  {
    "id": "dnz-douarnenez-soupe",
    "place": "douarnenez",
    "info": "dnz-i3085",
    "type": "anecdote",
    "title": "La soupe de sprat des grévistes",
    "item": {
      "title": "La soupe de sprat des grévistes",
      "text": "Pendant la grève de 1924, les marins se relaient pour aller en mer et rapportent du sprat. Avec ce poisson, on fait la soupe populaire, servie dans la cantine scolaire mise à disposition par la municipalité : 413 grévistes viennent dès le premier jour, le 29 novembre. En décembre, 2 000 à 2 200 repas complets sont servis chaque jour. À partir du 27 décembre, les lundis, mercredis et vendredis, on distribue aussi des vivres à emporter. Tout cela grâce aux souscriptions des journaux et des syndicats de toute la France."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 119-120, 172"
  },
  {
    "id": "dnz-douarnenez-procession",
    "place": "douarnenez",
    "info": "dnz-i3086",
    "type": "anecdote",
    "title": "La « procession » quotidienne des grévistes",
    "item": {
      "title": "La « procession » quotidienne des grévistes",
      "text": "Pendant la grève de 1924, la journée suit un rythme. Le matin, on timbre les cartes de grève pour toucher les secours, payés salle de la Justice. Chaque jour, une « procession » défile : les femmes âgées aux cheveux blancs en tête, puis le drapeau rouge, le commissaire de police et le garde-champêtre. « Et on chantait, on chantait », raconte Charles Tillon. D'autres surveillent les usines, tiennent les cantines à l'ancienne école, achètent ou « chinent » des vivres dans les campagnes : « ceux de l'intendance, comme disait de Gaulle »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 121-122"
  },
  {
    "id": "dnz-douarnenez-suspension",
    "place": "douarnenez",
    "info": "dnz-i3087",
    "type": "anecdote",
    "title": "Le maire suspendu après l'affaire du pont",
    "item": {
      "title": "Le maire suspendu après l'affaire du pont",
      "text": "Le 4 décembre 1924, un camionneur veut déposer des conserves à la gare, au bout du pont qui relie Douarnenez à Tréboul. Des grévistes barrent la route. Le maire Le Flanchec et le député parisien Henriet, ceints de leurs écharpes, tentent d'arrêter les chevaux. Il y a des cris et des bousculades. Le maire dit que les gendarmes ont chargé, les gendarmes disent l'inverse. Le lendemain à 18 heures, le préfet suspend Le Flanchec pour un mois. Son adjoint Le Cossec assure l'intérim. Le Flanchec continue pourtant à parler dans la rue, et sa popularité grandit."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 123-124"
  },
  {
    "id": "dnz-douarnenez-angele",
    "place": "douarnenez",
    "info": "dnz-i3088",
    "type": "anecdote",
    "title": "La « belle Angèle » et l'hôtel de Bretagne",
    "item": {
      "title": "La « belle Angèle » et l'hôtel de Bretagne",
      "text": "Pendant la grève de 1924, les militants venus de Paris logent chez la « belle Angèle », gérante du vieil hôtel de Bretagne, près de la place de la Croix. Les patrons se réunissent à deux pas, à l'hôtel de France, rue Jean-Bart. Le journaliste Daniel Renoult, de L'Humanité, envoie chaque jour sa chronique. Passent aussi le député Henriet, Simonin, Lucie Colliard et un jeune des Jeunesses communistes, Charré, qui crée une section."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 125-126"
  },
  {
    "id": "dnz-douarnenez-godard",
    "place": "douarnenez",
    "info": "dnz-i3090",
    "type": "anecdote",
    "title": "Trois ouvrières chez le ministre",
    "item": {
      "title": "Trois ouvrières chez le ministre",
      "text": "Le 15 décembre 1924, trois mille personnes accompagnent à la gare la délégation de grévistes qui part pour Paris. Trois ouvrières rencontrent le ministre du Travail, Justin Godard : Anna Julien, caoutchouteuse chez Carnaud, Morvan et Alexia Pocquet. Elles sont accompagnées de deux secrétaires de la CGTU et de Lucie Colliard. Elles posent pour la une de L'Humanité. Les patrons n'ont rien cédé. Le même jour, un langoustier est perdu en Mauritanie : trois matelots et un jeune mousse ne reviendront plus au port du Rosmeur."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 128"
  },
  {
    "id": "dnz-plomarch-cachin",
    "place": "plomarch",
    "info": "dnz-i3094",
    "type": "anecdote",
    "title": "Marcel Cachin raconte la ville d'Ys aux Plomarc'h",
    "item": {
      "title": "Marcel Cachin raconte la ville d'Ys aux Plomarc'h",
      "text": "Pendant la grève de 1924, Marcel Cachin, figure du jeune parti communiste, vient à Douarnenez. Selon Charles Tillon, il « parlait breton » et les femmes de Douarnenez l'adoraient. Il se promène longuement aux Plomarc'h et, devant la baie, raconte la légende de la ville d'Ys. Sa canne brandie, il revit la destinée de Dahut et du roi Gradlon."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 136"
  },
  {
    "id": "dnz-douarnenez-attentat",
    "place": "douarnenez",
    "info": "dnz-i3096",
    "type": "anecdote",
    "title": "Le soir du 1er janvier 1925",
    "item": {
      "title": "Le soir du 1er janvier 1925",
      "text": "Il pleut sur Douarnenez ce jour de l'an 1925. À 18 heures, Le Flanchec chante au café L'Aurore, devant la Croix, à l'angle des rues Duguay-Trouin et Jean-Jaurès, avec son neveu et le député Henriet. On le demande : des coups de feu éclatent. Le maire est à terre, son neveu gravement blessé. On pense Le Flanchec mort, mais il est transporté à Quimper et vivra. La foule met à sac l'hôtel de France. Les dirigeants de la grève improvisent un meeting aux halles pour détourner la foule des maisons d'usiniers. En 1926, le préfet reconnaîtra leur « attitude responsable »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 139-143"
  },
  {
    "id": "dnz-douarnenez-retour",
    "place": "douarnenez",
    "info": "dnz-i3098",
    "type": "anecdote",
    "title": "Le retour de Le Flanchec, sans voix",
    "item": {
      "title": "Le retour de Le Flanchec, sans voix",
      "text": "Le 5 janvier 1925, Le Flanchec revient à Douarnenez. Dix mille manifestants l'attendent à la gare. Debout sur une estrade, il ne peut pas parler : la balle lui a traversé le cou et abîmé les cordes vocales. Un millimètre, peut-être, a séparé la vie de la mort. Son extraordinaire voix de tribun, qui tonnait sous les halles, est réduite à un souffle. Des ouvrières chantent pour lui : « Notre maire n'est pas mort, car il vit encore. »"
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 147-148"
  },
  {
    "id": "dnz-douarnenez-chansons",
    "place": "douarnenez",
    "info": "dnz-i3100",
    "type": "anecdote",
    "title": "Les chansons de la grève pour Le Flanchec",
    "item": {
      "title": "Les chansons de la grève pour Le Flanchec",
      "text": "Après l'attentat du 1er janvier 1925, les ouvrières de la conserverie chantent pour leur maire : « On racontait dans Douarnenez, que Le Flanchec était enterré. Non, non, non, non, notre maire n'est pas mort, car il vit encore. » Sur l'air d'un cantique, elles ajoutent : « C'est Le Flanchec, c'est notre père, c'est Le Flanchec, c'est notre Roi. » Chaque jour de la grève, les cortèges avaient chanté « C'est Le Flanchec, c'est notre maire »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 151-152"
  },
  {
    "id": "dnz-douarnenez-date-accord",
    "place": "douarnenez",
    "info": "dnz-i3099",
    "type": "note",
    "title": "À vérifier : la date de l'accord de janvier 1925",
    "text": "La fiche indique un accord signé le 6 janvier 1925 chez le juge de paix, avec reprise du travail le 8. Le livre de Jean-Michel Le Boulanger place la démission des plus durs du syndicat patronal le 7 janvier, puis l'acceptation du contrat par le nouveau bureau le lendemain, soit au 46e jour de grève. La fiche dit aussi l'accord fêté le 7 janvier. À confirmer.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 150"
  },
  {
    "id": "dnz-douarnenez-enfant-de-marie",
    "place": "douarnenez",
    "info": "dnz-i3105",
    "type": "anecdote",
    "title": "Gréviste et Enfant de Marie",
    "item": {
      "title": "Gréviste et Enfant de Marie",
      "text": "Pendant la grève de 1924, les ouvrières vont à la messe le matin et aux meetings le soir. Selon Charles Tillon, le comité de grève, élu par la foule des grévistes, écarte tout ce qui pourrait diviser : « Toutes allaient à la messe. » Quand Lucie Colliard se laisse aller à de l'anticléricalisme dans une réunion, une petite sardinière lui dit : « Ne touchez pas à la religion, madame, parce que si je suis gréviste, je suis Enfant de Marie. » L'anecdote est rapportée à l'Assemblée nationale par le député Jadé. Une ouvrière se souvient : « Il y avait quelque chose à l'église ? On allait toutes à l'église chanter. »"
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 168-171"
  },
  {
    "id": "dnz-douarnenez-pencalet",
    "place": "douarnenez",
    "info": "dnz-i3106",
    "type": "anecdote",
    "title": "Trouver une candidate : Joséphine Pencalet",
    "item": {
      "title": "Trouver une candidate : Joséphine Pencalet",
      "text": "Aux municipales de mai 1925, la liste de Le Flanchec présente une femme. Charles Tillon raconte que le plus dur fut de trouver une citoyenne qui accepte de jouer les « suffragettes, comme en Angleterre ». « Pas un ménage n'accepta le sacrifice. » Seule une veuve, Joséphine Pencalet, veuve du marin Le Ray, se dévoua : elle avait souvent porté le drapeau rouge, savait se moquer des menaces du préfet, trinquer avec les pêcheurs et rembarrer les blagueurs. Elle fait partie des dix premières femmes élues en France lors des municipales des 3 et 10 mai 1925."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 174-175"
  },
  {
    "id": "dnz-douarnenez-proces",
    "place": "douarnenez",
    "info": "dnz-i3108",
    "type": "anecdote",
    "title": "Les briseurs de grève acquittés",
    "item": {
      "title": "Les briseurs de grève acquittés",
      "text": "En octobre 1925 s'ouvre le procès des « assassins du premier janvier ». Les jurés sont douze Léonards (originaires du Léon), aucun n'est ouvrier, et les témoins sont malmenés. Les « jaunes » sont acquittés. Toute la gauche, les syndicats et même le journal Ouest-Éclair s'indignent, sans résultat."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 178"
  },
  {
    "id": "dnz-douarnenez-drapeau",
    "place": "douarnenez",
    "info": "dnz-i3110",
    "type": "anecdote",
    "title": "Le drapeau du 20 juin 1940",
    "item": {
      "title": "Le drapeau du 20 juin 1940",
      "text": "Selon l'historien Jean-Michel Le Boulanger, l'ancien maire Daniel Le Flanchec, toujours en fonction, refuse à deux reprises de ramener le drapeau français quand les Allemands arrivent à Douarnenez, le 20 juin 1940. Il est aussitôt destitué et quitte la ville pour vivre près de Lannion. Vendu aux nazis par sa compagne, il meurt à Buchenwald. L'historien juge ce geste « rarissime »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les turbulences sociales",
        "url": "https://books.openedition.org/pur/11295"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IV, § 181"
  },
  {
    "id": "dnz-ile-tristan-projets1919",
    "place": "ile-tristan",
    "info": "dnz-i3114",
    "type": "anecdote",
    "title": "Un grand port prévu entre l'île et le Flimiou",
    "item": {
      "title": "Un grand port prévu entre l'île et le Flimiou",
      "text": "En 1919, l'État annonce un crédit de 200 millions de francs pour les ports de pêche. Douarnenez demande sa part. Trois projets sont étudiés : prolonger le grand môle de 200 m, bâtir un port en eau profonde à Tréboul (le souhait de la chambre de commerce de Quimper), ou fermer la passe entre le rocher du Flimiou et l'île Tristan. Les marins choisissent le deuxième, le 19 mai 1919. Il coûterait plus de 20 millions de francs, selon l'État. Adopté à l'unanimité par le conseil municipal en février 1920, il est finalement abandonné en 1927."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 3-8"
  },
  {
    "id": "dnz-douarnenez-refus1927",
    "place": "douarnenez",
    "info": "dnz-i3116",
    "type": "anecdote",
    "title": "1927 : la ville refuse son grand port",
    "item": {
      "title": "1927 : la ville refuse son grand port",
      "text": "Après huit ans de discussions, le conseil municipal, composé en grande partie de marins-pêcheurs, vote le 17 février 1927 l'abandon « pur et simple » du port en eau profonde près de l'île Tristan. Les collectivités avaient pourtant réuni l'argent : 3 050 000 F pour l'État, 2 millions pour le département, un million pour la ville. Le conseil exigeait que les deux tiers soient payés par l'État, pour que « ce ne soient pas toujours les pêcheurs qui paient ». Les prix ayant monté (de 6,1 à 7,55 millions de francs), le conseil renonce, alors qu'on lui proposait une taxe de 2 % au plus sur le poisson débarqué. Le 11 août 1927, l'État annule son engagement. Un projet plus modeste, avec deux môles abritant le vieux port, ne sera confié à une entreprise qu'en octobre 1937."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 27-45"
  },
  {
    "id": "dnz-locronan-danielou",
    "place": "locronan",
    "info": "dnz-i3119",
    "type": "anecdote",
    "title": "Un maire de Locronan, sous-secrétaire d'État à la Marine marchande",
    "item": {
      "title": "Un maire de Locronan, sous-secrétaire d'État à la Marine marchande",
      "text": "Daniélou, maire républicain de Locronan, fils et petit-fils de maires de Douarnenez, devient sous-secrétaire d'État à la Marine marchande. Le 14 décembre 1925, il fixe la participation de l'État à la moitié du coût du grand port de Douarnenez. Mais la municipalité de Douarnenez refuse. Quand il n'est plus en poste, un Lorientais, M. Le Nail, lui succède. Les crédits prévus pour Douarnenez vont alors à Lorient-Keroman, dont la construction est décidée en 1927. Selon l'historien Jean-Michel Le Boulanger, une occasion est perdue."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 29, 60"
  },
  {
    "id": "dnz-douarnenez-buvettes",
    "place": "douarnenez",
    "info": "dnz-i3120",
    "type": "anecdote",
    "title": "Un bistrot par équipage",
    "item": {
      "title": "Un bistrot par équipage",
      "text": "Au Rosmeur, chaque équipage a son café. « Il y a près de 500 buvettes à Douarnenez, presque une par équipage. On s'y retrouve en famille avant, après la pêche, on y partage les gains, on s'y réconforte après des nuits de mer parfois terribles. On y contracte aussi des dettes », rapporte la revue Ar Vag (1978). Ce système crée une fidélité entre chaque équipage et son bistrot. Pour l'historien Jean-Michel Le Boulanger, les cafetiers ont pesé pour que le port ne soit pas déplacé loin du Rosmeur."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 57-58"
  },
  {
    "id": "dnz-douarnenez-chaine",
    "place": "douarnenez",
    "info": "dnz-i3121",
    "type": "anecdote",
    "title": "La chaîne traversière du Rosmeur",
    "item": {
      "title": "La chaîne traversière du Rosmeur",
      "text": "Le 8 octobre 1924, cinq thoniers viennent d'être jetés à la côte. Les pêcheurs demandent une chaîne tendue entre le môle et le vivier du Rosmeur. Quand un bateau dérive, son ancre doit s'accrocher à la chaîne avant que le navire ne soit projeté sur les roches. L'alignement est choisi avec les usagers, à 200 m de l'extrémité du môle. Les travaux ont lieu en 1925. Le port abrite alors environ 700 chaloupes et canots et une quarantaine de bateaux de 25 à 100 tonneaux. La chaîne est remplacée par une neuve en 1935."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 47-48, 65"
  },
  {
    "id": "dnz-plomarch-echouages",
    "place": "plomarch",
    "info": "dnz-i3122",
    "type": "anecdote",
    "title": "Des bateaux jetés sur les falaises, entre les Plomarc'h et le Ris",
    "item": {
      "title": "Des bateaux jetés sur les falaises, entre les Plomarc'h et le Ris",
      "text": "Le port du Rosmeur est mal abrité. La houle, renvoyée par la côte, rend le plan d'eau incertain. En 1918, trois thoniers sont jetés sur les falaises entre les Plomarc'h et le Ris. En 1926, c'est une goélette. En 1930, un thonier et trois chaloupes à moteur. Les ingénieurs réclament un grand port protégé : le môle abri de 200 m ne sera construit que de 1956 à 1958."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 65"
  },
  {
    "id": "dnz-ile-tristan-carriere",
    "place": "ile-tristan",
    "info": "dnz-i3128",
    "type": "anecdote",
    "title": "1938 : une carrière sur l'île Tristan",
    "item": {
      "title": "1938 : une carrière sur l'île Tristan",
      "text": "En 1938, le chantier du nouveau port de Douarnenez doit prendre ses enrochements à la pointe de l'île Tristan, où l'on ouvre une carrière. Les Beaux-Arts, la commission supérieure des sites et la commission départementale ont donné leur accord. Mais le propriétaire de l'île, Jacques Richepin, fils du poète Jean Richepin, engage une procédure. L'affaire fait grand bruit : Paris-Soir titre le 12 octobre 1938 : « On détruit l'île où Tristan aima Yseult. » L'ingénieur en chef répond que le fort et le phare resteront, et que l'opération fait économiser 1,5 million de francs."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 86-88"
  },
  {
    "id": "dnz-ile-tristan-polemique",
    "place": "ile-tristan",
    "info": "dnz-i3130",
    "type": "anecdote",
    "title": "L'île Tristan et la légende de la ville engloutie",
    "item": {
      "title": "L'île Tristan et la légende de la ville engloutie",
      "text": "En 1938, la carrière de l'île Tristan fait polémique. Les marins de Tréboul défendent la pointe, abri naturel d'une flottille de 180 bateaux. Le maire Daniel Le Flanchec écrit : « Qu'on laisse cette île bien tranquillement, reposer dans les flots. » Le propriétaire, François Richepin, ajoute qu'avec d'autres extractions « l'île Tristan tout entière sera engloutie sous les flots, à l'instar de telle autre cité bretonne de la légende ». Il propose aussi aux Ponts et Chaussées de prendre la carrière toute proche de Poullan."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 92-99"
  },
  {
    "id": "dnz-ile-tristan-petition",
    "place": "ile-tristan",
    "info": "dnz-i3131",
    "type": "anecdote",
    "title": "La pétition « Sauver l'île Tristan »",
    "item": {
      "title": "La pétition « Sauver l'île Tristan »",
      "text": "Le 8 décembre 1938, le journal Le Temps publie une pétition « Sauver l'île Tristan », lancée par la Société pour l'esthétique générale de la France. Elle est signée par de nombreuses personnalités, dont 33 membres de l'Institut, parmi lesquelles Georges Duhamel et le général Weygand : « La beauté de notre pays est le plus grand de nos biens ». Vingt jours plus tard, le 27 décembre 1938, le Conseil d'État ordonne l'arrêt de l'extraction. La carrière du Mont, à Poullan, la remplace dès janvier 1939, avec un surcoût de près de 3 millions de francs. Pour l'historien, l'affaire est un moment où la notion de patrimoine naît dans le débat public."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 100-104"
  },
  {
    "id": "dnz-douarnenez-usines-date",
    "place": "douarnenez",
    "info": "dnz-i3137",
    "type": "note",
    "title": "À vérifier : les 18 usines et les 1 850 salariés, en 1933 ou en 1947 ?",
    "text": "La fiche dit : « En 1933, 18 usines emploient encore jusqu'à 1 850 personnes ». Le livre de Jean-Michel Le Boulanger donne ces mêmes chiffres, 18 usines de conserves et 1 850 travailleurs, pour l'année 1947. À confirmer auprès d'une troisième source avant de corriger la fiche.",
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 122-124"
  },
  {
    "id": "dnz-douarnenez-republique",
    "place": "douarnenez",
    "info": "dnz-i3140",
    "type": "anecdote",
    "title": "La « République de Douarnenez »",
    "item": {
      "title": "La « République de Douarnenez »",
      "text": "Dans la baie, les Douarnenistes défendent le filet droit contre la bolinche, filet tournant. Leur baie, disent-ils, n'est pas un simple plan d'eau : ils la voient jusqu'à la ligne Saint-Mathieu-pointe du Van. En 1941, l'administration interdit le filet tournant à l'est d'une ligne Pen-Hir-Luguéné. L'arrêté du 16 juin 1951 fixe la limite du Toulinguet à la pointe du Van, en passant par la Parquette, la Basse Vieille et Tévennec. Pour les bolincheurs, la baie est interdite et son entrée devient un territoire frontière avec « la République de Douarnenez », expression de l'administrateur Jean Bélingard."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 134-136, 143"
  },
  {
    "id": "dnz-douarnenez-1951",
    "place": "douarnenez",
    "info": "dnz-i3141",
    "type": "anecdote",
    "title": "Octobre 1951 : des pommes de terre dans la baie",
    "item": {
      "title": "Octobre 1951 : des pommes de terre dans la baie",
      "text": "Les 8, 9 et 10 octobre 1951, des bolincheurs d'Audierne et du Guilvinec entrent dans la baie de Douarnenez. Une centaine de pinasses à filets droits et cinq thoniers les attendent, les empêchent de pêcher et les poursuivent jusque dans la zone autorisée, au nord du raz de Sein. Les tangons de thoniers démâtent deux pinasses, dont La Jeanine d'Audierne. Selon la presse, des coups de fusil auraient été tirés. Des pommes de terre, elles, ont certainement servi de projectiles. Des vedettes de l'inscription maritime et un navire de la Marine nationale, Le Grenadier, sillonnent la baie."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 137"
  },
  {
    "id": "dnz-douarnenez-record1954",
    "place": "douarnenez",
    "info": "dnz-i3145",
    "type": "anecdote",
    "title": "1954 : record de sardines, puis disette",
    "item": {
      "title": "1954 : record de sardines, puis disette",
      "text": "En 1954, Douarnenez pêche 5 465 tonnes de sardines, record absolu du port, qui redevient le premier port sardinier de France. Ouest-France titre : « Et vive le filet droit ». L'année suivante, la sardine disparaît : 387 tonnes seulement sont débarquées, puis 74 tonnes en 1957. Les ports finistériens reçoivent des crédits de solidarité. Douarnenez, « le port le plus touché », touche 4,1 millions de francs."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 144"
  },
  {
    "id": "dnz-douarnenez-1958",
    "place": "douarnenez",
    "info": "dnz-i3147",
    "type": "anecdote",
    "title": "18 août 1958 : 110 tonnes de sardines dans le port",
    "item": {
      "title": "18 août 1958 : 110 tonnes de sardines dans le port",
      "text": "Le 18 août 1958, les pinasses douarnenistes bloquent les entrées du port avec des chaînes et des amarres, pavillon tricolore au mât. Un bolincheur du Guilvinec, Le Patriote (110 CV), coupe une amarre et entre. D'autres le suivent, dont le Jean-Claude d'Audierne. Les chaînes se rompent, le bastingage de la Petite Thérèse est enfoncé et le mât du Jouet des flots brisé. Sur les quais, une foule bloque les intrus. Pêcheurs, bolincheurs et touristes se bombardent de sardines : 110 tonnes sont jetées dans le port. « J'te dis pas l'odeur quand elles ont commencé à flotter », se rappelle un témoin. Les pertes sont estimées à dix ou douze millions de francs."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 147"
  },
  {
    "id": "dnz-douarnenez-gaby",
    "place": "douarnenez",
    "info": "dnz-i3148",
    "type": "anecdote",
    "title": "« Tonton Gaby », jambe amputée en 1958",
    "item": {
      "title": "« Tonton Gaby », jambe amputée en 1958",
      "text": "Le 1er octobre 1958, des bolincheurs entrent dans la baie et vendent à la criée avant le retour des sardiniers. On place des troncs d'arbres sur les accès au port pour retenir les camions. Gaby Quéméner, secrétaire du syndicat CGT et conseiller municipal, ordonne à un camionneur de s'arrêter. Le camion accélère et passe sur sa jambe. Il est hospitalisé et amputé. Le lendemain, les dragueurs de mines de la Marine nationale mouillent devant le port. Le ministre supprime les limites de pêche en baie à partir du 1er janvier 1959."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 150-151"
  },
  {
    "id": "dnz-port-musee-bolchevicks",
    "place": "port-musee",
    "info": "dnz-i3150",
    "type": "anecdote",
    "title": "Les « chantiers bolchevicks » du Port-Rhu",
    "item": {
      "title": "Les « chantiers bolchevicks » du Port-Rhu",
      "text": "Les premiers Douarnenistes à pêcher à la bolinche dans la baie sont des Tréboulistes. Jean Poriel arme le Carpe Diem dès 1957. François Ralec a la Marie-Josèphe, Jean Nouy la Petite Sainte. Pierre Lastennet, lui, a le Massabielle, construit en 1951 aux « chantiers bolchevicks », sur le Port-Rhu. En 1958, pendant la « guerre de la bolinche », ils restent pourtant hors de la baie, pêchant en baie de Concarneau et vendant à Camaret ou Audierne : « On était interdit de séjour à Douarnenez », dit l'un d'eux."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le port de pêche",
        "url": "https://books.openedition.org/pur/11296"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. V, § 153"
  },
  {
    "id": "dnz-douarnenez-70ha",
    "place": "douarnenez",
    "info": "dnz-i4002",
    "type": "anecdote",
    "title": "La plus petite commune du Finistère",
    "item": {
      "title": "La plus petite commune du Finistère",
      "text": "Quand Douarnenez devient commune en 1790, on lui attribue seulement 70 hectares. En 1921, plus de 12 000 habitants s'y entassent. Elle reste, avec les îles à part, la plus petite commune du département. Lors de l'enquête de 1926 sur son extension, le commissaire enquêteur note que la ville n'a sur son territoire ni gare, ni cimetière, ni école primaire supérieure, ni usine à gaz, ni abattoirs. Elle déborde peu à peu sur Ploaré, Tréboul et Pouldavid. Les quatre communes ne fusionnent qu'en 1945."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Déclin démographique et banalisation urbaine",
        "url": "https://books.openedition.org/pur/11298"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VI, § 8, 11"
  },
  {
    "id": "dnz-douarnenez-centre",
    "place": "douarnenez",
    "info": "dnz-i4009",
    "type": "anecdote",
    "title": "Le vieux Douarnenez se vide",
    "item": {
      "title": "Le vieux Douarnenez se vide",
      "text": "Vers 1911, le quartier du port, Douarnenez-centre, compte 13 753 habitants, soit 57 % de l'agglomération. En 1990, il n'en compte plus que 3 893, soit 23,65 % des 16 457 habitants de l'ensemble. Les logements se sont construits ailleurs, à Ploaré et à Tréboul, et la mairie, la poste et les affaires maritimes ont quitté le centre. En 1990, la population de Tréboul est de 5 550 habitants."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Déclin démographique et banalisation urbaine",
        "url": "https://books.openedition.org/pur/11298"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VI, § 31-33"
  },
  {
    "id": "dnz-douarnenez-bolomig",
    "place": "douarnenez",
    "info": "dnz-i4013",
    "type": "anecdote",
    "title": "Le Bolomig, symbole de la ville",
    "item": {
      "title": "Le Bolomig, symbole de la ville",
      "text": "Le Bolomig est une statuette de style égyptien posée sur une fontaine de la place de la Croix. Elle est installée en 1861, l'année où l'eau arrive à Douarnenez-centre. En 1932, l'automobile la chasse. Elle revient en 1990, quand le centre devient en partie piéton. L'historien Jean-Michel Le Boulanger y voit le seul symbole de la ville, mais qui ne peut plus tenir ce rôle depuis que le centre s'est vidé. En mars 1997, lors de la manifestation « Douarnenez debout ! », un autocollant est collé sur son ventre."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Déclin démographique et banalisation urbaine",
        "url": "https://books.openedition.org/pur/11298"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VI, § 59"
  },
  {
    "id": "dnz-douarnenez-matra",
    "place": "douarnenez",
    "info": "dnz-i4016",
    "type": "anecdote",
    "title": "Quand la sardine n'est plus le premier employeur",
    "item": {
      "title": "Quand la sardine n'est plus le premier employeur",
      "text": "Dans les années 1990, le premier employeur de Douarnenez est Matra Communication, avec près de 550 salariés. L'usine, installée à Lannugat, a repris en 1979 l'usine de téléphones Depaepe, ouverte en 1972. Elle fabrique des Minitels, puis des visiophones et des radios de défense. Selon Jean-Michel Le Boulanger, c'est la première fois dans l'histoire de la ville qu'une activité maritime ne tient pas cette première place."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Déclin démographique et banalisation urbaine",
        "url": "https://books.openedition.org/pur/11298"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VI, § 75-76"
  },
  {
    "id": "dnz-douarnenez-debits",
    "place": "douarnenez",
    "info": "dnz-i4021",
    "type": "anecdote",
    "title": "Un débit de boissons pour 112 habitants",
    "item": {
      "title": "Un débit de boissons pour 112 habitants",
      "text": "Vers 1960, les enquêtes de Nicole Piriou et de Jean-Pierre Dubois comptent à Douarnenez un débit de boissons pour 112 habitants, contre un pour 339 en moyenne nationale. Les commerces d'alimentation sont aussi plus nombreux qu'ailleurs, un pour 113 habitants contre un pour 129. Les chercheurs y voient l'héritage d'une ville composée de quatre bourgs, chacun avec ses commerces."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Déclin démographique et banalisation urbaine",
        "url": "https://books.openedition.org/pur/11298"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VI, § 47"
  },
  {
    "id": "dnz-douarnenez-pois",
    "place": "douarnenez",
    "info": "dnz-i4027",
    "type": "anecdote",
    "title": "Des petits pois dans les conserveries",
    "item": {
      "title": "Des petits pois dans les conserveries",
      "text": "Dès les années 1910, huit usines de Douarnenez et de Tréboul mettent aussi en boîte des petits pois, achetés aux paysans du cap Sizun, du Porzay et du nord du pays bigouden. La campagne dure cinq à six semaines, en juin. Les légumes demandent beaucoup d'eau pour être lavés, or la ville en manque : en juin 1921, une sécheresse suspend la mise en boîte. En juillet 1929, la sardine arrive en pleine saison des pois. Certaines usines préfèrent finir les pois et n'achètent plus de poisson, ce qui conduit les pêcheurs à ne plus prendre la mer. L'écrivain Auguste Dupouy s'en inquiète dans La Dépêche de Brest du 4 juillet 1929."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 7"
  },
  {
    "id": "dnz-douarnenez-musique",
    "place": "douarnenez",
    "info": "dnz-i4030",
    "type": "anecdote",
    "title": "De la musique à l'usine Béziers",
    "item": {
      "title": "De la musique à l'usine Béziers",
      "text": "Le 12 septembre 1931, La Dépêche de Brest visite l'usine Béziers de la rue d'Ys, où près de 200 femmes étêtent, cuisent et mettent en boîte la sardine. La direction vient d'y installer un poste de TSF, un amplificateur et des haut-parleurs, ainsi qu'un microphone pour transmettre les ordres. Le soir, quand la fatigue gagne les équipes, la musique est diffusée dans l'atelier, et des chanteuses viennent reprendre les refrains à la mode devant le micro. Le journal salue une « œuvre moralisatrice » destinée, pense-t-il, à se généraliser."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 10"
  },
  {
    "id": "dnz-douarnenez-sud",
    "place": "douarnenez",
    "info": "dnz-i4033",
    "type": "anecdote",
    "title": "Les ouvrières parties travailler au Pays basque",
    "item": {
      "title": "Les ouvrières parties travailler au Pays basque",
      "text": "Entre les deux guerres, quand la sardine manque ou que les usines du sud ont besoin de bras, des femmes de Douarnenez et de Tréboul partent travailler à Ciboure (où les Chancerelle s'installent en 1917), à Saint-Jean-de-Luz (Béziers, 1927) ou chez Paulet. Elles voyagent en train par groupes, avec des changements à Quimper, Nantes et Bordeaux. Une ancienne se souvient : « On partait à 4 heures d'ici et on arrivait le lendemain à midi. » Elles logent six mois en dortoir, dans des lits de fer. Certaines familles interdisent le départ de leurs filles. D'autres jeunes femmes se marient sur place avec des Basques. Même les contremaîtresses et les gérants viennent du Finistère."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 15"
  },
  {
    "id": "dnz-douarnenez-delecluse",
    "place": "douarnenez",
    "info": "dnz-i4036",
    "type": "anecdote",
    "title": "Emmanuel Delécluse, maire et archéologue",
    "item": {
      "title": "Emmanuel Delécluse, maire et archéologue",
      "text": "Emmanuel Delécluse, maire de Douarnenez de 1896 à 1905, préside la chambre de commerce et est vice-président de la Société archéologique du Finistère. Passionné de mégalithes et de ruines gallo-romaines, il parle breton avec aisance. À sa mort, en 1931, le président de la Société archéologique, Henri Waquet, écrit que personne ne connaissait mieux que lui les environs de Douarnenez et qu'il avait un sentiment très vif « des choses bretonnes ». L'auteur du livre rappelle qu'il ne représentait pas tous les conserveurs, dont beaucoup ne partageaient pas cette culture."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 18"
  },
  {
    "id": "dnz-douarnenez-guerre",
    "place": "douarnenez",
    "info": "dnz-i4038",
    "type": "anecdote",
    "title": "Des conserveurs dans la Résistance",
    "item": {
      "title": "Des conserveurs dans la Résistance",
      "text": "Sous l'Occupation, les conserveries doivent livrer une partie de leur production au ravitaillement et à l'occupant. Certaines livrent aussi des caisses de poisson aux maquis de la région. Paul-Édouard Paulet, Jean Leray et Victor Audren fils partent pour l'Angleterre. Georges, Paul et Gonzague Chancerelle entrent dans la Résistance intérieure. Faute de poisson, on met en boîte d'autres produits, comme des « oreillons d'abricot »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 19"
  },
  {
    "id": "dnz-douarnenez-olive",
    "place": "douarnenez",
    "info": "dnz-i4042",
    "type": "anecdote",
    "title": "Sardine à l'huile d'olive, ou à l'huile d'olive pure ?",
    "item": {
      "title": "Sardine à l'huile d'olive, ou à l'huile d'olive pure ?",
      "text": "Au début des années 1950, deux étiquettes existent. « Sardine à l'huile d'olive pure » est réservée à un poisson cuit puis recouvert d'huile d'olive. Si la sardine est cuite dans de l'huile d'arachide, puis recouverte d'huile d'olive, elle devient « sardine à l'huile d'olive ». L'arachide vient alors d'Afrique-Occidentale française, l'olive d'Espagne, d'Italie, de Tunisie ou d'Algérie. Les usines de France consomment alors environ 7 000 tonnes d'huile par an."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 24"
  },
  {
    "id": "dnz-douarnenez-maroc",
    "place": "douarnenez",
    "info": "dnz-i4044",
    "type": "anecdote",
    "title": "Les sardines congelées du Maroc",
    "item": {
      "title": "Les sardines congelées du Maroc",
      "text": "En 1961, un groupe de conserveurs, dont le Douarnéniste Paulet (120 ouvrières saisonnières et 10 ouvriers permanents), décide d'importer des sardines congelées du Maroc. 835 tonnes sont débarquées à Douarnenez, l'équivalent de 40 % du tonnage de sardines de rogue de l'année. Elles arrivent surtout en mars-juin et en octobre-décembre, quand la pêche locale est creuse. Le prix est très inférieur, la qualité aussi. Pour Jean-Michel Le Boulanger, c'est l'une des premières fractures de l'équation ancienne : pêche du port égale produit des usines."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 28-29"
  },
  {
    "id": "dnz-douarnenez-froid",
    "place": "douarnenez",
    "info": "dnz-i4046",
    "type": "anecdote",
    "title": "La fin du travail de nuit",
    "item": {
      "title": "La fin du travail de nuit",
      "text": "Pendant un siècle, les femmes d'usine travaillent quand le poisson arrive, de jour comme de nuit. Les chambres froides changent cela dans les années 1950-1960. Elles permettent de congeler et d'importer, donc de donner du travail toute l'année, et rien n'oblige plus à travailler la nuit. L'auteur parle de « rupture radicale » : le temps du travail ne dépend plus de la fraîcheur du poisson. En ce début des années 1960, l'usine reste pourtant très locale : sur 139 employés de Leray, quatre seulement n'habitent pas Douarnenez."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 32"
  },
  {
    "id": "dnz-port-musee-lebris",
    "place": "port-musee",
    "info": "dnz-i4048",
    "type": "anecdote",
    "title": "Du garage de la rue Grivart au musée",
    "item": {
      "title": "Du garage de la rue Grivart au musée",
      "text": "L'usine Le Bris naît en 1951 dans un garage de la rue Grivart. Joseph Le Bris, fils d'un menuisier devenu mareyeur vers 1925, et son épouse y produisent, avec un autoclave et une sertisseuse, 350 à 360 caisses de 100 boîtes la première année. Ils passent au thon au naturel en 1955, puis s'installent fin 1956 à Port-Rhu (50 postes). Ils mettent en boîte des haricots verts de 1961 à 1965, puis des sardines congelées du Maroc. L'usine emploie jusqu'à 156 salariés en 1977 et ferme dans les années 1980. En 1985, ses bâtiments de la place de l'Enfer accueillent le musée du Marin, devenu le Musée du bateau."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 36"
  },
  {
    "id": "dnz-douarnenez-hother",
    "place": "douarnenez",
    "info": "dnz-i4057",
    "type": "anecdote",
    "title": "Quatre nations au Port-Rhu, en juillet 1914",
    "item": {
      "title": "Quatre nations au Port-Rhu, en juillet 1914",
      "text": "En juillet 1914, le Port-Rhu voit cohabiter quatre pays. Un brick allemand, le Hother, un trois-mâts danois, l'Acta, une goélette hollandaise, l'Agatha, et une goélette norvégienne, le Nordstiernen, viennent de livrer des barils de rogue de Bergen, l'appât de la sardine. Une goélette française, La Bretonne, armée par le conserveur concarnois Billette, apporte aussi de la rogue de Bergen. Le sloop Notre-Dame-de-Rumengol, commandé par Muzellec, décharge des voliges venues du Faou. Trente-cinq bateaux entrent dans la ria ce mois-là. La guerre met fin à ce trafic international."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 2-3"
  },
  {
    "id": "dnz-douarnenez-record1934",
    "place": "douarnenez",
    "info": "dnz-i4059",
    "type": "anecdote",
    "title": "Le record du Port-Rhu : 393 navires en 1934",
    "item": {
      "title": "Le record du Port-Rhu : 393 navires en 1934",
      "text": "Le record d'entrées de navires au Port-Rhu date de 1934 : 393 bateaux, presque tous français. On compte 302 dundees (voiliers à deux mâts), 46 vapeurs, 22 sloops, 11 bateaux à moteur, 10 goélettes, un trois-mâts et un cotre. Quelques caboteurs, qui font la liaison Brest-Douarnenez deux ou trois fois par mois, gonflent ce chiffre. En 1937, les entrées retombent à 295. Le dundee Reine-Léontine fréquente le port pendant vingt ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 8-9"
  },
  {
    "id": "dnz-douarnenez-manoeuvres",
    "place": "douarnenez",
    "info": "dnz-i4063",
    "type": "anecdote",
    "title": "« Nous ne sommes pas des manœuvres »",
    "item": {
      "title": "« Nous ne sommes pas des manœuvres »",
      "text": "Dans un texte de 1927, le docteur Mével raconte une scène vue sur le quai du Port-Rhu, un hiver de misère où les femmes faisaient la queue à la mairie pour les secours. Un charbonnier accoste. Le capitaine propose cent sous à des marins pour deux heures de déchargement. Le groupe reste immobile. L'un d'eux répond avec un léger haussement d'épaules : « Nous ne sommes pas des manœuvres. » Mével y voit une fierté de pêcheur, qui se contente de « labourer le champ de la mer ». L'auteur du livre en tire que le port de commerce n'a jamais été vraiment intégré à la communauté de Douarnenez."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 13-14"
  },
  {
    "id": "dnz-port-musee-chaloupes",
    "place": "port-musee",
    "info": "dnz-i4065",
    "type": "anecdote",
    "title": "Aucune des 600 chaloupes ne subsiste",
    "item": {
      "title": "Aucune des 600 chaloupes ne subsiste",
      "text": "Au début du XXe siècle, Douarnenez compte environ 600 chaloupes sardinières. Il n'en reste aucune. Pour l'historien Jean-Michel Le Boulanger, un bateau est un outil de travail, forcément éphémère. C'est ce constat qui pousse l'association Treizour, fondée en 1979, à collecter les bateaux qui pourrissent sur les grèves et dans les vases. La chaloupe An Eostig, construite en 1992, est donc une reproduction."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 34"
  },
  {
    "id": "dnz-ile-tristan-voile",
    "place": "ile-tristan",
    "info": "dnz-i4070",
    "type": "anecdote",
    "title": "L'île Tristan, centre de voile manqué",
    "item": {
      "title": "L'île Tristan, centre de voile manqué",
      "text": "En 1965, l'État veut créer des centres régionaux de voile. Douarnenez se porte candidate et pense à l'île Tristan, à l'entrée du futur port de plaisance. Le propriétaire, M. Richepin, refuse de vendre, même après une intervention du préfet. Le conseil municipal autorise l'expropriation le 11 juin 1966. Le maire Camille Réaud juge qu'il faut « mettre dans la balance » les quelques jours que M. Richepin passe à Douarnenez et l'intérêt de toute la jeunesse. Mais l'État choisit Beg Rohu, dans le Morbihan, et l'île reste privée."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 28"
  },
  {
    "id": "dnz-ile-tristan-conservatoire",
    "place": "ile-tristan",
    "info": "dnz-i4071",
    "type": "anecdote",
    "title": "Une île difficile à acquérir",
    "item": {
      "title": "Une île difficile à acquérir",
      "text": "Le 12 octobre 1990, le Conservatoire du littoral obtient une déclaration d'utilité publique pour acheter l'île Tristan. Il invoque le risque immobilier et le mauvais état de l'île, qui avait beaucoup souffert de l'ouragan de 1987. Un des propriétaires, Christian Richepin, conteste : l'île est déjà site classé depuis 1934. Le tribunal administratif lui donne raison, mais le Conseil d'État permet finalement l'acquisition. À l'époque, l'île n'est visitable que quelques jours par an, sous le contrôle du propriétaire."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 112-113"
  },
  {
    "id": "dnz-port-musee-expo80",
    "place": "port-musee",
    "info": "dnz-i4073",
    "type": "anecdote",
    "title": "Des usines transformées en musée",
    "item": {
      "title": "Des usines transformées en musée",
      "text": "En 1980, l'association Treizour organise sa première exposition dans une ancienne conserverie, l'usine Guy. En 1981, la revue Le Chasse-Marée et la fédération régionale pour le patrimoine maritime s'installent à Douarnenez. En 1985, le musée du Marin prend place dans l'usine Le Bris, place de l'Enfer. Il devient municipal et reçoit un conservateur. À côté, les Ateliers de l'Enfer forment aux métiers de la charpente marine."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 36-38"
  },
  {
    "id": "dnz-port-musee-projet87",
    "place": "port-musee",
    "info": "dnz-i4075",
    "type": "anecdote",
    "title": "« Douarnenez-port de mer » : le projet de 1987",
    "item": {
      "title": "« Douarnenez-port de mer » : le projet de 1987",
      "text": "En mars 1987, Le Chasse-Marée, la fédération régionale pour le patrimoine maritime et Treizour remettent à la mairie un dossier de 61 pages intitulé « Douarnenez-port de mer ». Il évoque un parc de loisirs marins, un port-musée et un centre des produits de la mer, avec trois ports (pêche, cabotage, yachts avec un yacht-club sur pilotis) et 500 000 visiteurs par an. Le Télégramme titre : « Un grand projet douarneniste » et Ouest-France : « un rêve incontournable ». Les auteurs reconnaissent que c'est une vision idéale, sans contraintes."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 40"
  },
  {
    "id": "dnz-port-musee-dz88",
    "place": "port-musee",
    "info": "dnz-i4076",
    "type": "anecdote",
    "title": "Douarnenez 88 : 800 bateaux au Rosmeur",
    "item": {
      "title": "Douarnenez 88 : 800 bateaux au Rosmeur",
      "text": "En 1988, la fête Douarnenez 88 réunit 800 bateaux au Rosmeur et, selon le livre, entre 350 000 et 500 000 visiteurs. L'éclairagiste douarnéniste Yann Kersalé illumine le port. Ce succès convainc l'État et la Région : en février 1989, l'avant-projet de port traditionnel, estimé à 47,50 millions de francs, est inscrit au contrat de plan."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 43"
  },
  {
    "id": "dnz-port-musee-insalubre",
    "place": "port-musee",
    "info": "dnz-i4078",
    "type": "anecdote",
    "title": "Le Port-Rhu, ria « insalubre » et « aber » unique",
    "item": {
      "title": "Le Port-Rhu, ria « insalubre » et « aber » unique",
      "text": "Avant les travaux, la ria du Port-Rhu est classée « insalubre » par arrêté préfectoral de 1980, car la conserverie Paulet, en amont, y rejette ses eaux. L'association de défense du site soutient que le Port-Rhu est le seul aber du littoral finistérien entièrement situé dans une zone urbaine. Le tribunal administratif rejette son recours : c'est un espace portuaire déjà aménagé. L'argument est celui d'une association opposée au projet, et la fiche ne le mentionne pas."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 50-52"
  },
  {
    "id": "dnz-port-musee-visiteurs",
    "place": "port-musee",
    "info": "dnz-i4084",
    "type": "anecdote",
    "title": "Premier musée breton dès ses débuts",
    "item": {
      "title": "Premier musée breton dès ses débuts",
      "text": "Pour équilibrer ses comptes, le Port-musée avait besoin de 240 000 visiteurs payants par an. Les études en annonçaient entre 300 000 et 700 000. De mai 1993 à mai 1994, 215 000 personnes visitent le site (180 000 sur l'exercice 1993). Il devient le premier musée de Bretagne et le troisième site payant de la région, après Océanopolis et l'aquarium de Vannes. Pourtant, le déficit de 1993 atteint 5,15 millions de francs."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 69-71"
  },
  {
    "id": "dnz-port-musee-liquidation",
    "place": "port-musee",
    "info": "dnz-i4086",
    "type": "anecdote",
    "title": "Dix ans de Port-Rhu : la liquidation de 1995",
    "item": {
      "title": "Dix ans de Port-Rhu : la liquidation de 1995",
      "text": "Le 28 décembre 1994, le tribunal de commerce place la société qui exploite le Port-musée en redressement judiciaire. La liquidation est prononcée le 23 juin 1995, avec deux mois d'activité prolongés. L'audience s'est tenue peu après les élections municipales du 18 juin, où la liste de gauche perd de 51 voix. Le département, la Région et l'État (Jacques Toubon, 15 millions de francs sur cinq ans) décident ensuite de soutenir le fonctionnement du musée. Le passif de 36,30 millions de francs est ramené à 10,57 millions en 1997. L'auteur, qui présidait la société, indique que le coût final pour la ville est d'environ 30 millions de francs, contre 60 pour l'aménagement de la pointe du Raz."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 83-108"
  },
  {
    "id": "dnz-port-musee-clipper",
    "place": "port-musee",
    "info": "dnz-i4091",
    "type": "anecdote",
    "title": "Le clipper qui n'a jamais été achevé",
    "item": {
      "title": "Le clipper qui n'a jamais été achevé",
      "text": "Dès l'origine, le projet prévoit de construire sur place un grand clipper des années 1850, le plus rapide des navires transatlantiques. Le chantier, estimé à plus de 50 millions de francs, devait durer plusieurs années. L'Office national des forêts fournit le bois et un groupe japonais, Suntory, envisage de financer. Les premiers couples sont hissés en 1992 sur la place de l'Enfer. La liquidation de 1995 arrête tout. Un clipper est ensuite construit aux Pays-Bas."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Le destin contrasté des ports",
        "url": "https://books.openedition.org/pur/11300"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VIII, § 114"
  },
  {
    "id": "dnz-douarnenez-1944",
    "place": "douarnenez",
    "info": "dnz-i4093",
    "type": "anecdote",
    "title": "Un port, six métiers : le calendrier de 1944",
    "item": {
      "title": "Un port, six métiers : le calendrier de 1944",
      "text": "En 1944, Charles Robert-Muller décrit un port « suffisant à lui seul à absorber l'activité de tout un quartier ». À l'automne, une centaine de sardiniers pêchent la sardine de dérive entre Douarnenez et Camaret. Quarante-cinq dundees thoniers partent en février chercher le maquereau en Angleterre, puis pêchent le thon dans le golfe de Gascogne jusqu'en octobre. On compte aussi 188 ligneurs, 30 canots à crevettes, 50 palangriers et 19 grands dundees à viviers qui pêchent la langouste en Mauritanie. En juin, tous retrouvent la sardine de rogue."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 3"
  },
  {
    "id": "dnz-douarnenez-keroman",
    "place": "douarnenez",
    "info": "dnz-i4094",
    "type": "anecdote",
    "title": "Le grand port que Douarnenez aurait refusé",
    "item": {
      "title": "Le grand port que Douarnenez aurait refusé",
      "text": "Une note d'ingénieurs de 1949 affirme que la municipalité de Douarnenez a refusé avant la guerre le grand projet de port en eau profonde, finalement réalisé à Lorient Keroman, et même des aménagements pour lesquels des crédits étaient votés. En 1959, le président du conseil général rappelle que les marins s'y opposaient déjà en 1923, de peur des grands chalutiers. Le livre ne cite que ces deux témoignages, sans dates précises des décisions municipales."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 3, 9"
  },
  {
    "id": "dnz-douarnenez-veritas",
    "place": "douarnenez",
    "info": "dnz-i4097",
    "type": "anecdote",
    "title": "Le Véritas, premier vrai chalutier",
    "item": {
      "title": "Le Véritas, premier vrai chalutier",
      "text": "En 1955, cinq chalutiers seulement travaillent pour Douarnenez et ils vendent leur poisson à Concarneau : 46 tonnes sont débarquées au Rosmeur cette année-là, sur 15 207 tonnes au total. En 1958, le Véritas (patron Guillaume Colin) et le Peccannini sont les premiers vrais chalutiers à vendre à Douarnenez. Le Véritas coûte 93 millions de francs. Son patron, qui se déplace en vélomoteur, cherche des actionnaires dans tout le département et apprend le métier en embarquant comme passager à Concarneau. Il est payé en huit ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 13-15, 24"
  },
  {
    "id": "dnz-douarnenez-inscrits-2",
    "place": "douarnenez",
    "info": "dnz-i4103",
    "type": "anecdote",
    "title": "Les marins de Douarnenez en chiffres",
    "item": {
      "title": "Les marins de Douarnenez en chiffres",
      "text": "En 1938, le quartier maritime de Douarnenez compte 3 462 inscrits maritimes, dont près de 40 % ont plus de 50 ans. En 1954, il y en a 2 420, et en 1984, 937. Les marins-pêcheurs sont 1 044 en 1969 et 811 en 1972. En 1997, 183 marins travaillent sur des navires immatriculés à Douarnenez et le port ne débarque plus que 6 400 tonnes, contre près de 20 000 au début des années 1980."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 35-36, 52-53"
  },
  {
    "id": "dnz-douarnenez-bord",
    "place": "douarnenez",
    "info": "dnz-i4104",
    "type": "anecdote",
    "title": "La vie à bord des chalutiers",
    "item": {
      "title": "La vie à bord des chalutiers",
      "text": "À la fin des années 1960, la baisse de la ressource oblige à pêcher jour et nuit. Les marins ne disposent jamais de plus de cinq heures de sommeil. Une marée de quinze jours est suivie de deux jours à terre, la suivante de quatre jours au port. À chaque marée, un homme de l'équipage reste à terre. Quand c'est le tour du patron, son second commande. Tout l'équipage touche sa part, même celui qui est resté au port."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 38"
  },
  {
    "id": "dnz-douarnenez-langouste",
    "place": "douarnenez",
    "info": "dnz-i4105",
    "type": "anecdote",
    "title": "La langouste rose, second souffle des « Mauritaniens »",
    "item": {
      "title": "La langouste rose, second souffle des « Mauritaniens »",
      "text": "En 1954, le bateau camarétois Ma Petite Folie (patron Callec) pêche la langouste rose au casier. Elle vit entre 100 et 300 mètres de fond. On la prend dans des casiers d'osier cylindriques, lestés et appâtés, mouillés par chapelets de 60 à 100. À Douarnenez et à Camaret apparaissent des bateaux frigorifiques, jusqu'à 38 mètres et 390 tonneaux, pour garder les queues de langoustes. On compte 12 langoustiers en 1954, 22 en 1959 et 50 en 1961. Les actionnaires, souvent étrangers au monde de la pêche, récupèrent leur mise en six ans."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 42-44"
  },
  {
    "id": "dnz-douarnenez-finlangouste",
    "place": "douarnenez",
    "info": "dnz-i4107",
    "type": "anecdote",
    "title": "La fin des langoustiers en 1989",
    "item": {
      "title": "La fin des langoustiers en 1989",
      "text": "La pêche de la langouste verte s'arrête en 1971 : 283 tonnes en 1960, 97 en 1964. Il reste quatre langoustiers à Douarnenez dans les années 1970 (Rio del Oro, Iroise, Claire Jeanne, Joliot Curie). Dans les années 1980, les Portugais, les Russes et les Japonais arrivent en nombre, et les droits de pêche exigés par les autorités locales passent de 80 dollars par tonneau en 1978 à 240 en 1981 et 1 600 en 1982. En 1989, les marins de l'armement France Langouste sont licenciés et les navires désarmés."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 47"
  },
  {
    "id": "dnz-douarnenez-scad",
    "place": "douarnenez",
    "info": "dnz-i4109",
    "type": "anecdote",
    "title": "La fin des chalutiers semi-industriels (1991-1997)",
    "item": {
      "title": "La fin des chalutiers semi-industriels (1991-1997)",
      "text": "Dans les années 1980, l'armement coopératif finistérien (ACF) possède dix chalutiers à Douarnenez, qui assurent la moitié des apports du port. Il est liquidé en 1991. Quatre navires sont repris en 1992 par la SCAD, qui s'endette de 32 millions de francs en 1997. Le 15 mars 1997, ses navires sont vendus au groupe Pétrel-Intermarché, alors qu'ils assurent encore 30 % des apports. Entre 1988 et 1997, le nombre de navires immatriculés passe de 117 à 51 et celui des marins de 506 à 183."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 54-58"
  },
  {
    "id": "dnz-douarnenez-sardinier",
    "place": "douarnenez",
    "info": "dnz-i4111",
    "type": "anecdote",
    "title": "Il restait un sardinier",
    "item": {
      "title": "Il restait un sardinier",
      "text": "En 1988, Douarnenez comptait encore quatre sardiniers, sept palangriers, huit ligneurs et quinze chalutiers polyvalents. En 1997, il n'en reste plus qu'un seul sardinier (un deuxième est signalé en 1998), deux palangriers, trois ligneurs et sept chalutiers. La pêche artisanale, qui faisait la moitié des apports dans les années 1980, en fait presque la totalité vers 2000."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 59"
  },
  {
    "id": "dnz-douarnenez-survie",
    "place": "douarnenez",
    "info": "dnz-i4113",
    "type": "anecdote",
    "title": "Le Comité de survie de la pêche (1993)",
    "item": {
      "title": "Le Comité de survie de la pêche (1993)",
      "text": "Le 13 février 1993, des professionnels créent à Douarnenez le « Comité de survie de la Pêche », qui veut représenter toute la profession. Son premier président est un patron artisan, Dominique Lappart, originaire d'Audierne et président du comité local des pêches de Douarnenez. Il réclame l'arrêt des importations sauvages et dénonce les dévaluations des monnaies concurrentes. En février 1993, des manifestants saccagent Rungis et un an plus tard, le 4 février 1994, la manifestation de Rennes se termine par l'incendie du parlement de Bretagne. À Douarnenez, les actions restent des manifestations de rue et des vœux du conseil municipal."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 63-65"
  },
  {
    "id": "dnz-douarnenez-debout",
    "place": "douarnenez",
    "info": "dnz-i4115",
    "type": "anecdote",
    "title": "« Douarnenez debout ! », le 22 mars 1997",
    "item": {
      "title": "« Douarnenez debout ! », le 22 mars 1997",
      "text": "Le 22 mars 1997, un collectif d'organisations politiques, syndicales et associatives organise la manifestation « Douarnenez debout ! ». Pour la presse, elle réunit 5 000 à 7 000 personnes. Ouest-France y voit un mouvement « du jamais vu depuis 1924 », comparable aux grands mouvements sardiniers. Les femmes de marins marchent en tête. Le Bolomig porte un autocollant du mot d'ordre. L'étincelle est le départ des navires de la SCAD. Un slogan résume : « Non à Douarnenez, ville morte, oui à la vie. Et la vie, c'est le port. » Le maire Jocelyne Poitevin avait lancé une « ville morte » le 19 mars, peu suivie, et rejoint le cortège à la dernière minute."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Les désenchantements du port de pêche",
        "url": "https://books.openedition.org/pur/11301"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. IX, § 66-70"
  },
  {
    "id": "dnz-douarnenez-chancerelle1979",
    "place": "douarnenez",
    "info": "dnz-i4051",
    "type": "note",
    "title": "À vérifier : la plus ancienne conserverie « tourne toujours » ?",
    "item": {
      "title": "À vérifier : la plus ancienne conserverie « tourne toujours » ?",
      "text": "La fiche écrit que la première conserverie de 1853, à Tréboul, rachetée en 1855 par les Chancerelle, « tourne toujours ». Le livre de Jean-Michel Le Boulanger (2000) dit que l'usine Auguste Chancerelle de Tréboul, installée dans les murs de la plus ancienne friture de la ville, celle où le Nantais Clairian avait réalisé ses premières boîtes en 1853, a cessé sa production en 1979. La marque Chancerelle (Le Connétable) continue, avec l'usine Wenceslas Chancerelle puis son installation à Lannugat. À vérifier : quelle usine peut se dire « la plus ancienne encore en activité »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'industrie de la conserve : le temps du reflux",
        "url": "https://books.openedition.org/pur/11299"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. VII, § 44"
  },
  {
    "id": "dnz-douarnenez-poetes-1863",
    "place": "douarnenez",
    "info": "dnz-i5003",
    "type": "anecdote",
    "title": "Des poètes à Douarnenez dès 1863",
    "item": {
      "title": "Des poètes à Douarnenez dès 1863",
      "text": "Douarnenez attire les écrivains et les peintres dès les années 1860. Selon l'historien Jean-Michel Le Boulanger, une équipe de peintres et de poètes arrive en 1863, avec Theuriet, Hérédia et Lemoine. Mallarmé séjourne en 1873, André Gide en septembre 1892, Pierre Louÿs en 1893. Le poète John-Antoine Nau, premier prix Goncourt, est aussi lié à la ville.\n\nCes visiteurs décrivent surtout la baie, les couleurs du ciel et de la mer, les voiles et les ajoncs. Les ouvrières d'usine et les marins, pourtant bien présents sur le port, sont absents de leurs poèmes. À l'hôtel Vedeler, ils rencontrent les bourgeois de la ville, qui parlent français. Ils ne dialoguent pas avec les Douarnenistes, qui parlent breton."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 3"
  },
  {
    "id": "dnz-douarnenez-odeur-sardine",
    "place": "douarnenez",
    "info": "dnz-i5007",
    "type": "anecdote",
    "title": "Hérédia défend l'odeur de la sardine",
    "item": {
      "title": "Hérédia défend l'odeur de la sardine",
      "text": "Tous les visiteurs ne supportent pas Douarnenez au XIXe siècle. Le critique littéraire Gaston Deschamps, du journal Le Temps, fuit la ville à cause des odeurs qui y flottent. Le poète José Maria de Hérédia lui répond avec vivacité : on ne sent plus la sardine quand on monte sur les falaises, parmi l'or des ajoncs et le rose des bruyères. Il y respire, dit-il, un parfum léger qui vient « des Florides », à condition d'avoir l'odorat fin et l'imagination en éveil.\n\nDes voyageurs britanniques notent eux aussi les odeurs et la saleté du port, tout en admirant la baie et sa flottille aux filets bleus."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 9"
  },
  {
    "id": "dnz-douarnenez-seigneurs-mer",
    "place": "douarnenez",
    "info": "dnz-i5013",
    "type": "anecdote",
    "title": "Pourquoi les Douarnenistes sont « les Seigneurs de la Mer »",
    "item": {
      "title": "Pourquoi les Douarnenistes sont « les Seigneurs de la Mer »",
      "text": "L'expression vient d'un livre du docteur Paul Mével, médecin à Douarnenez : Les Seigneurs de la Mer. Il est publié en 1927 par son neveu, après la mort de l'auteur. C'est le premier livre consacré uniquement à Douarnenez et à ses habitants.\n\nLe docteur explique son titre. L'image lui est venue en voyant les patrons de barque rentrer de leurs sorties de nuit, le chef droit et impassible à la barre. Il décrit le marin douarneniste comme fier, ombrageux et sociable, et le range parmi les plus hardis de Bretagne.\n\nLe titre a eu un succès durable : il est encore une bannière de la ville vers 2000. Pour l'historien Jean-Michel Le Boulanger, il a aussi servi de contrepoids à l'image de la « ville rouge », car le livre paraît en 1927, en pleine époque du maire Le Flanchec."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 29"
  },
  {
    "id": "dnz-port-musee-charbonnier",
    "place": "port-musee",
    "info": "dnz-i5014",
    "type": "anecdote",
    "title": "« Nous ne sommes pas des manœuvres »",
    "item": {
      "title": "« Nous ne sommes pas des manœuvres »",
      "text": "Dans Les Seigneurs de la Mer (1927), le docteur Paul Mével raconte une scène du Port-Rhu, en pleine crise économique. Un navire charbonnier arrive et doit être déchargé. Il y a pour deux heures de travail et une pièce de cent sous pour chaque homme. Le capitaine du bateau se fait pourtant interpeller par un cinglant « Nous ne sommes pas des manœuvres ».\n\nPour l'historien Jean-Michel Le Boulanger, cette fierté et cette indépendance d'esprit, ajoutées à la pauvreté récurrente, font des marins douarnenistes, selon le médecin, des « socialistes nés »."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 34"
  },
  {
    "id": "dnz-douarnenez-max-jacob-amis",
    "place": "douarnenez",
    "info": "dnz-i5016",
    "type": "anecdote",
    "title": "Max Jacob et ses amis à Douarnenez",
    "item": {
      "title": "Max Jacob et ses amis à Douarnenez",
      "text": "Le poète Max Jacob aimait beaucoup Douarnenez et sa baie. Il y attire les artistes de son époque, qui viennent par vagues, autour des familles Colle et Martin, qui l'hébergent : Derain, Vlaminck, Cocteau, Mac Orlan, Foujita, Picasso, Sauguet, Balthus, puis des Bretons comme Méheut, Floch ou Cottet, ou encore Jean Grenier et Louis Guilloux.\n\nDans une de ses lettres, Max Jacob parle de « la chère maison de Ploaré » comme du souvenir de ses plus belles heures. Selon l'historien Jean-Michel Le Boulanger, il fréquentait peu les Douarnenistes : la baie et les sites apparaissent dans son œuvre, les gens du port presque pas."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 42"
  },
  {
    "id": "dnz-douarnenez-queffelec",
    "place": "douarnenez",
    "info": "dnz-i5019",
    "type": "anecdote",
    "title": "« Tempête sur Douarnenez », le roman de la ville",
    "item": {
      "title": "« Tempête sur Douarnenez », le roman de la ville",
      "text": "En 1951, l'écrivain Henri Queffélec publie aux éditions du Mercure de France un roman dont Douarnenez est le cadre : Tempête sur Douarnenez. Dès les premières lignes, le père du héros, Louis, « partit pour la pêche, mais n'en revint pas ». Le livre refuse la carte postale. Il montre les mousses brimés à bord, les naufrages, les bistrots, les maisons serrées autour du port et l'opposition entre pêcheurs et usiniers.\n\nÀ sa sortie, le critique Charles Chassé y voit « l'épopée de Douarnenez » dans Le Télégramme de Brest (15-16 décembre 1951). Selon l'historien Jean-Michel Le Boulanger, le roman dit des faits qui ne sont jamais dans les archives des ports. Il note pourtant que l'accueil local est resté réservé : un héros qui boit et court les femmes semblait peu présentable.\n\nC'est un roman : les personnages et les scènes sont inventés."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 47"
  },
  {
    "id": "dnz-douarnenez-douarneniste",
    "place": "douarnenez",
    "info": "dnz-i5028",
    "type": "anecdote",
    "title": "Le douarneniste, le français de Douarnenez",
    "item": {
      "title": "Le douarneniste, le français de Douarnenez",
      "text": "À Douarnenez, on a longtemps parlé un français très particulier, nourri de breton : le douarneniste. Le linguiste Per Denez, professeur à l'université de Haute-Bretagne, y voit un « parler français de Douarnenez », installé dans la vie sociale, et non un français mal appris. Ce parler existe surtout à Douarnenez et, avec moins d'intensité, dans d'autres ports de pêche de la région. Il n'existe ni à Kerlaz ni à Poullan.\n\nEn 1975-1976, René Pichavant lance dans Le Télégramme une chronique hebdomadaire, « Le Douarneniste comme on cause », puis publie en 1978 un dictionnaire de 1 500 mots et expressions. La revue Champilla (1977) et les bandes dessinées de Charles Kérivel, comme Du Termaji chez les Penn Sardinn (1978), écrivent aussi cette langue.\n\nSelon l'historien Jean-Michel Le Boulanger, vers 2000, la langue parlée recule : elle ne vit plus que par quelques expressions et par des chansons comme la Plonjadenn de Georges Le Merdy (1978)."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 80"
  },
  {
    "id": "dnz-douarnenez-cest-a-douarnenez",
    "place": "douarnenez",
    "info": "dnz-i5032",
    "type": "anecdote",
    "title": "« C'est à Douarnenez », la chanson des banquets",
    "item": {
      "title": "« C'est à Douarnenez », la chanson des banquets",
      "text": "La chanson C'est à Douarnenez est imprimée le 24 mai 1936, pour être distribuée à la fête des Mouettes. Elle est écrite par G. Le Coz, qui signe Ellohuel. Son refrain dit que c'est à Douarnenez qu'on pêche la sardine. Vers 2000, elle est encore reprise dans les banquets et les carnavals, avec un « Oui, » ajouté au début du premier vers.\n\nSelon l'historien Jean-Michel Le Boulanger, Douarnenez vit alors l'apogée de ses pêches artisanales : son port est le plus important de France par le nombre de ses marins. La décision de construire un nouveau port, ouvert à la pêche industrielle, vient d'être prise."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, L'image de Douarnenez à travers les livres",
        "url": "https://books.openedition.org/pur/11303"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. X, § 102"
  },
  {
    "id": "dnz-douarnenez-maison-tillon",
    "place": "douarnenez",
    "info": "dnz-i5043",
    "type": "anecdote",
    "title": "La Maison Charles-Tillon, un nom disputé en 1994",
    "item": {
      "title": "La Maison Charles-Tillon, un nom disputé en 1994",
      "text": "En 1994, quelques semaines après la mort de Charles Tillon, la ville débat du nom de son ancienne mairie, devenue Maison des associations. Tillon, ancien ministre, fondateur des FTP et organisateur des grèves de 1924, avait été élu dans ce bâtiment quand il était jeune. Seule la gauche vote pour la baptiser « Maison Charles Tillon ». Les élus de droite proposent le nom de Le Du, le patron de la vedette de sauvetage à la fin du XIXe siècle.\n\nSelon l'historien Jean-Michel Le Boulanger, soixante-dix ans après les grèves, l'image de « ville rouge » ne fait l'unanimité qu'au passé : réactivée dans le débat politique, elle divise encore."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 10"
  },
  {
    "id": "dnz-douarnenez-benediction-mer",
    "place": "douarnenez",
    "info": "dnz-i5045",
    "type": "anecdote",
    "title": "La bénédiction de la mer, procession autour des cales",
    "item": {
      "title": "La bénédiction de la mer, procession autour des cales",
      "text": "À Douarnenez, la bénédiction de la mer est un grand rendez-vous de l'année catholique. En 1830, un témoin nommé Brousmiche décrit le clergé qui, accompagné de tous les habitants, bénit la baie. Vers 1880, le folkloriste Paul Sébillot note que cet usage, autrefois répandu, ne se pratique plus dans le Finistère qu'à Douarnenez.\n\nSelon l'historien Jean-Michel Le Boulanger, la procession a lieu le premier dimanche d'août. Elle parcourt la ville et passe par cinq môles, dont ceux du Rosmeur, du Guet et du Port-Rhu, pour bénir les cales d'où partent les chaloupes. La foule suit une maquette de chaloupe. Le baptême d'un navire est aussi un rite très suivi, parfois même par des républicains peu croyants, par superstition. Les filets sont également bénis.\n\nCes fêtes religieuses perdent de leur importance au cours du XXe siècle."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 11"
  },
  {
    "id": "dnz-douarnenez-carnaval-survie",
    "place": "douarnenez",
    "info": "dnz-i5048",
    "type": "anecdote",
    "title": "Pourquoi le carnaval a survécu à Douarnenez",
    "item": {
      "title": "Pourquoi le carnaval a survécu à Douarnenez",
      "text": "Après la guerre de 1914-1918, le carnaval disparaît dans la plupart des villes de l'ouest de la Bretagne. Il subsiste à Douarnenez. Selon l'historien Jean-Michel Le Boulanger, deux raisons l'expliquent.\n\nLa première est le nombre de marins : plus de 4 000 dans les années 1920. La seconde est le calendrier des pêches. Les jours gras séparent les pêches d'hiver, irrégulières, du départ des équipages pour la pêche au maquereau, qui lance une nouvelle année, difficile comme les autres. Le clergé s'élève contre « les désordres et les péchés » de ces fêtes, mais les marins l'écoutent peu, et les municipalités laïques, socialistes puis communistes, n'interdisent rien.\n\nDans les années 1950, la chute du nombre de marins menace le carnaval. Un nouveau comité le relance en 1959. Vers 2000, les Gras attirent des dizaines de milliers de visiteurs de toute la Bretagne, dont de nombreux étudiants, et il y a plus d'acteurs que de spectateurs."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 15"
  },
  {
    "id": "dnz-douarnenez-fete-mouettes",
    "place": "douarnenez",
    "info": "dnz-i5051",
    "type": "anecdote",
    "title": "La fête des Mouettes et sa reine sardinière",
    "item": {
      "title": "La fête des Mouettes et sa reine sardinière",
      "text": "La fête des Mouettes est créée en 1907, pendant la crise sardinière, pour récolter de l'argent distribué aux plus pauvres. Une sardinière, ouvrière d'usine, y est élue « reine des Mouettes » et reine de Douarnenez. Le comité qui l'élit est dominé par le patronat et les notables. Les conserveurs recrutent même les candidates parmi leurs ouvrières : la reine n'est pas forcément une fille qui porte le drapeau rouge.\n\nCette fête est jumelle de la fête des Filets bleus de Concarneau. Elle disparaît en 1973, après un retour dans les années 1950 et 1960 où elle est devenue une fête de Douarnenistes. Elle renaît en 1998. La chanson C'est à Douarnenez a été imprimée pour la fête des Mouettes de 1936."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 21"
  },
  {
    "id": "dnz-port-musee-ria-comblee",
    "place": "port-musee",
    "info": "dnz-i5057",
    "type": "anecdote",
    "title": "Une ria amputée de ses anses",
    "item": {
      "title": "Une ria amputée de ses anses",
      "text": "Le Port-Rhu n'a plus la forme naturelle qu'il avait. Selon l'historien Jean-Michel Le Boulanger, la ria a perdu l'anse de Pouldavid, aménagée en zone industrielle, l'anse de l'Enfer, devenue place publique avec autrefois un grand lavoir, et la large échancrure de Tréboul, qui faisait de cet endroit un port naturel. Cette dernière a été comblée pour un parking derrière le port de plaisance.\n\nSur la rive gauche, l'installation de la voie ferrée a aussi entaillé la berge. Dès 1840, des projets de bassin à flot cherchent à remédier à un port accessible quelques heures seulement. Le Port-musée n'est donc pas un site naturel resté intact : c'est un site aménagé et réaménagé au fil des siècles."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 35"
  },
  {
    "id": "dnz-port-musee-port-musee-nom",
    "place": "port-musee",
    "info": "dnz-i5060",
    "type": "anecdote",
    "title": "Un nom imposé et un calendrier mal choisi",
    "item": {
      "title": "Un nom imposé et un calendrier mal choisi",
      "text": "Le nom « Port-Musée » n'est pas un choix local. Selon l'historien Jean-Michel Le Boulanger, il est imposé par la Direction des musées de France, principale financeuse de l'investissement, qui exigeait que le mot « musée » apparaisse. Les responsables locaux cèdent devant les arguments financiers.\n\nLe projet est conçu de 1989 à 1993, au moment où des informations alarmantes viennent du port de pêche du Rosmeur et où naît le Comité de survie. À Douarnenez, beaucoup acceptent mal de voir de l'argent public aller à un musée alors que le port de pêche est en crise. Dans le cadre du plan Mellick de réduction de la flotte de pêche, des navires quittent le Rosmeur et sont acquis sous conditions par le Port-Musée. En 1998, le port de pêche se maintient à 5 000 tonnes de poisson frais."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 41"
  },
  {
    "id": "dnz-ile-tristan-carriere-1938",
    "place": "ile-tristan",
    "info": "dnz-i5062",
    "type": "anecdote",
    "title": "Une carrière qui fâche en 1938",
    "item": {
      "title": "Une carrière qui fâche en 1938",
      "text": "En 1938, des travaux d'extraction de pierre ont lieu à la pointe de l'île Tristan. L'île est alors privée. La carrière est ouverte côté nord, hors des regards. Pourtant, selon l'historien Jean-Michel Le Boulanger, les Douarnenistes ressentent ces travaux comme une atteinte à un lieu sacré.\n\nPour lui, cet épisode montre l'attachement des habitants à une île très peu abordée, même si elle reste en dehors de la vie quotidienne de la ville."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Sur les constructions d'images",
        "url": "https://books.openedition.org/pur/11304"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), chap. XI, § 40"
  },
  {
    "id": "dnz-douarnenez-commune-1790",
    "place": "douarnenez",
    "info": "dnz-i5071",
    "type": "anecdote",
    "title": "70 hectares en 1790, la plus petite commune du Finistère",
    "item": {
      "title": "70 hectares en 1790, la plus petite commune du Finistère",
      "text": "Douarnenez devient commune en 1790, détachée de la paroisse rurale de Ploaré, dont elle n'était qu'une petite trêve maritime. Avec 70 hectares, c'est alors la plus petite commune du Finistère, en dehors des îles.\n\nEn 1832, elle compte 3 500 habitants, dont 600 pêcheurs. Selon l'historien Jean-Michel Le Boulanger, tout l'espace y est organisé pour la mer, et la baie poissonneuse permet de vivre toute l'année de la pêche. Il y voit une exclusivité sur la côte bretonne : ici, pas de marin-paysan."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Conclusion générale et perspectives",
        "url": "https://books.openedition.org/pur/11305"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Conclusion générale, § 1"
  },
  {
    "id": "dnz-douarnenez-breton-1902",
    "place": "douarnenez",
    "info": "dnz-i5073",
    "type": "anecdote",
    "title": "En 1902, quatre messes sur cinq en breton",
    "item": {
      "title": "En 1902, quatre messes sur cinq en breton",
      "text": "En 1902, le curé Auffret décrit Douarnenez comme « une paroisse absolument bretonne bien qu'en ville ». Sur 14 000 paroissiens, dit-il, 12 000 sont bretons bretonnants et 2 000 français. Le dimanche, quatre des cinq messes sont dites en breton, et un cours de catéchisme sur deux aussi. Dans les bateaux, les usines, les ateliers, les jeux et les familles, c'est toujours le breton qui domine.\n\nSelon l'historien Jean-Michel Le Boulanger, la pratique religieuse est aussi très forte : en 1909, 95,68 % de la population fait ses Pâques, contre 58,32 % à Concarneau."
    },
    "sources": [
      {
        "label": "Jean-Michel Le Boulanger, Douarnenez de 1800 à nos jours, Presses universitaires de Rennes, 2000, Conclusion générale et perspectives",
        "url": "https://books.openedition.org/pur/11305"
      }
    ],
    "origin": "Livre « Douarnenez de 1800 à nos jours » (Le Boulanger, 2000), Conclusion générale, § 6"
  },
  {
    "id": "gou-pointe-du-van-romaine",
    "place": "pointe-du-van",
    "info": "gou-i1012",
    "type": "anecdote",
    "title": "La voie romaine de la pointe du Van",
    "item": {
      "title": "Une voie romaine jusqu'au Van",
      "text": "Selon l'ethnologue Christian Pelras, une voie romaine reliait Douarnenez à la pointe du Van. À Goulien, elle suit la crête du plateau, à 87 mètres au plus haut. Dans les années 1950, ce n'était plus qu'un chemin creux parmi d'autres : les riverains avaient fait avancer leurs champs sur son emprise. Elle est élargie, empierrée et goudronnée en 1953, et devient la route des touristes qui font le circuit Douarnenez, pointe du Van, pointe du Raz, Audierne."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 5, 85"
  },
  {
    "id": "gou-reserve-cap-sizun-kastell",
    "place": "reserve-cap-sizun",
    "info": "gou-i1043",
    "type": "note",
    "title": "À vérifier : Kastell ar Roc'h, âge du fer ou haut Moyen Âge ?",
    "item": {
      "title": "À vérifier : l'âge de Kastell ar Roc'h",
      "text": "La fiche présente Kastell ar Roc'h comme une fortification du haut Moyen Âge, avec les vestiges d'une tour. Dans sa thèse de 1965, Christian Pelras décrit à Kastell a'roh (« la citadelle du rocher ») un camp retranché qu'il rattache à l'âge du fer : promontoire dominant la baie de Douarnenez d'un à-pic de 88 mètres, étroit passage en surplomb, fonds de cabanes et muretins de pierres sèches, démantelés par des générations d'enfants. Les deux datations restent à confronter."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 98"
  },
  {
    "id": "gou-reserve-cap-sizun-cloche",
    "place": "reserve-cap-sizun",
    "info": "gou-i1048",
    "type": "anecdote",
    "title": "La cloche de saint Goulien",
    "item": {
      "title": "La cloche de saint Goulien",
      "text": "L'église de Goulien conserve une très ancienne cloche en cuivre, dite « cloche de saint Goulien ». Elle a la forme d'une pyramide tronquée, mesure 14 centimètres de haut et porte une anse au sommet, comme les cloches que l'iconographie prête aux moines du VIe siècle. L'attribution au saint reste une tradition : la Vie latine de saint Goulven ne dit rien d'un passage dans le Cap."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 108"
  },
  {
    "id": "gou-douarnenez-morganez",
    "place": "douarnenez",
    "info": "gou-i1050",
    "type": "anecdote",
    "title": "Dahut, sirène de la baie",
    "item": {
      "title": "Dahut, la sirène de la baie",
      "text": "Au début des années 1960, les vieux habitants du Cap racontaient encore que Dahut, la fille du roi Gradlon qui aurait livré la ville d'Ys aux flots, hante la baie de Douarnenez. Elle y serait devenue une morganez, une sirène, acharnée à perdre les pêcheurs qui s'aventurent en mer par gros temps. C'est une croyance orale, recueillie par l'ethnologue Christian Pelras, et non un fait."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 110"
  },
  {
    "id": "gou-ile-tristan-aultret",
    "place": "ile-tristan",
    "info": "gou-i1058",
    "type": "anecdote",
    "title": "Le parrain venu du camp ennemi",
    "item": {
      "title": "Le filleul de La Fontenelle",
      "text": "En 1594, La Fontenelle, installé à l'île Tristan, fait une incursion dans le Cap et tue René Aultret, sieur de Lezoualc'h, capitaine du roi dans trois paroisses. Son fils Claude, qui lui succède, voit ensuite le manoir de Lezoualc'h pillé et cinq villages brûlés par La Fontenelle. Pourtant, quand Claude fait baptiser son fils cadet, Guy, il prend La Fontenelle pour parrain. Guy Aultret donnera plus tard une nouvelle édition de la Vie des Saints d'Albert Le Grand et deviendra le correspondant à Quimper de la Gazette de Théophraste Renaudot."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 134-135"
  },
  {
    "id": "gou-audierne-carriere",
    "place": "audierne",
    "info": "gou-i1082",
    "type": "anecdote",
    "title": "La carrière de la Croix-Rouge",
    "item": {
      "title": "La carrière de la Croix-Rouge",
      "text": "En août 1944, une patrouille allemande intercepte un groupe de jeunes résistants sur la route d'Esquibien, près du carrefour de la Croix-Rouge, entre Esquibien et Audierne. On les fait descendre dans une carrière abandonnée et on les fusille. L'un d'eux, Pierre Kerloc'h, blessé, bondit dans la lande touffue qui entoure la carrière et s'enfuit : il deviendra garagiste à Goulien."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Le pays et les hommes",
        "url": "https://books.openedition.org/pur/44291"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Le pays et les hommes, § 180"
  },
  {
    "id": "gou-ile-de-sein-moulins",
    "place": "ile-de-sein",
    "info": "gou-i1086",
    "type": "anecdote",
    "title": "Des moulins à main jusqu'au XIXe siècle",
    "item": {
      "title": "Des moulins à main en 1800",
      "text": "Au début du XIXe siècle, l'île de Sein n'utilise encore que des moulins à main pour moudre le grain. Sur le continent, le Cap Sizun connaît depuis longtemps les moulins à eau et à vent, qui ont remplacé peu à peu les moulins à main. Le constat est de l'ethnologue Christian Pelras, dans sa thèse sur Goulien."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Conclusion. La fin d'un monde",
        "url": "https://books.openedition.org/pur/44296"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Conclusion, § 25"
  },
  {
    "id": "gou-reserve-cap-sizun-ports",
    "place": "reserve-cap-sizun",
    "info": "gou-i2079",
    "type": "anecdote",
    "title": "Deux plages, jamais de vrai port",
    "item": {
      "title": "Deux plages, jamais de vrai port",
      "text": "Dans les années 1960, l'ethnologue Christian Pelras note que la côte de Goulien, longue de plus de 3 km sur la baie de Douarnenez, ne compte que deux endroits où une barque peut aborder : Porz Kanapé, près de Kérisit, avec sa petite plage de galets, et Louédec, près de Porlodec, à la limite de Cléden, avec sa plage de sable. L'abri y reste trop précaire pour un port : ces plages sont inutilisées depuis longtemps. Les pêcheurs de Goulien allaient donc embarquer dans les communes voisines, à Toul-a'marh-du (Beuzec), à Hen-a'haz ou à Brézellec (Cléden)."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 327"
  },
  {
    "id": "gou-pont-croix-louee",
    "place": "pont-croix",
    "info": "gou-i2027",
    "type": "anecdote",
    "title": "La louée des domestiques, en décembre",
    "item": {
      "title": "La louée des domestiques, en décembre",
      "text": "Autour de 1900, c'est à Pont-Croix que les fermiers du Cap embauchaient leurs domestiques, lors de la « grande foire » de décembre, le troisième jeudi du mois. Les candidats se groupaient dans un coin du champ de foire, un mouchoir blanc dépassant de la poche pour se faire reconnaître. Quand un domestique et un paysan s'accordaient sur les conditions, il venait à la ferme le jour de la Saint-Étienne, lendemain de Noël. Si la maison lui plaisait, l'engagement était confirmé et il commençait à travailler le 1er janvier. Un domestique gagnait alors environ 100 francs par an, un premier domestique 200 : le prix de vingt sacs de blé ou d'une belle vache. Logés et nourris comme de la famille, certains restaient vingt, vingt-cinq, voire quarante ans dans la même ferme."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 141-142"
  },
  {
    "id": "gou-audierne-crustaces",
    "place": "audierne",
    "info": "gou-i2090",
    "type": "anecdote",
    "title": "Quand les homards partaient à pied vers Audierne",
    "item": {
      "title": "Quand les homards partaient à pied vers Audierne",
      "text": "Au début du XXe siècle, les pêcheurs de Goulien ne vendaient guère que des crustacés. Ils les portaient à pied à Audierne, ou les cédaient à des bateaux-viviers de Sein ou de Camaret qui passaient à Brézellec toutes les semaines ou tous les quinze jours, avant de les revendre à Douarnenez. Une douzaine de homards, d'au moins 21 cm de la corne à la queue, valait environ 30 francs ; les plus petits partaient pour presque rien. Après 1914, on se rendit à Audierne à vélo et on y vendit aussi crabes et araignées de mer, que l'on rejetait jusque-là à la mer faute d'acheteurs."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 342, 351-352"
  },
  {
    "id": "gou-audierne-soudure",
    "place": "audierne",
    "info": "gou-i2078",
    "type": "anecdote",
    "title": "Souder les boîtes à la main",
    "item": {
      "title": "Souder les boîtes à la main",
      "text": "Avant la mécanisation, les conserveries de sardines d'Audierne avaient besoin de beaucoup de bras, car les boîtes étaient soudées à la main. À la mauvaise saison, des pêcheurs, maçons ou ouvriers agricoles de Goulien, momentanément sans travail, s'y faisaient embaucher. Quand la soudure fut mécanisée, cette main-d'œuvre masculine devint inutile. Le recensement de 1911 compte encore un soudeur à Goulien, qui travaillait dans une conserverie d'Audierne, d'un travail saisonnier réservé aux plus pauvres."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 10, 427, 443"
  },
  {
    "id": "gou-douarnenez-sardine",
    "place": "douarnenez",
    "info": "gou-i2077",
    "type": "anecdote",
    "title": "Des gens de Goulien à la campagne sardinière",
    "item": {
      "title": "Des gens de Goulien à la campagne sardinière",
      "text": "Avant 1914, des habitants de Goulien partaient l'été à Douarnenez ou à Audierne pour la campagne sardinière. Il n'y avait pas seulement des pêcheurs : des maçons sans chantier et même de petits cultivateurs embarquaient aussi. Les gains pouvaient atteindre 45 francs par semaine les bonnes années, 20 à 25 en moyenne, et chacun avait le droit de rapporter 200 à 300 sardines chez lui pour les saler et les manger pendant l'hiver."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 324, 429"
  },
  {
    "id": "gou-pointe-du-raz-ajonc",
    "place": "pointe-du-raz",
    "info": "gou-i2061",
    "type": "anecdote",
    "title": "À la recherche de l'ajonc, jusqu'à la pointe du Raz",
    "item": {
      "title": "À la recherche de l'ajonc, jusqu'à la pointe du Raz",
      "text": "Au début des années 1960, le remembrement et les défrichements ont rendu l'ajonc rare à Goulien. Les paysans y tiennent pourtant, car ils jugent la litière d'ajonc, de paille et de fougère idéale pour faire leur fumier. Beaucoup perdent des journées entières à parcourir les villages des environs, jusqu'à la pointe du Raz, dans l'espoir d'acheter une parcelle de « lande ». Sur les pentes, on coupe encore l'ajonc à la faucille avec la « fourche à lande » : un bois fourchu qui repousse la tige devant le faucheur, puis sert de pince pour la poser, tant la plante est piquante."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 266"
  },
  {
    "id": "gou-locronan-tisserands",
    "place": "locronan",
    "info": "gou-i2103",
    "type": "anecdote",
    "title": "Le dernier tisserand du Cap",
    "item": {
      "title": "Le dernier tisserand du Cap",
      "text": "Dans le Cap Sizun, le métier de tisserand a disparu après la Première Guerre mondiale : les trois derniers tisserands de Goulien, âgés de 70 à 76 ans en 1911, n'ont pas eu de successeur ; celui d'Esquibien meurt en 1917, et le dernier du Cap, à Beuzec, a cessé en 1918. Dans beaucoup de fermes, on a gardé des écheveaux de chanvre préparés pour lui et jamais tissés. Selon Christian Pelras, les métiers du Cap devaient ressembler à ceux qui fonctionnaient encore en 1963 à Locronan. On y tissait au plus 2,50 m par jour, pour des rouleaux de 20 m mesurés à l'aune (our wal en breton, 1,13 m). Le tisserand recevait 9 à 10 sous l'aune ; on le nourrissait à la ferme et, quand il rapportait la toile, on lui offrait des crêpes arrosées de vin et de « cognac ». Il fabriquait aussi le pilhou, à chaîne de chanvre et trame mi-chanvre mi-laine, qui faisait des jupes et des tabliers imperméables au vent et à la pluie."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 375, 378-380"
  },
  {
    "id": "gou-audierne-canots",
    "place": "audierne",
    "info": "gou-i2084",
    "type": "anecdote",
    "title": "Des canots d'Audierne portés en charrette",
    "item": {
      "title": "Des canots d'Audierne portés en charrette",
      "text": "Les canots des pêcheurs de Goulien, à fond plat et sans quille, ne dépassaient pas 3,5 à 5 m, car les petits ports de la côte étaient trop exigus. Construits à Brézellec au début du XIXe siècle, ils sortirent ensuite des chantiers de Douarnenez et d'Audierne. Ceux d'Audierne voyageaient en charrette jusqu'à Goulien : il n'était pas question de les ramener par mer, à cause des parages redoutables du Raz de Sein. Vers 1900, un canot de 5 m valait environ 200 francs, le salaire annuel d'un domestique de ferme."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 331-333"
  },
  {
    "id": "gou-pointe-du-raz-canots",
    "place": "pointe-du-raz",
    "info": "gou-i2084",
    "type": "anecdote",
    "title": "Le Raz de Sein redouté des petits canots",
    "item": {
      "title": "Le Raz de Sein redouté des petits canots",
      "text": "Au XIXe siècle, les pêcheurs de Goulien faisaient construire leurs canots à Audierne, mais ne les ramenaient pas par mer : les parages du Raz de Sein étaient jugés trop redoutables pour ces petites embarcations à fond plat, de moins de 5 m. On les chargeait sur des charrettes pour les conduire jusqu'à Goulien."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les moyens de subsistance",
        "url": "https://books.openedition.org/pur/44292"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les moyens de subsistance, § 332"
  },
  {
    "id": "gou-reserve-cap-sizun-chasse",
    "place": "reserve-cap-sizun",
    "info": "gou-i3066",
    "type": "anecdote",
    "title": "Les chasseurs face à la réserve, en 1963",
    "item": {
      "title": "Les chasseurs face à la réserve, en 1963",
      "text": "En 1963, la commune de Goulien compte 40 permis de chasse, répartis entre 36 familles, soit environ une famille sur quatre. Une partie de la côte, terrain rocailleux et inculte où le gibier abonde, a été louée par la Société pour la Protection de la Nature du Finistère pour y créer une réserve d'oiseaux de mer. Seuls les propriétaires des terrains loués y ont gardé leur droit de chasse. Les chasseurs s'en plaignent, bien qu'il reste de la place hors de la réserve : ce qui les irrite, c'est surtout l'entrave à leur liberté d'aller où bon leur semble. Avant 1914, on chassait déjà autant, mais en braconnant : prendre un permis aurait passé pour une déchéance."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Conditions concrètes de la vie quotidienne",
        "url": "https://books.openedition.org/pur/44293"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. Conditions concrètes de la vie quotidienne, § 288"
  },
  {
    "id": "gou-reserve-cap-sizun-peche",
    "place": "reserve-cap-sizun",
    "info": "gou-i3068",
    "type": "anecdote",
    "title": "Pêcher sous la falaise",
    "item": {
      "title": "Pêcher sous la falaise",
      "text": "Au début des années 1960, quarante à cinquante hommes de Goulien pêchent depuis le rivage, sans permis. Ils se contentent d'une ligne tenue à la main, avec un hameçon appâté de morceaux de crabes ramassés la veille dans la vase du Goayen. La descente de la falaise est périlleuse, surtout par mauvais temps ou grand vent, et il n'est pas rare que des pêcheurs glissent ou soient emportés par une lame de fond depuis leur rocher et se noient. Le ramassage des clovisses et des pousse-pieds est aussi très prisé."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Conditions concrètes de la vie quotidienne",
        "url": "https://books.openedition.org/pur/44293"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. Conditions concrètes de la vie quotidienne, § 291"
  },
  {
    "id": "gou-reserve-cap-sizun-epaves",
    "place": "reserve-cap-sizun",
    "info": "gou-i3102",
    "type": "anecdote",
    "title": "Une réputation d'épavistes",
    "item": {
      "title": "Une réputation d'épavistes",
      "text": "À Goulien, les habitants du sud de la commune rappellent volontiers, par malice, la réputation de pilleurs d'épaves et de détrousseurs de noyés qu'avaient les gens du nord, côté mer. Il s'agit d'une médisance de voisins, que le livre ne documente pas. En 1963, une habitude plus modeste subsiste : quand la tempête souffle du nord-ouest, les vieux des villages de la côte descendent au fond des criques et font de petits tas, sur la grève, de tout ce qu'ils peuvent récupérer, surtout des morceaux de planches et de vieux flotteurs de filets de pêche."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, La société",
        "url": "https://books.openedition.org/pur/44295"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. La société, § 32"
  },
  {
    "id": "gou-reserve-cap-sizun-louedec",
    "place": "reserve-cap-sizun",
    "info": "gou-i3128",
    "type": "anecdote",
    "title": "Porz Kleden et Porz Goulien",
    "item": {
      "title": "Porz Kleden et Porz Goulien",
      "text": "Selon l'enquête de 1962-1964, la petite plage de Louedec marque la limite entre Goulien et Cléden. Par un accord tacite, les garçons des deux communes s'y baignaient chacun de leur côté, sur deux moitiés à peu près égales appelées Porz Kleden et Porz Goulien, « le port de Cléden » et « le port de Goulien ». De temps en temps, un « incident de frontière » tournait en violente bataille."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, La société",
        "url": "https://books.openedition.org/pur/44295"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. La société, § 178"
  },
  {
    "id": "gou-baie-des-trepasses-baie",
    "place": "baie-des-trepasses",
    "info": "gou-i3129",
    "type": "anecdote",
    "title": "Batailles d'enfants à la baie",
    "item": {
      "title": "Batailles d'enfants à la baie",
      "text": "Selon l'enquête de 1962-1964, les rivalités entre communes voisines du Cap se traduisaient en batailles d'enfants. Ceux de Cléden et de Plogoff, dont les communes se partagent la baie des Trépassés, s'y affrontaient habituellement."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, La société",
        "url": "https://books.openedition.org/pur/44295"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. La société, § 178"
  },
  {
    "id": "gou-audierne-boeuf",
    "place": "audierne",
    "info": "gou-i3050",
    "type": "anecdote",
    "title": "Le bœuf du mardi gras venu d'Audierne",
    "item": {
      "title": "Le bœuf du mardi gras venu d'Audierne",
      "text": "Avant 1914, la viande de bœuf ne se mange à Goulien qu'aux mariages et le dimanche précédant le mardi gras. Pour les jours gras, abattre une bête serait trop de viande. Le samedi précédent, on va donc au marché d'Audierne, où de nombreux bouchers viennent pour l'occasion. Quatre ou cinq clients se groupent pour acheter ensemble un quartier de viande. Le boucher le découpe en autant de parts à peu près égales qu'il y a d'acheteurs, et c'est le plus jeune qui les tire au sort."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Conditions concrètes de la vie quotidienne",
        "url": "https://books.openedition.org/pur/44293"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. Conditions concrètes de la vie quotidienne, § 227-229"
  },
  {
    "id": "gou-ile-de-sein-sein",
    "place": "ile-de-sein",
    "info": "gou-i3136",
    "type": "anecdote",
    "title": "Une vieille Sénane à Pont-Croix",
    "item": {
      "title": "Une vieille Sénane à Pont-Croix",
      "text": "Pour montrer à quel point le monde extérieur était étranger aux gens du Cap, Christian Pelras raconte l'histoire d'une vieille femme de l'île de Sein qui, venue pour la première fois de sa vie à Pont-Croix, s'émerveillait de voir la terre si vaste. Elle s'y sentait pourtant si désorientée qu'elle ne désirait qu'une chose : retourner au plus vite sur son île. L'anecdote est rapportée sans nom ni date."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, La société",
        "url": "https://books.openedition.org/pur/44295"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), chap. La société, § 210-211"
  },
  {
    "id": "gou-baie-des-trepasses-toussaint",
    "place": "baie-des-trepasses",
    "info": "gou-i4003",
    "type": "anecdote",
    "title": "Quand les morts revenaient à la Toussaint",
    "item": {
      "title": "Quand les morts revenaient à la Toussaint",
      "text": "À Goulien, commune voisine de Cléden-Cap-Sizun où se trouve la baie, le glas des vêpres des morts, le 1er novembre, annonçait selon la tradition l'arrivée invisible des âmes de tous ceux qui avaient vécu dans le pays. Dès qu'il sonnait, plus un homme ni une bête ne devait rester aux champs. Une quinzaine d'années avant 1963, dans certains villages, on ne laissait pas les enfants jouer dehors à cette heure. Hyacinthe Le Carguet avait noté la même croyance vers 1888 : ceux qui n'étaient pas à l'église restaient chez eux, pour ne pas décevoir leurs défunts. Selon Christian Pelras, qui l'a recueillie en 1963, cette visite concernait tous les morts du village, jusqu'à la neuvième génération. C'est son interprétation."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 24, 30, 37-38"
  },
  {
    "id": "gou-baie-des-trepasses-noye",
    "place": "baie-des-trepasses",
    "info": "gou-i4006",
    "type": "anecdote",
    "title": "Retrouver le corps du noyé",
    "item": {
      "title": "Retrouver le corps du noyé",
      "text": "Selon une croyance notée par Hyacinthe Le Carguet, l'âme d'un mort qui n'a pas reçu l'eau bénite ni la terre du cimetière est « dévoyée » (dianket) : elle erre sous diverses formes jusqu'à ce que son corps soit en terre consacrée. En 1963, Christian Pelras n'a jamais entendu cette idée exprimée clairement, mais elle lui semble survivre dans le Cap. Quand quelqu'un se noie, c'est une grande consolation pour la famille que le corps soit repêché. Sinon, elle fait dire de nombreuses messes pour qu'on le retrouve."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 257-258"
  },
  {
    "id": "gou-reserve-cap-sizun-sirene",
    "place": "reserve-cap-sizun",
    "info": "gou-i4084",
    "type": "legend",
    "title": "La sirène de Michel Goudédranche",
    "item": {
      "kind": "Récit",
      "title": "La sirène de Michel Goudédranche",
      "paragraphs": [
        "Vers 1890, Michel Goudédranche, de Goulien, a une vingtaine d'années. Avec trois autres jeunes, il achète un canot. Ils pêchent un peu, moins pour le gain que pour être inscrits maritimes et faire leur service dans la marine. Un soir, le temps se gâte et ils se dépêchent de rentrer au port. Une sirène approche et tourne autour de l'embarcation.",
        "Peu impressionnés, ils essaient d'abord de la pêcher, sans succès. Elle devient menaçante et plonge plusieurs fois sous le canot, comme pour le faire chavirer. Ils tentent de l'assommer à coups de rames, en vain. Les vagues ont grossi et rendent inaccessible la petite crique qui leur sert de port. Il leur faut ramer plus d'une heure par un temps de plus en plus menaçant, toujours suivis par la sirène. Elle ne les quitte qu'à proximité du mouillage.",
        "En 1963, Michel Goudédranche en parle encore, avec précision : une queue de poisson, un haut de corps de femme, une belle femme aux joues rouges et aux cheveux noirs qui flottaient sur l'eau. Il ne peut dire comment étaient sa poitrine ni ses mains, toujours sous l'eau. Il se moque pourtant de ceux qui croient aux revenants. Tout le monde rit de lui, à commencer par sa famille, et il se fâche : il est sûr de ne pas s'être trompé."
      ],
      "truth": "Récit recueilli par Christian Pelras en 1963, plus de soixante-dix ans après les faits. Pelras pense que l'animal était un phoque. Les pêcheurs de la baie de Douarnenez croyaient que la sirène, Man Morgan, apparaissait quand le temps tournait à la tempête, présage de noyade : les jeunes auraient vu ce que la tradition leur disait de voir.",
      "teller": "Michel Goudédranche, doyen de Goulien, interrogé par Christian Pelras en 1963",
      "source": {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 352-356"
  },
  {
    "id": "gou-reserve-cap-sizun-louedec-2",
    "place": "reserve-cap-sizun",
    "info": "gou-i4035",
    "type": "anecdote",
    "title": "Bagarres à la plage frontière",
    "item": {
      "title": "Bagarres à la plage frontière",
      "text": "Selon Christian Pelras, la petite plage de Louedec se trouve exactement sur la limite entre Goulien et Cléden. L'été, les enfants des deux communes s'y baignaient, chacun sur son territoire bien défini. La moindre transgression des frontières provoquait de violentes bagarres entre les deux camps, encore quelques dizaines d'années avant 1963. À l'intérieur de Goulien, les enfants du nord et ceux du sud se livraient aussi à des batailles rangées. Le livre ne dit pas si Louedec est la crique de Porz Loëdec citée plus haut : à confirmer."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 146"
  },
  {
    "id": "gou-pont-croix-vif",
    "place": "pont-croix",
    "info": "gou-i4074",
    "type": "anecdote",
    "title": "Le Vif et la Physique, livres de prêtres",
    "item": {
      "title": "Le Vif et la Physique, livres de prêtres",
      "text": "Selon les vieux du Cap, du temps de Hyacinthe Le Carguet, le Vif était un livre dangereux que les futurs prêtres apprenaient au séminaire de Quimper. Ce qu'on y lisait prenait vie, d'où son nom. Il fallait connaître sa force et savoir où s'arrêter de lire, sous peine d'être emporté par les diables en enfer. Pour leur échapper, on « déguisait le Vif », en le lisant à l'envers. Les laïcs qui savaient le lire pouvaient devenir sorciers. Le Carguet cite un ancien séminariste de Beuzec, redouté à des lieues, que le vicaire de sa paroisse finit par neutraliser. On croyait aussi que le petit séminaire de Pont-Croix enseignait un livre moins dangereux, ar Fizik, « la Physique », qui permettait de nombreux tours extraordinaires. Christian Pelras suppose que certains prêtres avaient appris un peu de « physique amusante » pour impressionner les sorciers."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 331-333"
  },
  {
    "id": "gou-pont-croix-herbe-or",
    "place": "pont-croix",
    "info": "gou-i4067",
    "type": "anecdote",
    "title": "L'herbe d'or",
    "item": {
      "title": "L'herbe d'or",
      "text": "Selon Hyacinthe Le Carguet, en 1890, l'« herbe d'or » (an aour yeotenn) était une herbe toujours verte, qui brillait la nuit d'un éclat mystérieux. On la trouvait à un endroit de Pont-Croix et à Cléden, dans la grande prairie du manoir de Kerazan. Celui qui la coupait selon les règles devenait sorcier, comprenait le langage des bêtes et ne connaissait plus de limites à sa force. Si les règles n'étaient pas respectées, le malheur retombait sur lui. Christian Pelras rapporte cette croyance sans en détailler les règles."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 310-311"
  },
  {
    "id": "gou-pont-croix-cortege-fantome",
    "place": "pont-croix",
    "info": "gou-i4077",
    "type": "legend",
    "title": "L'enterrement fantôme de la route de Pont-Croix",
    "item": {
      "kind": "Légende",
      "title": "L'enterrement fantôme de la route de Pont-Croix",
      "paragraphs": [
        "Un soir, un homme de Cléden rentre par la route de Pont-Croix. Il croise un long enterrement silencieux. Il le regarde passer sans oser faire un geste, et personne dans le cortège ne semble lui prêter attention.",
        "La dernière personne s'arrête à sa hauteur et lui dit : « Il y aura demain à Pont-Croix un homme en grande difficulté. » Puis elle reprend sa route et le cortège disparaît dans la nuit. Le lendemain, on apprend que le directeur du collège de Pont-Croix est à la dernière extrémité."
      ],
      "truth": "Récit entendu à Goulien par Christian Pelras en 1963, sans date ni nom. Pour lui, ces rencontres de convois funèbres la nuit, sur les landes désertes, sont un thème classique en Bretagne, celui des âmes « dévoyées » qui n'ont pas rejoint l'autre monde. Dans le Cap, on cite beaucoup de personnes à qui cela serait arrivé. Rien ne permet de vérifier le récit.",
      "teller": "Récit de Cléden recueilli à Goulien par Christian Pelras, 1963",
      "source": {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 337-340"
  },
  {
    "id": "gou-pointe-du-raz-arc-en-ciel",
    "place": "pointe-du-raz",
    "info": "gou-i4065",
    "type": "anecdote",
    "title": "Couper l'arc-en-ciel",
    "item": {
      "title": "Couper l'arc-en-ciel",
      "text": "Dans le Cap, l'arc-en-ciel annonçait le mauvais temps. Pour conjurer ce présage, on le « coupait ». On crachait dans la paume de la main gauche, puis on tranchait le crachat d'un coup sec du tranchant de la main droite. On pouvait aussi tracer des croix dans le ciel avec un fil en disant « Troh, troh, kanevedenn, pe me troho gad ma neudenn », « Coupe, coupe, arc-en-ciel, ou c'est moi qui te couperai avec mon fil ». À Lescoff, selon Hyacinthe Le Carguet et Sauvé, on dressait des files de pierres levées dans la même intention."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 297-298"
  },
  {
    "id": "gou-audierne-sorciere",
    "place": "audierne",
    "info": "gou-i4071",
    "type": "anecdote",
    "title": "La sorcière venue payer l'amende",
    "item": {
      "title": "La sorcière venue payer l'amende",
      "text": "En 1889, quand Hyacinthe Le Carguet publie son premier article sur la sorcellerie du Cap, le percepteur d'Audierne pense qu'il n'existe plus de sorcières. Peu après, le hasard lui en fait rencontrer une. Elle vient à son bureau payer une amende infligée à son fils, injustement selon elle, et lance devant lui un sort contre l'auteur de l'injustice. Il réussit à l'amadouer et en fait son informatrice. Christian Pelras se demande ce que sont devenues ses notes manuscrites, car tout n'a sans doute pas été publié. Un fonds de notes de Le Carguet est conservé aux archives départementales à Quimper."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 315"
  },
  {
    "id": "gou-audierne-sou-chance",
    "place": "audierne",
    "info": "gou-i4075",
    "type": "anecdote",
    "title": "Le « sou de la chance » de la foire",
    "item": {
      "title": "Le « sou de la chance » de la foire",
      "text": "Selon Christian Pelras, en 1963, quand deux hommes discutent le prix d'une bête à la foire, l'un peut lancer « Lakit eun dra bennag ouspenn pe ne po ket chañs », « mettez quelque chose en plus, ou vous n'aurez pas de chance ». C'est une menace à peine voilée de jeter le mauvais œil sur la bête. Un informateur dit qu'à ces mots il a peur et ne discute plus. Le marché conclu, le vendeur donne à l'acheteur le « sou de la chance », en gage de bonne foi. Autrefois, l'acheteur en faisait l'aumône à l'un des nombreux pauvres qui mendiaient à la sortie de la foire. En 1963, il le garde."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Traditions, pratiques et croyances",
        "url": "https://books.openedition.org/pur/44294"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Traditions, pratiques et croyances, § 334"
  },
  {
    "id": "gou-pont-croix-foire",
    "place": "pont-croix",
    "info": "gou-i5010",
    "type": "anecdote",
    "title": "La foire aux bestiaux s'arrête en 1970",
    "item": {
      "title": "La foire aux bestiaux s'arrête en 1970",
      "text": "Pendant longtemps, les paysans des communes voisines, comme Goulien, menaient leurs bêtes à la foire aux bestiaux de Pont-Croix. Des transporteurs locaux y conduisaient truies pleines et porcelets. La foire cesse de fonctionner en 1970. À cette date, presque tout le monde a une voiture et les transporteurs n'ont plus de clients. En 2000, la foire de Pont-Croix existe toujours le jeudi, tous les quinze jours, mais ce n'est plus une foire aux bestiaux : on y vend des poulets, des fromages de chèvre, du miel, des fleurs et des vêtements."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, La population (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44300"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), La population, § 34"
  },
  {
    "id": "gou-audierne-marche",
    "place": "audierne",
    "info": "gou-i5048",
    "type": "anecdote",
    "title": "Le beurre des fermières au marché du samedi",
    "item": {
      "title": "Le beurre des fermières au marché du samedi",
      "text": "Autrefois, le samedi, les femmes des fermes de Goulien descendaient au marché d'Audierne pour y vendre leur beurre. À Goulien, on a commencé à vendre le lait au lieu de la crème à partir de 1967. En 2000, le marché du samedi existe toujours, comme quarante ans plus tôt, mais les habitants des campagnes y font bien moins leurs achats : les supermarchés d'Audierne et des environs, apparus dans les années 1970, ont pris le relais."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les conditions de vie (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44302"
      },
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, L'agriculture (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44301"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les conditions de vie, § 29 ; L'agriculture, § 1, 47"
  },
  {
    "id": "gou-reserve-cap-sizun-sentier",
    "place": "reserve-cap-sizun",
    "info": "gou-i5071",
    "type": "anecdote",
    "title": "Le sentier côtier s'arrête à la réserve (état de l'an 2000)",
    "item": {
      "title": "Le sentier côtier s'arrête à la réserve (état de l'an 2000)",
      "text": "En 2000, l'ethnologue Christian Pelras note que le sentier côtier de la baie de Douarnenez, de Poullan-sur-Mer à la pointe du Van, est interrompu sur la côte de Goulien, à hauteur de la réserve ornithologique. La commune aurait voulu un droit permanent de libre passage pour les marcheurs. La SEPNB, qui gère la réserve, tenait à réglementer l'accès aux secteurs les plus sensibles pour les oiseaux. Ce désaccord date de 2000 : aujourd'hui, la réserve propose son propre sentier de visite, relié au GR34."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Les conditions de vie (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44302"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Les conditions de vie, § 78 et note 10"
  },
  {
    "id": "gou-reserve-cap-sizun-panneau",
    "place": "reserve-cap-sizun",
    "info": "gou-i6012",
    "type": "anecdote",
    "title": "Un mot breton neuf pour la réserve",
    "item": {
      "title": "Un mot breton neuf pour la réserve",
      "text": "En 2000, des panneaux bilingues indiquent à Goulien la mairie (Ti ker), la salle polyvalente (Ti an holl) et la cabine téléphonique (Pellgomz). Un autre montre la direction de la réserve ornithologique : Gouezva al laboused. Ce mot est un néologisme : personne à Goulien ne le connaissait avant les panneaux. D'autres plaques redonnent leur vrai nom breton à des lieux-dits déformés en français, comme Kroazhent pour « Croissant » ou Poulloui pour « Pont-Louis »."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Langue, culture et identité (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44303"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Langue, culture et identité, § 27"
  },
  {
    "id": "gou-reserve-cap-sizun-cloche-2",
    "place": "reserve-cap-sizun",
    "info": "gou-i6026",
    "type": "anecdote",
    "title": "La cloche posée sur le front des fidèles",
    "item": {
      "title": "La cloche posée sur le front des fidèles",
      "text": "Le pardon de saint Goulien se tient à Goulien le dernier dimanche de juillet. Selon la tradition, le saint patron est aussi le fondateur de la paroisse. Pendant la messe, on sort du trésor sa cloche de procession, qu'on dit d'époque mérovingienne et ayant appartenu au saint, et on la pose sur le front de chaque fidèle. L'après-midi, une procession réunit jeunes gens, jeunes filles, hommes mariés et femmes mariées derrière les bannières de leurs saints protecteurs. En 2000, la messe et la procession ont toujours lieu, mais les repas de famille du pardon se perdent."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Pratique religieuse et mentalités (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44304"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Pratique religieuse et mentalités, § 37"
  },
  {
    "id": "gou-pointe-du-raz-dossiers",
    "place": "pointe-du-raz",
    "info": "gou-i6054",
    "type": "anecdote",
    "title": "À Goulien, la mairie refuse les dossiers de la centrale",
    "item": {
      "title": "À Goulien, la mairie refuse les dossiers de la centrale",
      "text": "Pendant l'enquête sur le projet de centrale nucléaire de Plogoff, les dossiers doivent être consultés dans les mairies de Plogoff, Primelin, Cléden et Goulien. Le 30 janvier 1980, veille de l'ouverture de l'enquête, de vives manifestations s'opposent à leur dépôt. À Plogoff, les documents sont brûlés. À Goulien, le secrétaire de mairie, qui n'est pourtant pas vraiment hostile au projet, refuse simplement de les prendre en dépôt, en tenant compte de l'opposition d'une bonne partie de la population."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 68"
  },
  {
    "id": "gou-pointe-du-raz-cantique",
    "place": "pointe-du-raz",
    "info": "gou-i6055",
    "type": "anecdote",
    "title": "Un cantique de 1904 repris contre la centrale",
    "item": {
      "title": "Un cantique de 1904 repris contre la centrale",
      "text": "Selon des journalistes, on entend de nouveau, en janvier 1980, quand les dossiers de la centrale de Plogoff arrivent dans les mairies, le cantique « Da feiz hon tadou koz ni zalc'ho mad atao » (« À la foi de nos ancêtres nous tiendrons bon toujours »). Il aurait été composé en 1904 par l'abbé Abjean, vicaire de Goulien, pour des élections municipales opposant la droite catholique à la droite républicaine. Il avait déjà servi en 1906 contre l'intervention de la force publique lors des inventaires des biens d'église, après la loi de séparation de l'Église et de l'État."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 68"
  },
  {
    "id": "gou-pointe-du-raz-mairies-annexes",
    "place": "pointe-du-raz",
    "info": "gou-i6056",
    "type": "anecdote",
    "title": "Les mairies annexes sur roues",
    "item": {
      "title": "Les mairies annexes sur roues",
      "text": "Pendant l'enquête sur la centrale de Plogoff (31 janvier - 14 mars 1980), l'administration remplace les mairies qui refusent les dossiers par des « mairies annexes » : des camionnettes qui arrivent le matin avec les documents et repartent le soir, constamment gardées par des CRS. Chaque jour, des barrages de troncs d'arbres sont dressés à l'aube sur les routes pour les arrêter. Le départ du soir, vers Pont-Croix, est salué par des rassemblements surnommés « messe du soir », auxquels participent chaque jour de nombreux habitants de Goulien. Plusieurs témoins comparent l'ambiance à celle de l'Occupation."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 69"
  },
  {
    "id": "gou-pont-croix-crs",
    "place": "pont-croix",
    "info": "gou-i6057",
    "type": "anecdote",
    "title": "400 CRS au petit séminaire",
    "item": {
      "title": "400 CRS au petit séminaire",
      "text": "Pendant l'enquête d'utilité publique sur la centrale nucléaire de Plogoff (31 janvier - 14 mars 1980), 400 CRS sont cantonnés pour tout le Cap Sizun dans les bâtiments désaffectés du petit séminaire de Pont-Croix. Chaque soir, les camionnettes qui servent de « mairies annexes » y repartent sous escorte avec les dossiers de l'enquête."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 69"
  },
  {
    "id": "gou-pointe-du-raz-enlevement",
    "place": "pointe-du-raz",
    "info": "gou-i6058",
    "type": "anecdote",
    "title": "Un CRS en civil promené les yeux bandés",
    "item": {
      "title": "Un CRS en civil promené les yeux bandés",
      "text": "Le 3 mars 1980, en pleine enquête sur la centrale de Plogoff, trois hommes sont arrêtés pour avoir enlevé dans un bar de Pont-Croix un CRS en civil. Ils l'ont promené en voiture autour du Cap les yeux bandés avant de l'abandonner dans un vieux blockhaus, sans lui faire de mal mais en lui donnant « une bonne frousse ». Les murs des bourgs du Cap se couvrent d'inscriptions réclamant leur libération. Leur procès se tient à Quimper les 6 et 7 mars, dans un climat houleux, devant un tribunal entouré de centaines de partisans."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 70"
  },
  {
    "id": "gou-pointe-du-raz-enterrement",
    "place": "pointe-du-raz",
    "info": "gou-i6060",
    "type": "anecdote",
    "title": "« L'enterrement du Cap » à Goulien",
    "item": {
      "title": "« L'enterrement du Cap » à Goulien",
      "text": "Le dernier jour de l'enquête sur la centrale de Plogoff, à Goulien, les opposants organisent « l'enterrement du Cap ». Derrière un drapeau noir, aux accents du cantique « Sainte Anne, ô bonne mère, bénis tes Bretons », un faux cercueil est conduit en cortège de l'église à la mairie annexe, garée devant le cimetière et entourée d'un cordon de CRS. Un faux prêtre, vêtu d'un vieux kabig (manteau à capuche) et d'une écharpe violette en guise d'étole, une fausse religieuse et des femmes en coiffes de deuil chantent le « Libera ». Ils prient ironiquement pour « les pauvres CRS tenus éloignés de chez eux » et pour « les gendarmes fatigués par six semaines de Cap Sizun », puis donnent l'absoute avec un brin de buis."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Société villageoise et vie communale (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44305"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Société villageoise et vie communale, § 71"
  },
  {
    "id": "gou-pont-croix-coiffes",
    "place": "pont-croix",
    "info": "gou-i6070",
    "type": "anecdote",
    "title": "Trois coiffes autour de Pont-Croix",
    "item": {
      "title": "Trois coiffes autour de Pont-Croix",
      "text": "Autour de Pont-Croix, la coiffe changeait selon le pays. Dans le Cap profond (ar C'hab don), les femmes portaient la kapenn. Dans le « pays des Bruyères » (bro brug), à l'est, qui comprend la moitié est de Beuzec, Confort-Meilars et Mahalon, elles portaient la pen sardin, comme à Douarnenez. Pont-Croix, entre les deux, avait encore une autre coiffe, la pomponne."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, De l'espace proche au monde global (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44306"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), De l'espace proche au monde global, § 26"
  },
  {
    "id": "gou-audierne-municipalite",
    "place": "audierne",
    "info": "gou-i6077",
    "type": "anecdote",
    "title": "1789 : le vœu d'une « municipalité du Cap »",
    "item": {
      "title": "1789 : le vœu d'une « municipalité du Cap »",
      "text": "En 1789, les représentantes des paroisses capistes de l'ancien marquisat de Pont-Croix souhaitent la création d'une « municipalité » du Cap. Plus de deux siècles après, la communauté de communes du Cap Sizun, créée le 17 décembre 1993, regroupe 11 des 12 communes du canton de Pont-Croix : l'île de Sein, qui n'a ni cadastre ni impôt local, reste à part. Son siège est à Audierne, dans l'ancien bâtiment d'EDF, depuis 1991, ce qui fait d'Audierne la deuxième « capitale » du Cap après Pont-Croix."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, De l'espace proche au monde global (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44306"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), De l'espace proche au monde global, § 35"
  },
  {
    "id": "gou-pont-croix-grains",
    "place": "pont-croix",
    "info": "gou-i6088",
    "type": "anecdote",
    "title": "Chevaux de monte et foire aux grains",
    "item": {
      "title": "Chevaux de monte et foire aux grains",
      "text": "Au XIXe siècle, le Cap Sizun connaît plusieurs périodes prospères, probablement grâce à des productions de bon rapport : d'abord des chevaux de monte, élevés pour les haras de l'État, puis des céréales vendues à la foire aux grains de Pont-Croix. La seconde moitié du siècle est aussi celle des grands défrichements de landes. À Goulien, on en voit la trace dans les solides fermes du XIXe siècle : sur 59 maisons de ferme construites avant 1950 dont la date est connue, 27 datent de 1831 à 1870, souvent parmi les plus belles."
    },
    "sources": [
      {
        "label": "Christian Pelras, Goulien, commune bretonne du cap Sizun, Presses universitaires de Rennes, 2001, Épilogue (enquête de l'an 2000)",
        "url": "https://books.openedition.org/pur/44356"
      }
    ],
    "origin": "Livre « Goulien, commune bretonne du cap Sizun » (Pelras, 2001), Épilogue, § 32"
  },
  {
    "id": "hpb-chateau-ernothon",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2003",
    "type": "anecdote",
    "title": "Le baron qui se jeta par la fenêtre",
    "item": {
      "title": "Le baron qui se jeta par la fenêtre",
      "text": "Pendant une vingtaine d'années, au XVIIIe siècle, les barons du Pont, les d'Ernothon, vivent de nouveau au château. Le dernier à l'habiter, Jean-Théophile d'Ernothon, perd la raison et se jette d'une fenêtre du château ; il meurt en octobre 1738. Sa sœur, qui hérite de la baronnie, vit en Normandie : les seigneurs du Pont redeviennent des maîtres lointains."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 78-79"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 78-79 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-chateau-greve-brodeuses",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3069",
    "type": "anecdote",
    "title": "Les brodeuses en grève",
    "item": {
      "title": "Les brodeuses en grève",
      "text": "Au printemps 1905, les brodeuses de Pont-l'Abbé cessent le travail. Le dimanche 21 mai, environ deux cents ouvrières parcourent les rues derrière le drapeau rouge, en chantant L'Internationale. Elles réclament de meilleurs salaires et refusent que les patrons forment des apprenties venues de la campagne ou donnent du travail hors de la ville. Elles obtiennent gain de cause : le 22 juin, les patrons s'engagent à n'employer que des ouvrières syndiquées."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 144"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 144 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-chateau-sangsues",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i4016",
    "type": "anecdote",
    "title": "Des sangsues au bord de la rivière",
    "item": {
      "title": "Des sangsues au bord de la rivière",
      "text": "En 1840, Hyacinthe Le Bleis, fils d'un cordonnier de Pont-l'Abbé, achète des terrains inondés le long de la rivière, près de Penglaouic. Il en fait des prairies plantées d'arbres et y creuse un bassin pour élever des sangsues : les apothicaires les vendaient vivantes, pour les poser sur la peau des malades jugés « trop sanguins ». En 1848, il achète les moulins du pont, les démolit et bâtit à leur place une minoterie de cinq étages, l'une des plus importantes de France selon Serge Duigou et Jean-Michel Le Boulanger."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 156"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 156 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-guilvinec-greve-1927",
    "place": "port-du-guilvinec",
    "info": "hpb-i2087",
    "type": "anecdote",
    "title": "1927 : les marins en grève",
    "item": {
      "title": "1927 : les marins en grève",
      "text": "En juin 1927, après une mauvaise campagne de maquereau, les marins de Penmarc'h se mettent en grève : les usiniers ont créé un comptoir qui achète seul le poisson, et la sardine est tombée à 300 francs les cent kilos, contre 1 100 francs l'année précédente. Le 7 juin, les marins du Guilvinec les rejoignent ; le 10, le syndicaliste Charles Tillon arrive. Fin juin, la grève gagne tous les ports de Bretagne. La faim s'installe : soupes populaires, crédit chez les boulangers, coquillages ramassés par les enfants. Le 8 juillet, les marins bigoudens reprennent la mer sans avoir rien obtenu."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 112-113"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 112-113 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-guilvinec-cholera",
    "place": "port-du-guilvinec",
    "info": "hpb-i2076",
    "type": "anecdote",
    "title": "Le choléra de 1885",
    "item": {
      "title": "Le choléra de 1885",
      "text": "En 1885, le choléra frappe Le Guilvinec, où la population s'entasse dans un bourg qui grandit trop vite et sans hygiène. Le maire, Le Berre, décrit les Douarnenistes venus pêcher le maquereau comme des « gens logés comme des animaux ». L'épidémie fait 133 morts dans la région. Pour soigner tout le pays, il n'y a alors que trois médecins à Pont-l'Abbé et un officier de santé à Plogastel-Saint-Germain, qui font leurs tournées à vélocipède."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 105"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 105 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-saint-guenole-peron",
    "place": "rochers-saint-guenole",
    "info": "hpb-i5034",
    "type": "anecdote",
    "title": "Fusillé pour un coup de poing",
    "item": {
      "title": "Fusillé pour un coup de poing",
      "text": "Le 20 novembre 1940, François Péron, marin pêcheur de Saint-Guénolé âgé de trente-six ans, est arrêté pour avoir donné un coup de poing à un sous-officier allemand. Condamné à mort, il tente de s'évader et se blesse gravement en sautant un mur de la prison de Mesgloaguen, à Quimper. Il est fusillé sur un brancard le 25 février 1941."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 198"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 198 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-torche-tulipes",
    "place": "pointe-de-la-torche",
    "info": "hpb-i4063",
    "type": "anecdote",
    "title": "La fin des tulipes de la Torche",
    "item": {
      "title": "La fin des tulipes de la Torche",
      "text": "Pendant des décennies, entre mars et avril, la palud de Plomeur s'est couverte de bandes multicolores au pied de la pointe, comme en Hollande. Les premiers bulbes de tulipes et d'iris y ont été plantés au début des années 1960 par la coopérative de Landerneau et quelques pionniers du pays ; l'aventure a été relancée en 1967, puis reprise en 1980 par un Hollandais, Kees Kaandorp. Le 17 novembre 2026, le tribunal de Quimper a prononcé la liquidation judiciaire de l'exploitation Kaandorp : les champs de fleurs et la fête des fleurs du printemps ont disparu avec elle."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 167"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 167 — publié directement (grille 7/10)"
  },
  {
    "id": "hpb-torche-fusilles",
    "place": "pointe-de-la-torche",
    "info": "hpb-i5049",
    "type": "anecdote",
    "title": "La stèle qui recule devant la mer",
    "item": {
      "title": "La stèle qui recule devant la mer",
      "text": "La stèle des quinze résistants de Lesconil fusillés en juin 1944 rappelle deux exécutions sur la dune : neuf hommes le 15 juin, après les rafles de Plomeur et de Lesconil, puis six autres le 23 juin. Ils ont d'abord été enterrés dans le sable. La stèle a dû être déplacée plusieurs fois, chassée par l'érosion de la dune : en 2002, elle avait déjà reculé de 300 mètres. Une première phase de réhabilitation a eu lieu en 2022."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 202"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 202 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-menez-dregan-men-meur",
    "place": "menez-dregan",
    "info": "hpb-i0080",
    "type": "anecdote",
    "title": "Un dolmen dynamité, puis reconstruit",
    "item": {
      "title": "Un dolmen dynamité, puis reconstruit",
      "text": "L'allée couverte de Menez Korriged, à Pors Poulhan, a été dynamitée par l'armée allemande pendant la Seconde Guerre mondiale. Elle a été restaurée en s'aidant de plans anciens, dont une lithographie du XIXe siècle. On y a aussi remployé plusieurs énormes dalles d'un autre monument, l'allée couverte de Men-Meur, au Guilvinec, longue de quatorze mètres et démontée vers 1960 : elles se reconnaissent à leur grain, différent du granit du Cap Sizun."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 34"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 34 — publié directement (grille 8/10)"
  },
  {
    "id": "hpb-pointe-de-la-torche-plus-anciennes-maisons",
    "place": "pointe-de-la-torche",
    "info": "hpb-i0047",
    "type": "anecdote",
    "title": "Les plus anciennes maisons de la Torche",
    "item": {
      "title": "Les plus anciennes maisons de la Torche",
      "text": "Sur le promontoire, des chasseurs-cueilleurs du Mésolithique ont laissé un énorme tas de coquilles et de cendres. Les amas de ce genre sont très rares sur la côte atlantique : on n'en connaît que trois, dont un seul en Finistère, visible en coupe sur le côté nord de l'isthme. Les neuf dixièmes du site ont été emportés par la mer. Parmi les vestiges, les fouilles ont dégagé des sols d'habitation ovales, faits de pierres plates cimentées à l'argile jaune et entourés de petits murets. Des cabanes de bois s'y dressaient sans doute, avec des foyers circulaires de gros galets rougis par le feu. Selon l'archéologue Pierre-Jean Berrou, ce serait un cas unique en Europe pour cette période : ils montrent les débuts de la sédentarisation."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 27-28"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 27-28 — grille 7/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-reformulation-proposee-six",
    "place": "pointe-de-la-torche",
    "info": "hpb-i0071",
    "type": "note",
    "title": "Reformulation proposée : Six cents menhirs vers le tumulus",
    "item": {
      "title": "Reformulation proposée : Six cents menhirs vers le tumulus",
      "text": "Avant : La plupart ont depuis été brisées.\nAprès : La plupart ont depuis été brisées : il en restait encore 150 debout en 1866, mais les derniers ont été renversés lors du remembrement des années 1960, dans ce que le livre Histoire du Pays bigouden appelle la plus grande hécatombe de menhirs du Finistère. Depuis 1990, une cinquantaine de pierres récupérées ont été replantées, symboliquement, le long d'un champ."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 33"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 33 — grille 7/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-reformulation-proposee-torche",
    "place": "pointe-de-la-torche",
    "info": "hpb-i0056",
    "type": "note",
    "title": "Reformulation proposée : Une torche qui n'en est pas une",
    "item": {
      "title": "Reformulation proposée : Une torche qui n'en est pas une",
      "text": "Avant : Les cartographes l'ont traduit, à tort, par « pointe de la Torche ».\nAprès : Les cartographes l'ont traduit, à tort, par « pointe de la Torche ». Pierre-Jean Berrou, dans l'Histoire du Pays bigouden, juge lui aussi cette traduction impropre et relie le nom à an dorchenn, le tumulus de terre qui couvrait le dolmen du sommet."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 29-31"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 29-31 — grille 4/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-verifier-alignements-lestriguiou",
    "place": "pointe-de-la-torche",
    "info": "hpb-i0070",
    "type": "note",
    "title": "À vérifier : les alignements de Lestriguiou, 600 menhirs sur 1 km ou 600 à 700 sur 800 m ?",
    "item": {
      "title": "À vérifier : les alignements de Lestriguiou, 600 menhirs sur 1 km ou 600 à 700 sur 800 m ?",
      "text": "La fiche (anecdote « Six cents menhirs vers le tumulus ») donne 600 à 700 pierres sur quatre lignes longues de près de 800 mètres. Le livre Histoire du Pays bigouden (2002, p. 32) rapporte l'estimation de Paul du Châtellier : six cents menhirs en quatre rangées, séparées de douze mètres, sur un kilomètre de longueur. Les deux chiffres décrivent le même ensemble (La Madeleine-Lestriguiou) : à confronter à la source de la fiche avant toute correction."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 32"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 32 — grille 3/10"
  },
  {
    "id": "hpb-menez-dregan-verifier-homo-erectus",
    "place": "menez-dregan",
    "info": "hpb-i0039",
    "type": "note",
    "title": "À vérifier : Homo erectus ou « pré-Néandertaliens » à Menez Dregan ?",
    "item": {
      "title": "À vérifier : Homo erectus ou « pré-Néandertaliens » à Menez Dregan ?",
      "text": "La fiche (anecdote « La mer à dix kilomètres ») parle de « pré-Néandertaliens ». Le livre Histoire du Pays bigouden (2002, p. 26, chapitre de Pierre-Jean Berrou) écrit que les fouilles récentes de Menez Dregan ont montré qu'Homo erectus a parcouru le Cap Caval lors de ses chasses à l'éléphant. Deux appellations pour les mêmes occupants : à confronter à une source scientifique récente avant toute correction."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 26"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 26 — grille 4/10"
  },
  {
    "id": "hpb-quelarn-vases-forme-pots",
    "place": "quelarn",
    "info": "hpb-i0060",
    "type": "anecdote",
    "title": "Des vases en forme de pots de fleurs",
    "item": {
      "title": "Des vases en forme de pots de fleurs",
      "text": "À Quélarn, les six tombes du cairn s'ouvraient au sud par de longs couloirs de pierres sèches, une fois les défunts déposés, ces couloirs étaient fermés. Au pied de ces façades obturées, les fouilleurs ont trouvé de nombreux tessons et des vases en forme de pots de fleurs. Selon Pierre-Jean Berrou, ils indiquent sans doute que des cérémonies du souvenir se déroulaient devant les tombes."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 30-31"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 30-31 — grille 7/10"
  },
  {
    "id": "hpb-quelarn-verifier-necropole-menez",
    "place": "quelarn",
    "info": "hpb-i0062",
    "type": "note",
    "title": "À vérifier : la nécropole de Menez Goarem ar Feunteun, 4 ou 10 à 12 hectares ?",
    "item": {
      "title": "À vérifier : la nécropole de Menez Goarem ar Feunteun, 4 ou 10 à 12 hectares ?",
      "text": "La fiche (anecdote « La commune aux mégalithes ») écrit qu'à Lesconil une vaste nécropole couvrait dix à douze hectares. Le livre Histoire du Pays bigouden (2002, p. 31) décrit, à Menez Goarem ar Feunteun, à Lesconil : en 1861, sur quatre hectares, douze tumulus de plusieurs chambres chacun, plus tard ravagés par les carriers. Chiffres à confronter à la source de Paul du Châtellier avant toute correction."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 31"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 31 — grille 3/10"
  },
  {
    "id": "hpb-sainte-marine-petite-coiffe-ouvrieres",
    "place": "sainte-marine",
    "info": "hpb-i0030",
    "type": "anecdote",
    "title": "La petite coiffe des ouvrières",
    "item": {
      "title": "La petite coiffe des ouvrières",
      "text": "À Sainte-Marine et à l'Île-Tudy, les femmes ont gardé une coiffe bien plus petite que la haute coiffe bigoudène : celle des ouvrières d'usine. On l'appelle penn sardin (« tête de sardine »). C'est la sœur jumelle de la coiffe de Douarnenez. Kérity a la sienne aussi, sous un autre nom."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 21"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 21 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-mot",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i0020",
    "type": "note",
    "title": "Reformulation proposée : Le mot « bigouden » désignait la pointe de la coiffe",
    "item": {
      "title": "Reformulation proposée : Le mot « bigouden » désignait la pointe de la coiffe",
      "text": "Avant : Dans les années 1830, « bigouden » (en breton ar vigoudenn) ne désignait que la petite pointe au sommet de la coiffe.\nAprès : Dans les années 1830, « bigouden » (en breton ar vigoudenn) ne désignait que la petite pointe au sommet de la coiffe. On le lit pour la première fois, semble-t-il, le 27 juin 1833 dans le journal Le Finistère, à propos de coiffes « surmontées d'une pointe nommée bigouden » qui simulerait, dit-on, le clocher de la paroisse."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 20"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 20 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-vendre-diable-paire",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i0025",
    "type": "anecdote",
    "title": "Vendre au diable une paire de cornes neuves",
    "item": {
      "title": "Vendre au diable une paire de cornes neuves",
      "text": "Les Bigoudens ont la réputation de compter chaque sou. L'écrivain Pierre-Jakez Hélias, bigouden lui-même, l'assume avec humour : lui et les siens, écrit-il, descendraient aux enfers sans hésiter s'ils avaient une chance de vendre au diable une paire de cornes neuves. Le livre Histoire du Pays bigouden y voit la trace d'un passé de pauvreté : le vent était dur, la terre sèche, et les palues (marais) étaient infertiles avant d'être mises en valeur."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 20"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 20 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-hepken-devise-tres",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i0033",
    "type": "anecdote",
    "title": "Hepken, une devise très récente",
    "item": {
      "title": "Hepken, une devise très récente",
      "text": "On cite souvent Hepken (« seuls, sans personne ») comme la devise des Bigoudens, qui ont su, dit-on, se lever et vivre sans tutelle. Les auteurs de l'Histoire du Pays bigouden (2002) précisent pourtant que ce mot ne recouvre aucune ancienne devise : c'est, écrivent-ils, une invention récente et flatteuse."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 22"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 22 — grille 6/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-trou-enfer-sec",
    "place": "rochers-saint-guenole",
    "info": "hpb-i0040",
    "type": "anecdote",
    "title": "Le trou de l'Enfer à sec",
    "item": {
      "title": "Le trou de l'Enfer à sec",
      "text": "Il y a plus de 200 000 ans, la mer était bien plus basse et la baie d'Audierne était à découvert. Les chasseurs d'éléphants qui parcouraient alors le Cap Caval ont sans doute vu le gouffre de Saint-Guénolé, le Trou de l'Enfer, complètement à sec. C'est l'hypothèse de l'archéologue Pierre-Jean Berrou dans l'Histoire du Pays bigouden."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 26"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 26 — grille 8/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-pierres-foudre-fermes",
    "place": "rochers-saint-guenole",
    "info": "hpb-i0073",
    "type": "anecdote",
    "title": "Des pierres de foudre dans les fermes",
    "item": {
      "title": "Des pierres de foudre dans les fermes",
      "text": "Les haches de pierre polie du Néolithique sont nombreuses en Pays bigouden. Les agriculteurs y voyaient des pierres de foudre et les gardaient soigneusement. Les fondateurs du musée de la Préhistoire de Penmarc'h en ont fait une ample moisson en rendant visite aux fermiers. D'après l'analyse pétrographique de Charles Leroux, soixante-dix pour cent de ces haches viennent des carrières de Plussulien, dans les Côtes-d'Armor : elles ont voyagé par échanges commerciaux."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 33"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 33 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-seigneur-laisse-mort",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1126",
    "type": "anecdote",
    "title": "Un seigneur laissé pour mort dans un fossé",
    "item": {
      "title": "Un seigneur laissé pour mort dans un fossé",
      "text": "Le 23 juin 1675, après la messe à Combrit, les paroissiens se jettent sur Nicolas Euzénou de Kersalaün, seigneur du Cosquer. Traîné par les cheveux hors de l'église, il est abandonné dans un fossé. Mathieu Mendez, un paysan de Bodivit, le prend en pitié et l'emmène en bateau à Quimper. Il y meurt neuf jours plus tard."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 72"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 72 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-germain-blouz",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1129",
    "type": "note",
    "title": "À vérifier : Germain Le Blouz ou Germain Le Blond ?",
    "item": {
      "title": "À vérifier : Germain Le Blouz ou Germain Le Blond ?",
      "text": "Le meneur des Bonnets rouges de Combrit est nommé « Germain Le Blond » dans la fiche, d'après Wikipédia. L'Histoire du Pays bigouden (2002, p. 72 et 74) écrit « Germain Le Blouz ». Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 72"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 72 — grille 3/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-jean-jean",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1079",
    "type": "note",
    "title": "À vérifier : Jean II ou Jean III du Pont, premier baron ?",
    "item": {
      "title": "À vérifier : Jean II ou Jean III du Pont, premier baron ?",
      "text": "La chronologie de la fiche écrit qu'en 1493 Charles VIII fait de Jean II du Pont un baron. L'Histoire du Pays bigouden (2002, p. 50 et 53) indique que Jean II est mort en 1478 et que le titre est obtenu par Jean III. Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 53"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 53 — grille 3/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-soubise-fils",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1107",
    "type": "note",
    "title": "À vérifier : Soubise, fils ou baron du Pont ?",
    "item": {
      "title": "À vérifier : Soubise, fils ou baron du Pont ?",
      "text": "La fiche dit que le fils du baron Charles du Quélennec, dit Soubise, est tué à la Saint-Barthélemy. L'Histoire du Pays bigouden (2002, p. 63) identifie Soubise à Charles du Quélennec lui-même, baron du Pont, assassiné le 24 août 1572 à 25 ans. Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 63"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 63 — grille 4/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-six-sept",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1138",
    "type": "note",
    "title": "À vérifier : six ou sept clochers abattus ?",
    "item": {
      "title": "À vérifier : six ou sept clochers abattus ?",
      "text": "La fiche parle des clochers de sept paroisses abattus après 1675. L'Histoire du Pays bigouden (2002, p. 74) parle de six clochers (Combrit, Tréguennec, Lanvern, Lambourg, Languivoa-Saint-Honoré). Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 74"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 74 — grille 3/10"
  },
  {
    "id": "hpb-tronoen-verifier-place-forte",
    "place": "tronoen",
    "info": "hpb-i1005",
    "type": "note",
    "title": "À vérifier : place forte gauloise ou simple sanctuaire ?",
    "item": {
      "title": "À vérifier : place forte gauloise ou simple sanctuaire ?",
      "text": "La fiche écrit que le site a servi de place forte et de sanctuaire aux Gaulois. L'Histoire du Pays bigouden (2002, p. 36) rapporte une réévaluation récente : Tronoën ne serait qu'un sanctuaire d'avant J.-C. de la civilisation de La Tène. Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 36"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 36 — grille 5/10"
  },
  {
    "id": "hpb-phare-eckmuhl-verifier-petit-port",
    "place": "phare-eckmuhl",
    "info": "hpb-i1090",
    "type": "note",
    "title": "À vérifier : un petit port ou le premier port d'armement de l'Atlantique ?",
    "item": {
      "title": "À vérifier : un petit port ou le premier port d'armement de l'Atlantique ?",
      "text": "La fiche rapporte, d'après Vallaux (1907), que Penmarc'h n'était qu'un petit port de cabotage et que 800 bateaux n'est pas vérifiable. L'Histoire du Pays bigouden (2002, p. 59) donne environ 300 navires vers 1530 et 270 des 808 entrées à Arnemuiden en 1533-1534. Rien n'est corrigé ici."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 59"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 59 — grille 5/10"
  },
  {
    "id": "hpb-tronoen-trolimon-village-saint",
    "place": "tronoen",
    "info": "hpb-i1043",
    "type": "anecdote",
    "title": "Trolimon, le village de saint Rumon",
    "item": {
      "title": "Trolimon, le village de saint Rumon",
      "text": "Saint-Jean-Trolimon s'appelait autrefois Treff Rumon : treff, en breton, désigne une trève, une paroisse annexe. Rumon, ancien patron d'Audierne, est aussi honoré en Cornouaille britannique et dans le Devon. Selon l'historien Bernard Tanguy, sa Vie est adaptée de celle de saint Ronan."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 44"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 44 — grille 5/10"
  },
  {
    "id": "hpb-usine-a-galets-treguennec-saint-vio-missel",
    "place": "usine-a-galets-treguennec",
    "info": "hpb-i1037",
    "type": "anecdote",
    "title": "Saint Vio dans un missel du XIe siècle",
    "item": {
      "title": "Saint Vio dans un missel du XIe siècle",
      "text": "Saint Vio, honoré à Tréguennec, figure dans les litanies du Missel de saint Vougay, un manuscrit du XIe siècle. Il y est nommé Becheve. Selon la tradition, la chapelle Saint-Vio aurait conservé une partie de ses reliques."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 44"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 44 — grille 5/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-fort-gaulois-pointe",
    "place": "pointe-de-la-torche",
    "info": "hpb-i1006",
    "type": "anecdote",
    "title": "Un fort gaulois sur la pointe",
    "item": {
      "title": "Un fort gaulois sur la pointe",
      "text": "La Torche, Beg an Dorchenn en breton, porte un éperon barré, un promontoire fermé du côté des terres par un fossé et un talus, sans doute doublés d'une palissade de bois. La mer protégeait les autres côtés. Des éperons semblables existent à Tréogat, Tréguennec et Goudoul."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 36"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 36 — grille 5/10"
  },
  {
    "id": "hpb-phare-eckmuhl-116-foyers-pecheurs",
    "place": "phare-eckmuhl",
    "info": "hpb-i1085",
    "type": "anecdote",
    "title": "116 foyers de pêcheurs en 1395",
    "item": {
      "title": "116 foyers de pêcheurs en 1395",
      "text": "En 1395, Tréoultré-Penmarc'h compte 116 foyers de pêcheurs, la plus grande communauté maritime du cap Caval. Les sécheries expédient le poisson séché, pêché de mars à juin, vers Nantes, La Rochelle et Bordeaux."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 56"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 56 — grille 7/10"
  },
  {
    "id": "hpb-phare-eckmuhl-sergents-recus-coups",
    "place": "phare-eckmuhl",
    "info": "hpb-i1141",
    "type": "anecdote",
    "title": "Des sergents reçus à coups de pierre à Kérity",
    "item": {
      "title": "Des sergents reçus à coups de pierre à Kérity",
      "text": "Le 15 janvier 1710, trois sergents viennent saisir des biens à Kérity pour le compte du baron du Pont. Le maître de chaloupe Daniel Daniélou les reçoit à coups de pierre et de bâton. Les pêcheurs de Penmarc'h contestaient des droits de pêche et de séchage."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 75"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 75 — grille 7/10"
  },
  {
    "id": "hpb-phare-eckmuhl-tir-papegaut-penmarc",
    "place": "phare-eckmuhl",
    "info": "hpb-i1095",
    "type": "anecdote",
    "title": "Le tir au papegaut à Penmarc'h",
    "item": {
      "title": "Le tir au papegaut à Penmarc'h",
      "text": "Sous Henri II, la paroisse de Penmarc'h obtient le rare privilège du tir au papegaut. Le papegaut est un oiseau de bois servant de cible aux tireurs."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 60"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 60 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-code-paysan-treminou",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1132",
    "type": "legend",
    "title": "Le code paysan de La Tréminou",
    "item": {
      "title": "Le code paysan de La Tréminou",
      "paragraphs": ["Selon la tradition, le règlement des quatorze paroisses est proclamé le 2 juillet 1675 depuis la chaire extérieure de la chapelle de La Tréminou à Plomeur. Il prévoit une trêve, la fin des corvées, des dîmes et des colombiers, et même des mariages entre roturiers et filles nobles."],
      "truth": "Le livre présente cette proclamation comme une tradition. Le texte lui-même est connu par le « règlement des quatorze paroisses », mais l'image du chef brandissant un code est un bois gravé du XXe siècle par René-Yves Creston."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 73"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 73 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-vient-nom",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i1060",
    "type": "note",
    "title": "À vérifier : d'où vient le nom Pont-l'Abbé ?",
    "item": {
      "title": "À vérifier : d'où vient le nom Pont-l'Abbé ?",
      "text": "Selon une hypothèse d'Hervé Torchet, citée dans l'Histoire du Pays bigouden (2002, p. 48), des abbés laïcs de Tudi se sont éteints en quenouille. Leur héritière Marguerite aurait épousé un sire du Pont de la famille de Pont-Château, d'où le nom. Cela expliquerait la chapelle Saint-Tudi du château. L'hypothèse n'est pas établie."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 48"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 48 — grille 7/10"
  },
  {
    "id": "hpb-languidou-reformulation-proposee-languidou",
    "place": "languidou",
    "info": "hpb-i1044",
    "type": "note",
    "title": "Reformulation proposée : Languidou et Citawe",
    "item": {
      "title": "Reformulation proposée : Languidou et Citawe",
      "text": "Avant : Lann y désigne un lieu sacré, une fondation du haut Moyen Âge, et le nom de Kido est attesté anciennement sous la forme Citaw.\nAprès : Lann y désigne un lieu sacré, une fondation du haut Moyen Âge, et le nom de Kido est attesté anciennement sous la forme Citaw. Dans des litanies anglo-saxonnes du Xe siècle, il apparaît sous la forme Citawe, parmi d'autres saints de la région. Selon Bernard Tanguy, cela suggère que des clercs bigoudens se sont réfugiés outre-Manche pendant les invasions vikings."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 44"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 44 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-noce",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2005",
    "type": "note",
    "title": "Reformulation proposée : Une noce dans la chapelle du château",
    "item": {
      "title": "Reformulation proposée : Une noce dans la chapelle du château",
      "text": "Avant : En 1766, dans la chapelle du château, Élie Fréron, fondateur de « L'Année littéraire » et ennemi juré de Voltaire, épouse sa cousine Annetic Royou.\nAprès : Le 4 septembre 1766, dans la chapelle du château, Élie Fréron, fondateur de « L'Année littéraire » et ennemi juré de Voltaire, épouse sa cousine Annetic Royou. Elle est la fille du procureur fiscal de la baronnie et son mari a trente ans de plus qu'elle."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 78-79"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 78-79 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-premiere",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2009",
    "type": "note",
    "title": "Reformulation proposée : Première image de la coiffe",
    "item": {
      "title": "Reformulation proposée : Première image de la coiffe",
      "text": "Avant : Selon le musée, la première source connue qui distingue la coiffe de Pont-l'Abbé de ses voisines date de 1747.\nAprès : Selon le musée, la première source connue qui distingue la coiffe de Pont-l'Abbé de ses voisines date de 1747. La première image connue du costume, un dessin de Valentin publié en 1799 dans le Voyage dans le Finistère de Cambry, montre le « bigouden », la petite pointe de la coiffe, encore placé à l'arrière."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 79"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 79 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-pont",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2047",
    "type": "note",
    "title": "Reformulation proposée : Pont-Libre",
    "item": {
      "title": "Reformulation proposée : Pont-Libre",
      "text": "Avant : Pendant la Terreur, le château sert de prison : Madame de Pompery, surnommée la « Sévigné bretonne », y est internée.\nAprès : Pendant la Terreur, le château sert de prison : Madame de Pompery, surnommée la « Sévigné bretonne », y est internée quinze jours. Elle reconnaît elle-même que le régime est supportable et les gardiens très courtois."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 94"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 94 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-lucarnes-reconstruction",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2013",
    "type": "note",
    "title": "À vérifier : les lucarnes et la reconstruction du logis",
    "item": {
      "title": "À vérifier : les lucarnes et la reconstruction du logis",
      "text": "La fiche indique que les lucarnes actuelles ont été refaites à la fin du XVIIe siècle, après l'incendie de 1675, et que le château est restauré au début du XVIIIe siècle. Le livre d'histoire du Pays bigouden date plutôt du début du XVIIIe siècle le style des lucarnes et situe vers 1720 la reconstruction du logis central par le baron d'Ernothon, avec des pierres de l'ancien château de Coatmeur. Les deux versions sont signalées sans choix."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 81"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 81 — grille 5/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-demoli-chateau",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2059",
    "type": "note",
    "title": "À vérifier : qui a démoli le château, et quand ?",
    "item": {
      "title": "À vérifier : qui a démoli le château, et quand ?",
      "text": "La fiche indique que le château est vendu comme bien national et en grande partie démoli vers 1820. Le livre d'histoire du Pays bigouden attribue aux républicains eux-mêmes, sous la Révolution, la démolition de la tour ouest et des mâchicoulis de la tour est, et situe l'achat par la Ville en 1836. Les deux versions sont signalées sans choix."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 97"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 97 — grille 5/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-1790-lambour-fait",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2037",
    "type": "anecdote",
    "title": "1790 : Lambour fait sécession",
    "item": {
      "title": "1790 : Lambour fait sécession",
      "text": "En 1790, les habitants de Lambour, le quartier populaire de la ville, refusent la municipalité des avocats. Les 5 et 7 avril, ils se réunissent dans la chapelle Saint-Sauveur et élisent leur propre maire, le cultivateur François Folgoas. Le département leur ordonne de rentrer dans la commune le 13 décembre. L'indépendance a duré huit mois."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 91"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 91 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-cloitre-carmes-parti",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2012",
    "type": "anecdote",
    "title": "Le cloître des Carmes est parti à Quimper",
    "item": {
      "title": "Le cloître des Carmes est parti à Quimper",
      "text": "Le couvent des Carmes avait un cloître ogival. Il est démonté à partir de 1880, puis remonté à Quimper, où il sert de préau au lycée Chaptal."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 80"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 80 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-1786-vol-goasven",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2028",
    "type": "anecdote",
    "title": "1786 : le vol de Goasven et les six pendus de Lambour",
    "item": {
      "title": "1786 : le vol de Goasven et les six pendus de Lambour",
      "text": "Dans la nuit du 25 au 26 février 1786, dix hommes pillent la ferme de Goasven, à Plomeur. Le paysan Michel Tanneau estime sa perte à environ 2 400 livres. Neuf voleurs de Pont-l'Abbé sont arrêtés et condamnés à mort, trois s'enfuient. Six sont pendus le 1er juin place du Marc'hallac'h."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 86-87"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 86-87 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-pierre-canevet-sonneur",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2029",
    "type": "anecdote",
    "title": "Pierre Canevet, le sonneur pendu en 1786",
    "item": {
      "title": "Pierre Canevet, le sonneur pendu en 1786",
      "text": "Parmi les pendus de 1786 figure Pierre Canevet, 24 ans, que l'on connaît comme « le sonneur ». Les corps de Canevet et de Julien Laonet sont exposés à Bringall. La mémoire des Sonerien Du, les sonneurs noirs, prend naissance dans le quartier de Lambour."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 86"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 86 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-stele-sonneurs-noirs",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i2030",
    "type": "anecdote",
    "title": "Une stèle pour les sonneurs noirs",
    "item": {
      "title": "Une stèle pour les sonneurs noirs",
      "text": "Selon la tradition, la tombe de Bringall devient un lieu de pèlerinage. Une stèle en schiste de Patrig ar Goarnig est érigée en 1996 sur la colline. On y dépose des morceaux de faïence colorée, les bravigoù (jolies petites choses)."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 86"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 86 — grille 7/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-tous-bris-pillage",
    "place": "pointe-de-la-torche",
    "info": "hpb-i2020",
    "type": "anecdote",
    "title": "« Tous au bris » : le pillage des épaves",
    "item": {
      "title": "« Tous au bris » : le pillage des épaves",
      "text": "Au XVIIIe siècle, la baie d'Audierne voit s'échouer beaucoup de navires. Dès qu'une épave arrive, les habitants accourent avec des charrettes en criant « Tous au bris » (tous au pillage). Le lieutenant de l'Amirauté n'arrive que vingt-quatre heures plus tard. Les tonneaux de vin sont mis en perce sur la grève."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 83-84"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 83-84 — grille 7/10"
  },
  {
    "id": "hpb-pointe-de-la-torche-herve-pape-pendu",
    "place": "pointe-de-la-torche",
    "info": "hpb-i2021",
    "type": "anecdote",
    "title": "Hervé Le Pape, pendu en effigie",
    "item": {
      "title": "Hervé Le Pape, pendu en effigie",
      "text": "En 1754, Hervé Le Pape, procureur terrien de Plomeur, est accusé d'avoir pillé les barriques de vin du Jeune Brasseur. Condamné à mort, il est pendu en effigie le 7 juillet 1757 sur la grève de Poulguen. Il meurt dans son lit à 71 ans, en 1758."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 84"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 84 — grille 8/10"
  },
  {
    "id": "hpb-sainte-marine-reformulation-proposee-napoleon",
    "place": "sainte-marine",
    "info": "hpb-i2055",
    "type": "note",
    "title": "Reformulation proposée : Ti Napoléon",
    "item": {
      "title": "Reformulation proposée : Ti Napoléon",
      "text": "Avant : À la pointe de Combrit, un corps de garde du XVIIIe siècle, couvert d'épaisses dalles de granit, commandait une batterie de trois canons.\nAprès : À la pointe de Combrit, un corps de garde du XVIIIe siècle, couvert d'épaisses dalles de granit, commandait une batterie de trois canons. Il fait partie du système de défense des côtes imaginé par Vauban sous Louis XIV et reprend du service en 1793."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 96"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 96 — grille 6/10"
  },
  {
    "id": "hpb-port-du-guilvinec-verifier-franc",
    "place": "port-du-guilvinec",
    "info": "hpb-i2084",
    "type": "note",
    "title": "À vérifier : 1,25 ou 1,35 franc ?",
    "item": {
      "title": "À vérifier : 1,25 ou 1,35 franc ?",
      "text": "La fiche indique que les patrons cèdent à « 1 franc 25 » en août 1926. Le livre d'histoire du Pays bigouden situe 1,25 franc comme l'offre refusée des patrons le 6 août et indique 1,35 franc pour les femmes et 2 francs pour les hommes, avec échelle mobile, le 10 août. Les deux versions sont signalées sans choix."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 110"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 110 — grille 6/10"
  },
  {
    "id": "hpb-port-du-guilvinec-drapeau-rouge-alice",
    "place": "port-du-guilvinec",
    "info": "hpb-i2079",
    "type": "anecdote",
    "title": "Le drapeau rouge d'Alice Cossec",
    "item": {
      "title": "Le drapeau rouge d'Alice Cossec",
      "text": "Le 31 juillet 1926, les ouvrières de Lesconil marchent vers Le Guilvinec. Alice Cossec porte le drapeau rouge, à côté de la déléguée du syndicat, Maria Sinou."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 106"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 106 — grille 8/10"
  },
  {
    "id": "hpb-port-du-guilvinec-victoire-quelques-mois",
    "place": "port-du-guilvinec",
    "info": "hpb-i2086",
    "type": "anecdote",
    "title": "Une victoire de quelques mois",
    "item": {
      "title": "Une victoire de quelques mois",
      "text": "Le 9 juin 1927, il ne reste rien des acquis du 10 août 1926. L'usine Maingourd, à Lesconil, propose aux ouvrières de s'engager à refuser toute organisation communiste. Aucune ne signe. Au bout de sept mois de chômage, 51 des 76 ouvrières reprennent la liste, et trois membres du comité de grève sont renvoyées."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 111"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 111 — grille 7/10"
  },
  {
    "id": "hpb-port-du-guilvinec-vingt-trois-ans",
    "place": "port-du-guilvinec",
    "info": "hpb-i2056",
    "type": "anecdote",
    "title": "Vingt-trois ans de guerre",
    "item": {
      "title": "Vingt-trois ans de guerre",
      "text": "À partir de mai 1792, les marins sont levés pour la flotte de la République. La guerre dure presque sans interruption jusqu'en 1815. Ils sont « chair à canon, chair à scorbut, chair à ponton, chair à Ankou » (l'Ankou est la figure bretonne de la Mort). Pour 27 enrôlés du Guilvinec-Léchiagat, le livre compte 15 prisonniers et 15 morts, chiffres qui ne s'additionnent pas."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 96"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 96 — grille 7/10"
  },
  {
    "id": "hpb-port-du-guilvinec-deserter-trois-fois",
    "place": "port-du-guilvinec",
    "info": "hpb-i2057",
    "type": "anecdote",
    "title": "Déserter trois fois",
    "item": {
      "title": "Déserter trois fois",
      "text": "Joseph Berrou et Yves Le Roux, du Guilvinec, désertent trois fois. Trois fois repris, ils sont ramenés à Brest. Un Îlien, Briec Le Corre, est condamné à « trois courses de bouline », une peine de fouet. Jacques Guéguen baptise sa chaloupe de 1815 « Désir de la Paix »."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 96"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 96 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-bigoudens-mongols",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3028",
    "type": "anecdote",
    "title": "Les Bigoudens, des Mongols ?",
    "item": {
      "title": "Les Bigoudens, des Mongols ?",
      "text": "Au XIXe siècle, on cherche des ancêtres exotiques aux Bigoudens. En 1892, Mahé de La Bourdonnais les rapproche des Lapons, des Mongols et des Kalmouks. À Quimper, on appelle déjà « les Chinois » les voisins du sud-ouest. En 1914, un poème de Charles Le Goffic évoque des yeux « vaguement tibétains ». Ces théories n'ont aucune base établie."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 124"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 124 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-mimi-queffelec-premiere",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3075",
    "type": "anecdote",
    "title": "Mimi Queffélec, première reine des brodeuses",
    "item": {
      "title": "Mimi Queffélec, première reine des brodeuses",
      "text": "En 1909, lors d'une cavalcade, Auguste Pichavant choisit Mimi Queffélec comme première reine des brodeuses. Elle est entourée de deux demoiselles d'honneur, Lisette Lucas et Amélie Bouguéon. La corporation aurait préféré une élection. Le portrait de la reine sur son char est très diffusé."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 145"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 145 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-protestant-brodeur-converti",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3071",
    "type": "anecdote",
    "title": "Ar Protestant, le brodeur converti",
    "item": {
      "title": "Ar Protestant, le brodeur converti",
      "text": "Vincent Nicolas, brodeur à Pont-l'Abbé, est à partir de 1904 la cheville ouvrière de la Société de secours mutuel, de gauche. Conseiller municipal, il va apporter la contradiction au pasteur protestant. Il sort ébranlé de la salle et se convertit. On le surnomme « le Philosophe » ou, en breton, Ar Protestant (« le Protestant »)."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 144"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 144 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-mavinig-champs-elysees",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3074",
    "type": "anecdote",
    "title": "Mavinig aux Champs-Élysées",
    "item": {
      "title": "Mavinig aux Champs-Élysées",
      "text": "Selon l'écrivain Pierre-Jakez Hélias, Corentine Pichavant, surnommée Mavinig, aurait descendu les Champs-Élysées à l'Exposition universelle de 1900, au bras du maire de Pont-l'Abbé. Elle portait des habits brodés d'or. L'épisode est rapporté au conditionnel : les auteurs de l'Histoire du Pays bigouden ajoutent qu'on ne prête qu'aux riches."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 145"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 145 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-grand-couturier-poupees",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3081",
    "type": "anecdote",
    "title": "Le « grand couturier des poupées de terroir »",
    "item": {
      "title": "Le « grand couturier des poupées de terroir »",
      "text": "En 1936, Marie Anne Le Minor ouvre à Pont-l'Abbé, au pied de la tour du château, un atelier d'habillage de poupées. Elles sont entièrement habillées par des Bigoudènes. Plus de 250 modèles figurent au catalogue. L'écrivaine Colette la qualifie de « grand couturier des poupées de terroir »."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 148"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 148 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-eglise-atelier-plein",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3068",
    "type": "anecdote",
    "title": "L'église, atelier en plein air",
    "item": {
      "title": "L'église, atelier en plein air",
      "text": "Au début du XXe siècle, le quartier de Lambour compte trente-quatre brodeuses sur les cinquante-neuf recensées à Pont-l'Abbé en 1901. L'été, brodeurs et brodeuses travaillent à l'ombre des murs de l'église Saint-Jacques et des arbres de son placître (l'enclos autour de l'église)."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 144"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 144 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-habit",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3076",
    "type": "note",
    "title": "Reformulation proposée : Un habit vert brodé à Pont-l'Abbé",
    "item": {
      "title": "Reformulation proposée : Un habit vert brodé à Pont-l'Abbé",
      "text": "Avant : Son costume d'académicien est brodé à Pont-l'Abbé par Laouig Jégou, de la maison Pichavant.\nAprès : Son costume d'académicien est brodé à Pont-l'Abbé par Laouig Jégou, de la maison Pichavant. Quatre mois de travail sont nécessaires. Le peintre Jean-Julien Lemordant, président du comité créé en l'honneur du nouvel académicien, règle une facture d'environ 4 000 francs."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 146"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 146 — grille 7/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-verifier-premiere-coiffe",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3053",
    "type": "note",
    "title": "À vérifier : la première coiffe de Pont-l'Abbé",
    "item": {
      "title": "À vérifier : la première coiffe de Pont-l'Abbé",
      "text": "La fiche reprend l'affirmation du musée selon laquelle la première source connue qui distingue la coiffe de Pont-l'Abbé de ses voisines date de 1747. Selon Duigou et Le Boulanger (2002, p. 138), les sources judiciaires de 1747 distinguent les coiffes « à la mode de Plonéour » et de Mahalon. Pour Pont-l'Abbé, leur plus ancienne mention date de 1786 : « une coeffe à la mode du Pont-l'Abbé ». Les deux versions sont à rapprocher."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 138"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 138 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-bigou-hommage-architecte",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3060",
    "type": "anecdote",
    "title": "Un « bigou » en hommage à un architecte ?",
    "item": {
      "title": "Un « bigou » en hommage à un architecte ?",
      "text": "Selon une hypothèse présentée comme possible par Duigou et Le Boulanger (2002, p. 140), le mot « bigou », la petite pointe de la coiffe, ferait référence à l'architecte Étienne Bigot, qui recouronna la flèche de l'église de Combrit en 1775. L'origine du mot reste incertaine."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 140"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 140 — grille 4/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-declin",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i3064",
    "type": "note",
    "title": "Reformulation proposée : Le déclin de la coiffe",
    "item": {
      "title": "Reformulation proposée : Le déclin de la coiffe",
      "text": "Avant : En 1977, 3 567 Bigoudènes portent encore la coiffe tous les jours, soit environ 31 % des femmes de plus de 47 ans.\nAprès : En 1977, 3 567 Bigoudènes portent encore la coiffe tous les jours, soit environ 31 % des femmes de plus de 47 ans. Un nouveau recensement, en août 1992, dans les mêmes vingt communes, n'en compte plus que 643. La plus jeune porteuse est toujours née en 1930."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 141"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 141 — grille 6/10"
  },
  {
    "id": "hpb-sainte-marine-zola-ecrit-joie",
    "place": "sainte-marine",
    "info": "hpb-i3021",
    "type": "anecdote",
    "title": "Zola écrit « La Joie de vivre » face à la rivière",
    "item": {
      "title": "Zola écrit « La Joie de vivre » face à la rivière",
      "text": "Pendant son séjour de 1883 à Sainte-Marine, Émile Zola profite de ses vacances au bord de la mer et écrit un chapitre de son roman « La Joie de vivre ». Frédéric Le Guyader l'a accusé d'être venu chez les Bretons pour les salir. Duigou et Le Boulanger jugent cette accusation sans fondement."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 122"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 122 — grille 7/10"
  },
  {
    "id": "hpb-sainte-marine-verifier-sejour-zola",
    "place": "sainte-marine",
    "info": "hpb-i3020",
    "type": "note",
    "title": "À vérifier : le séjour de Zola, juillet ou août 1883 ?",
    "item": {
      "title": "À vérifier : le séjour de Zola, juillet ou août 1883 ?",
      "text": "La fiche situe l'arrivée d'Émile Zola à Sainte-Marine en août 1883, dans la villa de Kerbirinic. Duigou et Le Boulanger (Histoire du Pays bigouden, 2002, p. 122) écrivent « juillet 1883 » et orthographient Kerbirinik. À confirmer avec une source d'archives."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 122"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 122 — grille 4/10"
  },
  {
    "id": "hpb-sainte-marine-lucien-simon-enterre",
    "place": "sainte-marine",
    "info": "hpb-i3040",
    "type": "anecdote",
    "title": "Lucien Simon, enterré à Combrit",
    "item": {
      "title": "Lucien Simon, enterré à Combrit",
      "text": "Lucien Simon (1861-1945), né à Paris, est presque admis comme Bigouden : il est enterré au cimetière de l'église de Combrit. Ami de Jacques de Thézac, il s'intéresse beaucoup à l'Œuvre des Abris du marin, selon Henri Belbéoch."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 129"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 129 — grille 6/10"
  },
  {
    "id": "hpb-quimper-chef-uvre-legue",
    "place": "quimper",
    "info": "hpb-i3032",
    "type": "anecdote",
    "title": "Un chef-d'œuvre légué par son modèle",
    "item": {
      "title": "Un chef-d'œuvre légué par son modèle",
      "text": "En 1848, à vingt-trois ans, Marie-Thérèse de Cabarrus pose pour le peintre Théodore Chassériau. Devenue Madame Saint-Amand Martignon, elle fait construire en 1881 le « château » de Langoz, à Loctudy. Elle lègue son portrait au musée des Beaux-Arts de Quimper. Les auteurs de l'Histoire du Pays bigouden (2002, p. 126) le jugent chef-d'œuvre de la peinture française du XIXe siècle."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 126"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 126 — grille 7/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-reformulation-proposee-peintres",
    "place": "rochers-saint-guenole",
    "info": "hpb-i3045",
    "type": "note",
    "title": "Reformulation proposée : Les peintres à Penmarc'h",
    "item": {
      "title": "Reformulation proposée : Les peintres à Penmarc'h",
      "text": "Avant : À la fin du XIXe siècle, les peintres découvrent Penmarc'h.\nAprès : À la fin du XIXe siècle, les peintres découvrent Penmarc'h. Dès 1867, Charles-François Daubigny et son fils Karl y découvrent la côte âpre de Kérity et de Saint-Guénolé. Karl signe en 1868 « Les Vanneuses à Kérity »."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 132"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 132 — grille 6/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-reformulation-proposee-fete",
    "place": "rochers-saint-guenole",
    "info": "hpb-i3049",
    "type": "note",
    "title": "Reformulation proposée : La fête des Cormorans",
    "item": {
      "title": "Reformulation proposée : La fête des Cormorans",
      "text": "Avant : Le 12 septembre 1920, Saint-Guénolé organise la première fête des Cormorans, au profit des orphelins de pêcheurs et des victimes de la mer.\nAprès : Le 12 septembre 1920, Saint-Guénolé organise la première fête des Cormorans, au profit des orphelins de pêcheurs et des victimes de la mer. Le peintre Jean-Julien Lemordant, aveugle depuis octobre 1914, la promeut et la préside."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 133"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 133 — grille 7/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-verifier-arrivee-lemordant",
    "place": "rochers-saint-guenole",
    "info": "hpb-i3048",
    "type": "note",
    "title": "À vérifier : l'arrivée de Lemordant à Saint-Guénolé",
    "item": {
      "title": "À vérifier : l'arrivée de Lemordant à Saint-Guénolé",
      "text": "La fiche situe l'achat de l'atelier de Du Châtellier par Lemordant en 1920, et la fiche de Quimper son installation en 1903. Duigou et Le Boulanger (2002, p. 133) écrivent qu'il s'installe en 1904 à Tal Ifern, dans un atelier construit par Paul du Chatellier. Ces dates sont à rapprocher."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 133"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 133 — grille 4/10"
  },
  {
    "id": "hpb-port-du-guilvinec-fin-usine-chacun",
    "place": "port-du-guilvinec",
    "info": "hpb-i3003",
    "type": "anecdote",
    "title": "La fin de l'usine Chacun",
    "item": {
      "title": "La fin de l'usine Chacun",
      "text": "L'usine Chacun, au Guilvinec, a changé de nom à plusieurs reprises : Olida, puis Exal, puis Sea Deal. En 1996, elle ferme et ses dirigeants proposent aux salariés d'aller travailler à Pont-Aven. Une manifestation a lieu en septembre. En 2002, seul subsiste de toutes les grandes usines de poisson d'autrefois le Capitaine Cook, à Plozévet."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 114"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 114 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-monument",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i4120",
    "type": "note",
    "title": "Reformulation proposée : Le monument aux Bigoudens",
    "item": {
      "title": "Reformulation proposée : Le monument aux Bigoudens",
      "text": "Avant : L'œuvre a obtenu le Prix national en 1929 et a été inaugurée en 1931 ; ses femmes portent l'habit bigouden des années 1910.\nAprès : L'œuvre a obtenu la médaille d'or du Salon de Paris en 1927, puis le Prix national en 1929. D'abord prévue à Penmarc'h, elle est inaugurée à Pont-l'Abbé, dans le bois Saint-Laurent, le 7 septembre 1931, lors d'une « fête bretonne ». Ses femmes portent l'habit bigouden des années 1910."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 189"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 189 — grille 7/10"
  },
  {
    "id": "hpb-port-du-guilvinec-douarnenistes-arrivent-maquereau",
    "place": "port-du-guilvinec",
    "info": "hpb-i4067",
    "type": "anecdote",
    "title": "Les Douarnenistes arrivent avec le maquereau",
    "item": {
      "title": "Les Douarnenistes arrivent avec le maquereau",
      "text": "Après l'arrivée du train à Quimper, en 1863, les pêcheurs de Douarnenez font du Guilvinec leur base avancée. Le port leur évite le passage du raz de Sein et les rapproche des champs de pêche de la baie d'Audierne et du sud de Penmarc'h. Chaque année, dès la fin février, après les jours gras, ils arrivent en nombre pour le maquereau de dérive. Selon Histoire du Pays bigouden, c'est une véritable transhumance : les marins viennent avec leurs femmes et leurs enfants, des mareyeurs, des aubergistes, des transporteurs et des ramendeurs, qui réparent les filets. Le petit port, avec sa seule cale, la cale Kozh construite en 1870, est alors plein à craquer."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 171"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 171 — grille 7/10"
  },
  {
    "id": "hpb-port-du-guilvinec-chalutiers-baptises-pain",
    "place": "port-du-guilvinec",
    "info": "hpb-i4110",
    "type": "anecdote",
    "title": "Des chalutiers baptisés « Pain »",
    "item": {
      "title": "Des chalutiers baptisés « Pain »",
      "text": "Les chalutiers de l'Armement bigouden portent des noms de pain. Le premier de la série, le Bara Pemdez (« Pain quotidien »), est lancé en 1979 au chantier Pierre Gléhen. Il mesure 24 mètres et développe 600 chevaux. L'armement est alors dirigé par Thomas Le Gall. En 1996, le neuvième Bara, le Bara ar Vro (« Pain du Pays »), est lancé. En 2002 vient le Bara Lodenn (« Part de Pain »), un 23,80 mètres."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 180"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 180 — grille 7/10"
  },
  {
    "id": "hpb-sainte-marine-homard-angleterre",
    "place": "sainte-marine",
    "info": "hpb-i4083",
    "type": "anecdote",
    "title": "Du homard pour l'Angleterre",
    "item": {
      "title": "Du homard pour l'Angleterre",
      "text": "Vers 1850, tous les dix jours environ, des caboteurs de la côte sud de l'Angleterre viennent à Bénodet et à Concarneau prendre livraison de homards. Ils sont pêchés par une centaine de chaloupes du littoral sud-finistérien. Le gain est assez important pour susciter des vocations, et Sainte-Marine se lance à la recherche du homard dans les parages des Glénan. Mais les fonds ne sont pas inépuisables : il faut diversifier les pêcheries. Des pêcheurs partent alors vers Le Croisic, avec un retour à l'automne pour la crevette au chalut dans la baie de Bénodet, jusqu'à Noël."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 174"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 174 — grille 7/10"
  },
  {
    "id": "hpb-usine-a-galets-treguennec-escargots-dunes-conserve",
    "place": "usine-a-galets-treguennec",
    "info": "hpb-i4029",
    "type": "anecdote",
    "title": "Des escargots des dunes en conserve",
    "item": {
      "title": "Des escargots des dunes en conserve",
      "text": "Jusqu'au début du XXe siècle, la palue bigoudène reste presque déserte : son sol sableux est inondable et seuls des troupeaux, souvent des moutons, viennent y paître. Ce sont les conserveries de Penmarc'h, grandes consommatrices de petits pois, qui permettent de la mettre en culture. Plus tard, une petite usine de Tréguennec met en conserve les épinards de la palue et les escargots des dunes, selon Histoire du Pays bigouden."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 158"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 158 — grille 7/10"
  },
  {
    "id": "hpb-audierne-train-obligeait-changer",
    "place": "audierne",
    "info": "hpb-i4044",
    "type": "anecdote",
    "title": "Un train qui obligeait à changer de wagon",
    "item": {
      "title": "Un train qui obligeait à changer de wagon",
      "text": "La ligne à voie étroite Pont-l'Abbé-Audierne est construite en 1911 et 1912 par la société des Chemins de fer armoricains. Elle est inaugurée le 1er octobre 1912. Les professionnels la boudent dès le départ : à Pont-l'Abbé, il faut transborder les marchandises d'un wagon du petit train à un wagon de la Compagnie d'Orléans. La route finit par l'emporter, et le train cesse son activité en 1935."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 161"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 161 — grille 6/10"
  },
  {
    "id": "hpb-rochers-saint-guenole-reformulation-proposee-port",
    "place": "rochers-saint-guenole",
    "info": "hpb-i4070",
    "type": "note",
    "title": "Reformulation proposée : Un port né de la friture",
    "item": {
      "title": "Reformulation proposée : Un port né de la friture",
      "text": "Avant : Le bourg de Saint-Guénolé tel qu'on le voit aujourd'hui est récent : en 1894, l'écrivain Puig de Ritalongi note que la bourgade ne date que d'environ 1880.\nAprès : Le bourg de Saint-Guénolé tel qu'on le voit aujourd'hui est récent : en 1894, l'écrivain Puig de Ritalongi note que la bourgade ne date que d'environ 1880. Elle s'est développée avec la friture de la sardine : neuf usines y sont dénombrées en 1880, alors qu'une seule existait en 1869. Le nombre de bateaux armés sur place passe de trois en 1869 à dix-huit en 1892."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 172"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 172 — grille 5/10"
  },
  {
    "id": "hpb-sainte-marine-verifier-nombre-abris",
    "place": "sainte-marine",
    "info": "hpb-i4079",
    "type": "note",
    "title": "À vérifier : nombre d'Abris du marin ouverts de 1900 à 1933",
    "item": {
      "title": "À vérifier : nombre d'Abris du marin ouverts de 1900 à 1933",
      "text": "La fiche indique onze abris dans le Finistère et un dans le Morbihan entre 1900 et 1933, soit douze. Histoire du Pays bigouden (p. 174) parle de treize Abris construits sur les côtes bretonnes de 1900 à 1933. Les Mémoires du pays dnz-2000 évoquent « une douzaine d'abris ». À vérifier auprès de l'association Les Abris du marin."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 174"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 174 — grille 3/10"
  },
  {
    "id": "hpb-sainte-marine-verifier-reconnaissance-utilite",
    "place": "sainte-marine",
    "info": "hpb-i4082",
    "type": "note",
    "title": "À vérifier : reconnaissance d'utilité publique",
    "item": {
      "title": "À vérifier : reconnaissance d'utilité publique",
      "text": "La fiche écrit que l'association Les Abris du marin est reconnue d'utilité publique en 1920. Histoire du Pays bigouden (p. 174) écrit que les Abris sont reconnus d'utilité publique en 1936, année de la mort de leur fondateur. Il peut s'agir de deux reconnaissances différentes, ou d'une erreur de date."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 174"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 174 — grille 3/10"
  },
  {
    "id": "hpb-port-du-guilvinec-verifier-date-ouverture",
    "place": "port-du-guilvinec",
    "info": "hpb-i4081",
    "type": "note",
    "title": "À vérifier : date d'ouverture du premier Abri du marin",
    "item": {
      "title": "À vérifier : date d'ouverture du premier Abri du marin",
      "text": "La fiche donne le 18 février 1900 pour l'ouverture de l'Abri du marin du Guilvinec. Une légende de photographie d'Histoire du Pays bigouden (p. 174) indique « au printemps 1900 ». Le livre écrit aussi « Ouizille » là où la fiche écrit « Ouzille » pour l'industriel qui a aidé à le construire."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 174"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 174 — grille 3/10"
  },
  {
    "id": "hpb-port-du-guilvinec-verifier-repas-servis",
    "place": "port-du-guilvinec",
    "info": "hpb-i4085",
    "type": "note",
    "title": "À vérifier : les repas servis pendant la crise sardinière",
    "item": {
      "title": "À vérifier : les repas servis pendant la crise sardinière",
      "text": "La fiche dit que dans l'usine Chancerelle, les religieuses servent jusqu'à 600 soupes par jour. Histoire du Pays bigouden (p. 175) dit que des distributions de soupe, de riz et de haricots ont lieu à partir de fin janvier 1903 à l'usine Chancerelle, dirigée par M. Kergoat, et qu'en février les religieuses de l'asile Sainte-Anne distribuent chaque jour des repas à trois cents personnes."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 175"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 175 — grille 4/10"
  },
  {
    "id": "hpb-port-du-guilvinec-verifier-ouverture-criee",
    "place": "port-du-guilvinec",
    "info": "hpb-i4107",
    "type": "note",
    "title": "À vérifier : ouverture de la criée du Guilvinec",
    "item": {
      "title": "À vérifier : ouverture de la criée du Guilvinec",
      "text": "La fiche dit que la criée ouvre en 1957 et que la vente à l'estime commence en mars 1959. Histoire du Pays bigouden (p. 180) dit que la salle de vente de 1951 ne fixe pas les chalutiers hauturiers et que la première halle à marée dotée d'une criée, celle du Guilvinec, date de 1959."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 180"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 180 — grille 4/10"
  },
  {
    "id": "hpb-phare-eckmuhl-verifier-date-naufrage",
    "place": "phare-eckmuhl",
    "info": "hpb-i4099",
    "type": "note",
    "title": "À vérifier : date du naufrage des sauveteurs de Penmarc'h",
    "item": {
      "title": "À vérifier : date du naufrage des sauveteurs de Penmarc'h",
      "text": "La fiche donne le 23 mai 1925. Histoire du Pays bigouden (p. 178) donne les deux dates : le 23 mai 1925 pour la tempête qui fait vingt-sept morts à Penmarc'h, puis « le 25 mai 1925 » pour le sacrifice des quinze sauveteurs de Kérity et de Saint-Pierre. Le livre se contredit lui-même : le 25 est sans doute une coquille."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 178"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 178 — grille 4/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-1930-defile-interdit",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i5009",
    "type": "anecdote",
    "title": "1930 : le défilé interdit devant le château",
    "item": {
      "title": "1930 : le défilé interdit devant le château",
      "text": "Les 9 et 10 août 1930, Pont-l'Abbé accueille le rassemblement des patronages catholiques du Finistère : 35 patronages et 2 500 gymnastes autour de l'évêque de Quimper. Le maire de gauche, Auguste Coïc, interdit le grand défilé. Quelques sociétés défilent quand même le samedi soir. Une contre-manifestation laïque se forme et la rue tourne à la mêlée. Le dimanche, des gendarmes à cheval séparent les deux camps devant le château. Le gouvernement suspend ensuite le maire pendant un mois, et la gauche finistérienne se réunit à Pont-l'Abbé en soutien."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 192"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 192 — grille 8/10"
  },
  {
    "id": "hpb-usine-a-galets-treguennec-verifier-patrouilleur-allemand",
    "place": "usine-a-galets-treguennec",
    "info": "hpb-i5050",
    "type": "note",
    "title": "À vérifier : le patrouilleur allemand échoué en baie d'Audierne",
    "item": {
      "title": "À vérifier : le patrouilleur allemand échoué en baie d'Audierne",
      "text": "La fiche (chronique de Saint-Guénolé) place l'échouage d'un patrouilleur allemand « à la hauteur du concasseur » dans la nuit du 11 au 12 août 1944, avec 75 hommes d'équipage capturés. Le livre « Histoire du Pays bigouden » (2002, p. 202) raconte un combat naval le 23 août : le convoi allemand est attaqué par le croiseur Mauritius et les destroyers Ursa et Iroquois, et un patrouilleur échoue à Pouldreuzic, avec 119 prisonniers et une centaine de morts. Les dates, les lieux et les chiffres diffèrent : peut-être deux épisodes distincts."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 202"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 202 — grille 6/10"
  },
  {
    "id": "hpb-port-du-guilvinec-reformulation-proposee-guilvinistes",
    "place": "port-du-guilvinec",
    "info": "hpb-i5037",
    "type": "note",
    "title": "Reformulation proposée : Des Guilvinistes dans la France libre",
    "item": {
      "title": "Reformulation proposée : Des Guilvinistes dans la France libre",
      "text": "Avant : En juin 1940, à l'arrivée des Allemands, des marins du Guilvinec refusent de se constituer prisonniers.\nAprès : En juin 1940, à l'arrivée des Allemands, des marins du Guilvinec refusent de se constituer prisonniers. Le 23 juin, dans un bistrot du port nommé « Au retour des thoniers », six jeunes de 19 et 20 ans, dont Raymond Le Corre, Marcel Le Goff et Léon Cosquer, décident avec deux camarades un peu plus âgés de rejoindre l'Angleterre, sans aucun brevet de navigation."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 199"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 199 — grille 7/10"
  },
  {
    "id": "hpb-port-du-guilvinec-reformulation-proposee-canot",
    "place": "port-du-guilvinec",
    "info": "hpb-i5030",
    "type": "note",
    "title": "Reformulation proposée : Un canot nommé « Karl Marx »",
    "item": {
      "title": "Reformulation proposée : Un canot nommé « Karl Marx »",
      "text": "Avant : L'une de ses figures, le patron pêcheur Marc Scouarnec, menait un canot baptisé « Karl Marx ».\nAprès : L'une de ses figures, le patron pêcheur Marc Scouarnec, menait un canot baptisé « Karl Marx ». Élu maire en 1935 à la majorité relative, il le reste jusqu'en 1965, sauf pendant la guerre : destitué, il est alors interné à Voves."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 197"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 197 — grille 7/10"
  },
  {
    "id": "hpb-usine-a-galets-treguennec-reformulation-proposee-galet",
    "place": "usine-a-galets-treguennec",
    "info": "hpb-i5036",
    "type": "note",
    "title": "Reformulation proposée : Du galet pour Lorient",
    "item": {
      "title": "Reformulation proposée : Du galet pour Lorient",
      "text": "Avant : Quatre à six trains par jour partent vers Pont-l'Abbé puis la gare de Quimper, d'où le gravier est réparti vers les chantiers bretons du Mur de l'Atlantique.\nAprès : Quatre à six trains par jour partent vers Pont-l'Abbé puis la gare de Quimper, d'où le gravier est réparti vers les chantiers bretons du Mur de l'Atlantique. Selon une légende de photo du livre « Histoire du Pays bigouden », ce gravier alimente notamment la construction de la base de sous-marins de Lorient."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 199"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 199 — grille 5/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-reformulation-proposee-fete",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i5060",
    "type": "note",
    "title": "Reformulation proposée : La Fête des brodeuses",
    "item": {
      "title": "Reformulation proposée : La Fête des brodeuses",
      "text": "Avant : Créée en 1954, la Fête des brodeuses se tient chaque année en juillet depuis 1955.\nAprès : Créée en 1954 à l'initiative du maire Jean Lautrédou, dit « Jean Bon Dieu », et d'Auguste Le Berre, président du Cercle celtique, la Fête des brodeuses se tient chaque année en juillet depuis 1955. Elle a pour cadre le théâtre de verdure du bois Saint-Laurent."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 205"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 205 — grille 6/10"
  },
  {
    "id": "hpb-chateau-pont-l-abbe-treminou-pardon-deux",
    "place": "chateau-pont-l-abbe",
    "info": "hpb-i5020",
    "type": "anecdote",
    "title": "La Tréminou, un pardon en deux fêtes",
    "item": {
      "title": "La Tréminou, un pardon en deux fêtes",
      "text": "Chaque quatrième dimanche de septembre, le pardon de la Tréminou se déroule en deux temps. Une longue procession gagne d'abord la chapelle de la Tréminou, sur la commune de Plomeur, où des délégués de quatorze paroisses ont rédigé en 1675 le Code paysan des Bonnets rouges. Une fête foraine se tient ensuite à Pont-l'Abbé, sur le Champ de Foire, l'actuelle place de la République : nougats pralinés, berlingots, loteries, mendiants, vrais infirmes et faux aveugles."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 195"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 195 — grille 6/10"
  },
  {
    "id": "hpb-archipel-glenan-armes-remises-mer",
    "place": "archipel-glenan",
    "info": "hpb-i5043",
    "type": "anecdote",
    "title": "Des armes remises en mer, aux Glénan",
    "item": {
      "title": "Des armes remises en mer, aux Glénan",
      "text": "Entre mars et août 1942, un groupe de résistants de Léchiagat réceptionne en mer, aux abords des Glénan, des armes et des explosifs destinés à la Résistance."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Histoire du Pays bigouden, Éditions Palantines, 2002, p. 200"
      }
    ],
    "origin": "Livre « Histoire du Pays bigouden » (Duigou et Le Boulanger, 2002), p. 200 — grille 6/10"
  },
  {
    "id": "csz-audierne-banquet-youtar",
    "place": "audierne",
    "info": "csz-i2061",
    "type": "anecdote",
    "title": "Le banquet qui retarda le train",
    "item": {
      "title": "Le banquet qui retarda le train",
      "text": "Le 28 janvier 1894, l'hôtel du Commerce, à l'angle du quai et de la place, sert le banquet d'inauguration du train Youtar. Au menu : potage, huîtres, langouste, poisson, bouchée à la reine, bœuf, chevreuil, dinde, caneton, haricots, cèpes, jambon d'York, pâté de lièvre, fromage, pièces montées, dessert et café. Le départ du train doit être retardé de plus de deux heures. L'hôtel est alors tenu par Antoine Batifoulier, un « personnage rabelaisien » selon Henri Peuziat."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 122"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 122 — publié directement (grille 8/10)"
  },
  {
    "id": "csz-pointe-du-raz-verifier-passage-sarah",
    "place": "pointe-du-raz",
    "info": "csz-i0004",
    "type": "note",
    "title": "À vérifier : le passage de Sarah Bernhardt",
    "item": {
      "title": "À vérifier : le passage de Sarah Bernhardt",
      "text": "La fiche, d'après les mémoires de l'actrice (1907), place son séjour à Audierne au début des années 1870. Un livre de 2014 (Henri Peuziat, Le Cap Sizun, p. 8) la situe en 1880, trois ans avant Zola, au phare du Raz, avec la phrase « Quelle joie de me taire ! ». Les deux versions n'ont pas été recoupées."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 8"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 8 — grille 6/10"
  },
  {
    "id": "csz-pointe-du-raz-zola-pointe-raz",
    "place": "pointe-du-raz",
    "info": "csz-i0003",
    "type": "anecdote",
    "title": "Zola à la pointe du Raz",
    "item": {
      "title": "Zola à la pointe du Raz",
      "text": "En 1883, l'écrivain Émile Zola visite la pointe du Raz, selon Henri Peuziat (Le Cap Sizun, 2014). Il passe cet été-là à Sainte-Marine, près de Bénodet."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 8"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 8 — grille 6/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-peintres",
    "place": "audierne",
    "info": "csz-i0005",
    "type": "note",
    "title": "Reformulation proposée : Les peintres d'Audierne : des toiles datées",
    "item": {
      "title": "Reformulation proposée : Les peintres d'Audierne : des toiles datées",
      "text": "Avant : Paul Signac, Albert Marquet, Lucien Simon, Bernard Buffet ou encore Alexis Gritchenko, dont la toile est au Centre Pompidou : de nombreux peintres ont posé leur chevalet sur les quais d'Audierne.\nAprès : Paul Signac, Albert Marquet (Le Port d'Audierne, 1928), Lucien Simon (Le Quai d'Audierne, 1922), Bernard Buffet (1973) ou encore Alexis Gritchenko, dont la toile est au Centre Pompidou : de nombreux peintres ont posé leur chevalet sur les quais d'Audierne. Avant eux, Emmanuel Lansyer y peignait déjà en 1870, et des peintres polonais, Kramsztyk, Gottlieb et Rubczak, y sont venus entre 1911 et 1914."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 8"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 8 — grille 7/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-youtar",
    "place": "audierne",
    "info": "csz-i0024",
    "type": "note",
    "title": "Reformulation proposée : Le Youtar : une reprise après 1938",
    "item": {
      "title": "Reformulation proposée : Le Youtar : une reprise après 1938",
      "text": "Avant : Concurrencée notamment par le car, la ligne est arrêtée en 1938.\nAprès : Concurrencée notamment par le car, la ligne est arrêtée en 1938. Elle reprend pourtant du service de 1941 à 1946, avec quatre haltes (Pont-Croix, Beuzec, Poullan et Lestrivin) et trois trains par jour dans chaque sens."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 22"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 22 — grille 7/10"
  },
  {
    "id": "csz-audierne-chef-gare-mecanicien",
    "place": "audierne",
    "info": "csz-i0025",
    "type": "anecdote",
    "title": "Le chef de gare et le mécanicien du Youtar",
    "item": {
      "title": "Le chef de gare et le mécanicien du Youtar",
      "text": "Sur la ligne du Youtar, un livre d'images anciennes nomme le chef de gare, François Pierre, et le mécanicien, Louis Boëdec. Le train transportait paysans, pêcheurs, marins, séminaristes et premiers touristes."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 22"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 22 — grille 5/10"
  },
  {
    "id": "csz-audierne-verifier-premier-pont",
    "place": "audierne",
    "info": "csz-i0013",
    "type": "note",
    "title": "À vérifier : le premier pont d'Audierne",
    "item": {
      "title": "À vérifier : le premier pont d'Audierne",
      "text": "La fiche indique un pont métallique à péage construit en 1856 et fermé en 1880. Henri Peuziat (Le Cap Sizun, 2014, p. 12) parle d'un premier pont de 1856, remplacé au bout de 25 ans par le pont de fer, sans préciser son matériau. Les deux versions ne s'opposent pas forcément."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 12"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 12 — grille 6/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-usine",
    "place": "audierne",
    "info": "csz-i0021",
    "type": "note",
    "title": "Reformulation proposée : L'usine du Stum : fondateur et effectifs",
    "item": {
      "title": "Reformulation proposée : L'usine du Stum : fondateur et effectifs",
      "text": "Avant : En 1879, l'usine du Stum s'installe en amont du pont : elle tire de l'iode, de la soude et des engrais des cendres d'algues brûlées par les goémoniers, jusqu'en 1954.\nAprès : En 1879, l'usine du Stum s'installe en amont du pont : fondée par Amédée de Lécluse, elle tire de l'iode, de la soude et des engrais des cendres d'algues brûlées par les goémoniers, jusqu'en 1954. Elle emploie une trentaine d'ouvriers à ses débuts et encore une douzaine à la fin."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 20"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 20 — grille 7/10"
  },
  {
    "id": "csz-audierne-usine-henaff-poulgoazec",
    "place": "audierne",
    "info": "csz-i0018",
    "type": "anecdote",
    "title": "L'usine Hénaff de Poulgoazec : 80 % de femmes",
    "item": {
      "title": "L'usine Hénaff de Poulgoazec : 80 % de femmes",
      "text": "De 1919 à sa fermeture en 1973, l'usine Hénaff de Poulgoazec, ancienne usine des frères Audigan, emploie 80 % de femmes. Vers 1950, elle compte environ 90 salariés. En 1960, elle arrête la filière poisson."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 19"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 19 — grille 6/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-criee",
    "place": "audierne",
    "info": "csz-i0011",
    "type": "note",
    "title": "Reformulation proposée : La criée : année de construction",
    "item": {
      "title": "Reformulation proposée : La criée : année de construction",
      "text": "Avant : La criée se trouve en face, à Poulgoazec, sur la rive de Plouhinec.\nAprès : La criée se trouve en face, à Poulgoazec, sur la rive de Plouhinec : elle a été construite en 1976, sur l'ancienne anse Saint-Jérôme comblée."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 11"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 11 — grille 6/10"
  },
  {
    "id": "csz-audierne-equipages-venus-face",
    "place": "audierne",
    "info": "csz-i0009",
    "type": "anecdote",
    "title": "Des équipages venus d'en face",
    "item": {
      "title": "Des équipages venus d'en face",
      "text": "Selon un livre d'images anciennes, les marins et patrons pêcheurs de Plouhinec, sur la rive d'en face, ont toujours formé la majorité des équipages des bateaux immatriculés à Audierne."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 10"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 10 — grille 6/10"
  },
  {
    "id": "csz-audierne-audierne-port-cabotage",
    "place": "audierne",
    "info": "csz-i0032",
    "type": "anecdote",
    "title": "Audierne, port de cabotage",
    "item": {
      "title": "Audierne, port de cabotage",
      "text": "Selon Henri Peuziat (Le Cap Sizun, 2014), Audierne arme aux XVe et XVIe siècles une centaine de navires de 60 tonneaux en moyenne et devient vers 1600 « le premier port de cabotage de Bretagne ». L'affirmation n'est pas sourcée."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 27"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 27 — grille 4/10"
  },
  {
    "id": "csz-audierne-panier-audiernais-175",
    "place": "audierne",
    "info": "csz-i0041",
    "type": "anecdote",
    "title": "Le panier audiernais : 175 sardines",
    "item": {
      "title": "Le panier audiernais : 175 sardines",
      "text": "À Audierne, la sardine se vendait au millier. Un panier contenait 175 sardines : il en fallait six pour faire le « grand compte » de 1 050. La rogue, des œufs de morue venus de Scandinavie en barils, servait d'appât."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 33"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 33 — grille 7/10"
  },
  {
    "id": "csz-audierne-buvettes-1900",
    "place": "audierne",
    "info": "csz-i0051",
    "type": "anecdote",
    "title": "68 buvettes en 1900",
    "item": {
      "title": "68 buvettes en 1900",
      "text": "En 1900, Audierne comptait 68 buvettes, dont beaucoup sur le quai et la Grand-Rue, devenue rue Louis Pasteur. Chiffre donné par Henri Peuziat (2014), sans source."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 38"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 38 — grille 6/10"
  },
  {
    "id": "csz-audierne-marche-sabots",
    "place": "audierne",
    "info": "csz-i0050",
    "type": "anecdote",
    "title": "Le marché aux sabots",
    "item": {
      "title": "Le marché aux sabots",
      "text": "Sur la place du marché d'Audierne, les sabots de bois, les boutou koad (« chaussures de bois »), se vendaient à même le sol : plusieurs tailles, mais un seul modèle."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 37"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 37 — grille 6/10"
  },
  {
    "id": "csz-audierne-mousses-gardent-sloop",
    "place": "audierne",
    "info": "csz-i0053",
    "type": "anecdote",
    "title": "Les mousses gardent le sloop",
    "item": {
      "title": "Les mousses gardent le sloop",
      "text": "Par beau temps, les sloops sardiniers tenaient le mouillage en rade de Sainte-Évette. Les équipages venaient parfois à terre, et les mousses restaient à bord pour garder le sloop."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 39"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 39 — grille 6/10"
  },
  {
    "id": "csz-audierne-verifier-paye-bateaux",
    "place": "audierne",
    "info": "csz-i0054",
    "type": "note",
    "title": "À vérifier : qui a payé les bateaux sculptés ?",
    "item": {
      "title": "À vérifier : qui a payé les bateaux sculptés ?",
      "text": "La fiche rapporte l'avis de l'historien Daniel Bernard : les marins auraient sculpté eux-mêmes les bateaux de Saint-Raymond. Henri Peuziat (Le Cap Sizun, 2014, p. 40) y voit le mécénat des armateurs d'Audierne. Les deux versions n'ont pas été recoupées."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 40"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 40 — grille 6/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-cholera",
    "place": "audierne",
    "info": "csz-i0035",
    "type": "note",
    "title": "Reformulation proposée : Choléra de 1885 : les déchets de sardines",
    "item": {
      "title": "Reformulation proposée : Choléra de 1885 : les déchets de sardines",
      "text": "Avant : L'épidémie de choléra de 1885-1886 fait 144 morts à Audierne.\nAprès : L'épidémie de choléra de 1885-1886 fait 144 morts à Audierne. Les déchets de sardines et les ordures jetés directement dans le port, curé dix ans plus tôt, y ont favorisé les épidémies, selon un livre d'images anciennes."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 29"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 29 — grille 7/10"
  },
  {
    "id": "csz-ile-de-sein-reformulation-proposee-coiffe",
    "place": "ile-de-sein",
    "info": "csz-i0057",
    "type": "note",
    "title": "Reformulation proposée : La coiffe des Sénanes : son nom",
    "item": {
      "title": "Reformulation proposée : La coiffe des Sénanes : son nom",
      "text": "Avant : Avant, les coiffes des Sénanes étaient blanches.\nAprès : Avant, les coiffes des Sénanes, la jibilinenn (nom breton de la coiffe de Sein), étaient blanches."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 41"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 41 — grille 4/10"
  },
  {
    "id": "csz-audierne-ouvrieres-douze-ans",
    "place": "audierne",
    "info": "csz-i1002",
    "type": "anecdote",
    "title": "Ouvrières dès douze ans",
    "item": {
      "title": "Ouvrières dès douze ans",
      "text": "Dans les conserveries d'Audierne, des ouvrières coupent le poisson dès 12-13 ans. Les journées sont interminables. L'hygiène et les salaires ne sont pas la priorité."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 42"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 42 — grille 6/10"
  },
  {
    "id": "csz-pont-croix-foire-lipig-jeudi",
    "place": "pont-croix",
    "info": "csz-i1004",
    "type": "anecdote",
    "title": "La foire lipig, un jeudi par mois",
    "item": {
      "title": "La foire lipig, un jeudi par mois",
      "text": "La foire de Pont-Croix a lieu un jeudi par mois. Les ruraux viennent à pied, parfois avec un cochon. Le livre l'appelle foire lipig sans en donner le sens."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 43"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 43 — grille 5/10"
  },
  {
    "id": "csz-audierne-estrid-sauve-nuit",
    "place": "audierne",
    "info": "csz-i1013",
    "type": "anecdote",
    "title": "L'Estrid sauvé par une nuit de brouillard",
    "item": {
      "title": "L'Estrid sauvé par une nuit de brouillard",
      "text": "En février 1933, par nuit noire et brouillard, le canot à rames Général Béziat longe la côte sur 3 km. Son équipage sauve tous les hommes de l'Estrid à la pointe de Lervily."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 51"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 51 — grille 7/10"
  },
  {
    "id": "csz-audierne-canot-sauvetage-fracasse",
    "place": "audierne",
    "info": "csz-i1036",
    "type": "anecdote",
    "title": "Le canot de sauvetage fracassé",
    "item": {
      "title": "Le canot de sauvetage fracassé",
      "text": "En 1906, le Général Béziat se fracasse contre la coque de la chaloupe qu'il secourt. Son patron l'échoue quand même. Équipage et naufragés sont indemnes."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 63"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 63 — grille 6/10"
  },
  {
    "id": "csz-audierne-soldats-abri-marin",
    "place": "audierne",
    "info": "csz-i1019",
    "type": "anecdote",
    "title": "Soldats à l'Abri du marin",
    "item": {
      "title": "Soldats à l'Abri du marin",
      "text": "En 1915, l'Abri du marin accueille le 118e régiment d'infanterie. Avant cela, les marins de Douarnenez et du Guilvinec y dormaient souvent."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 53"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 53 — grille 4/10"
  },
  {
    "id": "csz-audierne-pont-bois",
    "place": "audierne",
    "info": "csz-i1021",
    "type": "anecdote",
    "title": "Le pont en bois",
    "item": {
      "title": "Le pont en bois",
      "text": "Les touristes disent « passerelle des Capucins », les Audiernais disent « le pont en bois ». Longue de 120 m, elle abritait dessous les chaloupes, qui venaient y « cabaner » (s'abriter)."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 54"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 54 — grille 7/10"
  },
  {
    "id": "csz-audierne-reformulation-proposee-chemin",
    "place": "audierne",
    "info": "csz-i1025",
    "type": "note",
    "title": "Reformulation proposée : Chemin de halage",
    "item": {
      "title": "Reformulation proposée : Chemin de halage",
      "text": "Avant : Les vents du sud rendaient la sortie à la voile presque impossible : on halait donc les bateaux le long d'un chemin construit à partir de 1859.\nAprès : Les vents du sud rendaient la sortie à la voile presque impossible : on halait donc les bateaux le long d'un chemin construit à partir de 1859. Ce chemin de 530 m de maçonnerie a été fait entièrement à la main."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 56"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 56 — grille 5/10"
  },
  {
    "id": "csz-audierne-digue-fete-mer",
    "place": "audierne",
    "info": "csz-i1026",
    "type": "anecdote",
    "title": "La digue et la fête de la mer",
    "item": {
      "title": "La digue et la fête de la mer",
      "text": "La digue est la promenade préférée des Audiernais. Chaque année, la fête de la mer y bénit les bateaux, qui embarquent ensuite des passagers pour une virée."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 56"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 56 — grille 5/10"
  },
  {
    "id": "csz-audierne-plus-grands-viviers",
    "place": "audierne",
    "info": "csz-i1028",
    "type": "anecdote",
    "title": "Les « plus grands viviers couverts d'Europe » ?",
    "item": {
      "title": "Les « plus grands viviers couverts d'Europe » ?",
      "text": "Un livre local affirme que les viviers de 1947 sont les plus grands viviers couverts d'Europe. Le chiffre n'est pas vérifié. L'eau de mer y est renouvelée à chaque marée."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 57"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 57 — grille 5/10"
  },
  {
    "id": "csz-audierne-verifier-date-mat",
    "place": "audierne",
    "info": "csz-i1029",
    "type": "note",
    "title": "À vérifier : la date du mât Fénoux",
    "item": {
      "title": "À vérifier : la date du mât Fénoux",
      "text": "Un livre local date la tour du mât Fenoux de 1830 (dernier chiffre partiellement caché). La fiche indique un mât inventé en 1832 et installé en 1841. La date de 1830 est à confirmer."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 58"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 58 — grille 3/10"
  },
  {
    "id": "csz-audierne-pardon-fete-foraine",
    "place": "audierne",
    "info": "csz-i1045",
    "type": "anecdote",
    "title": "Le pardon et la fête foraine",
    "item": {
      "title": "Le pardon et la fête foraine",
      "text": "Le pardon de Saint-Raymond se tient le dernier dimanche d'août. S'y ajoute une fête foraine avec chenille, loterie, stands de tir et autos tamponneuses."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 73"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 73 — grille 5/10"
  },
  {
    "id": "csz-audierne-thonier-nomme-louison",
    "place": "audierne",
    "info": "csz-i1052",
    "type": "anecdote",
    "title": "Un thonier nommé Louison Bobet",
    "item": {
      "title": "Un thonier nommé Louison Bobet",
      "text": "À Audierne, des bateaux portent le nom de personnages célèbres : Pasteur, Abbé Pierre, le président de Gaulle, Louison Bobet, Jean XXIII ou Jacques de Thézac. L'un s'appelle même La Joconde."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 77"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 77 — grille 7/10"
  },
  {
    "id": "csz-audierne-audierne-port-thonier",
    "place": "audierne",
    "info": "csz-i1055",
    "type": "anecdote",
    "title": "Audierne, 5e port thonier de France",
    "item": {
      "title": "Audierne, 5e port thonier de France",
      "text": "La pêche au thon se développe à partir de 1945. Au milieu des années 1960, 37 unités de 8 hommes d'équipage en moyenne font d'Audierne le 5e port thonier de France."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 79"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 79 — grille 6/10"
  },
  {
    "id": "csz-audierne-partage-thon-dix",
    "place": "audierne",
    "info": "csz-i1063",
    "type": "anecdote",
    "title": "Le partage du thon en dix parts",
    "item": {
      "title": "Le partage du thon en dix parts",
      "text": "Sur un thonier de 8 hommes, le produit se partage en 10 parts. Le patron en reçoit 2, le mécanicien 1,5, le second 1,5 et chaque marin 1."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 82"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 82 — grille 6/10"
  },
  {
    "id": "csz-audierne-tricolore-premiere-campagne",
    "place": "audierne",
    "info": "csz-i1065",
    "type": "anecdote",
    "title": "Le tricolore de la première campagne",
    "item": {
      "title": "Le tricolore de la première campagne",
      "text": "Un drapeau tricolore hissé en haut du mât ou du tangon marque le départ de la première campagne de la saison. La tradition veut ainsi l'« inaugurer »."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 83"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 83 — grille 5/10"
  },
  {
    "id": "csz-audierne-500-thons-maree",
    "place": "audierne",
    "info": "csz-i1066",
    "type": "anecdote",
    "title": "4 500 thons en une marée",
    "item": {
      "title": "4 500 thons en une marée",
      "text": "Selon un livre local, L'Oiseau Migrateur aurait débarqué environ 4 500 thons en une marée. Le chiffre n'est pas vérifié."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 83"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 83 — grille 6/10"
  },
  {
    "id": "csz-audierne-cimetiere-bateaux-locqueran",
    "place": "audierne",
    "info": "csz-i1067",
    "type": "anecdote",
    "title": "Le cimetière de bateaux de Locquéran",
    "item": {
      "title": "Le cimetière de bateaux de Locquéran",
      "text": "Sous les arbres de Locquéran se trouve un cimetière de bateaux. Le livre cite les chantiers Gléhen, Landrac et Kersaudy Gourlaouen à ce sujet."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 84"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 84 — grille 5/10"
  },
  {
    "id": "csz-audierne-costume-bain-obligatoire",
    "place": "audierne",
    "info": "csz-i1068",
    "type": "anecdote",
    "title": "Costume de bain obligatoire",
    "item": {
      "title": "Costume de bain obligatoire",
      "text": "Depuis 1872, la loi permet de louer des emplacements sur les plages. Des maires imposent ensuite le costume de bain et interdisent de se déshabiller à la vue du public. Audierne compte une quarantaine de cabines."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 85"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 85 — grille 6/10"
  },
  {
    "id": "csz-audierne-locqueran-keristum-chateaux",
    "place": "audierne",
    "info": "csz-i2058",
    "type": "anecdote",
    "title": "Locquéran et Keristum, les châteaux de deux frères maires",
    "item": {
      "title": "Locquéran et Keristum, les châteaux de deux frères maires",
      "text": "Le château de Locquéran est construit en 1880 par Amédée de Lécluse, maire d'Audierne de 1871 à 1898. Il devient tour à tour asile de vieillards, colonie de vacances de la ville de Créteil, logement des forces d'occupation, puis, de 1946 à 1955, centre d'apprentissage féminin (couture, cours ménagers). Émile, frère d'Amédée et maire de 1900 à 1908, fait édifier le château de Keristum en 1877 : la ville du Mans y installe ensuite ses colonies de vacances."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 121"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 121 — grille 8/10"
  },
  {
    "id": "csz-audierne-langouste-bellevue-repas",
    "place": "audierne",
    "info": "csz-i2063",
    "type": "anecdote",
    "title": "La langouste « Bellevue » des repas de noce",
    "item": {
      "title": "La langouste « Bellevue » des repas de noce",
      "text": "Aux banquets et repas de noces d'Audierne, il est de tradition de servir la langouste « Bellevue » : cuite entière dans l'eau salée bouillante, puis dressée en médaillons sur un plat long, décorée de tomate, persil, citron, œufs durs et macédoine ou mayonnaise. Elle figure sur un menu de noce de 1946 et sur celui de 1951, où elle ouvre le déjeuner."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 124-125"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 124-125 — grille 7/10"
  },
  {
    "id": "csz-pointe-du-raz-michelet-sanctuaire-monde",
    "place": "pointe-du-raz",
    "info": "csz-i2034",
    "type": "anecdote",
    "title": "Michelet : « le sanctuaire du monde celtique »",
    "item": {
      "title": "Michelet : « le sanctuaire du monde celtique »",
      "text": "L'historien Jules Michelet décrit la pointe du Raz comme « en quelque sorte le sanctuaire du monde celtique ». Il s'y assoit sur un rocher « miné », à 300 pieds de hauteur (environ 97 mètres selon lui, la fiche donne 72 m), d'où l'on voit 7 lieues de côtes."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 109"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 109 — grille 7/10"
  },
  {
    "id": "csz-pointe-du-raz-plate-decapitee-vapeur",
    "place": "pointe-du-raz",
    "info": "csz-i2038",
    "type": "anecdote",
    "title": "La Plate décapitée par un vapeur anglais",
    "item": {
      "title": "La Plate décapitée par un vapeur anglais",
      "text": "La tourelle de la Plate, à 200 mètres de la Vieille, est un chantier de 22 ans de travaux à répétition à partir de 1887. Presque terminée, elle est décapitée en 1896 par un vapeur anglais en perdition. Pour la reconstruire, on retient un entrecroisement de fers sur ossature octogonale."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 111"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 111 — grille 7/10"
  },
  {
    "id": "csz-pont-croix-crs-seminaire-hiver",
    "place": "pont-croix",
    "info": "csz-i2049",
    "type": "anecdote",
    "title": "Des CRS au séminaire, hiver 1980",
    "item": {
      "title": "Des CRS au séminaire, hiver 1980",
      "text": "Du 31 janvier au 14 mars 1980, pendant l'enquête d'utilité publique sur la centrale nucléaire de Plogoff, l'ancien petit séminaire de Pont-Croix, réquisitionné par l'État, héberge quelques centaines de CRS (400 selon Christian Pelras). Des cartes postales détournées montrent ces CRS sous les slogans touristiques de la ville : « air vivifiant », « séjour tranquille », « centre idéal d'excursions »."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 115"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 115 — grille 7/10"
  },
  {
    "id": "csz-phare-ar-men-paradis-purgatoire-enfer",
    "place": "phare-ar-men",
    "info": "csz-i2041",
    "type": "anecdote",
    "title": "Paradis, Purgatoire, Enfer",
    "item": {
      "title": "Paradis, Purgatoire, Enfer",
      "text": "Dans le jargon des gardiens de phare, les phares se rangent en trois catégories. Ceux du continent sont « le Paradis », ceux d'une île « le Purgatoire », ceux de haute mer « l'Enfer ». Ar-Men, tout au bout de la chaussée de Sein, était l'« enfer des enfers »."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 112"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 112 — grille 7/10"
  },
  {
    "id": "csz-phare-ar-men-carval-ans-phares",
    "place": "phare-ar-men",
    "info": "csz-i2044",
    "type": "anecdote",
    "title": "Carval, 31 ans de phares ; Fouquet, 100 jours de prison",
    "item": {
      "title": "Carval, 31 ans de phares ; Fouquet, 100 jours de prison",
      "text": "Germain Carval a passé quatorze ans de gardiennage à la Vieille et dix-sept à Ar-Men. Jean-Marie Fouquet est resté « prisonnier » du phare pendant 100 jours, la mer rendant la relève impossible, et un gardien, M. Plouzennec, a été éjecté de la plate-forme par une vague. Les relèves se faisaient avec les vedettes Velléda, dont le Velléda III (1951-1968) du patron Henri Le Gall."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 113"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 113 — grille 7/10"
  },
  {
    "id": "csz-ile-de-sein-enez-sun-enez",
    "place": "ile-de-sein",
    "info": "csz-i2053",
    "type": "anecdote",
    "title": "D'Enez Sun en Enez Sun",
    "item": {
      "title": "D'Enez Sun en Enez Sun",
      "text": "Avant une série de quatre Enez Sun, le Zénith assure en trois heures environ une liaison bi-hebdomadaire entre Audierne et Sein. L'Enez Sun II, dit « en fer » (26 mètres sur 8, six ou sept hommes d'équipage), sert de 1962 à 1971 : la commission de sécurité maritime y met fin au bout de neuf ans. Un Enez Sun « gris » l'avait précédé, un « en bois » lui succède, puis le navire actuel de 250 passagers en 1991-1992, depuis rallongé et repeint de blanc en bleu."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 117-118"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 117-118 — grille 6/10"
  },
  {
    "id": "csz-ile-de-sein-tristan-santez-anna",
    "place": "ile-de-sein",
    "info": "csz-i2036",
    "type": "anecdote",
    "title": "Le Tristan et la Santez Anna",
    "item": {
      "title": "Le Tristan et la Santez Anna",
      "text": "Dans les années 1950 à 1970, deux bateaux, le Tristan et la Santez Anna (François Arhan et Stanis Fouquet), assurent depuis Bestrée, en Plogoff, des rotations estivales quotidiennes avec l'île de Sein."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 110"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 110 — grille 7/10"
  },
  {
    "id": "csz-ile-de-sein-flot-apporte-herbe",
    "place": "ile-de-sein",
    "info": "csz-i2047",
    "type": "anecdote",
    "title": "Le flot apporte l'herbe et emporte l'homme",
    "item": {
      "title": "Le flot apporte l'herbe et emporte l'homme",
      "text": "Michelet écrit que, dans les terribles nuits d'hiver, l'homme de cette côte va par les écueils attirer le varech flottant qui doit engraisser son champ stérile, et que « le flot apporte l'herbe et emporte l'homme ». À Sein, le goémon amende un sol de sable et de galets, ou est brûlé dans des fours de pierre pour produire de la soude."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 114"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 114 — grille 6/10"
  },
  {
    "id": "csz-phare-tevennec-verifier-duree-chantier",
    "place": "phare-tevennec",
    "info": "csz-i2039",
    "type": "note",
    "title": "À vérifier : durée du chantier de Tévennec",
    "item": {
      "title": "À vérifier : durée du chantier de Tévennec",
      "text": "Un livre sur le Cap Sizun (Le Cap Sizun, d'Audierne à l'île de Sein) légende une gravure de L'Illustration (1896) en parlant de quatre ans de travaux « à partir de 1887 ». La fiche indique un chantier commencé en 1869 et un feu allumé le 15 mars 1875. Le livre contient probablement une coquille."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 111"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 111 — grille 3/10"
  },
  {
    "id": "csz-pointe-du-raz-verifier-label-grand",
    "place": "pointe-du-raz",
    "info": "csz-i2051",
    "type": "note",
    "title": "À vérifier : label Grand Site de France",
    "item": {
      "title": "À vérifier : label Grand Site de France",
      "text": "La fiche indique que le label Grand Site de France est attribué le 17 juin 2004 et renouvelé en 2019. Le livre Le Cap Sizun, d'Audierne à l'île de Sein, écrit que le ministère de l'Écologie officialise l'attribution du label à un périmètre de 20 km et 2 000 hectares sur Plogoff, Cléden, Goulien et Beuzec à l'hiver 2012-2013. Il s'agit peut-être de l'extension du périmètre."
    },
    "sources": [
      {
        "label": "Henri Peuziat, Le Cap Sizun, d'Audierne à l'île de Sein, Éditions Sutton, coll. « Mémoire en images », 2014, p. 116"
      }
    ],
    "origin": "Livre « Le Cap Sizun, d'Audierne à l'île de Sein » (Peuziat, 2014), p. 116 — grille 4/10"
  },
  {
    "id": "mps-van-va-toujours-1946",
    "place": "pointe-du-van",
    "info": "mps-i0559",
    "type": "anecdote",
    "title": "7 mai 1946 : le Va toujours chavire devant le Vorlen",
    "item": {
      "title": "7 mai 1946 : le Va toujours chavire devant le Vorlen",
      "text": "Le 7 mai 1946, à cause du mauvais temps, une quinzaine de grands langoustiers s'abritent au Vorlen. Quand le vent fraîchit, certains repartent. Le canot Va toujours, de Jean-Guillaume Urcun, de Kerglaguer, vient de doubler la pointe du Vorlen quand il chavire, à cent mètres de la côte, sans doute surpris par une rafale. Quatre hommes se noient : Jean-Guillaume Urcun, son beau-frère Henri Le Bour, son voisin Yves Hernot et Benoît Velly, de Kervizinic. Seul le chien est sauvé. Il n'y a eu aucun témoin."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 73"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 73 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-van-route-vorlen",
    "place": "pointe-du-van",
    "info": "mps-i0041",
    "type": "anecdote",
    "title": "Une route à la pioche et à la dynamite",
    "item": {
      "title": "Une route à la pioche et à la dynamite",
      "text": "En 1955, la route s'arrête au village de Kerludu : au-delà, un simple sentier descend au Vorlen. Pour y amener les voitures des mareyeurs, le marin-paysan Jean Kerloc'h obtient l'accord des propriétaires, qui cèdent leurs terres gratuitement. Pendant deux hivers, les marins du Cap viennent bénévolement avec pelles et pioches. À Toul Fanch, au-dessus d'une grève de galets d'au moins trente mètres, la roche est si dure que la pioche mord à peine : le maire signe des bons de dynamite, qu'il faut aller chercher à Poullan chez le dynamiteur Henri Deuffic. Il faut trois charges pour passer. Au printemps 1956, le port est enfin accessible. Jean Kerloc'h remet la « médaille des crabes » aux 61 marins qui ont aidé, et inscrit leurs noms sur un tableau d'honneur. La première voiture à descendre est celle d'un dentiste d'Audierne, M. Guibourg, qui ne marchait qu'avec deux cannes."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 22-24"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 22-24 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-van-augustine-trouguer",
    "place": "pointe-du-van",
    "info": "mps-i0014",
    "type": "anecdote",
    "title": "Augustine, la femme marin de Trouguer",
    "item": {
      "title": "Augustine, la femme marin de Trouguer",
      "text": "Chez les marins-paysans du Cap, les femmes tenaient la ferme pendant que les hommes étaient en mer. À Trouguer, Augustine faisait exception : elle pêchait tous les jours avec son mari, tonton Pierre Jadé. Jean Kerloc'h, qui l'a connue, pense qu'elle n'était sans doute pas « inscrite maritime ». Quand un casier remontait un homard, elle disait à son mari de le remouiller au même endroit : là où il y en a un, il doit y en avoir un deuxième."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 11"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 11 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-trepasses-bretagne",
    "place": "baie-des-trepasses",
    "info": "mps-i0551",
    "type": "anecdote",
    "title": "Le Bretagne, réveillé par la falaise",
    "item": {
      "title": "Le Bretagne, réveillé par la falaise",
      "text": "Peu avant la guerre, le Bretagne, un langoustier de Cléden construit à Camaret en 1930, rentre de Douarnenez vers le Vorlen par beau temps. Son homme de quart s'endort, et le bateau va se fracasser sur la côte sud de la baie des Trépassés, non loin de son mouillage. C'était un dimanche matin, jour du pardon de Saint-Trémeur. Clet Yven, du Tromp, qui était à bord, racontait qu'il préparait le café au poste avant quand le choc est venu : par l'entrée du poste, il a vu la falaise à une trentaine de mètres au-dessus de sa tête."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 69"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 69 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-trepasses-araignees",
    "place": "baie-des-trepasses",
    "info": "mps-i0038",
    "type": "anecdote",
    "title": "Des araignées de mer au soleil",
    "item": {
      "title": "Des araignées de mer au soleil",
      "text": "Un jour de mai 1954, Jean Kerloc'h, marin-paysan de Cléden, vide ses viviers d'araignées de mer sur la plage de la baie des Trépassés. Son mareyeur doit passer à 9 h ou 9 h 30 ; il arrive à 10 h 30. Les araignées ont passé deux heures au soleil et au vent : il les trouve « un peu fatiguées » et n'en offre que trente centimes le kilo, moins de la moitié du prix normal. Jean Kerloc'h accepte, mais se promet de ne plus jamais brader sa pêche. Le 6 janvier 1955, il passe son permis de conduire et achète une voiture pour vendre lui-même ses crustacés."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 22-23"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 22-23 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-tevennec-aviateur-1943",
    "place": "phare-tevennec",
    "info": "mps-i0546",
    "type": "anecdote",
    "title": "1943 : un aviateur repêché près de Tévennec",
    "item": {
      "title": "1943 : un aviateur repêché près de Tévennec",
      "text": "En 1943, le langoustier Étoile du matin, de Cléden, pêche au nord-ouest de Tévennec quand deux avions allemands attaquent une forteresse volante. Selon Jean Kerloc'h, celle-ci riposte et abat l'un des deux. L'équipage recueille l'aviateur et le ramène au Vorlen, puis au bourg. En échange, il obtient le rapatriement de deux prisonniers de guerre français de Cléden, Hervé Kersaudy et Jean Coquet."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 67"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 67 — publié directement (grille 8/10)"
  },
  {
    "id": "mps-pointe-du-van-medaille-crabes",
    "place": "pointe-du-van",
    "info": "mps-i0043",
    "type": "anecdote",
    "title": "La « médaille des crabes »",
    "item": {
      "title": "La « médaille des crabes »",
      "text": "Au printemps 1956, la route du Vorlen est ouverte. Jean Kerloc'h remet alors la « médaille des crabes » aux 61 marins qui l'ont aidé à la construire, et inscrit leurs noms, village par village, sur un tableau d'honneur. Il remercie aussi les propriétaires riverains, de Kerhuet, Kerloch, Kerludu, Kertanguy et Trouguer, qui ont cédé leurs terres gratuitement. La première voiture à descendre au port est celle d'un dentiste d'Audierne, M. Guibourg, qui ne marche qu'avec deux cannes. Dès l'été 1956, les fourgons des mareyeurs viennent prendre la pêche et livrer des caisses d'appât aux grands langoustiers."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 23-24"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 23-24 — grille 8/10 — en partie publié dans l'anecdote « Une route à la pioche et à la dynamite » (pointe du Van)"
  },
  {
    "id": "mps-pointe-du-van-embouteillage-vorlen",
    "place": "pointe-du-van",
    "info": "mps-i0046",
    "type": "anecdote",
    "title": "Embouteillage au Vorlen",
    "item": {
      "title": "Embouteillage au Vorlen",
      "text": "Une fois la route ouverte, le parking du Vorlen pose vite problème. Des gens de Pont-Croix, de Douarnenez, de Quimper et d'ailleurs viennent pêcher l'araignée de mer depuis la côte avec des balancines, des jantes de vélo ou des cercles de ferraille garnis d'un filet et d'un appât. Ils se garent au plus près de la mer, souvent pour la journée, et bloquent les voitures des professionnels, arrivés les premiers au fond du parking. Quand un pêcheur doit rentrer ou aller vendre son poisson, on cherche le propriétaire du véhicule immatriculé tel numéro ; personne ne bouge, malgré une plaque « Réservé aux usagers du port ». On finit par demander aux gens présents de soulever la voiture à bras, ce qui ne se passe pas toujours à l'amiable. En 1967, la commune profite des engins du remembrement pour agrandir le parking."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 24-25"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 24-25 — grille 7/10"
  },
  {
    "id": "mps-pointe-du-van-hisse-monter-canot",
    "place": "pointe-du-van",
    "info": "mps-i0033",
    "type": "anecdote",
    "title": "« Oh ! Hisse ! » : monter un canot au Vorlen",
    "item": {
      "title": "« Oh ! Hisse ! » : monter un canot au Vorlen",
      "text": "Au Vorlen, la cale est très raide au sortir de l'eau. Par mauvais temps, il faut remonter les canots avant qu'une houle ne les remplisse. On le fait à la force des bras : les hommes s'alignent en tenant la « bosse », le gros cordage fixé à un goujon de ferraille et passé dans un trou de la quille. Un crieur lance « Oh ! » pour que chacun se prépare, puis « Hisse ! » pour tirer ensemble : à chaque coup, le canot gagne de 20 à 50 centimètres. On ne crochait le treuil qu'une fois la pente raide franchie et le canot hors de portée des vagues. Après une demi-douzaine de canots hissés, ce n'était pas le crieur qui avait fait le moins d'efforts."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 20"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 20 — grille 7/10"
  },
  {
    "id": "mps-pointe-du-van-ble-jusqu-bord",
    "place": "pointe-du-van",
    "info": "mps-i0009",
    "type": "anecdote",
    "title": "Du blé jusqu'au bord de la falaise",
    "item": {
      "title": "Du blé jusqu'au bord de la falaise",
      "text": "Vers 2003, Jean Kerloc'h note qu'entre la limite de Goulien et la pointe du Van, il n'y a plus un labour, ni une vache, ni un mouton : les terres appartiennent au Conservatoire du littoral, et ronces et fougères ont gagné. Autrefois, de nombreuses petites fermes occupaient l'espace entre la route de Douarnenez et la côte, la plus grande sur dix hectares. Presque toute la terre de la pointe était cultivée, jusqu'à la mer : blé, pommes de terre, un peu de maïs, choux-vaches, colza, betteraves. Seuls les endroits trop caillouteux restaient incultes : c'était le roz (landes et bruyère), où l'on laissait paître les chevaux et où l'on ramassait la fougère pour la litière. Chaque village avait aussi son « commun », une parcelle à tous où l'on attachait une ou deux bêtes à un pieu. Deux mots bretons distinguaient les paysans : le poch gwiniz, grand paysan aux foins, luzerne et froment nombreux, qui n'allait pas en mer, et le troc'her lann, petit paysan obligé d'être aussi marin pour vivre."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 10"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 10 — grille 6/10"
  },
  {
    "id": "mps-pointe-du-van-reformulation-proposee-port",
    "place": "pointe-du-van",
    "info": "mps-i0032",
    "type": "note",
    "title": "Reformulation proposée : Le port du Vorlen, précisions",
    "item": {
      "title": "Reformulation proposée : Le port du Vorlen, précisions",
      "text": "Avant : Au Vorlen, une cale et un débarcadère sont construits en 1892. En 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux. Aujourd'hui, le port abrite des ligneurs du raz de Sein.\nAprès : Au Vorlen, une cale et un débarcadère sont construits en 1892. En 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux. Avant la guerre, 32 marins-pêcheurs y travaillaient d'avril à octobre, selon Jean Kerloc'h, mais il faut attendre le printemps 1956 pour qu'une route atteigne le port, tracée à la pioche et à la dynamite par les marins eux-mêmes. Aujourd'hui, le port abrite des ligneurs du raz de Sein."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 19-20"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 19-20 — grille 6/10"
  },
  {
    "id": "mps-audierne-sortir-audierne-chenal",
    "place": "audierne",
    "info": "mps-i0031",
    "type": "anecdote",
    "title": "Sortir d'Audierne : le chenal et les vives-eaux",
    "item": {
      "title": "Sortir d'Audierne : le chenal et les vives-eaux",
      "text": "Pour les langoustiers du Cap, Audierne est un port à marées, au fort courant. Pour en sortir, il faut profiter des vives-eaux, quand l'eau du port s'écoule. Tous les bateaux empruntent alors le chenal étroit à la même heure. Parfois, un ou deux marins vont la veille ou très tôt « culer » le bateau, c'est-à-dire le tirer en arrière vers le chenal pour le déséchouer. Les échouages sur un banc de sable sont fréquents, surtout par vent debout ; avec des vents de sud, sortir est un exploit. Faute de bateau à moteur pour le tirer, on creuse à marée basse une souille, une sorte de tranchée sous la quille, on envoie une ancre le plus loin possible dans le chenal et, à la pleine mer, on tente de remettre le langoustier à flot. Échoué en fin de morte-eau, on ne peut espérer se dégager qu'à la pleine mer suivante ou le lendemain."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 19"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 19 — grille 7/10"
  },
  {
    "id": "mps-audierne-reformulation-proposee-pourquoi",
    "place": "audierne",
    "info": "mps-i0049",
    "type": "note",
    "title": "Reformulation proposée : Pourquoi un sloop ?",
    "item": {
      "title": "Reformulation proposée : Pourquoi un sloop ?",
      "text": "Avant : Le port de plaisance, construit en 1987, accueille 232 bateaux, dont le Cap-Sizun, réplique d'un sloop langoustier des années 1930.\nAprès : Le port de plaisance, construit en 1987, accueille 232 bateaux, dont le Cap-Sizun, réplique d'un sloop langoustier des années 1930. Ces langoustiers étaient gréés en sloop, un gréement plus manœuvrant, indispensable pour relever les nombreux orins (les cordes qui relient les casiers aux flotteurs), rapporte Jean Kerloc'h, ancien marin-paysan de Cléden."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 28"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 28 — grille 5/10"
  },
  {
    "id": "mps-audierne-pain-devait-tenir",
    "place": "audierne",
    "info": "mps-i0055",
    "type": "anecdote",
    "title": "Le pain qui devait tenir huit jours en mer",
    "item": {
      "title": "Le pain qui devait tenir huit jours en mer",
      "text": "Avant une marée de sept ou huit jours, les marins devaient commander leur pain au boulanger au moins un jour à l'avance : la morte-eau commençait le même jour pour tout le monde. À Audierne, 30 à 40 bateaux de six hommes s'apprêtaient à sortir ensemble, ce qui représentait une énorme quantité de gros pains ronds de 4 à 5 kilos. Le « pain marin » avait la même pâte que celui des « terriens » (ceux qui restent à terre), mais restait vingt minutes de plus au four, porte grande ouverte, pour bien se dessécher : il était alors kraz (croustillant) et léger. Pour les marées de quinze jours à trois semaines, comme à la pêche au thon, la mie prenait des teintes jaunâtres, bleues, voire noires. Trempé dans le café, il n'y paraissait plus, mais on avait hâte de manger une tranche de pain frais beurrée."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 32-33"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 32-33 — grille 6/10"
  },
  {
    "id": "mps-camaret-tour-vauban-langoustier-valait-petite",
    "place": "camaret-tour-vauban",
    "info": "mps-i0048",
    "type": "anecdote",
    "title": "Un langoustier valait une petite maison",
    "item": {
      "title": "Un langoustier valait une petite maison",
      "text": "Les grands langoustiers armés par des patrons de Cléden (Bretagne, Talisman, Saint-They, Étoile du matin…) étaient construits à Douarnenez, à Audierne et surtout à Camaret, dont les chantiers étaient les plus cotés. Leur double coque exigeait deux fois plus de bois et de temps de construction : chaque bateau coûtait aussi cher qu'une petite maison. Ces cotres de 15 à 25 tonneaux étaient armés de six hommes entre les années 1920 et 1960, parfois cinq et un mousse. Selon Jean Kerloc'h, les bateaux de Camaret, plus hauts sur l'eau, avaient la préférence : deux centimètres de coque en plus pouvaient suffire à ranger une rangée de casiers supplémentaire dans la cale. Au pied du mât, dans le « sabot » encastré dans la quille, on glissait toujours une pièce de monnaie porte-bonheur."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 27"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 27 — grille 5/10"
  },
  {
    "id": "mps-camaret-tour-vauban-semaine-anglaise-langoustiers",
    "place": "camaret-tour-vauban",
    "info": "mps-i0067",
    "type": "anecdote",
    "title": "La « semaine anglaise » des langoustiers",
    "item": {
      "title": "La « semaine anglaise » des langoustiers",
      "text": "Après le Portugal, les langoustiers de Camaret sont allés pêcher dans la Manche, le long des côtes anglaises, vers Saint-Ives ou Land's End, à l'intérieur de la limite des trois milles nautiques. Les garde-côtes anglais faisaient alors la « semaine anglaise » : ils ne travaillaient pas le samedi. On pêchait donc la nuit du samedi au dimanche, tous feux éteints pour ne pas être repéré. Selon Jean Kerloc'h, ce n'était pas toujours commode : en remontant les casiers, on entendait homards et langoustes taper de la queue, mais il fallait les prendre à la main, à l'aveuglette, et le « poisson » n'a pas besoin de lumière pour pincer."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 41"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 41 — grille 7/10"
  },
  {
    "id": "mps-douarnenez-000-langoustes-journee",
    "place": "douarnenez",
    "info": "mps-i0068",
    "type": "anecdote",
    "title": "7 000 langoustes en une journée",
    "item": {
      "title": "7 000 langoustes en une journée",
      "text": "Certains marins du Cap sont devenus long-courriers, les « Mauritaniens » de Douarnenez. Selon Jean Kerloc'h, Roger Lebeul, de Kermeur, pêchait la langouste de Mauritanie, puis celle du Brésil, avec le Got ; il lui serait arrivé d'en prendre 7 000 dans la journée, et jusqu'à 70 dans un seul casier. Les casiers y étaient deux fois plus grands que ceux du Cap, les langoustes trois fois plus petites : 300 grammes. En Mauritanie, un seul coup de chalut aurait ramené quinze tonnes, et le bateau serait rentré à Douarnenez avec douze tonnes dans le vivier et quinze tonnes congelées. Ce sont des chiffres rapportés de mémoire, sans date."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 41"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 41 — grille 7/10"
  },
  {
    "id": "mps-baie-des-trepasses-reformulation-proposee-hotels",
    "place": "baie-des-trepasses",
    "info": "mps-i0061",
    "type": "note",
    "title": "Reformulation proposée : Les hôtels de la baie, clients des marins",
    "item": {
      "title": "Reformulation proposée : Les hôtels de la baie, clients des marins",
      "text": "Avant : Deux hôtels se sont installés au bord de la plage : l'hôtel de la Baie des Trépassés, créé par Clet et Marie Normant avant la Seconde Guerre mondiale, et l'hôtel de la Ville d'Ys, devenu le Relais de la Pointe du Van, où Johnny Hallyday et Sylvie Vartan ont séjourné à plusieurs reprises dans les années 1960.\nAprès : Deux hôtels se sont installés au bord de la plage : l'hôtel de la Baie des Trépassés, créé par Clet et Marie Normant avant la Seconde Guerre mondiale, et l'hôtel de la Ville d'Ys, devenu le Relais de la Pointe du Van, où Johnny Hallyday et Sylvie Vartan ont séjourné à plusieurs reprises dans les années 1960. Le marin-paysan de Cléden Jean Kerloc'h, qui pêchait au petit canot, devait les approvisionner en poisson et crustacés avant midi."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 38"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 38 — grille 6/10"
  },
  {
    "id": "mps-pointe-du-van-vague-vue-vorlen",
    "place": "pointe-du-van",
    "info": "mps-i0562",
    "type": "anecdote",
    "title": "La vague vue du Vorlen",
    "item": {
      "title": "La vague vue du Vorlen",
      "text": "Un jour, les équipages attendent au Vorlen que le courant de la pointe du Van mollisse. Jean-Dominique Carval, patron du Saint-Tugdual, regarde vers le raz de Sein et voit une énorme vague monter jusqu'en haut du phare de la Vieille. Il lance : « Que personne n'embarque ! » La houle déferle peu après sur le mouillage : cinq canots coulent avec la première vague, les autres avec les suivantes. Selon le récit rapporté par Jean Kerloc'h, quelques minutes plus tôt, c'était la catastrophe."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 74"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 74 — grille 7/10"
  },
  {
    "id": "mps-pointe-du-van-reformulation-proposee-port-2",
    "place": "pointe-du-van",
    "info": "mps-i0515",
    "type": "note",
    "title": "Reformulation proposée : Le port du Vorlen",
    "item": {
      "title": "Reformulation proposée : Le port du Vorlen",
      "text": "Avant : En 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux.\nAprès : En 1926, on agrandit la plateforme et on installe un treuil pour hisser les bateaux : selon Jean Kerloc'h, ancien pêcheur de Cléden, les canots côtiers y étaient hissés chaque automne sur la falaise, et jusqu'à une vingtaine de grands langoustiers venaient mouiller au Vorlen en quête d'appât avant la morte-eau suivante."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 49-50"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 49-50 — grille 6/10"
  },
  {
    "id": "mps-pointe-du-van-pardon-ouvrait-saison",
    "place": "pointe-du-van",
    "info": "mps-i0520",
    "type": "anecdote",
    "title": "Le pardon qui ouvrait la saison de la langouste",
    "item": {
      "title": "Le pardon qui ouvrait la saison de la langouste",
      "text": "Pour les pêcheurs de Cléden, le pardon de Saint-They, le premier dimanche de juillet, donnait le signal de la pêche à la langouste. D'après Jean Kerloc'h, qui a commencé à naviguer en 1932, une partie des casiers ronds du homard était alors mise à terre et remplacée par de longs casiers à langoustes. Les canots sortaient une fois par jour, deux à partir de la mi-juillet, à un ou deux milles de la terre."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 52"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 52 — grille 6/10"
  },
  {
    "id": "mps-pointe-du-van-suis-ici",
    "place": "pointe-du-van",
    "info": "mps-i0545",
    "type": "anecdote",
    "title": "« Je suis ici ! »",
    "item": {
      "title": "« Je suis ici ! »",
      "text": "En septembre 1946, en pleine tempête, le langoustier Saint-They fait route vers Douarnenez. Au large de la pointe du Van, un homme d'équipage s'aperçoit qu'il manque quelqu'un : « Priol est parti avec la mer ! » Une voix sort alors du goulot du vivier : « Je suis ici ! » L'équipage, soulagé, tire le pauvre homme de sa position précaire."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 67"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 67 — grille 8/10"
  },
  {
    "id": "mps-phare-ar-men-bateau-fantome-juillet",
    "place": "phare-ar-men",
    "info": "mps-i0554",
    "type": "anecdote",
    "title": "Le « bateau fantôme » de juillet 1941",
    "item": {
      "title": "Le « bateau fantôme » de juillet 1941",
      "text": "En juillet 1941, par nuit de brume au nord de l'Armen, Jean Kerloc'h, seul de quart sur le Santez Anna ar Palud, voit approcher un énorme « vaisseau » qui ne dévie pas malgré son fanal. Il réveille tout l'équipage, puis la brume s'éclaircit : c'est un ballon de barrage antiaérien arrivé de Brest, son câble cisaillé par un éclat de bombe lors d'un bombardement de la soirée. Il disparaît dans la nuit. L'équipage pensera plus tard avoir bien fait de ne pas récupérer l'enveloppe pour s'en faire des cirés : cela aurait pu valoir des histoires avec les Allemands."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 70-71"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 70-71 — grille 8/10"
  },
  {
    "id": "mps-douarnenez-langoustier-enterre-port",
    "place": "douarnenez",
    "info": "mps-i0552",
    "type": "anecdote",
    "title": "Le langoustier enterré au Port-Rhu",
    "item": {
      "title": "Le langoustier enterré au Port-Rhu",
      "text": "La Pérouse, langoustier à vivier armé par des gens de Cléden, était toujours immatriculé à Douarnenez. En 1943, il en part discrètement pour l'Angleterre avec un groupe de jeunes des Forces françaises libres. Désarmé en 1955, il finit au Port-Rhu, serré contre la falaise, quand celle-ci s'éboule : le bateau est enterré, une fin exceptionnelle pour un navire."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 69-70"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 69-70 — grille 7/10"
  },
  {
    "id": "mps-ile-de-sein-paern-lom-patron",
    "place": "ile-de-sein",
    "info": "mps-i0541",
    "type": "anecdote",
    "title": "Paern Lom, le patron qui s'attachait à la barre",
    "item": {
      "title": "Paern Lom, le patron qui s'attachait à la barre",
      "text": "Paern Lom (surnom breton) est une figure du Cap, connu à Audierne et à Douarnenez comme un grand patron. Handicapé, il boitait fortement et s'amarrait pour pouvoir tenir la barre par mauvais temps. En 1931, son langoustier Mère de l'espérance brûle dans le port de Sein : une étincelle, au démarrage du moteur, enflamme de l'essence tombée dans la cale et le bidon de 50 litres posé sur le pont explose. Paern Lom, brûlé à la figure et à la jambe, s'en sort par la cale encombrée de casiers. Son bateau suivant, le Santez Anna ar Palud, n'a d'abord pas eu de moteur."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 65-66"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 65-66 — grille 7/10"
  },
  {
    "id": "mps-ile-de-sein-biscuits-survie-ile",
    "place": "ile-de-sein",
    "info": "mps-i0534",
    "type": "anecdote",
    "title": "Les biscuits de survie de l'île",
    "item": {
      "title": "Les biscuits de survie de l'île",
      "text": "Avant la guerre, les pêcheurs de Cléden qui venaient vendre leurs crabes à Sein achetaient les biscuits de survie dits « Enez » (« île » en breton). Le boulanger de l'île, qui craignait de manquer de farine ou de bois de chauffage lors des longues périodes de mauvais temps d'hiver, les fabriquait ; quand il faut chauffer le four avec du goémon, la cuisson du pain laisse à désirer. Très durs, ils étaient très appréciés des enfants comme des grands, qui les trempaient dans leur café au lait."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 60"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 60 — grille 7/10"
  },
  {
    "id": "mps-pointe-du-raz-boule-noire-semaphore",
    "place": "pointe-du-raz",
    "info": "mps-i0532",
    "type": "anecdote",
    "title": "La boule noire du sémaphore",
    "item": {
      "title": "La boule noire du sémaphore",
      "text": "Pour vendre leur homard à Audierne, les pêcheurs côtiers de Cléden se groupaient par deux ou trois canots, en char à bancs. Quand le sémaphore de la pointe du Raz signalait du mauvais temps en hissant la boule noire, un patron se dévouait pour aller chercher son char à bancs à la maison, pendant que les équipages mettaient les crustacés à terre et montaient les canots sur la falaise."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 60"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 60 — grille 7/10"
  },
  {
    "id": "mps-pointe-du-van-dernier-pecheur-vorlen",
    "place": "pointe-du-van",
    "info": "mps-i0573",
    "type": "anecdote",
    "title": "Le dernier pêcheur du Vorlen",
    "item": {
      "title": "Le dernier pêcheur du Vorlen",
      "text": "Jean Kerloc'h, qui a commencé à pêcher en 1932, prend sa retraite en 1972 mais garde son canot, le Breiz Izel (« Basse-Bretagne »), jusqu'en 1980. Il se présente comme le dernier pêcheur professionnel de Cléden à fréquenter le Vorlen. Il pêche ensuite jusqu'en 1998 avec une annexe équipée d'un moteur hors-bord, jusqu'à ce que ses enfants lui retirent le petit canot : le raz de Sein n'est pas un endroit recommandé à plus de 80 ans."
    },
    "sources": [
      {
        "label": "Jean Kerloc'h, avec Cécile Trémédet, Les derniers marins-paysans du cap Sizun, Keltia Graphic, coll. « La Plume à l'oreille », 2003, p. 78"
      }
    ],
    "origin": "Livre « Les derniers marins-paysans du cap Sizun » (Kerloc'h, 2003), p. 78 — grille 7/10"
  },
  {
    "id": "pilote-van-croix-dates",
    "place": "pointe-du-van",
    "type": "note",
    "title": "À vérifier : une croix de 1772 ou des calvaires de 1630 et 1740 ?",
    "text": "Le récit décrit une croix monumentale tronquée de 1772, avec saint Jacques d'un côté et une Vierge voilée de l'autre. Une anecdote parle d'un calvaire de 1630 à statues dos à dos, de l'atelier du sculpteur Roland Doré, et d'un autre à croix monolithe de 1740. S'agit-il des mêmes croix ? À demander à la mairie de Cléden-Cap-Sizun, à l'association Sant They Ar Van ou à l'Inventaire du patrimoine (Région Bretagne).",
    "origin": "Fiche pilote pointe du Van, décembre 2026 : point à trancher"
  },
  {
    "id": "pilote-van-decoupe",
    "place": "pointe-du-van",
    "type": "note",
    "title": "À vérifier : pointe « moins découpée » que le Raz ?",
    "text": "Une ancienne anecdote disait la pointe du Van « plus douce et moins découpée » que la pointe du Raz ; le récit dit au contraire qu'elle « s'évase en nombreuses avancées rocheuses, au point qu'on a du mal à en trouver l'extrémité ». Le récit a été gardé. À confirmer (Grand Site Pointe du Raz en Cap Sizun).",
    "origin": "Fiche pilote pointe du Van, décembre 2026 : point à trancher"
  },
  {
    "id": "mps-tevennec-aviateur-regle",
    "place": "phare-tevennec",
    "type": "note",
    "title": "À vérifier : l'aviateur de 1943, un témoignage seul",
    "text": "L'anecdote « 1943 : un aviateur repêché près de Tévennec » vient du seul souvenir de Jean Kerloc'h (Les derniers marins-paysans du cap Sizun, 2003, p. 67). Publiée juste avant la règle sur les témoignages d'une seule personne. À recouper (archives municipales de Cléden, familles Kersaudy et Coquet, presse de 1943) ; sinon, la remettre en réserve.",
    "origin": "Point à trancher, décembre 2026"
  },
  {
    "id": "pilote-van-le-cargo-englouti-sur-une-dune-de-marl",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Le cargo englouti sur une dune de maërl",
    "score": 5,
    "item": {
      "title": "Le cargo englouti sur une dune de maërl",
      "text": "Le 15 mai 1924, pris dans la brume, le cargo norvégien Trane heurte les rochers près de l'île de Sein. Remorqué par le baliseur Léon-Bourdelles puis par le remorqueur Puissant, il coule à mi-chemin entre la pointe du Van et le phare de Tévennec, sur une grande dune de maërl.",
      "note": 5,
      "theme": "drames-mer"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 5 : sous le seuil de 6. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-l-arche-de-la-paix",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "L'Arche de la Paix",
    "score": 5,
    "item": {
      "title": "L'Arche de la Paix",
      "text": "En novembre 1925, le naufrage de l'Arche de la Paix, un bateau de Douarnenez, à la pointe du Van, fait huit victimes et laisse dix orphelins.",
      "note": 5,
      "theme": "drames-mer"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 5 : sous le seuil de 6 ; fait fort mais récit très court, à étoffer si une source le permet. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-un-dcor-de-cinma",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Un décor de cinéma",
    "score": 5,
    "item": {
      "title": "Un décor de cinéma",
      "text": "La chapelle Saint-They a servi de décor au film Qui a envie d'être aimé ?, d'Anne Giafferi, sorti en 2011.",
      "note": 5,
      "theme": "insolite"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 5 : sous le seuil de 6. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-la-cloche-qui-sonne-toute-seule",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "La cloche qui sonne toute seule",
    "score": 3,
    "item": {
      "title": "La cloche qui sonne toute seule",
      "text": "On prétend que la cloche de la chapelle sonne d'elle-même pour avertir les bateaux d'un danger, et les inviter à se placer sous la protection du saint.",
      "note": 3,
      "theme": "croyances"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : doublon du « Le saviez-vous ? ». Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-moins-expose-que-le-raz",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Moins exposée que le Raz",
    "score": 3,
    "item": {
      "title": "Moins exposée que le Raz",
      "text": "Un peu plus abritée des houles de suroît que sa voisine, la pointe du Van offre un visage plus doux et moins découpé. Elle garde pourtant fièrement l'entrée de la baie de Douarnenez.",
      "note": 3,
      "theme": "insolite"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : 1re phrase intégrée au récit ; « moins découpé » contredit le récit (voir point à trancher). Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-toute-la-paroisse-sur-le-chantier",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Toute la paroisse sur le chantier",
    "score": 4,
    "item": {
      "title": "Toute la paroisse sur le chantier",
      "text": "Quand une réparation était décidée, chacun s'y mettait : les charrettes allaient chercher les métaux à Pont-Croix, les bateaux d'Audierne déposaient la chaux et les planches au Vorlen, dans la baie des Trépassés, et l'on abattait les chênes pour la charpente.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 4. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-des-centaines-de-mgalithes",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Des centaines de mégalithes",
    "score": 4,
    "item": {
      "title": "Des centaines de mégalithes",
      "text": "En 1922, Hyacinthe Le Carguet décrit la falaise nord du Cap Sizun comme une suite de dolmens, de Beuzec jusqu'à la pointe du Van, entre la voie romaine et le bord de la falaise. Beaucoup de grosses pierres avaient fini dans les clôtures des champs. Le groupe le plus important était à Kériolet, près de Trouguer, en Cléden : un seul champ d'une quarantaine d'ares en était couvert. La plupart ont été brisés pour récupérer la pierre.",
      "note": 4,
      "theme": "patrimoine"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 4. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-l-toile-du-nord-1893",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "L'Étoile-du-Nord, 1893",
    "score": 4,
    "item": {
      "title": "L'Étoile-du-Nord, 1893",
      "text": "En septembre 1893, la chaloupe Étoile-du-Nord, qui revient de la pêche aux homards, fait naufrage au large de Cléden. Trois hommes meurent, un seul survit.",
      "note": 4,
      "theme": "drames-mer"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : note 4. Sources : celles de la fiche."
  },
  {
    "id": "pilote-van-une-route-la-pioche-et-la-dynamite",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Une route à la pioche et à la dynamite",
    "score": 7,
    "item": {
      "title": "Une route à la pioche et à la dynamite",
      "text": "En 1955, la route s'arrête au village de Kerludu : au-delà, un simple sentier descend au Vorlen. Pour y amener les voitures des mareyeurs, le marin-paysan Jean Kerloc'h obtient l'accord des propriétaires, qui cèdent leurs terres gratuitement. Pendant deux hivers, les marins du Cap viennent bénévolement avec pelles et pioches. À Toul Fanch, au-dessus d'une grève de galets d'au moins trente mètres, la roche est si dure que la pioche mord à peine : le maire signe des bons de dynamite, qu'il faut aller chercher à Poullan chez le dynamiteur Henri Deuffic. Il faut trois charges pour passer. Au printemps 1956, le port est enfin accessible. Jean Kerloc'h remet la « médaille des crabes » aux 61 marins qui ont aidé, et inscrit leurs noms sur un tableau d'honneur. La première voiture à descendre est celle d'un dentiste d'Audierne, M. Guibourg, qui ne marchait qu'avec deux cannes.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "origin": "Retirée de la fiche lors du pilote d'équilibrage (décembre 2026) : résumée dans le récit (partie « Le Vorlen ») ; texte complet gardé ici. Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-une-chapelle-rebatie-avec-ses-pierres",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Une chapelle rebâtie avec ses pierres",
    "score": 4,
    "item": {
      "title": "Une chapelle rebâtie avec ses pierres",
      "text": "La chapelle Saint-Corentin, en ruine à la fin du XIXe siècle, a été reconstruite en 1972 avec les pierres de l'ancien édifice.",
      "note": 4,
      "theme": "patrimoine"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : fusionnée dans « Saint Corentin, maître du vent » (texte d'origine gardé ici). Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-enes-seun",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Enes Seun",
    "score": 5,
    "item": {
      "title": "Enes Seun",
      "text": "Le nom d'« île des Saints » n'apparaît qu'au XVIIIe siècle. Son ancien nom breton est Enes Seun, que les Îliens prononçaient en une seule syllabe. En 1666, le biographe de Michel Le Nobletz l'appelle « l'île de Sizun ».",
      "note": 5,
      "theme": "langue"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : note 5, remplacée par les anecdotes tirées de Boulain (1893). Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-l-ile-qui-a-donne-son-nom-au-cap",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "L'île qui a donné son nom au Cap",
    "score": 4,
    "item": {
      "title": "L'île qui a donné son nom au Cap",
      "text": "Selon l'Office public de la langue bretonne, le nom du Cap Sizun vient sans doute de l'île : Sizun est la forme pleine de Sun, dans Enez-Sun, le nom breton de Sein. En breton, le Cap se dit simplement Ar C'hab, « le cap », et ses habitants sont les Kapiz, les « Capistes » : un homme du Cap est ur C'haper, une femme ur Gapenn. L'origine du mot Sizun reste, elle, incertaine.",
      "note": 4,
      "theme": "langue"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : note 4, remplacée par les anecdotes tirées de Boulain (1893). Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-la-meule-bavarde",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La meule bavarde",
    "score": 5,
    "item": {
      "title": "La meule bavarde",
      "text": "Sur l'île, le mot braou avait aussi un sens figuré. On appelait une femme bavarde eur Vrao, du nom du moulin à bras, comme la meule du dessus qui tourne toujours. Dans le Cap, on le disait d'une fillette qui ne tient pas en place.",
      "note": 5,
      "theme": "langue"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : note 5, remplacée par les anecdotes tirées de Boulain (1893). Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-des-cuvettes-dans-la-roche",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Des cuvettes dans la roche",
    "score": 3,
    "item": {
      "title": "Des cuvettes dans la roche",
      "text": "En 1893, Le Carguet note qu'on creusait encore peu de temps auparavant des cuvettes dans les rochers de l'île, pour recueillir l'eau de pluie, ou le sel laissé par l'évaporation de l'eau de mer.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : note 3, remplacée par les anecdotes tirées de Boulain (1893). Sources : celles de la fiche."
  },
  {
    "id": "rds-sein-les-sirenes-de-sein",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Les sirènes de Sein",
    "score": 2,
    "item": {
      "title": "Les sirènes de Sein",
      "text": "La légende veut que des Marie Morgane, les sirènes bretonnes, aient vécu dans les eaux de l'île.",
      "note": 2,
      "theme": "croyances"
    },
    "origin": "Retirée de la fiche lors de l'ajout du livre Raz de Sein (décembre 2026) : note 2, remplacée par les anecdotes tirées de Boulain (1893). Sources : celles de la fiche."
  },
  {
    "id": "rds-ile-de-sein-je-n-aurais-jamais-cru-le-monde-aussi-grand",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "« Je n'aurais jamais cru le monde aussi grand »",
    "score": 6,
    "item": {
      "title": "« Je n'aurais jamais cru le monde aussi grand »",
      "text": "Lucien Boulain raconte qu'une femme de Sein, appelée comme témoin à Quimper, s'écria en voyant le pays : « Mon Dieu, je n'aurais jamais cru le monde aussi grand ! » Pour beaucoup d'Îliennes de l'époque, le continent se limitait à Audierne.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 30-31."
  },
  {
    "id": "rds-ile-de-sein-des-puits-sous-terre",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Des puits sous terre",
    "score": 6,
    "item": {
      "title": "Des puits sous terre",
      "text": "En 1893, l'eau douce est rare : on la puise dans des puits creusés à 7 ou 8 mètres sous terre, où l'on descend par des escaliers de pierre. Les années de sécheresse, l'État fait venir de l'eau de Brest : 100 tonneaux coûtent 20 000 francs, selon Lucien Boulain.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 41."
  },
  {
    "id": "rds-ile-de-sein-des-champs-grands-comme-des-draps",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Des champs grands comme des draps",
    "score": 6,
    "item": {
      "title": "Des champs grands comme des draps",
      "text": "Les champs de l'île, bombés pour que l'eau s'écoule, mesurent 3 ou 4 mètres sur 5. À la moisson, raconte Lucien Boulain en 1893, on étend un drap à côté pour ne pas perdre un grain.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 40."
  },
  {
    "id": "rds-ile-de-sein-le-canot-de-sein-et-ses-medailles",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le canot de Sein et ses médailles",
    "score": 5,
    "item": {
      "title": "Le canot de Sein et ses médailles",
      "text": "Après le sauvetage du Mesquidor, le patron Menou et ses hommes (Thymeur, Piton, Guilcher, Porsmoguer, Milliner, Cuillandre…) sont récompensés. Lucien Boulain cite aussi Rochard, sauveteur de la Baltique sept ans plus tôt, et rappelle que le vice-amiral Méquet a légué 20 000 francs aux marins de l'île.",
      "note": 5,
      "theme": "personnages"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 50-52."
  },
  {
    "id": "rds-phare-ar-men-19-juin-1878-sauve-qui-peut",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "19 juin 1878, sauve-qui-peut",
    "score": 6,
    "item": {
      "title": "19 juin 1878, sauve-qui-peut",
      "text": "Le 19 juin 1878, une lame surprend les ouvriers d'Ar-Men au moment du rembarquement : les hommes, emportés, sont dispersés jusqu'à 200 mètres de la roche avant d'être repêchés, d'après le récit que Boulain tient du chantier.",
      "note": 6,
      "theme": "drames-mer"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 54-55."
  },
  {
    "id": "rds-pointe-du-raz-un-saint-sebastien-repeche",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Un saint Sébastien repêché",
    "score": 5,
    "item": {
      "title": "Un saint Sébastien repêché",
      "text": "Selon Lucien Boulain, des pêcheurs remontèrent un jour du raz une statue, qu'on disait espagnole. Faute de savoir qui elle représentait, on lui perça un trou et on y planta une flèche : elle devint un saint Sébastien. Lieu de la statue aujourd'hui inconnu.",
      "note": 5,
      "theme": "croyances"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 14."
  },
  {
    "id": "rds-audierne-le-patron-autret-et-ses-124-sauves",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le patron Autret et ses 124 sauvés",
    "score": 6,
    "item": {
      "title": "Le patron Autret et ses 124 sauvés",
      "text": "Lucien Boulain cite en 1893 le patron Autret, du canot de sauvetage d'Audierne (station ouverte en 1874), à qui l'on devait 124 vies sauvées, dont une sortie dans la nuit du 24 au 25 décembre.",
      "note": 6,
      "theme": "personnages"
    },
    "origin": "Livre Raz de Sein (décembre 2026). Source : Lucien Boulain, Raz de Sein (1893), rééd. PyréMonde, 2007, p. 54."
  },
  {
    "id": "rds-kereon-cout",
    "place": "phare-kereon",
    "type": "note",
    "title": "À vérifier : 941 000 ou 975 000 francs ?",
    "text": "La fiche dit que Kéréon a coûté 941 000 francs. La fiche du ministère de la Culture (DRAC Bretagne, « Phare de Kéréon ») donne un coût final de 975 000 francs, gonflé par la Grande Guerre, et en fait « le plus coûteux de tous les phares français ». Les deux chiffres viennent peut-être de comptes différents (avec ou sans aménagements intérieurs). À trancher avec les archives du service des Phares et Balises.",
    "origin": "Comparaison des coûts des phares (décembre 2026), à partir du livre Raz de Sein (Boulain, 1893)"
  },
  {
    "id": "cap-audierne-roys-cap",
    "place": "audierne",
    "info": "cap-i0131",
    "type": "anecdote",
    "title": "Les « Roys du Cap »",
    "item": {
      "title": "Les « Roys du Cap »",
      "text": "Seigneurs de Lézurec à Primelin depuis le XVe siècle, les Du Ménez se disaient fondateurs de l'église Saint-Rumon d'Audierne et plaidèrent sur ce point contre les évêques de Quimper jusqu'à la Révolution. Au début du XVIIe siècle, l'évêque, agacé, rapportait qu'on surnommait Alain du Ménez et son père les « Roys du Cap ».",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 45"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 45 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-ile-de-sein-ruee-vers-dolmens",
    "place": "ile-de-sein",
    "info": "cap-i0080",
    "type": "anecdote",
    "title": "La ruée vers l'or des dolmens",
    "item": {
      "title": "La ruée vers l'or des dolmens",
      "text": "En 1872, un premier archéologue vient fouiller les monuments mégalithiques de Sein. Après son départ, des habitants se mettent à creuser à leur tour, persuadés d'y trouver de l'or : ils brisent tout ce qu'ils fouillent.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 34"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 34 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-thermes-romains-kervenenec",
    "place": "pont-croix",
    "info": "cap-i0115",
    "type": "anecdote",
    "title": "Des thermes romains à Kervénenec",
    "item": {
      "title": "Des thermes romains à Kervénenec",
      "text": "La villa gallo-romaine de Kervénenec, d'où vient la statuette « DIVA », était un vaste domaine : 30 mètres de façade, neuf salles et des thermes chauffés par hypocauste, avec une piscine froide. Sa mosaïque octogonale du IIe siècle, ornée d'une étoile à huit branches, a été reconstituée au Musée départemental breton de Quimper.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 39"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 39 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-petite-jeanne",
    "place": "audierne",
    "info": "cap-i0020",
    "type": "anecdote",
    "title": "La Petite Jeanne",
    "item": {
      "title": "La Petite Jeanne",
      "text": "Une photo des années 1920 montre le sloup langoustier Petite Jeanne, patron Mathieu Le Lay, franchissant la barre d'Audierne pour remonter le chenal du Goyen, sous foc et trinquette. Quelques années plus tard, le 10 mai 1928, le bateau disparaît en mer.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 19"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 19 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-baie-des-trepasses-murs-ker",
    "place": "baie-des-trepasses",
    "info": "cap-i0121",
    "type": "legend",
    "title": "Les murs de Ker Ys",
    "item": {
      "title": "Les murs de Ker Ys",
      "paragraphs": ["À Cléden, près de la baie des Trépassés, la tradition donnait à des ruines le nom de « Moguer Ker Ys », les murs de la ville d'Ys (moguer, « muraille »). Il s'agissait en réalité de vestiges anciens, comme ceux de Sein, qui ont nourri l'idée d'une cité engloutie."]
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 39"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 39 — grille 6/10"
  },
  {
    "id": "cap-baie-des-trepasses-poisson-sale-romains",
    "place": "baie-des-trepasses",
    "info": "cap-i0119",
    "type": "anecdote",
    "title": "Le poisson salé des Romains",
    "item": {
      "title": "Le poisson salé des Romains",
      "text": "À l'époque gallo-romaine, on salait le poisson sur la côte du Cap dans des cuves enduites de béton rouge. On en voit encore dans la baie des Trépassés, comme à Beuzec, Goulien et Audierne.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 39"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 39 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pointe-du-van-muraille-grecs",
    "place": "pointe-du-van",
    "info": "cap-i0112",
    "type": "anecdote",
    "title": "La muraille des Grecs",
    "item": {
      "title": "La muraille des Grecs",
      "text": "La route de la pointe du Van suit une voie romaine venue de Quimper par Douarnenez. À Trouguer, à Cléden, un poste militaire carré de 120 mètres de côté, appelé Moguer Greghi, « la muraille des Grecs », tenait encore debout au début du XXe siècle. On y a trouvé des statuettes de bronze, une fibule d'or et des monnaies.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 38"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 38 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-sein-sizun-meme-nom",
    "place": "ile-de-sein",
    "info": "cap-i0043",
    "type": "anecdote",
    "title": "Sein et Sizun, un même nom",
    "item": {
      "title": "Sein et Sizun, un même nom",
      "text": "Selon le toponymiste Bernard Tanguy, le nom antique Sena est devenu Sina, puis s'est mêlé au latin sinus. Il a donné Sein en français et Sizun en breton : l'île et le Cap portent ainsi le même nom.",
      "note": 7,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 25"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 25 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-rempart-pointe",
    "place": "pointe-du-raz",
    "info": "cap-i0104",
    "type": "anecdote",
    "title": "Le rempart de la pointe",
    "item": {
      "title": "Le rempart de la pointe",
      "text": "Un rempart de pierre sèche de 80 mètres barre la pointe du Raz. D'après les auteurs, il remonterait selon toute vraisemblance au Néolithique.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 37"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 37 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pointe-du-raz-dieu-mars-bout-monde",
    "place": "pointe-du-raz",
    "info": "cap-i0117",
    "type": "anecdote",
    "title": "Le dieu Mars au bout du monde",
    "item": {
      "title": "Le dieu Mars au bout du monde",
      "text": "Des statuettes du dieu Mars ont été retrouvées à la pointe du Raz, comme à Trouguer, Goulien et Mahalon : signe que le culte romain avait atteint l'extrême pointe du Cap.",
      "note": 5,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 39"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 39 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-pointe-du-millier-vieux-chateau-beuzec",
    "place": "pointe-du-millier",
    "info": "cap-i0054",
    "type": "anecdote",
    "title": "Le vieux château de Beuzec",
    "item": {
      "title": "Le vieux château de Beuzec",
      "text": "Castel Coz, le « vieux château » de Beuzec, est un éperon barré de l'âge du Fer où l'on a compté 200 huttes : il aurait abrité peut-être un millier d'habitants. Deux lignes de petits menhirs accolés en défendaient l'entrée ; elles ont été abattues depuis.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 26"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 26 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pont-croix-dolmen-cheminee",
    "place": "pont-croix",
    "info": "cap-i0082",
    "type": "anecdote",
    "title": "Un dolmen dans la cheminée",
    "item": {
      "title": "Un dolmen dans la cheminée",
      "text": "Le grand dolmen de Canaec, à Esquibien, aurait été vendu pour servir à la cheminée du petit séminaire de Pont-Croix.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 34"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 34 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-pointe-du-millier-reformulation-proposee-depart-moise",
    "place": "pointe-du-millier",
    "info": "cap-i0057",
    "type": "note",
    "title": "Reformulation proposée : Le départ du Moïse",
    "item": {
      "title": "Reformulation proposée : Le départ du Moïse",
      "text": "Avant : À Pors-Lanvers, petit port de Beuzec à l'est de la pointe, une plaque rappelle le départ du bateau Moïse vers l'Angleterre, dans la nuit du 23 au 24 août 1943.\nAprès : À Pors-Lanvers, petit port de Beuzec à l'est de la pointe, une plaque rappelle le départ du bateau Moïse vers l'Angleterre, dans la nuit du 23 au 24 août 1943. Le bateau de Jos Marec emportait 14 passagers."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 27"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 27 — grille 7/10"
  },
  {
    "id": "cap-menez-dregan-reformulation-proposee-allee-couverte",
    "place": "menez-dregan",
    "info": "cap-i0085",
    "type": "note",
    "title": "Reformulation proposée : Allée couverte de Pors Poulhan",
    "item": {
      "title": "Reformulation proposée : Allée couverte de Pors Poulhan",
      "text": "Avant : Plus à l'est, à Pors Poulhan, l'allée couverte de Menez Korriged aligne seize piliers sur deux rangs, qui portent des dalles de couverture.\nAprès : Plus à l'est, à Pors Poulhan, l'allée couverte de Menez Korriged aligne seize piliers sur deux rangs, qui portent des dalles de couverture. L'une d'elles pèse 15 tonnes, et un adulte d'1,80 mètre y passe sans se courber."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 34"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 34 — grille 7/10"
  },
  {
    "id": "cap-ile-de-sein-dolmen-poudriere",
    "place": "ile-de-sein",
    "info": "cap-i0079",
    "type": "note",
    "title": "Tranché : le dolmen-poudrière",
    "item": {
      "title": "Tranché : le dolmen-poudrière",
      "text": "Tranché : la fiche dit qu'un dolmen servit de poudrière « sous la Révolution » ; Duigou et Le Boulanger (2005, p. 33) le placent au XVIIIe siècle, au service des garde-côtes, et précisent que les Anglais le firent sauter sous le Premier Empire. Tranché : Version du livre retenue dans la fiche (XVIIIe siècle, garde-côtes, détruit par les Anglais sous le Premier Empire), attribuée aux auteurs."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 33"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 33 — grille 4/10"
  },
  {
    "id": "cap-menez-dregan-galoche-debout-abattue",
    "place": "menez-dregan",
    "info": "cap-i0087",
    "type": "note",
    "title": "À vérifier : la Galoche debout ou abattue ?",
    "item": {
      "title": "À vérifier : la Galoche debout ou abattue ?",
      "text": "À vérifier : la légende de la fiche dit que le menhir de la Galoche « se dresse » dans le vallon de Stang-Pors ; Duigou et Le Boulanger (2005, p. 34) écrivent qu'il a fini par être abattu."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 34"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 34 — grille 5/10"
  },
  {
    "id": "cap-reserve-cap-sizun-1958-1959",
    "place": "reserve-cap-sizun",
    "info": "cap-i0035",
    "type": "note",
    "title": "Tranché : 1958 ou 1959 ?",
    "item": {
      "title": "Tranché : 1958 ou 1959 ?",
      "text": "Tranché : la fiche date la création de la réserve de 1959 ; J.-Y. Monnat (Cap-Sizun, 2005, p. 23) écrit que la SEPNB y établit sa toute première réserve en 1958. Tranché : Les deux dates sont justes : réserve créée en 1958, inaugurée le 14 juin 1959 (livre 2005, Bretagne Vivante). Fiche corrigée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 23"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 23 — grille 2/10"
  },
  {
    "id": "cap-menez-dregan-objets-niveaux",
    "place": "menez-dregan",
    "info": "cap-i0070",
    "type": "note",
    "title": "Tranché : objets et niveaux",
    "item": {
      "title": "Tranché : objets et niveaux",
      "text": "Tranché : la fiche parle de 150 000 objets et six niveaux ; le livre de 2005 (p. 32) donne plus de 50 000 objets et trois niveaux. Chiffres probablement d'époques de fouille différentes. Tranché : On garde « plus de 150 000 objets » : chiffre des fouilles récentes ; les 50 000 du livre datent d'un état plus ancien des fouilles."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 32"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 32 — grille 2/10"
  },
  {
    "id": "cap-menez-dregan-plus-vieux-briquet",
    "place": "menez-dregan",
    "info": "cap-i0069",
    "type": "anecdote",
    "title": "Le plus vieux briquet ?",
    "item": {
      "title": "Le plus vieux briquet ?",
      "text": "Les fouilles de 2004 ont livré un nodule ferreux frotté contre du silex. Selon les auteurs, ce serait le plus ancien briquet connu de l'humanité, une interprétation qui reste à confirmer.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 32"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 32 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-reserve-cap-sizun-menod-landes-mer",
    "place": "reserve-cap-sizun",
    "info": "cap-i0029",
    "type": "anecdote",
    "title": "Les menod, landes de mer",
    "item": {
      "title": "Les menod, landes de mer",
      "text": "Les pentes qui descendent vers la mer s'appellent ici menod, de menez an aod, « montagne » ou « lande de mer ». On y pêchait, on y coupait la litière et on y menait les bêtes, jusqu'à l'abandon de ces usages après 1945.",
      "note": 6,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 22"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 22 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-baie-des-trepasses-vertige-julien-gracq",
    "place": "baie-des-trepasses",
    "info": "cap-i0001",
    "type": "anecdote",
    "title": "Le vertige de Julien Gracq",
    "item": {
      "title": "Le vertige de Julien Gracq",
      "text": "En 1937, l'écrivain Julien Gracq découvre la baie des Trépassés et la pointe du Van. Reprenant une image de Flaubert, il décrit un choc, comme une sensation d'envol au-dessus de la mer.",
      "note": 6,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 10"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 10 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pointe-du-raz-grotte-pretres",
    "place": "pointe-du-raz",
    "info": "cap-i1108",
    "type": "anecdote",
    "title": "La Grotte des Prêtres",
    "item": {
      "title": "La Grotte des Prêtres",
      "text": "Sous la Révolution, les prêtres qui refusent de prêter serment se cachent dans les grottes du Cap. L'une d'elles, à la pointe du Raz, est appelée la Grotte des Prêtres. On y descendait le long de la falaise avec des cordes. Un rapport de l'époque signale aussi, « près le Raz », une caverne où des déserteurs recevaient leur nourriture par un trou connu d'eux seuls.",
      "note": 8,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 75"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 75 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-navire-espagnol",
    "place": "pointe-du-raz",
    "info": "cap-i1019",
    "type": "anecdote",
    "title": "L'or du navire espagnol",
    "item": {
      "title": "L'or du navire espagnol",
      "text": "En 1477, un navire espagnol se brise à la pointe du Raz. Sa cargaison est estimée à 50 000 ou 60 000 écus d'or. Des habitants de Plogoff et de Cléden s'emparent de marchandises et vont les revendre hors du duché. L'affaire est découverte : les Capistes doivent payer 2 300 livres d'amende.",
      "note": 8,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 48-50"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 48-50 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-reformulation-proposee-feunteun-aod",
    "place": "pointe-du-raz",
    "info": "cap-i1014",
    "type": "note",
    "title": "Reformulation proposée : Feunteun Aod sur les cartes du XIVe siècle",
    "item": {
      "title": "Reformulation proposée : Feunteun Aod sur les cartes du XIVe siècle",
      "text": "Avant : Dans une crique de la face sud, à un kilomètre de la pointe, une source, Feunteun aod, « la fontaine de la côte », servait autrefois à ravitailler en eau les navires, car la mer y est très profonde près du rivage.\nAprès : Dans une crique de la face sud, à un kilomètre de la pointe, une source, Feunteun aod, « la fontaine de la côte », servait autrefois à ravitailler en eau les navires, car la mer y est très profonde près du rivage. Vers 1321, l'atlas du Génois Petrus Vesconte la note déjà sous le nom de « Fontanao ». Des graffitis de navires sont gravés sur les parois rocheuses."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 46"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 46 — grille 7/10"
  },
  {
    "id": "cap-pointe-du-raz-reformulation-proposee-secherie-duc",
    "place": "pointe-du-raz",
    "info": "cap-i1009",
    "type": "note",
    "title": "Reformulation proposée : La sécherie au Duc",
    "item": {
      "title": "Reformulation proposée : La sécherie au Duc",
      "text": "Avant : Au début du XVIIe siècle, le petit port de Feunteun-od, sur la face sud de la pointe, était le centre d'une pêcherie de merlus séchés, revendus par Audierne jusqu'à Bordeaux et en Espagne.\nAprès : Au début du XVIIe siècle, le petit port de Feunteun-od, sur la face sud de la pointe, était le centre d'une pêcherie de merlus séchés, revendus par Audierne jusqu'à Bordeaux et en Espagne. Dès le XVe siècle, on l'appelait la « sécherie au Duc » et elle devait 15 livres 15 sous par an au seigneur de Tyvarlan."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 46"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 46 — grille 7/10"
  },
  {
    "id": "cap-ile-de-sein-corsaires-sein",
    "place": "ile-de-sein",
    "info": "cap-i1101",
    "type": "anecdote",
    "title": "Les corsaires de Sein",
    "item": {
      "title": "Les corsaires de Sein",
      "text": "En 1744, pendant la guerre de Succession d'Autriche, l'île abrite un petit corsaire de 20 tonneaux, la Marthe. Il est armé et commandé par Valentin de Leisségues, sieur de Trévascoët. En 1761, ce sont les Sénans eux-mêmes qui capturent le Saint-Pierre, un navire de Guernesey. Il apportait des vivres à l'escadre anglaise qui bloquait Belle-Île.",
      "note": 8,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 72"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 72 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-ile-de-sein-reformulation-proposee-pecheurs-sein",
    "place": "ile-de-sein",
    "info": "cap-i1098",
    "type": "note",
    "title": "Reformulation proposée : Les pêcheurs de Sein en 1728",
    "item": {
      "title": "Reformulation proposée : Les pêcheurs de Sein en 1728",
      "text": "Avant : Le congre séché au soleil a longtemps été l'une des grandes exportations de l'île.\nAprès : Le congre séché au soleil a longtemps été l'une des grandes exportations de l'île. En 1728, environ 150 Sénans pêchent à la ligne toute l'année sur 18 chaloupes : congres, lieus, juliennes et lingues sont séchés et vendus à Brest et Landerneau."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 72"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 72 — grille 7/10"
  },
  {
    "id": "cap-audierne-guezno-jacobin-sans-tache",
    "place": "audierne",
    "info": "cap-i1111",
    "type": "anecdote",
    "title": "Guezno, « le Jacobin sans tache »",
    "item": {
      "title": "Guezno, « le Jacobin sans tache »",
      "text": "Mathieu-Claude Guezno naît à Audierne le 17 février 1763. Fils d'un négociant en grains et poissons, il rédige en 1788 le cahier de doléances de la ville. Député du Finistère à la Convention, il vote la mort de Louis XVI. En mission en Bretagne, il est l'un des rares conventionnels à parler breton. Exilé comme régicide en 1815, il revient en 1830 et meurt à Audierne le 6 juillet 1839. La rue Guezno porte son nom et sa tombe se trouve au cimetière de la ville.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 76-77"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 76-77 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-audierne-premier-chirurgien-cap",
    "place": "audierne",
    "info": "cap-i1064",
    "type": "anecdote",
    "title": "Le premier chirurgien du Cap",
    "item": {
      "title": "Le premier chirurgien du Cap",
      "text": "En 1609, le roi accorde des lettres patentes aux gens du Cap. Elles les autorisent à garder Augustin Bédouere, un « opérateur », c'est-à-dire un chirurgien, installé à Audierne depuis trois ans. C'est le premier praticien de santé connu dans l'histoire du Cap.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 62"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 62 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-breton-audierne-sluis",
    "place": "audierne",
    "info": "cap-i1033",
    "type": "anecdote",
    "title": "Un Breton d'Audierne à Sluis",
    "item": {
      "title": "Un Breton d'Audierne à Sluis",
      "text": "À L'Écluse (Sluis), ancien avant-port de Bruges, une dalle funéraire datée de 1532 porte trois hermines et le nom d'« Yvo Kerlouch, brito de Odierna », Breton d'Audierne. Ce marin était originaire de Cléden. Dès 1476, la caravelle Marie d'Audierne portait du vin de Bordeaux jusqu'à Sluis.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 51"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 51 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-secours-duc",
    "place": "audierne",
    "info": "cap-i1031",
    "type": "anecdote",
    "title": "Au secours du duc",
    "item": {
      "title": "Au secours du duc",
      "text": "En 1487, le roi Charles VIII assiège le duc François II dans Nantes. Deux navires d'Audierne viennent l'aider : la Jehanne et la Marie de Cléden. Les Français lèvent le siège le 6 août. Le 29 août, le duc exempte à vie de fouage, l'impôt par foyer, les équipages du Cap-Sizun.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 50-51"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 50-51 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-pris-deux-fois-heure",
    "place": "audierne",
    "info": "cap-i1018",
    "type": "anecdote",
    "title": "Pris deux fois en une heure",
    "item": {
      "title": "Pris deux fois en une heure",
      "text": "En 1461, l'escaffe Va-de-par-Dieu, d'Audierne, rapporte du vin de La Rochelle avec deux autres navires. Les trois navires de guerre du Croisic chargés de les escorter sont absents. Un baleinier anglais les capture. Une heure plus tard, les navires du Croisic les reprennent, puis les gardent comme « de bonne prise ». L'affaire finit devant la cour de Guérande.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 48"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 48 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-audierne-pillee-ligue",
    "place": "audierne",
    "info": "cap-i1051",
    "type": "anecdote",
    "title": "Audierne pillée par la Ligue",
    "item": {
      "title": "Audierne pillée par la Ligue",
      "text": "En avril 1596, le ligueur vannetais Christophe d'Aradon, baron de Camors, prend Audierne avec 500 à 600 hommes. Les habitants s'enfuient à Quimper. Ses soldats mettent en perce les tonneaux d'un navire au mouillage dans le Goyen. Un mois plus tard, Sébastien de Rosmadec, seigneur de Pont-Croix, le chasse de la ville.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 57"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 57 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-porteuses-grains",
    "place": "audierne",
    "info": "cap-i1104",
    "type": "anecdote",
    "title": "Les porteuses de grains",
    "item": {
      "title": "Les porteuses de grains",
      "text": "En 1775, le voyageur Marlin juge Audierne « un très pauvre lieu, aussi mal bâti que mal habité ». La ville compte alors environ 150 maisons. Un tiers ont deux à quatre étages : ce sont celles des capitaines et des négociants. Les femmes y travaillent comme « porteuses de grains » et chargent ou déchargent les navires à bras.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 73"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 73 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-testament-blouc",
    "place": "audierne",
    "info": "cap-i1072",
    "type": "anecdote",
    "title": "Le testament de Le Blouc'h",
    "item": {
      "title": "Le testament de Le Blouc'h",
      "text": "Claude-Hyacinthe Le Blouc'h naît à Cléden en 1700. Il devient planteur à Saint-Domingue, où il exploite des esclaves. Il meurt sans enfant en 1753. Par testament, il affranchit plusieurs esclaves et lègue 60 000 livres, entre autres aux capucins, au clergé du Cap et aux pauvres d'Audierne.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 64"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 64 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-pourquoi-greve-capucins",
    "place": "audierne",
    "info": "cap-i1075",
    "type": "anecdote",
    "title": "Pourquoi la grève des Capucins",
    "item": {
      "title": "Pourquoi la grève des Capucins",
      "text": "En 1656, Vincent du Ménez, aîné de la famille seigneuriale de Lézurec, à Primelin, se fait capucin. L'année suivante, en 1657, il fonde un couvent de capucins à Audierne. La grève voisine en a gardé le nom.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 65"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 65 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-reformulation-proposee-penn-merlus",
    "place": "audierne",
    "info": "cap-i1006",
    "type": "note",
    "title": "Reformulation proposée : Penn merlus dès 1732",
    "item": {
      "title": "Reformulation proposée : Penn merlus dès 1732",
      "text": "Avant : Les habitants d'Audierne avaient pour surnom « Pen-merlus », têtes de merlu.\nAprès : Les habitants d'Audierne avaient pour surnom « Pen-merlus », têtes de merlu. Le surnom est déjà noté en 1732 par le lexicographe Grégoire de Rostrenen."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 46"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 46 — grille 6/10"
  },
  {
    "id": "cap-audierne-reformulation-proposee-vaisseaux-saint",
    "place": "audierne",
    "info": "cap-i1059",
    "type": "note",
    "title": "Reformulation proposée : Les vaisseaux de Saint-Raymond",
    "item": {
      "title": "Reformulation proposée : Les vaisseaux de Saint-Raymond",
      "text": "Avant : Sur les murs de l'église Saint-Raymond, des bas-reliefs représentent des bateaux de pêche.\nAprès : Sur les murs de l'église Saint-Raymond, des bas-reliefs représentent des bateaux de pêche. Le pignon ouest montre aussi une chaloupe à clins et un vaisseau, et le tympan du porche sud un trois-mâts, témoins de l'activité du port au XVIIe siècle."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 58-59"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 58-59 — grille 6/10"
  },
  {
    "id": "cap-audierne-date-cause-flotte-perdue",
    "place": "audierne",
    "info": "cap-i1052",
    "type": "note",
    "title": "Tranché : date et cause de la flotte perdue",
    "item": {
      "title": "Tranché : date et cause de la flotte perdue",
      "text": "Fiche (légende « La flotte perdue d'Audierne ») : pour Le Carguet, la perte de la flotte sur Penmarc'h est un fait réel, cause du déclin d'Audierne au milieu du XVIIe siècle. Duigou, Le Boulanger et al., Cap-Sizun (2005), p. 57 : la gwerz existe en au moins six versions (147, 100 ou 138 marins), elle renvoie à la rivalité des deux ports au XVIe siècle, et un feu de la tour Saint-Pierre de Penmarc'h, réputée tour à feu, a pu être mal interprété. Tranché : Les deux lectures sont gardées dans le « ce qu'on en sait » de la légende, chacune attribuée à ses auteurs."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 57"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 57 — grille 5/10"
  },
  {
    "id": "cap-audierne-premiers-navires-connus",
    "place": "audierne",
    "info": "cap-i1015",
    "type": "anecdote",
    "title": "Les premiers navires connus",
    "item": {
      "title": "Les premiers navires connus",
      "text": "En 1308-1309, quatre navires d'Audierne chargent du vin à Bordeaux. Ils s'appellent la Dieudonnée, la Gagnepain et deux Notre-Dame. Le plus gros, la Notre-Dame de Jean Derrien, porte 125 tonneaux.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 47"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 47 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pont-croix-reformulation-proposee-sort-capitaine",
    "place": "pont-croix",
    "info": "cap-i1049",
    "type": "note",
    "title": "Reformulation proposée : Le sort du capitaine de Pont-Croix",
    "item": {
      "title": "Reformulation proposée : Le sort du capitaine de Pont-Croix",
      "text": "Avant : Une fois la tour ouverte, il ne tient pas parole : ses hommes pillent le trésor entassé dans l'église.\nAprès : Une fois la tour ouverte, il ne tient pas parole : ses hommes pillent le trésor entassé dans l'église. Le capitaine de la ville, le sieur de La Villerouault, est tué après que sa femme, Marie du Ménez, a été violentée sous ses yeux. Les prisonniers sont emmenés à l'île Tristan et la ville est mise à sac."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 56"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 56 — grille 7/10"
  },
  {
    "id": "cap-pont-croix-fleau-faucille-juges",
    "place": "pont-croix",
    "info": "cap-i1085",
    "type": "anecdote",
    "title": "Le fléau et la faucille des juges",
    "item": {
      "title": "Le fléau et la faucille des juges",
      "text": "Chaque 1er juillet, les juges de Pont-Croix se rendaient à la procession de Confort. Ils y offraient un fléau, des courroies, un crible et une faucille. Ce geste ouvrait la saison de la moisson.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 67"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 67 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pont-croix-emeute-bles",
    "place": "pont-croix",
    "info": "cap-i1105",
    "type": "anecdote",
    "title": "L'émeute des blés",
    "item": {
      "title": "L'émeute des blés",
      "text": "La récolte de 1788 est mauvaise. Le 3 octobre, la foule empêche par la force le chargement des blés sur les quais de Pont-Croix. Le subdélégué Denis Riou du Cosquer est atteint par une pierre. Le 12 décembre, 60 à 80 personnes partent vers Audierne au son des tambours et des cornes. Les émeutiers emprisonnés à Quimper sont libérés le 20 juillet 1789.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 74"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 74 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pont-croix-petite-ville-justice",
    "place": "pont-croix",
    "info": "cap-i1084",
    "type": "anecdote",
    "title": "Une petite ville de justice",
    "item": {
      "title": "Une petite ville de justice",
      "text": "En 1771, Pont-Croix compte un sénéchal, 8 procureurs, 17 notaires et 5 sergents. La prison et l'auditoire de justice occupent le même bâtiment. Sur la place du marché se dresse un pilori avec un collier de fer. Aux entrées de la ville, des fourches patibulaires à quatre piliers rappellent le droit du seigneur de juger.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 67"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 67 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-couvent-poudrerie",
    "place": "pont-croix",
    "info": "cap-i1119",
    "type": "anecdote",
    "title": "Du couvent à la poudrerie",
    "item": {
      "title": "Du couvent à la poudrerie",
      "text": "En 1793, les 33 Ursulines de Pont-Croix sont expulsées. Leur couvent devient une caserne et une fabrique de poudre. En 1796, il est acheté par Louis Tréhot de Clermont, régisseur du marquisat devenu en 1790 le premier maire de la ville.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 81-82"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 81-82 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-fontaine-minerale",
    "place": "pont-croix",
    "info": "cap-i1091",
    "type": "anecdote",
    "title": "La fontaine minérale",
    "item": {
      "title": "La fontaine minérale",
      "text": "Au XVIIIe siècle, Pont-Croix est fière de sa « fontaine minérale ». Selon le subdélégué Riou du Cosquer, dont l'épouse en avait éprouvé les vertus, jusqu'à vingt buveurs s'y pressaient à la fois.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 68-69"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 68-69 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-pont-croix-reformulation-proposee-marquisat-rosmadec",
    "place": "pont-croix",
    "info": "cap-i1086",
    "type": "note",
    "title": "Reformulation proposée : Du marquisat de Rosmadec au marquisat de Pont-Croix",
    "item": {
      "title": "Reformulation proposée : Du marquisat de Rosmadec au marquisat de Pont-Croix",
      "text": "Avant : Il doit son nom à la marquise de Pont-Croix, Madame de Forcalquier, qui le possédait à la fin du XVIIIe siècle.\nAprès : Il doit son nom à la marquise de Pont-Croix, Madame de Forcalquier, qui le possédait à la fin du XVIIIe siècle. La seigneurie, érigée en marquisat de Rosmadec en 1608, prend le nom de marquisat de Pont-Croix en février 1719."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 67-68"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 67-68 — grille 5/10"
  },
  {
    "id": "cap-pont-croix-reformulation-proposee-marins-encagoules",
    "place": "pont-croix",
    "info": "cap-i1062",
    "type": "note",
    "title": "Reformulation proposée : Les marins encagoulés de la sablière",
    "item": {
      "title": "Reformulation proposée : Les marins encagoulés de la sablière",
      "text": "Avant : Lève les yeux dans le chœur de Notre-Dame-de-Roscudon : sur la sablière, la poutre sculptée qui court en haut du mur, un bateau de pêche est taillé en bas-relief.\nAprès : Lève les yeux dans le chœur de Notre-Dame-de-Roscudon : sur la sablière, la poutre sculptée qui court en haut du mur, un bateau de pêche est taillé en bas-relief. Sculptée au début du XVIe siècle, la barque est entourée de poissons démesurés et ses marins portent une capuche pointue qui leur enserre le visage."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 59"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 59 — grille 7/10"
  },
  {
    "id": "cap-ile-tristan-filleul-fontenelle",
    "place": "ile-tristan",
    "info": "cap-i1082",
    "type": "anecdote",
    "title": "Le filleul de La Fontenelle",
    "item": {
      "title": "Le filleul de La Fontenelle",
      "text": "Guy Autret de Missirien naît en 1599 au manoir de Lézoualc'h, à Goulien. Son parrain, qui lui donne son prénom, est Guy Eder de La Fontenelle. Quatre ans plus tôt, ce même ligueur avait pillé la demeure et fait tuer le grand-père de l'enfant. Guy Autret devient un érudit réputé, spécialiste des antiquités de Basse-Bretagne.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 66-67"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 66-67 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-menez-dregan-reformulation-proposee-corps-garde",
    "place": "menez-dregan",
    "info": "cap-i1117",
    "type": "note",
    "title": "Reformulation proposée : Le corps de garde sous la Révolution",
    "item": {
      "title": "Reformulation proposée : Le corps de garde sous la Révolution",
      "text": "Avant : À la pointe du Souc'h, un petit corps de garde construit en 1747 permettait aux garde-côtes de surveiller les pirates et les navires anglais.\nAprès : À la pointe du Souc'h, un petit corps de garde construit en 1747 permettait aux garde-côtes de surveiller les pirates et les navires anglais. Il servait encore à la défense des côtes du Cap sous la Révolution."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 80"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 80 — grille 5/10"
  },
  {
    "id": "cap-audierne-reformulation-proposee-tempete-1899",
    "place": "audierne",
    "info": "cap-i2001",
    "type": "note",
    "title": "Reformulation proposée : La tempête de 1899",
    "item": {
      "title": "Reformulation proposée : La tempête de 1899",
      "text": "Avant : La tempête du 4 février 1899 coûte la vie à dix-sept marins-pêcheurs d'Audierne.\nAprès : La tempête du 4 février 1899 coûte la vie à dix-sept marins-pêcheurs d'Audierne. On ne retrouve que quatre corps, et un office est célébré pour les victimes à l'église Saint-Raymond."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 86"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 86 — grille 5/10"
  },
  {
    "id": "cap-audierne-reformulation-proposee-youtar",
    "place": "audierne",
    "info": "cap-i2043",
    "type": "note",
    "title": "Reformulation proposée : Le Youtar",
    "item": {
      "title": "Reformulation proposée : Le Youtar",
      "text": "Avant : Concurrencée notamment par le car, la ligne est arrêtée en 1938.\nAprès : Concurrencée notamment par le car, la ligne est arrêtée en 1938. Pourtant, en 1927, c'était la plus rentable des petites lignes du Finistère ; rouverte en novembre 1941, elle n'est déclassée qu'en 1946, après une cinquantaine d'années de service."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 102"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 102 — grille 6/10"
  },
  {
    "id": "cap-audierne-tenait-hotel-commerce-1894",
    "place": "audierne",
    "info": "cap-i2090",
    "type": "note",
    "title": "Tranché : qui tenait l'hôtel du Commerce en 1894 ?",
    "item": {
      "title": "Tranché : qui tenait l'hôtel du Commerce en 1894 ?",
      "text": "La fiche (« Le banquet qui retarda le train ») dit l'hôtel tenu en 1894 par Antoine Batifoulier. Le livre Cap-Sizun (Duigou, Le Boulanger, 2005, p. 120) le dit mort d'apoplexie en juillet 1889, à 61 ans, et précise que le banquet de 1894 fut servi par son successeur, Victor Courtemanche. Peuziat (csz-i2060) nomme aussi Courtemanche comme successeur. Tranché : Batifoulier, mort en 1889, a laissé l'hôtel à Victor Courtemanche, qui sert le banquet de 1894. Fiche corrigée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 120"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 120 — grille 6/10"
  },
  {
    "id": "cap-audierne-dates-mole-sainte-evette",
    "place": "audierne",
    "info": "cap-i2053",
    "type": "note",
    "title": "Tranché : dates du môle de Sainte-Evette",
    "item": {
      "title": "Tranché : dates du môle de Sainte-Evette",
      "text": "La fiche dit le môle « commencé en 1940 et achevé en 1952 », et la cale pour Sein construite « en 1966 ». Le livre Cap-Sizun (2005, p. 105) parle d'une plate-forme et d'une cale de 35 m dès la fin du XIXe siècle, d'un môle achevé en 1951 et consolidé en 1976 (412 m), et date de 1966 l'abri du canot de sauvetage. Tranché : La fiche est juste : môle de 1940 à 1952 selon l'Inventaire du patrimoine (POP IA29133572). La cale du livre est un ouvrage antérieur."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 105"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 105 — grille 4/10"
  },
  {
    "id": "cap-audierne-debut-chemin-halage",
    "place": "audierne",
    "info": "cap-i2054",
    "type": "note",
    "title": "Tranché : début du chemin de halage",
    "item": {
      "title": "Tranché : début du chemin de halage",
      "text": "La fiche dit le chemin de halage construit « à partir de 1859 ». Le livre Cap-Sizun (2005, p. 105) écrit « à partir de 1858 », pour 530 m du Raoulic au Vieux Môle, prolongés par la passerelle des Capucins (122 m). Tranché : On garde 1859 : Inventaire du patrimoine (POP IA00006078), et le même livre écrit lui-même 1859 en p. 96."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 105"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 105 — grille 4/10"
  },
  {
    "id": "cap-audierne-batifoulier-aubergiste-gros-ventre",
    "place": "audierne",
    "info": "cap-i2089",
    "type": "anecdote",
    "title": "Batifoulier, l'aubergiste au gros ventre",
    "item": {
      "title": "Batifoulier, l'aubergiste au gros ventre",
      "text": "Antoine Batifoulier, un Auvergnat, arrive à Audierne dans les années 1850 pour construire le pont de Locquéran. Il épouse Célestine Couillandre et tient l'hôtel du Commerce, sur le quai. Sa table attire écrivains et voyageurs : Maupassant y loge en 1882. En 1880, André Theuriet raconte que sa table est taillée en arrondi pour laisser passer son ventre, et qu'il découpe la langouste comme un grand prêtre. Il meurt en juillet 1889, à 61 ans.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 120"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 120 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-audierne-vas-batifoulier",
    "place": "audierne",
    "info": "cap-i2092",
    "type": "anecdote",
    "title": "« Tu vas batifoulier ! »",
    "item": {
      "title": "« Tu vas batifoulier ! »",
      "text": "Le nom de l'aubergiste Antoine Batifoulier, célèbre pour son appétit et son ventre, est devenu un verbe à Audierne. Vers 1950, on disait encore aux enfants trop gourmands : « si tu continues, tu vas batifoulier ».",
      "note": 7,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 120"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 120 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-sardine-change-baie",
    "place": "audierne",
    "info": "cap-i2041",
    "type": "anecdote",
    "title": "La sardine change de baie",
    "item": {
      "title": "La sardine change de baie",
      "text": "Dans les années 1870, la sardine quitte la baie de Douarnenez. En 1876, la moitié de la flottille du Rosmeur, 400 barques et 2 000 hommes, vient pêcher quatre mois par an à Audierne. En 1877, 700 barques venues d'ailleurs pêchent l'automne dans la baie. Chaque jour, environ 70 charrettes à cheval, chargées chacune de 700 kg de poisson, partent vers les usines de Douarnenez.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 99"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 99 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-reformulation-proposee-conserveries",
    "place": "audierne",
    "info": "cap-i2059",
    "type": "note",
    "title": "Reformulation proposée : Les conserveries",
    "item": {
      "title": "Reformulation proposée : Les conserveries",
      "text": "Avant : Huit autres suivent entre 1878 et 1880.\nAprès : Huit autres suivent entre 1878 et 1880. Au plus fort, le Cap Sizun compte 24 usines, dont 19 à Audierne, et la ville passe de 1 663 habitants en 1861 à 4 378 en 1896."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 107"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 107 — grille 5/10"
  },
  {
    "id": "cap-audierne-train-reculait-prendre-son",
    "place": "audierne",
    "info": "cap-i2044",
    "type": "anecdote",
    "title": "Le train qui reculait pour prendre son élan",
    "item": {
      "title": "Le train qui reculait pour prendre son élan",
      "text": "Le Youtar met fin aux longues marches vers les foires. Mais ses passages à niveau ne sont pas gardés, et les accrochages sont parfois mortels. Les jours de gel, les rails glissent : le convoi cale à mi-pente, redescend en marche arrière, puis reprend son élan.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 102-103"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 102-103 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-audierne-rails-youtar-falaise",
    "place": "audierne",
    "info": "cap-i2047",
    "type": "anecdote",
    "title": "Des rails du Youtar sur la falaise",
    "item": {
      "title": "Des rails du Youtar sur la falaise",
      "text": "Sur la côte d'Esquibien, entre Lervily et Pen-an-Enez, on voit encore des « daviers », avancées de pierre au-dessus du vide qui servaient à remonter le goémon. Des rails du Youtar ont été réemployés comme mâts de charge pour les treuils : on les voit le long du chemin des douaniers d'Esquibien.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 103"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 103 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-toul-korriked-trou-korrigans",
    "place": "audierne",
    "info": "cap-i2023",
    "type": "anecdote",
    "title": "Toul korriked, le trou des korrigans",
    "item": {
      "title": "Toul korriked, le trou des korrigans",
      "text": "Sur les hauteurs du Roz, au-dessus du port, s'étendait une ancienne nécropole : tumulus, allée couverte, dolmen et menhir. Paul du Chatelier la fouille en 1882. On l'appelait Toul korriked, « le trou des korrigans », ces lutins des légendes bretonnes.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 92"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 92 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-audierne-place-faite-cailloux",
    "place": "audierne",
    "info": "cap-i2063",
    "type": "anecdote",
    "title": "Une place faite de cailloux",
    "item": {
      "title": "Une place faite de cailloux",
      "text": "La place de la Liberté date de la Révolution. Pour combler la vasière, on demande aux habitants d'y jeter les cailloux qui encombrent les rues. La municipalité achète aussi des masures en ruine à Poulgoazec pour fournir des remblais.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 108"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 108 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-francois-coppee-election",
    "place": "audierne",
    "info": "cap-i2084",
    "type": "anecdote",
    "title": "François Coppée et l'élection",
    "item": {
      "title": "François Coppée et l'élection",
      "text": "En août 1880, le poète François Coppée loge à l'hôtel des Voyageurs d'Audierne un jour d'élection au Conseil général. Rouges et blancs s'affrontent, les tonneaux sont mis en perce et les marins ont bu. Coppée parle d'un « souffle de rage populaire ».",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 118"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 118 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-mirbeau-espion-criminel",
    "place": "audierne",
    "info": "cap-i2085",
    "type": "anecdote",
    "title": "Mirbeau, espion ou criminel ?",
    "item": {
      "title": "Mirbeau, espion ou criminel ?",
      "text": "En 1883, Octave Mirbeau, malade et triste après un chagrin d'amour, vient se reposer à l'hôtel du Commerce, choyé par l'aubergiste Batifoulier. Les habitants s'interrogent : est-il un espion venu voler les secrets de la conserve, un officier chargé de relever les côtes, ou un dangereux criminel ? L'écrivain s'en amuse.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 118"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 118 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-medecin-van-gogh-bicyclette",
    "place": "audierne",
    "info": "cap-i2088",
    "type": "anecdote",
    "title": "Le médecin de Van Gogh à bicyclette",
    "item": {
      "title": "Le médecin de Van Gogh à bicyclette",
      "text": "Le 18 septembre 1895, le docteur Mazery et sa femme roulent à bicyclette à 500 mètres d'Audierne. Un cheval fait un écart, et Mme Mazery tombe dans le fossé, avec de légères contusions. Ce médecin d'Auvers-sur-Oise, confrère du docteur Gachet, avait donné les premiers soins à Van Gogh le 27 juillet 1890.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 119"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 119 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-cinq-maires-quatre-ans",
    "place": "pont-croix",
    "info": "cap-i2018",
    "type": "anecdote",
    "title": "Cinq maires en quatre ans",
    "item": {
      "title": "Cinq maires en quatre ans",
      "text": "En 1837, le maire Charles Hignard, négociant en vins et en grains, est révoqué. Il se venge en paralysant la vie municipale. Ses successeurs démissionnent ou meurent : en mars 1841, le médecin Gabriel Gigaud est le cinquième maire en quatre ans. Hignard et dix amis quittent le conseil, sont réélus trois fois et redémissionnent à chaque fois. Le préfet s'emporte : « qu'on me donne une brute, un fagot… ce sera toujours un maire ». Hignard redevient maire en 1848 et le reste jusqu'à sa mort, en 1875.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 90"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 90 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pont-croix-ecole-ecurie",
    "place": "pont-croix",
    "info": "cap-i2005",
    "type": "anecdote",
    "title": "L'école dans l'écurie",
    "item": {
      "title": "L'école dans l'écurie",
      "text": "Le petit séminaire est né d'une école clandestine. En 1807, l'abbé Rochedreux, ancien prêtre réfractaire déporté en Espagne, ouvre une école au manoir de Tréfrest, à Pont-Croix. Devenu recteur de Meilars en 1810, il fait la classe dans l'écurie du presbytère : 22 élèves de 13 à 27 ans, dont au moins 13 deviennent prêtres. Le préfet ferme l'école en 1812.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 86-87"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 86-87 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-skolaj",
    "place": "pont-croix",
    "info": "cap-i2007",
    "type": "anecdote",
    "title": "Ar skolaj",
    "item": {
      "title": "Ar skolaj",
      "text": "Le petit séminaire ouvre le 18 octobre 1822 dans l'ancien couvent des Ursulines. On l'appelle ar skolaj, « le collège ». Il compte plus de cent élèves dès la première année, 246 en 1828. On y mange du pain de seigle.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 88"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 88 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-likes-pension",
    "place": "pont-croix",
    "info": "cap-i2011",
    "type": "anecdote",
    "title": "Les likès en pension",
    "item": {
      "title": "Les likès en pension",
      "text": "En 1841, le petit séminaire compte 400 élèves. Beaucoup de likès (collégiens) logent chez l'habitant, pour 10 à 12 francs par mois. Les jours de marché, leurs parents leur apportent pain, beurre et crêpes.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 89"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 89 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-marches-creusees-sabots",
    "place": "pont-croix",
    "info": "cap-i2008",
    "type": "anecdote",
    "title": "Des marches creusées par les sabots",
    "item": {
      "title": "Des marches creusées par les sabots",
      "text": "Le cloître du petit séminaire a des arcades en plein cintre sur piliers carrés. Les marches des escaliers qui menaient aux dortoirs ont été creusées par les sabots des élèves.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 88"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 88 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pont-croix-vicaire-sorcier-professeur-physique",
    "place": "pont-croix",
    "info": "cap-i2017",
    "type": "legend",
    "title": "Le vicaire sorcier et le professeur de physique",
    "item": {
      "title": "Le vicaire sorcier et le professeur de physique",
      "paragraphs": ["Dans le Cap, la « physique » voulait dire la sorcellerie. Un vicaire de Beuzec passait pour le plus fort en physique de tous les prêtres du pays. Il retrouvait les bêtes perdues, ramonait les cheminées du presbytère sans y monter et aurait figé un fermier sur place pendant six heures. Un mardi gras, il aurait fait danser son recteur de neuf heures du soir à minuit pour un plat de bouillie. Mais un vieux professeur de physique du petit séminaire de Pont-Croix l'aurait remis à sa place en faisant tomber la foudre sur son parapluie."],
      "truth": "Récit recueilli par Hyacinthe Le Carguet à la fin du XIXe siècle, rapporté dans Cap-Sizun (2005, p. 89). Aucun nom ni date : c'est une tradition orale."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 89"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 89 — grille 7/10"
  },
  {
    "id": "cap-pont-croix-pilori-tour-chastel",
    "place": "pont-croix",
    "info": "cap-i2021",
    "type": "anecdote",
    "title": "Le pilori de la « tour de Chastel »",
    "item": {
      "title": "Le pilori de la « tour de Chastel »",
      "text": "Les halles de Pont-Croix, parmi les plus belles de Cornouaille, sont bâties en 1666 par Sébastien de Rosmadec sur une ancienne motte féodale. La place s'appelait la « tour de Chastel », et c'est là que se dressait le pilori.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 90"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 90 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-aubergiste-colporteurs",
    "place": "pont-croix",
    "info": "cap-i2072",
    "type": "anecdote",
    "title": "L'aubergiste et les colporteurs",
    "item": {
      "title": "L'aubergiste et les colporteurs",
      "text": "En 1759, l'auberge du Lion d'Or est tenue par « une fille nommée La Gloaguen ». Elle loge des colporteurs sans les déclarer au subdélégué, chargé de surveiller les gens suspects. Elle est condamnée à 30 livres d'amende, et la sentence est lue au prône de la grand-messe, devant toute la paroisse.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 116"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 116 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-meilleure-auberge-pire-cabaret",
    "place": "pont-croix",
    "info": "cap-i2073",
    "type": "anecdote",
    "title": "La meilleure auberge, le pire cabaret",
    "item": {
      "title": "La meilleure auberge, le pire cabaret",
      "text": "En 1775, François Marlin, commis aux vivres de la Marine à Brest, descend au Treillis Vert. Il le juge « la meilleure auberge du lieu et le plus mauvais cabaret de tout le comté de Cornouaille ».",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 116"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 116 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-violent-dejeuner-flaubert",
    "place": "pont-croix",
    "info": "cap-i2075",
    "type": "anecdote",
    "title": "Le « violent déjeuner » de Flaubert",
    "item": {
      "title": "Le « violent déjeuner » de Flaubert",
      "text": "En 1847, Gustave Flaubert et Maxime du Camp traversent Pont-Croix à pied. Flaubert note un « violent déjeuner » : filets de bœuf, côtelettes de mouton, rognons, salade et vin de Bordeaux. Les gendarmes leur demandent leurs passeports. Le soir, à Plogoff, ils dorment dans la paille d'une écurie.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 116"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 116 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-reformulation-proposee-monument-morts",
    "place": "pont-croix",
    "info": "cap-i2070",
    "type": "note",
    "title": "Reformulation proposée : Le monument aux morts",
    "item": {
      "title": "Reformulation proposée : Le monument aux morts",
      "text": "Avant : La Bretonne qu'il représente est Marianne Olivier, dite Marianne-an-Tocar, une modiste qui avait perdu son mari et deux de ses enfants pendant la guerre.\nAprès : La Bretonne qu'il représente est Marianne Olivier, dite Marianne-an-Tocar, une modiste qui avait perdu son mari et deux de ses enfants pendant la guerre. Elle porte la pomponne, coiffe de la petite bourgeoisie de Pont-Croix, peu portée et vite abandonnée, que cette statue a rendue célèbre."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 113"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 113 — grille 7/10"
  },
  {
    "id": "cap-pont-croix-date-cavalier-mer",
    "place": "pont-croix",
    "info": "cap-i2109",
    "type": "note",
    "title": "Tranché : date du Cavalier de la mer",
    "item": {
      "title": "Tranché : date du Cavalier de la mer",
      "text": "La fiche (« Un roman qui fâche ») dit : « En 1931, Jeanne Nabert publie Le Cavalier de la mer, prix du premier roman ». Le livre Cap-Sizun (2005, p. 123) précise que c'est le manuscrit qui reçoit en 1931 le prix du premier roman de la Revue hebdomadaire, et que le roman paraît en 1932 ; en décembre 1933, le tribunal civil de la Seine la condamne à 3 000 francs envers les héritières de l'ancien maire Adolphe Alavoine. Tranché : Le manuscrit est primé en 1931 et le livre paraît chez Plon en 1932. Fiche corrigée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 123"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 123 — grille 6/10"
  },
  {
    "id": "cap-pont-croix-jeanne-nabert-fille-docteur",
    "place": "pont-croix",
    "info": "cap-i2110",
    "type": "anecdote",
    "title": "Jeanne Nabert, fille du docteur",
    "item": {
      "title": "Jeanne Nabert, fille du docteur",
      "text": "Jeanne Nabert naît à Pont-Croix en 1883. Son père, le docteur Christian Neis, médecin de marine, s'est installé dans le Cap en 1871 : il inspire le héros de son roman, le docteur Guyonwac'h. Elle épouse en 1908 le philosophe Jean Nabert. Morte en 1969, elle repose avec lui au cimetière de Pont-Croix.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 123"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 123 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-date-venue-sarah-bernhardt",
    "place": "pointe-du-raz",
    "info": "cap-i2099",
    "type": "note",
    "title": "Tranché : date de la venue de Sarah Bernhardt",
    "item": {
      "title": "Tranché : date de la venue de Sarah Bernhardt",
      "text": "La légende de la fiche (truth) situe le voyage « au début des années 1870 », d'après les mémoires de l'actrice (1907). Le livre Cap-Sizun (2005, p. 121-122) cite le registre des visiteurs du phare du Raz, signé le 1er août 1880 par Sarah Bernhardt (« quelle joie de me taire ») et son ami le comte Pierre Kapnist. Le livre mentionne aussi un rocher appelé depuis le « siège de Sarah Bernhardt », au conditionnel. Tranché : Le registre des visiteurs est signé le 1er août 1880 (Duigou, Le Boulanger, Peuziat) : le séjour date de l'été 1880. Précisé dans la légende."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 121-122"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 121-122 — grille 7/10"
  },
  {
    "id": "cap-pointe-du-raz-theatre-plogoff",
    "place": "pointe-du-raz",
    "info": "cap-i2102",
    "type": "anecdote",
    "title": "Le Théâtre de Plogoff",
    "item": {
      "title": "Le Théâtre de Plogoff",
      "text": "Au printemps 1888, le grand tragédien Mounet-Sully, de la Comédie-Française, vient à la pointe du Raz après une représentation à Morlaix. Face au raz de Sein, il déclame Oceano Nox, le poème de Victor Hugo sur les marins disparus. Le journaliste Léon Durocher écrit : « Il fallait l'entendre là-bas, au Théâtre de Plogoff ».",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 122, 124"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 122, 124 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-chanteur-sauve-beurre",
    "place": "pointe-du-raz",
    "info": "cap-i2103",
    "type": "anecdote",
    "title": "Le chanteur sauvé par le beurre",
    "item": {
      "title": "Le chanteur sauvé par le beurre",
      "text": "En septembre 1888, le baryton de l'Opéra Jean Lassalle glisse de la falaise et tombe de quelques mètres : il manque d'y perdre la vie et la voix. Selon Hyacinthe Le Carguet, il aurait été guéri grâce au beurre de la Semaine blanche, baratté entre la Pentecôte et la Trinité et censé se garder indéfiniment. Il en aurait trouvé vingt pots au village de Lescoff.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 124-125"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 124-125 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-trou-satanique-flaubert",
    "place": "pointe-du-raz",
    "info": "cap-i2096",
    "type": "anecdote",
    "title": "Le « trou satanique » de Flaubert",
    "item": {
      "title": "Le « trou satanique » de Flaubert",
      "text": "En 1847, Gustave Flaubert découvre la pointe du Raz. Il la qualifie de « trou satanique » et écrit que l'homme n'est pas fait pour vivre là, ni « pour supporter la nature à haute dose ».",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 121"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 121 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-touristes-assaillis-gare",
    "place": "pointe-du-raz",
    "info": "cap-i2077",
    "type": "anecdote",
    "title": "Touristes assaillis à la gare",
    "item": {
      "title": "Touristes assaillis à la gare",
      "text": "Dès 1894, le train Youtar amène les touristes à Audierne, d'où cochers et voitures d'hôtels les conduisent à la pointe du Raz. La concurrence est rude : en juillet 1906, le commissaire de police signale des voyageurs assaillis par des commissionnaires rivaux, et réclame un service d'ordre à l'arrivée du train de 9 heures.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 116-118"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 116-118 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-trois-hotels-bout-monde",
    "place": "pointe-du-raz",
    "info": "cap-i2080",
    "type": "anecdote",
    "title": "Trois hôtels au bout du monde",
    "item": {
      "title": "Trois hôtels au bout du monde",
      "text": "En 1911, le guide Joanne recense trois hôtels à la pointe du Raz : l'hôtel de la Pointe, tenu par Madame Lapous, l'hôtel du Raz de Sein, bâti à 50 mètres du sémaphore, et l'Atlantic-Hôtel. Un pictogramme signale une chambre noire pour développer les photographies.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 118"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 118 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-max-jacob-livre",
    "place": "pointe-du-raz",
    "info": "cap-i2086",
    "type": "anecdote",
    "title": "Max Jacob dans le livre d'or",
    "item": {
      "title": "Max Jacob dans le livre d'or",
      "text": "Le livre d'or de la pension Lapous, à la pointe du Raz, est conservé au musée des Beaux-Arts de Quimper. On y trouve des dessins de Max Jacob, Lionel Floch et Henri Royer.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 118-119"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 118-119 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-mon-ile-ils-sont",
    "place": "pointe-du-raz",
    "info": "cap-i2105",
    "type": "anecdote",
    "title": "« Sur mon île, ils sont encore plus pauvres »",
    "item": {
      "title": "« Sur mon île, ils sont encore plus pauvres »",
      "text": "En 1903, un couple britannique, les Bell, loge à la pointe du Raz chez Madame Lapous, gérante d'hôtel et femme d'un marin de l'île de Sein. Selon leur récit, elle leur parle de « tant de veuves et d'enfants sans père », car la mer « un jour ou l'autre nous les prend ». Des enfants affamés guettent les restes des repas. Et elle ajoute : « Sur mon île, les gens sont encore plus pauvres ».",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 125"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 125 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-date-cholera-coiffe-noire",
    "place": "ile-de-sein",
    "info": "cap-i2068",
    "type": "note",
    "title": "Tranché : date du choléra et de la coiffe noire",
    "item": {
      "title": "Tranché : date du choléra et de la coiffe noire",
      "text": "La fiche (« La coiffe noire ») dit : « Vers 1880, une épidémie de choléra frappe l'île ». Le livre Cap-Sizun (2005, p. 113, d'après Henri Goardon) date le choléra de 1885-1886 et précise que la jibilinnen, coiffe noire des grands deuils portée un an, devient alors la coiffe de tous les jours. Tranché : Choléra de l'hiver 1885-1886, 24 morts, selon Duigou et Le Boulanger. Fiche corrigée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 112-113"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 112-113 — grille 5/10"
  },
  {
    "id": "cap-ile-de-sein-pilleurs-sauveteurs",
    "place": "ile-de-sein",
    "info": "cap-i2025",
    "type": "anecdote",
    "title": "De pilleurs à sauveteurs",
    "item": {
      "title": "De pilleurs à sauveteurs",
      "text": "En 1841, le voyageur brestois Brousmiche note que, dans le Cap, on pille toujours les épaves, mais que les Sénans sont devenus des sauveteurs.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 93"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 93 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-ilien-pilleur-mer",
    "place": "ile-de-sein",
    "info": "cap-i2106",
    "type": "anecdote",
    "title": "L'îlien en pilleur de mer",
    "item": {
      "title": "L'îlien en pilleur de mer",
      "text": "Dans les années 1840, le peintre Octave Penguilly L'Haridon peint l'« Homme de l'île de Sein » sous les traits d'un pilleur d'épaves, image qui colle alors à la réputation des îliens.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 125"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 125 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-reserve-pieds-marins",
    "place": "ile-de-sein",
    "info": "cap-i2081",
    "type": "anecdote",
    "title": "Réservé aux pieds marins",
    "item": {
      "title": "Réservé aux pieds marins",
      "text": "En 1911, le guide Joanne signale deux hôtels à Sein, l'hôtel Valin et l'hôtel des Touristes. Mais il réserve l'excursion à ceux qui ne craignent pas la grande mer.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 118"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 118 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-ile-scene",
    "place": "ile-de-sein",
    "info": "cap-i2111",
    "type": "anecdote",
    "title": "L'île sur la scène",
    "item": {
      "title": "L'île sur la scène",
      "text": "La romancière Jeanne Nabert, née à Pont-Croix, situe à l'île de Sein sa pièce La Lame sourde, montée par Charles Dullin au théâtre de l'Atelier, et son roman L'Îlienne, paru en 1946.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 123"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 123 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-baie-des-trepasses-neuf-aquarelles-coucher-soleil",
    "place": "baie-des-trepasses",
    "info": "cap-i3004",
    "type": "anecdote",
    "title": "Neuf aquarelles au coucher du soleil",
    "item": {
      "title": "Neuf aquarelles au coucher du soleil",
      "text": "En 1865, le peintre Paul Huet s'installe face à la baie des Trépassés. Il peint neuf aquarelles du même paysage, à mesure que le soleil se couche. Peindre ainsi un lieu sous des lumières successives annonce la démarche de Monet.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 128"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 128 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-ile-tableaux-cottet",
    "place": "ile-de-sein",
    "info": "cap-i3010",
    "type": "anecdote",
    "title": "L'île dans les tableaux de Cottet",
    "item": {
      "title": "L'île dans les tableaux de Cottet",
      "text": "Le peintre Charles Cottet travaille sur l'île au début du XXe siècle. Dans « La douleur », il peint le retour du corps d'un noyé sur le quai, au milieu des femmes en deuil. En 1909, il peint aussi « La jeune fille de l'île de Sein ».",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 130"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 130 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-audierne-hotel-commerce-rendez-vous",
    "place": "audierne",
    "info": "cap-i3014",
    "type": "anecdote",
    "title": "L'hôtel du Commerce, rendez-vous des peintres",
    "item": {
      "title": "L'hôtel du Commerce, rendez-vous des peintres",
      "text": "Entre les deux guerres, l'hôtel du Commerce accueille chaque été des peintres venus de toute l'Europe, mais aussi des États-Unis, du Canada et de Nouvelle-Zélande. Survage arrive en 1921, Ozenfant en 1929, Pierre de Belay en 1931.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 131"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 131 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pointe-du-raz-reformulation-proposee-notre-dame",
    "place": "pointe-du-raz",
    "info": "cap-i3016",
    "type": "note",
    "title": "Reformulation proposée : Notre-Dame des Naufragés, un don",
    "item": {
      "title": "Reformulation proposée : Notre-Dame des Naufragés, un don",
      "text": "Avant : Sur le plateau, la statue de Notre-Dame des Naufragés, œuvre du sculpteur Cyprian Godebski, regarde la mer, à côté du sémaphore.\nAprès : Sur le plateau, la statue de Notre-Dame des Naufragés, œuvre du sculpteur Cyprian Godebski, regarde la mer, à côté du sémaphore. Godebski en a fait don."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 131"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 131 — grille 6/10"
  },
  {
    "id": "cap-pont-croix-hotel-peintres",
    "place": "pont-croix",
    "info": "cap-i3018",
    "type": "anecdote",
    "title": "Un hôtel pour les peintres",
    "item": {
      "title": "Un hôtel pour les peintres",
      "text": "En 1891, François et Jeanne Gloaguen agrandissent l'hôtel des Voyageurs. Ils y aménagent trois ateliers de peintre et un billard. Des voitures emmènent les clients à la pointe du Raz. En 1897, le Portugais Da Silva peint sur un mur de la salle à manger quatre jeunes artistes barbus.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 132"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 132 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pont-croix-peintres-bicyclette",
    "place": "pont-croix",
    "info": "cap-i3020",
    "type": "anecdote",
    "title": "Les peintres à bicyclette",
    "item": {
      "title": "Les peintres à bicyclette",
      "text": "En 1896, le ferblantier Félix Albaret organise une sortie à bicyclette pour les peintres de Pont-Croix. Le groupe part à 6 heures et déjeune à Loctudy, à l'hôtel des Bains. Il rentre à 2 h 30 du matin, à la lueur de lanternes vénitiennes.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 133"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 133 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-pont-croix-matisse-chez-patissiere",
    "place": "pont-croix",
    "info": "cap-i3024",
    "type": "anecdote",
    "title": "Matisse chez la pâtissière",
    "item": {
      "title": "Matisse chez la pâtissière",
      "text": "À l'été 1895, le jeune Henri Matisse quitte Belle-Île, découragé. Il s'installe à Pont-Croix avec sa compagne Camille. Il loge chez les Le Bars, pâtissiers rue d'Audierne, à l'angle actuel des rues Pasteur et des Marronniers. La pension lui coûte 60 francs par mois, moins de la moitié du prix de Belle-Île.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 134"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 134 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pont-croix-desserte-nee-pont-croix",
    "place": "pont-croix",
    "info": "cap-i3025",
    "type": "anecdote",
    "title": "La Desserte est née à Pont-Croix",
    "item": {
      "title": "La Desserte est née à Pont-Croix",
      "text": "En 1895, Matisse peint une vue de Pont-Croix depuis les berges du Goyen. À l'hôtel Gloaguen, il fait l'étude d'une table servie, avec une femme en coiffe du Cap. Cette étude est le point de départ de son tableau « La Desserte ».",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 134"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 134 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-millier-matisse-beuzec",
    "place": "pointe-du-millier",
    "info": "cap-i3026",
    "type": "anecdote",
    "title": "Matisse à Beuzec",
    "item": {
      "title": "Matisse à Beuzec",
      "text": "En 1895, Henri Matisse loge à Beuzec chez les Pérennès, qui tiennent à la fois une auberge, une épicerie et une cordonnerie. Il y peint « Village de Bretagne, la gardeuse de porc », conservé au musée Matisse de Nice.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 134"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 134 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-millier-chevalet-matisse-falaise",
    "place": "pointe-du-millier",
    "info": "cap-i3027",
    "type": "anecdote",
    "title": "Le chevalet de Matisse sur la falaise",
    "item": {
      "title": "Le chevalet de Matisse sur la falaise",
      "text": "En 1895, deux fillettes de Beuzec, Marie, 12 ans, et Azénor, 9 ans, guident Matisse jusqu'à la falaise, près de la pointe du Millier. Selon le mari de Marie, Azénor portait la boîte de peinture et le peintre la faisait chanter. Bien plus tard, elle l'aurait revu à Nice, mais il ne l'aurait pas reconnue.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 134"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 134 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pont-croix-modele-monument-morts",
    "place": "pont-croix",
    "info": "cap-i3039",
    "type": "note",
    "title": "À vérifier : le modèle du monument aux morts",
    "item": {
      "title": "À vérifier : le modèle du monument aux morts",
      "text": "La fiche identifie le modèle comme Marianne Olivier, dite Marianne-an-Tocar, modiste qui a perdu son mari et deux enfants. Duigou et Le Boulanger (2005) parlent d'une femme qui a perdu trois fils, surnommée « Tante Marianne fri butun » (fri : nez, butun : tabac). Même personne sous deux surnoms, ou deux récits différents ? À vérifier auprès de la mairie ou des archives."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 137"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 137 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-point-culminant-largeur",
    "place": "ile-de-sein",
    "info": "cap-i3041",
    "type": "note",
    "title": "À vérifier : point culminant et largeur",
    "item": {
      "title": "À vérifier : point culminant et largeur",
      "text": "La fiche donne un point culminant de 15 m au rocher du Kador et une largeur minimale de 30 m. Duigou et Le Boulanger (2005) donnent 6,50 m et 50 m. Le chiffre de 15 m vise peut-être le sommet du rocher et non le sol de l'île. À vérifier (IGN, mairie). Point culminant tranché : 15 m (relevé Litto3D) ; les 6,50 m du livre visent sans doute le bourg. Reste la largeur minimale : 30 m ou 50 m."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 138"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 138 — grille 5/10"
  },
  {
    "id": "cap-ile-de-sein-mer-droite-mer-gauche",
    "place": "ile-de-sein",
    "info": "cap-i3045",
    "type": "anecdote",
    "title": "La mer de droite et la mer de gauche",
    "item": {
      "title": "La mer de droite et la mer de gauche",
      "text": "Les Sénans parlent de deux mers. Face au continent, la mer du sud est « mor diou », la mer de droite. La mer du nord est « mor kleï », la mer de gauche.",
      "note": 7,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 140"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 140 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-noms-rochers",
    "place": "ile-de-sein",
    "info": "cap-i3047",
    "type": "anecdote",
    "title": "Les noms des rochers",
    "item": {
      "title": "Les noms des rochers",
      "text": "Autour de l'île, chaque rocher a son nom breton. Kestell veut dire « les châteaux », Guiveur « le grand chien », Meneï « la roche aux nids ». Miniounok, « la pierre écumante », est aussi appelé le Sphinx. Le monument de 1960 se dresse au Meneï.",
      "note": 6,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 140"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 140 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-pas-emporter-ile",
    "place": "ile-de-sein",
    "info": "cap-i3049",
    "type": "anecdote",
    "title": "Ne pas emporter l'île",
    "item": {
      "title": "Ne pas emporter l'île",
      "text": "Les visiteurs repartaient souvent avec des galets. Des tonnes ont ainsi quitté l'île, pour être souvent jetées sur le continent. Les Sénans affichent donc ce message : « Si vous repartez avec des galets, c'est notre île que vous emportez ! »",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 141"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 141 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-plus-besoin-vent-que",
    "place": "ile-de-sein",
    "info": "cap-i3051",
    "type": "anecdote",
    "title": "Plus besoin de vent que d'abri",
    "item": {
      "title": "Plus besoin de vent que d'abri",
      "text": "Au début du XXe siècle, on propose aux Sénans de planter des pins maritimes pour protéger l'île. Ils refusent : ils ont « plus besoin de vent que d'abri ».",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 141"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 141 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-digue-porkaik-1989",
    "place": "ile-de-sein",
    "info": "cap-i3057",
    "type": "anecdote",
    "title": "La digue de Porkaïk, 1989",
    "item": {
      "title": "La digue de Porkaïk, 1989",
      "text": "Le 18 décembre 1989, la mer emporte la digue de Porkaïk. L'eau envahit une vingtaine de maisons. L'île, à 1,50 m d'altitude en moyenne, reste à la merci des grandes marées de tempête.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 143"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 143 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-date-cholera-nom-coiffe",
    "place": "ile-de-sein",
    "info": "cap-i3060",
    "type": "note",
    "title": "À vérifier : la date du choléra et le nom de la coiffe",
    "item": {
      "title": "À vérifier : la date du choléra et le nom de la coiffe",
      "text": "La fiche place l'épidémie qui fait adopter la coiffe noire « vers 1880 » et nomme la coiffe « chupelienn ». Duigou et Le Boulanger (2005) datent l'épidémie de décembre 1885 à janvier 1886 (78 malades, 24 morts) et nomment la coiffe « jibilinnen ». Ils signalent aussi une épidémie en 1849. Graphie et date à vérifier. Date tranchée (1885-1886). Reste le nom de la coiffe : « chupelienn » (Boulain, 1893) ou « jibilinnen » (livre 2005)."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 144"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 144 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-vache-pauline-figurante",
    "place": "ile-de-sein",
    "info": "cap-i3061",
    "type": "anecdote",
    "title": "La vache à Pauline, figurante",
    "item": {
      "title": "La vache à Pauline, figurante",
      "text": "Les Sénans élevaient quelques vaches pour le lait. L'une d'elles, « la vache à Pauline », a fait de la figuration dans le film « Dieu a besoin des hommes », tourné sur l'île. La dernière vache de l'île disparaît en 1952.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 143"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 143 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-noms-quais",
    "place": "ile-de-sein",
    "info": "cap-i3062",
    "type": "anecdote",
    "title": "Les noms des quais",
    "item": {
      "title": "Les noms des quais",
      "text": "Le quai Nord a longtemps été le « quai des Paimpolais » : les pêcheurs de Loguivy-de-la-Mer s'y installaient l'été. Le quai Sud, le « quai des Îliens », devient après la guerre le « quai des Français Libres », en souvenir de juin 1940.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 144"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 144 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-senans-port-bessin",
    "place": "ile-de-sein",
    "info": "cap-i3065",
    "type": "anecdote",
    "title": "Les Sénans de Port-en-Bessin",
    "item": {
      "title": "Les Sénans de Port-en-Bessin",
      "text": "Dans les années 1950, les Sénans vont pêcher la coquille Saint-Jacques en rade de Brest. L'hiver 1962-1963, la rade gèle : ils partent vers la baie de Saint-Brieuc. En 1972, une quarantaine d'entre eux s'installent à Port-en-Bessin, en Normandie.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 144"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 144 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-ile-de-sein-fanch-senan-devenu-pretre",
    "place": "ile-de-sein",
    "info": "cap-i3067",
    "type": "anecdote",
    "title": "Fañch ar Su, le Sénan devenu prêtre",
    "item": {
      "title": "Fañch ar Su, le Sénan devenu prêtre",
      "text": "En 1613, le missionnaire Michel Le Nobletz confie la vie religieuse de l'île à François Guilcher. On l'appelle « Fañch ar Su », François du Sud, car il est né près du quai Sud. Devenu veuf, il part à Landévennec pour devenir prêtre. Les Îliens paient sa pension.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 145"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 145 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-dates-inscription-eglise",
    "place": "ile-de-sein",
    "info": "cap-i3069",
    "type": "note",
    "title": "À vérifier : dates et inscription de l'église",
    "item": {
      "title": "À vérifier : dates et inscription de l'église",
      "text": "La fiche date l'église de 1898 à 1901 et cite une inscription en breton. Duigou et Le Boulanger (2005) donnent 1901-1902 et citent une plaque latine : « Stat virtute Dei et sudore plebis ». Les deux inscriptions existent peut-être. À vérifier sur place et auprès de la paroisse. Dates tranchées (bâtie de 1898 à 1901, consacrée en 1902). Reste l'inscription : l'ancienne fiche citait une inscription en breton disant que « les hommes ont extrait la pierre de la grève et les femmes l'ont transportée sur leur tête jusqu'ici » ; aucune source ne la cite, la fiche donne maintenant la devise latine. Cette inscription bretonne existe-t-elle ? Question à la mairie de Sein."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 145"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 145 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-joie-defunts",
    "place": "ile-de-sein",
    "info": "cap-i3070",
    "type": "anecdote",
    "title": "Joie aux défunts",
    "item": {
      "title": "Joie aux défunts",
      "text": "Selon Charles Le Goffic, les Sénans se saluaient autrefois par « Joa d'an anaon ! », joie aux défunts. On répondait : « Amen ! Ha war eneou ho re ! », Amen, et aux âmes des vôtres. Le souvenir des morts était présent jusque dans le bonjour.",
      "note": 7,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 146"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 146 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-noce-cimetiere",
    "place": "ile-de-sein",
    "info": "cap-i3071",
    "type": "anecdote",
    "title": "La noce au cimetière",
    "item": {
      "title": "La noce au cimetière",
      "text": "À Sein, après le mariage, toute la noce se rend au cimetière. Chacun va « faire ses tombes » et prier sur celles de ses proches avant la fête.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 146"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 146 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-fausse-veuve-renouf",
    "place": "ile-de-sein",
    "info": "cap-i3073",
    "type": "anecdote",
    "title": "La fausse veuve de Renouf",
    "item": {
      "title": "La fausse veuve de Renouf",
      "text": "En 1880, « La Veuve de l'île de Sein » d'Émile Renouf émeut le public du Salon. La scène est pourtant composée. Le cimetière est imaginaire et le modèle, Anna-Brigitte Thymeur, surnommée « Chitic », n'a jamais été mariée. Selon Le Goffic, on la montrait pourtant aux touristes comme la veuve du tableau.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 147"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 147 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-ile-de-sein-parker-1726",
    "place": "ile-de-sein",
    "info": "cap-i3075",
    "type": "anecdote",
    "title": "Le Parker, 1726",
    "item": {
      "title": "Le Parker, 1726",
      "text": "Le 28 janvier 1726, le navire anglais Parker se perd devant l'île. Un pêcheur qui veut secourir l'équipage en est empêché. La cargaison de blé et de farine est ensuite pillée. C'est le seul cas de pillage de l'île jugé par l'Amirauté.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 148"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 148 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-ile-de-sein-helene-naufrage-cinema",
    "place": "ile-de-sein",
    "info": "cap-i3078",
    "type": "anecdote",
    "title": "L'Hélène, naufrage de cinéma",
    "item": {
      "title": "L'Hélène, naufrage de cinéma",
      "text": "En décembre 1929, le vapeur danois Hélène s'échoue sur la grève de Biliog Vraz. Le remorqueur Iroise du commandant Malbert tente en vain de le sauver. 15 des 19 marins survivent. Roger Vercel en tire le roman « Remorques », adapté au cinéma par Jean Grémillon avec Jean Gabin et Michèle Morgan.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 148"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 148 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-phare-vieille-aclene-helene",
    "place": "phare-vieille",
    "info": "cap-i3079",
    "type": "note",
    "title": "À vérifier : l'Aclene ou l'Hélène ?",
    "item": {
      "title": "À vérifier : l'Aclene ou l'Hélène ?",
      "text": "La fiche parle du cargo danois Aclene, perdu près du Loch en décembre 1929. Duigou et Le Boulanger (2005) parlent du vapeur danois Hélène, échoué à Sein sur la grève de Biliog Vraz le même mois. Même navire mal orthographié, ou deux naufrages de la même tempête ? À vérifier dans la presse de décembre 1929."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 148"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 148 — grille 5/10"
  },
  {
    "id": "cap-ile-de-sein-navire-cote-eglise",
    "place": "ile-de-sein",
    "info": "cap-i3080",
    "type": "anecdote",
    "title": "Un navire à la côte pour l'église",
    "item": {
      "title": "Un navire à la côte pour l'église",
      "text": "Vers 1900, le docteur Chabannes remarque dans les maisons des bouteilles étiquetées au nom d'un naufrage et à sa date : Gironde, Guyenne, Mercedes… Un habitant lui confie : « Ah ! Monsieur, il nous faudrait un navire à la côte pour nous aider à reconstruire notre église ! »",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 149"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 149 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-galet-proprietaire",
    "place": "ile-de-sein",
    "info": "cap-i3081",
    "type": "anecdote",
    "title": "Le galet du propriétaire",
    "item": {
      "title": "Le galet du propriétaire",
      "text": "Le bois rejeté par la mer est précieux sur une île sans arbres. Celui qui trouve une pièce d'épave pose un galet dessus : le bois est à lui, et personne n'y touche.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 149"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 149 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-noce-war-song-1918",
    "place": "ile-de-sein",
    "info": "cap-i3082",
    "type": "anecdote",
    "title": "La noce du War Song, 1918",
    "item": {
      "title": "La noce du War Song, 1918",
      "text": "Le 15 janvier 1918, le vapeur britannique War Song est torpillé au large de Sein. Son canot chavire dans les brisants. Ce jour-là, on célèbre une noce. Les invités, dont des soldats en permission, quittent la table, hissent une barque par-dessus la digue et partent à la rame. Une partie de l'équipage est sauvée. Un tableau de la salle du conseil municipal rappelle ce sauvetage.",
      "note": 8,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 149"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 149 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-phare-tevennec-reformulation-proposee-seduisant-1796",
    "place": "phare-tevennec",
    "info": "cap-i3085",
    "type": "note",
    "title": "Reformulation proposée : Le Séduisant, 1796",
    "item": {
      "title": "Reformulation proposée : Le Séduisant, 1796",
      "text": "Avant : Plusieurs centaines d'hommes y meurent.\nAprès : Plusieurs centaines d'hommes y meurent. Les pêcheurs de Sein en ramènent pourtant environ 700, sur quelque 1 300 marins et soldats à bord. L'île, qui compte 350 habitants, partage ses réserves avec eux pendant plusieurs jours."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 150"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 150 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-trois-abris-canot",
    "place": "ile-de-sein",
    "info": "cap-i3086",
    "type": "anecdote",
    "title": "Trois abris pour un canot",
    "item": {
      "title": "Trois abris pour un canot",
      "text": "Le premier canot de sauvetage de l'île, le Sainte-Marie, arrive en 1866. Son abri de Pordever est à sec à marée basse. Celui de Porkaïk, en 1878, oblige à haler le canot sur 500 m. Il faut attendre 1904 pour l'abri de Men-Brial, aujourd'hui musée du Sauvetage.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 150"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 150 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-phare-vieille-duperre-plate-1978",
    "place": "phare-vieille",
    "info": "cap-i3087",
    "type": "anecdote",
    "title": "Le Duperré sur la Plate, 1978",
    "item": {
      "title": "Le Duperré sur la Plate, 1978",
      "text": "Dans la nuit du 12 au 13 janvier 1978, le Duperré s'échoue sur la Plate, à deux pas du phare de la Vieille. Le canot de sauvetage de Sein, mené par Édouard Guilcher, ramène 217 hommes. Le canot en sort très abîmé. Son équipage est reçu à l'Élysée le 14 juillet suivant.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 151"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 151 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-217-hommes-duperre",
    "place": "ile-de-sein",
    "info": "cap-i3088",
    "type": "anecdote",
    "title": "217 hommes du Duperré",
    "item": {
      "title": "217 hommes du Duperré",
      "text": "En janvier 1978, le Duperré s'échoue près de la Vieille. Le canot de Sein, avec le patron Édouard Guilcher et le mécanicien Denis Porsmoguer, ramène 217 hommes. Guilcher reçoit la Légion d'honneur, et l'équipage est reçu à l'Élysée le 14 juillet.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 151"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 151 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-poste-hotel-ocean",
    "place": "ile-de-sein",
    "info": "cap-i3090",
    "type": "anecdote",
    "title": "Le poste de l'hôtel de l'Océan",
    "item": {
      "title": "Le poste de l'hôtel de l'Océan",
      "text": "Le 22 juin 1940, l'appel du général de Gaulle est rediffusé. Les Sénans l'écoutent sur un poste à batteries posé à la fenêtre de l'hôtel de l'Océan, quai Sud. Ce poste a ensuite été donné à l'Ordre de la Libération.",
      "note": 6,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 152"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 152 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-combien-engages-morts",
    "place": "ile-de-sein",
    "info": "cap-i3092",
    "type": "note",
    "title": "Tranché : combien d'engagés et de morts ?",
    "item": {
      "title": "Tranché : combien d'engagés et de morts ?",
      "text": "La fiche compte 133 Îliens partis en Angleterre et 18 morts au combat. Duigou et Le Boulanger (2005) donnent 141 Sénans engagés et 32 morts. Les chiffres dépendent peut-être de qui l'on compte (départs de 1940, engagés plus tardifs, marins morts en mer). À vérifier auprès de la mairie ou de l'Ordre de la Libération. Tranché : On garde 133 et 18 : 128 partis en juin 1940, 133 en comptant ceux de 1943 ; 18 à 22 morts selon les sources. Les 141 / 32 du livre ne sont pas recoupés."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 153"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 153 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-fest-vag-fete-bateau",
    "place": "ile-de-sein",
    "info": "cap-i3098",
    "type": "anecdote",
    "title": "Fest ar vag, la fête du bateau",
    "item": {
      "title": "Fest ar vag, la fête du bateau",
      "text": "Le jeudi avant le dimanche gras, chaque équipage fête le « Fest ar vag », la fête du bateau. Un bateau taillé dans une croûte de pain pend au plafond. On le décroche et on partage le pain. Un nouveau bateau est taillé, hissé et descendu trois fois au chant du Veni Creator. Si la mer a pris un marin dans l'année, on chante le De profundis.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 156"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 156 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-118-bateaux-deux",
    "place": "ile-de-sein",
    "info": "cap-i3099",
    "type": "anecdote",
    "title": "De 118 bateaux à deux",
    "item": {
      "title": "De 118 bateaux à deux",
      "text": "En 1930, 118 bateaux de pêche sont armés à Sein. En 2005, il n'en reste que deux, l'Ondine et le Patience. Les anciens craignent alors que le projet de parc marin limite encore la pêche.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 156"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 156 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-phare-sein-reformulation-proposee-homards-pied",
    "place": "phare-sein",
    "info": "cap-i3102",
    "type": "note",
    "title": "Reformulation proposée : Des homards au pied du phare",
    "item": {
      "title": "Reformulation proposée : Des homards au pied du phare",
      "text": "Avant : Elle fonctionne de 1978 à 1986, sans atteindre ses objectifs : l'eau est trop froide.\nAprès : Elle fonctionne de 1978 à 1986, sans atteindre ses objectifs : l'eau est trop froide. Le site sert ensuite à l'affinage des huîtres, une activité à l'arrêt depuis 1999."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 160"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 160 — grille 5/10"
  },
  {
    "id": "cap-phare-sein-ile-vue-phare",
    "place": "phare-sein",
    "info": "cap-i3103",
    "type": "anecdote",
    "title": "L'île vue du phare",
    "item": {
      "title": "L'île vue du phare",
      "text": "Les photos prises du haut du phare dans les années 1930 montrent une île cultivée jusqu'au moindre recoin. Le travail de la terre revenait aux femmes : selon le docteur Chabannes, en 1900, un homme se serait cru « déshonoré s'il prenait la bêche ».",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 160"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 160 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-auberges",
    "place": "ile-de-sein",
    "info": "cap-i3106",
    "type": "note",
    "title": "Tranché : 21 ou 24 auberges ?",
    "item": {
      "title": "Tranché : 21 ou 24 auberges ?",
      "text": "La fiche cite Lucien Boulain (1893) : 21 auberges pour 805 habitants. Duigou et Le Boulanger (2005) citent le même auteur avec 24 auberges. Ils ajoutent « 27 débits et pas un hôtel » selon Le Goffic, et 23 débits en 1954 pour 1 131 habitants. Relire le texte de Boulain. Tranché : 21 auberges : vérifié sur la page originale de Boulain (1893) ; le livre de 2005 le cite mal."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 160"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 160 — grille 4/10"
  },
  {
    "id": "cap-phare-sein-voiture-gardiens",
    "place": "phare-sein",
    "info": "cap-i3108",
    "type": "anecdote",
    "title": "La voiture des gardiens",
    "item": {
      "title": "La voiture des gardiens",
      "text": "Sein n'interdit pas les voitures, mais elles sont rares. Autrefois, les gardiens du phare en avaient une pour conduire les enfants à l'école les jours de tempête. Aujourd'hui, un camion-citerne livre le fioul des groupes électrogènes qui, au phare, produisent le courant de l'île.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 161"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 161 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-six-collegiens-trois-professeurs",
    "place": "ile-de-sein",
    "info": "cap-i3109",
    "type": "anecdote",
    "title": "Six collégiens, trois professeurs",
    "item": {
      "title": "Six collégiens, trois professeurs",
      "text": "En 2004-2005, l'antenne du collège des Îles du Ponant à Sein compte 6 élèves répartis sur quatre niveaux, pour 3 professeurs. Le livre de Duigou et Le Boulanger la présente comme « le plus petit collège de France ».",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 163"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 163 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-phare-tevennec-cinq-ans-terrasse-quatre",
    "place": "phare-tevennec",
    "info": "cap-i4037",
    "type": "anecdote",
    "title": "Cinq ans sur une terrasse de quatre mètres",
    "item": {
      "title": "Cinq ans sur une terrasse de quatre mètres",
      "text": "En décembre 1900, Marie Le Gloanec, de Penmarc'h, rejoint à Tévennec son mari, le gardien Louis Quéméré, avec leur fils de neuf mois. Trois autres enfants naissent ensuite : après chaque accouchement, à Penmarc'h ou à Sein, elle revient sur le rocher. La famille vit cinq ans entre le bas du phare et une terrasse de quatre mètres sur deux. Pendant l'hiver 1903, elle n'est ravitaillée que deux fois en soixante jours, et l'eau de mer rend saumâtre l'eau de la citerne. Louis obtient ensuite un poste moins exposé, à l'île aux Moutons.",
      "note": 9,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170 — grille 9/10",
    "score": 9
  },
  {
    "id": "cap-phare-ar-men-digues-contre-bras",
    "place": "phare-ar-men",
    "info": "cap-i4029",
    "type": "anecdote",
    "title": "Des digues contre des bras",
    "item": {
      "title": "Des digues contre des bras",
      "text": "Pour recruter, l'ingénieur forme à Sein une commission avec le syndic, cinq pilotes et un vieux pêcheur qui avait aidé Beautemps-Beaupré. Les Sénans refusent d'abord : pour eux, seule la pêche est digne d'un marin, et ils proposent seulement de conduire les ouvriers du continent sur les rochers. Ils changent d'avis après le premier débarquement de 1867, quand l'État promet de réparer les digues de l'île, ébranlées par les raz-de-marée de 1865 et 1866. Beaucoup d'Îliens font alors équipe avec des maçons du Cap-Sizun.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 169-170"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 169-170 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-phare-ar-men-nouveau-cimetiere",
    "place": "phare-ar-men",
    "info": "cap-i4027",
    "type": "anecdote",
    "title": "« Le nouveau cimetière »",
    "item": {
      "title": "« Le nouveau cimetière »",
      "text": "Sur huit milles à l'ouest de Sein, la chaussée est une herse de roches dont certaines ne se découvrent qu'aux grandes marées. Les Sénans l'appellent Ar vered nevez, « le nouveau cimetière ». En 1817, l'hydrographe Beautemps-Beaupré écrit sur sa carte que tout navire qui la traverse sans un bon pilote de l'île ne doit son salut qu'à un heureux hasard.",
      "note": 8,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 169"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 169 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-ile-de-sein-reformulation-proposee-tournage-mer",
    "place": "ile-de-sein",
    "info": "cap-i4012",
    "type": "note",
    "title": "Reformulation proposée : Le tournage de La Mer et les jours",
    "item": {
      "title": "Reformulation proposée : Le tournage de La Mer et les jours",
      "text": "Avant : Ils participèrent à un sauvetage en mer et à la relève des gardiens de phare par gros temps. Un naufrage réel a été filmé pendant le tournage. Puis vint le drame : pris par le mal de mer, Alain Kaminker refusa de rentrer, s'entêta, et fut emporté par une lame de fond.\nAprès : Ils participèrent à un sauvetage en mer et à la relève des gardiens de phare par gros temps. Un naufrage réel a été filmé pendant le tournage : celui de l'Anne-Gaston, chalutier de Concarneau perdu le 15 novembre 1958. Puis vint le drame : pris par le mal de mer, Alain Kaminker refusa de rentrer, s'entêta, et fut emporté par une lame de fond. C'était le 11 décembre 1958, à bord du canot de sauvetage Vice-Amiral Touchard. Son corps, retrouvé le lendemain sur une grève, repose dans le cimetière de l'île."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 164-165"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 164-165 — grille 8/10"
  },
  {
    "id": "cap-pointe-du-raz-pors-loubous-porte-france",
    "place": "pointe-du-raz",
    "info": "cap-i4059",
    "type": "anecdote",
    "title": "Pors Loubous, porte de la France libre",
    "item": {
      "title": "Pors Loubous, porte de la France libre",
      "text": "Une des premières missions de la France libre passe par Plogoff. Le 5 septembre 1940, Jan Doornik débarque à Pors Loubous, suivi le 22 décembre du capitaine de corvette Honoré d'Estienne d'Orves, venu monter un réseau de renseignement. Trahis par leur radio, ils sont fusillés au Mont-Valérien le 29 août 1941 avec Maurice Barlier. Une famille de Penneac'h, en Plogoff, les avait aidés.",
      "note": 8,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 178-179"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 178-179 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-phare-ar-men-allume-aout-1881",
    "place": "phare-ar-men",
    "info": "cap-i4031",
    "type": "note",
    "title": "Tranché : allumé le 8 ou le 30 août 1881 ?",
    "item": {
      "title": "Tranché : allumé le 8 ou le 30 août 1881 ?",
      "text": "La fiche donne une mise en service le 30 août 1881. Le livre Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein (Palantines, 2005) écrit que le phare est allumé le 8 août 1881. Vérifier dans les archives du service des Phares et balises. Tranché : 30 août 1881 : carnet de Lacroix et Boulain (1893) concordent ; le 8 août du livre est une erreur."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170 — grille 7/10"
  },
  {
    "id": "cap-phare-ar-men-premier-debarquement-avril-mai",
    "place": "phare-ar-men",
    "info": "cap-i4030",
    "type": "note",
    "title": "Tranché : premier débarquement le 16 avril ou le 16 mai 1867 ?",
    "item": {
      "title": "Tranché : premier débarquement le 16 avril ou le 16 mai 1867 ?",
      "text": "La frise de la fiche place le débarquement de 15 minutes sur la roche le 16 mai 1867. Le livre Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein (Palantines, 2005) le date du 16 avril 1867. Tranché : 16 mai 1867 : confirmé par le carnet de l'ingénieur Lacroix ; le 16 avril du livre est une erreur."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170 — grille 7/10"
  },
  {
    "id": "cap-phare-ar-men-reformulation-proposee-ecrivain-gardien",
    "place": "phare-ar-men",
    "info": "cap-i4007",
    "type": "note",
    "title": "Reformulation proposée : Un écrivain gardien",
    "item": {
      "title": "Reformulation proposée : Un écrivain gardien",
      "text": "Avant : L'écrivain Jean-Pierre Abraham a été gardien d'Ar-Men de 1959 à 1963. Il en a tiré Armen, journal de bord poétique d'un hiver sur le phare.\nAprès : L'écrivain Jean-Pierre Abraham a été gardien d'Ar-Men de 1959 à 1963. Il en a tiré Armen, journal de bord poétique d'un hiver sur le phare. Il avait publié son premier livre, Le Vent, à 20 ans, et découvert Ar-Men pendant son service dans la Marine, avant de passer l'école des gardiens. Entre deux relèves, il logeait au Grand Monarque, la cité des gardiens de l'île de Sein."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 164"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 164 — grille 7/10"
  },
  {
    "id": "cap-phare-tevennec-kerz-kuit",
    "place": "phare-tevennec",
    "info": "cap-i4035",
    "type": "anecdote",
    "title": "« Kerz kuit ! »",
    "item": {
      "title": "« Kerz kuit ! »",
      "text": "Selon le récit transmis, les gardiens de Tévennec entendaient des voix leur crier « Kerz kuit ! Kerz kuit ! » (« Va-t'en ! Va-t'en ! »). L'exorcisme n'y changea rien. Pour l'auteur du livre, ces voix étaient sans doute celles de la mer qui s'engouffre dans une grotte sous le phare.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-phare-vieille-petite-vieille-decapitee",
    "place": "phare-vieille",
    "info": "cap-i4041",
    "type": "anecdote",
    "title": "La Petite Vieille décapitée",
    "item": {
      "title": "La Petite Vieille décapitée",
      "text": "En 1887, on commence la tourelle de la Plate, surnommée « la Petite Vieille », au pied du phare. En 1896, presque achevée, elle est décapitée à deux mètres de sa base par un vapeur. Reconstruite de 1897 à 1905, elle aura demandé en tout plus de vingt ans de chantier. On la voit toujours depuis la pointe du Raz.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 171"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 171 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-meme-million",
    "place": "ile-de-sein",
    "info": "cap-i4010",
    "type": "anecdote",
    "title": "« Même pour un million ! »",
    "item": {
      "title": "« Même pour un million ! »",
      "text": "Pendant l'hiver 1929-1930, Jean Epstein est le premier cinéaste à tourner à Sein, pour son film Mor Vran. Au début, aucun Îlien ne veut faire de figuration, « même pour un million ! ». La confiance vient peu à peu, et de nombreuses scènes de la vie de l'île sont tournées avec les habitants.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 164"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 164 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-ile-de-sein-modeles-veuve-ile-sein",
    "place": "ile-de-sein",
    "info": "cap-i4015",
    "type": "anecdote",
    "title": "Les modèles de La Veuve de l'île de Sein",
    "item": {
      "title": "Les modèles de La Veuve de l'île de Sein",
      "text": "Deux Sénans ont posé pour Émile Renouf : une jeune femme, Anna-Brigitte Thymeur, dite « Chitic », et un enfant, Nicolas Guilcher. Le tableau reçoit une médaille au Salon de Paris de 1880 et le musée des Beaux-Arts de Quimper l'achète aussitôt.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 165"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 165 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-feu-rentrer-sein",
    "place": "pointe-du-raz",
    "info": "cap-i4024",
    "type": "anecdote",
    "title": "Un feu pour rentrer à Sein",
    "item": {
      "title": "Un feu pour rentrer à Sein",
      "text": "Les Îliens qui revenaient de campagne en mer allumaient un feu à la pointe du Raz. Chaque famille avait sa roche bien à elle. Dès que le signal était reconnu depuis Sein, une barque partait les chercher.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 168"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 168 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-pointe-du-raz-pas-trop-negative",
    "place": "pointe-du-raz",
    "info": "cap-i4103",
    "type": "anecdote",
    "title": "« Pas trop négative »",
    "item": {
      "title": "« Pas trop négative »",
      "text": "Pour présenter la centrale prévue à Feunteun Aod, EDF publie une plaquette intitulée « Centrale de Plogoff, insertion dans le site ». Son architecte, P. Andreu, y conclut qu'une centrale nucléaire dans un lieu aussi chargé de valeur symbolique « n'est pas, au plan architectural, trop négative ». Le photomontage montre quatre réacteurs alignés au bord de la falaise.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 203"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 203 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-aventurier-pionnier-mauritanie",
    "place": "audierne",
    "info": "cap-i4066",
    "type": "anecdote",
    "title": "L'Aventurier, pionnier de la Mauritanie",
    "item": {
      "title": "L'Aventurier, pionnier de la Mauritanie",
      "text": "En 1906, l'Audiernais Lojou part avec son bateau l'Aventurier et découvre les fonds à langoustes de Mauritanie. Ses compatriotes ne le suivent pas : ce sont les Douarnenistes qui exploitent ce « nouvel Eldorado » de la langouste rose.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 180"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 180 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-phare-sein-reformulation-proposee-courant-ile",
    "place": "phare-sein",
    "info": "cap-i4003",
    "type": "note",
    "title": "Reformulation proposée : Le courant de l'île",
    "item": {
      "title": "Reformulation proposée : Le courant de l'île",
      "text": "Avant : Dans le même enclos se trouve la centrale électrique qui fournit le courant à toute l'île : c'est elle qui a permis de garder le phare habité. Le 31 décembre 2015, l'État l'inscrit monument historique, avec la tour en totalité, les façades et toitures des bâtiments annexes et le sol du phare.\nAprès : Dans le même enclos se trouve la centrale électrique qui fournit le courant à toute l'île : c'est elle qui a permis de garder le phare habité. Ses groupes électrogènes tournent au fioul apporté par bateau, car les courants du raz ont fait échouer tous les câbles posés jadis pour le télégraphe. Le 31 décembre 2015, l'État l'inscrit monument historique, avec la tour en totalité, les façades et toitures des bâtiments annexes et le sol du phare."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 162"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 162 — grille 6/10"
  },
  {
    "id": "cap-ile-de-sein-faux-phare-elisa",
    "place": "ile-de-sein",
    "info": "cap-i4013",
    "type": "anecdote",
    "title": "Un faux phare pour Elisa",
    "item": {
      "title": "Un faux phare pour Elisa",
      "text": "En 1994, Jean Becker tourne à Sein Elisa, avec Gérard Depardieu et Vanessa Paradis, et de nombreux Sénans font de la figuration. Pour la scène finale, la corne de brume du Guéveur est déguisée en phare.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 165"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 165 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-ile-de-sein-fumee-jean-vieux",
    "place": "ile-de-sein",
    "info": "cap-i4023",
    "type": "legend",
    "title": "La fumée de Jean le Vieux",
    "item": {
      "title": "La fumée de Jean le Vieux",
      "paragraphs": ["Sur le plateau du Toull tan (« le trou du feu »), à Lescoff, brûlait jadis un feu qu'on appelait « le bouquet de Jean le Vieux ». Les Sénans lisaient le temps dans sa fumée : vers la baie d'Audierne, vent d'amont ; vers la baie de Douarnenez, vent bas ; toute droite, tempête d'ouest et navires à la côte."],
      "truth": "Tradition rapportée par Noël Le Hénaff dans le livre de 2005, sans autre source. La coutume de brûler de la paille au Toull tan se serait perdue à la fin du XVIIIe siècle."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 168"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 168 — grille 6/10"
  },
  {
    "id": "cap-audierne-deux-bateaux-coules-1917",
    "place": "audierne",
    "info": "cap-i4044",
    "type": "anecdote",
    "title": "Deux bateaux coulés en 1917",
    "item": {
      "title": "Deux bateaux coulés en 1917",
      "text": "Le 1er avril 1917, un sous-marin allemand coule deux bateaux d'Audierne, la Jolie Brise et la Providence de Dieu. Le naufrage fait 19 morts et laisse 43 orphelins.",
      "note": 6,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 174"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 174 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-audierne-bal-hotel-dunes",
    "place": "audierne",
    "info": "cap-i4061",
    "type": "anecdote",
    "title": "Le bal de l'hôtel des Dunes",
    "item": {
      "title": "Le bal de l'hôtel des Dunes",
      "text": "Sous l'Occupation, une patrouille allemande tire à travers les fenêtres de l'hôtel des Dunes, où des jeunes dansent. Un jeune est tué. D'autres sont arrêtés et déportés, et ne reviendront pas.",
      "note": 6,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 179"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 179 — grille 6/10",
    "score": 6
  },
  {
    "id": "cap-phare-tevennec-reformulation-proposee-debut-chantier",
    "place": "phare-tevennec",
    "info": "cap-i4033",
    "type": "note",
    "title": "Reformulation proposée : Début du chantier",
    "item": {
      "title": "Reformulation proposée : Début du chantier",
      "text": "Avant : La Commission des phares le réclamait dès 1860 ; le chantier, commencé en 1869, a duré cinq ans. Aujourd'hui, sa terrasse offre une vue à 360 degrés sur le raz de Sein et la mer d'Iroise.\nAprès : La Commission des phares le réclamait dès 1860. Le chantier, commencé le 12 mars 1869, a duré cinq ans. Aujourd'hui, sa terrasse offre une vue à 360 degrés sur le raz de Sein et la mer d'Iroise."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170 — grille 5/10"
  },
  {
    "id": "cap-phare-vieille-reformulation-proposee-ateliers-elite",
    "place": "phare-vieille",
    "info": "cap-i4038",
    "type": "note",
    "title": "Reformulation proposée : Les « ateliers d'élite »",
    "item": {
      "title": "Reformulation proposée : Les « ateliers d'élite »",
      "text": "Avant : Relancé en 1879, il permet de faire travailler les ouvriers sur la Vieille quand le rocher d'Ar-Men est inabordable.\nAprès : Relancé en 1879, il permet de faire travailler les ouvriers sur la Vieille quand le rocher d'Ar-Men est inabordable. Le directeur des Phares, Léonce Reynaud, veut ainsi garder unis ses « ateliers d'élite ». Selon la météo, les mêmes ouvriers réparent aussi les digues de l'île de Sein."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 170-171"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 170-171 — grille 5/10"
  },
  {
    "id": "cap-baie-des-trepasses-premiere-fete-antinucleaire",
    "place": "baie-des-trepasses",
    "info": "cap-i4101",
    "type": "anecdote",
    "title": "La première fête antinucléaire",
    "item": {
      "title": "La première fête antinucléaire",
      "text": "Le 13 juillet 1975, une première fête antinucléaire réunit environ 5 000 personnes à la baie des Trépassés, contre le projet de centrale. Quelques mois plus tard naît l'association Evit Buhez ar C'hap (« Pour la vie du Cap »). Cinq ans plus tard, la fête de mai 1980 rassemble ici 100 000 personnes.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 203"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 203 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-audierne-taille-grands-viviers",
    "place": "audierne",
    "info": "cap-i4078",
    "type": "note",
    "title": "Tranché : taille des grands viviers",
    "item": {
      "title": "Tranché : taille des grands viviers",
      "text": "La fiche décrit un bâtiment de béton de 75 mètres abritant 12 bassins. Le livre Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein (Palantines, 2005) parle de 12 bassins de 100 m de long et 17 m de large. Il ajoute que l'installation est unique en France et emploie près de 30 personnes en 2005. Tranché : La fiche est juste : bâtiment de 75 m selon l'Inventaire du patrimoine (POP IA29133592)."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 185-188"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 185-188 — grille 5/10"
  },
  {
    "id": "cap-audierne-reformulation-proposee-pont-ouvrait",
    "place": "audierne",
    "info": "cap-i4084",
    "type": "note",
    "title": "Reformulation proposée : Un pont qui s'ouvrait pour les bateaux",
    "item": {
      "title": "Reformulation proposée : Un pont qui s'ouvrait pour les bateaux",
      "text": "Avant : En 1856, on construit sur le Goyen un pont métallique à péage dont une arche se lève pour laisser passer les navires vers Pont-Croix. Fermé en 1880, il est remplacé par un pont dont la travée centrale s'ouvre elle aussi au moyen de volées mobiles.\nAprès : En 1856, on construit sur le Goyen un pont métallique à péage dont une arche se lève pour laisser passer les navires vers Pont-Croix. Fermé en 1880, il est remplacé par un pont dont la travée centrale s'ouvre elle aussi au moyen de volées mobiles. Restauré en 1926, il est entièrement refait en 1972 au profit des voitures : depuis, les bateaux à mâts ne peuvent plus remonter la rivière."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 190"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 190 — grille 5/10"
  },
  {
    "id": "cap-audierne-fanch-gloaguen-maitre-poulgoazec",
    "place": "audierne",
    "info": "cap-i4079",
    "type": "anecdote",
    "title": "Fañch Gloaguen, le maître de Poulgoazec",
    "item": {
      "title": "Fañch Gloaguen, le maître de Poulgoazec",
      "text": "Directeur de la coopérative maritime au début des années 1950, Fañch Gloaguen fait racheter une conserverie fermée, relancée en 1962 sous le nom de Pêcheurs de France. Il bâtit ensuite un armement de chalutiers et de thoniers jusque dans l'océan Indien. Il meurt en 1990 et son « empire » ne lui survit pas.",
      "note": 5,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 185"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 185 — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-pointe-du-raz-trou-feu",
    "place": "pointe-du-raz",
    "info": "cap-i4022",
    "type": "legend",
    "title": "Le trou du feu",
    "item": {
      "title": "Le trou du feu",
      "paragraphs": ["À Lescoff, un plateau porte le nom de Toull tan, « le trou du feu ». Selon la tradition, on y allumait des feux, à la Saint-Jean comme pour signaler des navires ennemis, et l'alerte passait de colline en colline au son d'une corne de vache. Un navire trompé par ce feu pouvait se briser sur les roches de la pointe du Raz."],
      "truth": "Le livre de 2005 précise qu'on n'a jamais prouvé que ces feux servaient à égarer les navires. La datation gauloise des ruines est une hypothèse de l'auteur."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 168"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 168 — grille 5/10"
  },
  {
    "id": "cap-pointe-du-raz-station-guet-allemande",
    "place": "pointe-du-raz",
    "info": "cap-i4054",
    "type": "anecdote",
    "title": "Une station de guet allemande",
    "item": {
      "title": "Une station de guet allemande",
      "text": "Pendant l'Occupation, l'armée allemande installe à la pointe du Raz une station de détection aérienne servie par 150 à 200 hommes. Elle fait partie du dispositif du Cap-Sizun, dont le bastion principal est à Lézongar, en Esquibien.",
      "note": 4,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 176"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 176 — grille 4/10",
    "score": 4
  },
  {
    "id": "cap-pointe-du-raz-guide-suspendait-dames",
    "place": "pointe-du-raz",
    "info": "cap-i5076",
    "type": "anecdote",
    "title": "Le guide qui suspendait les dames",
    "item": {
      "title": "Le guide qui suspendait les dames",
      "text": "Jean Mével, de Lescoff, retraité de la Marine nationale, était guide à la pointe du Raz. Sa spécialité : tenir les dames en vacances par la taille, au-dessus du vide, le temps que le photographe prenne la photo. L'un de ces clichés a fait le tour du monde. Il a arrêté vers 1980-1982.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 227"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 227 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-deconseille-femmes-jupe",
    "place": "pointe-du-raz",
    "info": "cap-i5067",
    "type": "anecdote",
    "title": "Déconseillé aux femmes en jupe",
    "item": {
      "title": "Déconseillé aux femmes en jupe",
      "text": "Les premiers touristes arrivent par le train, à partir des années 1880. En 1900, le Guide Joanne décrit le tour de la pointe au-delà de l'Enfer de Plogoff : on s'y accroche des pieds et des mains aux rochers, au-dessus de la mer. Le guide le déconseille aux femmes en jupe, aux malades et aux enfants. Des guides du Cap, les « Capistes », se louaient à Lescoff pour accompagner les visiteurs.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 226"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 226 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-bergerie-contre-centrale",
    "place": "pointe-du-raz",
    "info": "cap-i5010",
    "type": "anecdote",
    "title": "Une bergerie contre la centrale",
    "item": {
      "title": "Une bergerie contre la centrale",
      "text": "Le 3 juin 1979, devant 15 000 manifestants, le maire Jean-Marie Kerloc'h pose la première pierre d'une bergerie à Feunteun Aod, là où EDF veut bâtir la centrale. Trois cents bénévoles la construisent en douze jours. Une deuxième bergerie suit, avec des brebis offertes par les paysans du Larzac.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 206"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 206 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-classee-1942-1987",
    "place": "pointe-du-raz",
    "info": "cap-i5071",
    "type": "note",
    "title": "Tranché : classée en 1942 ou en 1987 ?",
    "item": {
      "title": "Tranché : classée en 1942 ou en 1987 ?",
      "text": "La fiche dit que la pointe fut d'abord inscrite comme site, puis classée par décret du 21 décembre 1987. Le livre Cap-Sizun (Palantines, 2005, p. 227 et 232) indique qu'à la demande du Touring Club de France, après l'article « Sauvons la Pointe du Raz » de René Villard (L'Illustration, 1929), un classement est obtenu en 1942 pour la seule partie la plus avancée, puis étendu en 1987. Inscription ou classement en 1942 : à vérifier dans la liste des sites classés et inscrits du Finistère (DREAL Bretagne). Tranché : Les deux sont justes : site protégé dès 1942, classé par décret de 1987. Fiche complétée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 227"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 227 — grille 8/10"
  },
  {
    "id": "cap-pointe-du-raz-millions-francs",
    "place": "pointe-du-raz",
    "info": "cap-i5090",
    "type": "note",
    "title": "Tranché : 40 ou 70 millions de francs ?",
    "item": {
      "title": "Tranché : 40 ou 70 millions de francs ?",
      "text": "L'anecdote « Au bout de 45 ans » dit que la réhabilitation a coûté 40 millions de francs. Le livre Cap-Sizun (Palantines, 2005, p. 232) écrit qu'elle a été estimée à 20, puis à 50 millions de francs, et aurait finalement coûté près de 70 millions. Les deux chiffres ne couvrent peut-être pas le même périmètre (travaux seuls ou acquisitions comprises ; le même livre, p. 230, donne 10 millions d'euros acquisitions comprises). À vérifier auprès du Syndicat mixte ou du Conservatoire du littoral. Tranché : Annoncée à 40 millions en 1994, elle en coûte près de 70. Fiche corrigée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 232"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 232 — grille 6/10"
  },
  {
    "id": "cap-pointe-du-raz-lande-elle-pousse-extreme",
    "place": "pointe-du-raz",
    "info": "cap-i5091",
    "type": "note",
    "title": "Tranché : la lande a-t-elle poussé sur l'extrême pointe ?",
    "item": {
      "title": "Tranché : la lande a-t-elle poussé sur l'extrême pointe ?",
      "text": "L'anecdote « Deux millions de pieds » dit qu'avant la réhabilitation la lande avait disparu au-delà du sémaphore, piétinée. Le livre Cap-Sizun (Palantines, 2005, p. 232) affirme au contraire que la lande n'a jamais poussé sur l'extrême pointe, et y voit une image médiatique. Les deux peuvent se concilier (lande dégradée entre parking et sémaphore, roche nue au-delà) : à vérifier auprès des gestionnaires du Grand Site. Tranché : Constat télévisé de 1994 : passé le sémaphore, la lande n'existe plus. Fiche précisée."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 232"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 232 — grille 5/10"
  },
  {
    "id": "cap-pointe-du-raz-abandon-annonce-mai-1981",
    "place": "pointe-du-raz",
    "info": "cap-i5057",
    "type": "note",
    "title": "Tranché : abandon annoncé le 27 ou le 28 mai 1981 ?",
    "item": {
      "title": "Tranché : abandon annoncé le 27 ou le 28 mai 1981 ?",
      "text": "La fiche (version source) date du 27 mai 1981 l'annonce de l'abandon de la centrale par Louis Le Pensec. Le livre Cap-Sizun (Palantines, 2005, p. 218) écrit le 28 mai, à la sortie du premier Conseil des ministres. À vérifier dans la presse de l'époque (Ouest-France, Le Télégramme). Tranché : Fiche formulée « fin mai 1981 », confirmé en Conseil des ministres le 3 juin : plus d'écart."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 218"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 218 — grille 4/10"
  },
  {
    "id": "cap-pointe-du-raz-reformulation-proposee-premier-projet",
    "place": "pointe-du-raz",
    "info": "cap-i5079",
    "type": "note",
    "title": "Reformulation proposée : Le premier projet Grand Site (1976)",
    "item": {
      "title": "Reformulation proposée : Le premier projet Grand Site (1976)",
      "text": "Avant : Mais c'est l'afflux de visiteurs, jusqu'à près d'un million certaines années, qui pousse l'État et les collectivités à agir : l'Opération Grand Site est décidée le 22 novembre 1989, sur près de 200 hectares entre la pointe du Raz, la baie des Trépassés et la pointe du Van.\nAprès : Dès 1969, la pointe figure sur une première liste nationale de « Grands Sites » à préserver. En 1976, Michel d'Ornano, ministre de la Qualité de la vie, en fait un projet pilote : raser le parking et tous les bâtiments sauf le sémaphore, et regrouper l'accueil à Lescoff. Le projet de centrale nucléaire le met de côté. Mais c'est l'afflux de visiteurs, jusqu'à près d'un million certaines années, qui pousse l'État et les collectivités à agir : l'Opération Grand Site est décidée le 22 novembre 1989, sur près de 200 hectares entre la pointe du Raz, la baie des Trépassés et la pointe du Van."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 228"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 228 — grille 8/10"
  },
  {
    "id": "cap-pointe-du-raz-reformulation-proposee-statue-promise",
    "place": "pointe-du-raz",
    "info": "cap-i5094",
    "type": "note",
    "title": "Reformulation proposée : Une statue promise à un autre port",
    "item": {
      "title": "Reformulation proposée : Une statue promise à un autre port",
      "text": "Avant : Notre-Dame des Naufragés devait d'abord honorer les sauveteurs de Plounéour-Trez, dans les Côtes-d'Armor.\nAprès : Notre-Dame des Naufragés devait d'abord honorer les sauveteurs de Plounéour-Trez, dans les Côtes-d'Armor. Son auteur, le sculpteur d'origine polonaise Cyprien Godebski, l'offre à Mgr Dubillard, évêque de Quimper, qui décide de l'installer à la pointe du Raz, pour ces parages « au renom sinistre »."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 234"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 234 — grille 8/10"
  },
  {
    "id": "cap-phare-vieille-reformulation-proposee-gorle-petit",
    "place": "phare-vieille",
    "info": "cap-i5061",
    "type": "note",
    "title": "Reformulation proposée : Les gorlé du petit raz",
    "item": {
      "title": "Reformulation proposée : Les gorlé du petit raz",
      "text": "Avant : Le phare de la Vieille se dresse sur le rocher de Gorlebella, « la roche la plus éloignée » en breton, à moins d'un mille à l'ouest de la pointe du Raz.\nAprès : Le phare de la Vieille se dresse sur le rocher de Gorlebella, « la roche la plus éloignée » en breton, à moins d'un mille à l'ouest de la pointe du Raz. C'est le dernier d'une file de rochers que l'on appelle des gorlé : le Gorleik, « le petit gorlé », puis le Gorlé Greiz, « le gorlé du centre », et enfin Gorlé bella, « le dernier gorlé, le plus lointain »."
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 222"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 222 — grille 7/10"
  },
  {
    "id": "cap-pont-croix-400-crs-seminaire",
    "place": "pont-croix",
    "info": "cap-i5014",
    "type": "anecdote",
    "title": "400 CRS au séminaire",
    "item": {
      "title": "400 CRS au séminaire",
      "text": "En 1980, pendant l'enquête publique sur la centrale nucléaire de Plogoff, l'État loue l'ancien petit séminaire pour y loger 400 CRS. Chaque soir à 17 heures, les camionnettes des « mairies annexes » quittent Plogoff sous escorte pour venir y dormir. Face à l'émotion, l'évêque de Quimper, Mgr Barbu, fait savoir que le séminaire a été réquisitionné.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 206"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 206 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-baie-des-trepasses-drapeau-sous-roues",
    "place": "baie-des-trepasses",
    "info": "cap-i5024",
    "type": "anecdote",
    "title": "Le drapeau sous les roues",
    "item": {
      "title": "Le drapeau sous les roues",
      "text": "Le 31 janvier 1980, premier jour de l'enquête publique sur la centrale de Plogoff, une barricade barre la route à la baie des Trépassés. Les manifestants étalent un drapeau français sur la chaussée. Les véhicules des CRS roulent dessus, au grand scandale des anciens combattants du Cap.",
      "note": 8,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 209"
      }
    ],
    "origin": "Utilisée dans la fiche lors de l'équilibrage (décembre 2026), texte complet gardé ici. Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 209 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-drapeau-tete-marche",
    "place": "pointe-du-raz",
    "info": "cap-i5003",
    "type": "anecdote",
    "title": "Le drapeau en tête de la marche",
    "item": {
      "title": "Le drapeau en tête de la marche",
      "text": "Le 17 septembre 1978, 5 000 personnes marchent vers Feunteun Aod, le site choisi pour la centrale, autour du maire Jean-Marie Kerloc'h. Le glas sonne au bourg, les bateaux font hurler leurs sirènes. En tête du cortège : le drapeau français, à quelques centaines de mètres de Porz Loubous, où Honoré d'Estienne d'Orves avait débarqué pendant la guerre.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 204"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 204 — grille 8/10",
    "score": 8
  },
  {
    "id": "cap-pointe-du-raz-plogoff-ame",
    "place": "pointe-du-raz",
    "info": "cap-i5047",
    "type": "anecdote",
    "title": "« Plogoff a une âme »",
    "item": {
      "title": "« Plogoff a une âme »",
      "text": "Le 11 mars 1980, à trois jours de la fin de l'enquête publique, le maire Jean-Marie Kerloc'h écrit dans le registre qu'on a voulu tromper, effrayer et écraser la commune. Si l'on a échoué, dit-il, c'est que les habitants tiennent à leur bout du monde et que « Plogoff a une âme et veut la garder ».",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 216"
      }
    ],
    "origin": "Livre « Cap-Sizun, au pays de la pointe du Raz et de l'île de Sein » (Duigou et Le Boulanger, 2005), p. 216 — grille 7/10",
    "score": 7
  },
  {
    "id": "cap-audierne-le-duff-mesonan",
    "place": "audierne",
    "info": "cap-i961",
    "type": "anecdote",
    "title": "Le maire qui avait fait de la prison pour l'Empereur",
    "item": {
      "title": "Le maire qui avait fait de la prison pour l'Empereur",
      "text": "Séverin Le Duff de Mésonan suit le futur Napoléon III dans sa tentative de coup de force à Boulogne, le 6 août 1840 : l'affaire échoue et lui vaut huit ans de prison. Quand le prince arrive au pouvoir, sa fidélité est récompensée : député en 1852, maire d'Audierne de 1857 à 1871, sénateur d'Empire. Il fait améliorer les routes et les ports du Cap-Sizun, et meurt en 1872, à 91 ans. Il est enterré à Audierne.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 96"
      }
    ],
    "origin": "Retirée de la fiche en décembre 2026 (remplacée par « Une grève couverte d'oranges », note 7 sans trace sur place). Livre « Cap-Sizun… » (Duigou et Le Boulanger, 2005), p. 96 — grille 7/10 (à recouper)",
    "score": 7
  },
  {
    "id": "cap-audierne-delecluse",
    "place": "audierne",
    "info": "cap-i962",
    "type": "anecdote",
    "title": "Les Delécluse, une dynastie audiernaise",
    "item": {
      "title": "Les Delécluse, une dynastie audiernaise",
      "text": "Présente dans le commerce maritime d'Audierne depuis 1640 environ, la famille Delécluse se lance au siècle suivant dans les presses à sardines. Jean-Baptiste, né à Audierne en 1751, devient sénéchal du marquisat de Pont-Croix, puis juge de paix et président du tribunal civil. Au XIXe siècle, les châteaux de Locquéran et de Keristum se font face de part et d'autre du Goyen.",
      "note": 5,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Serge Duigou et Jean-Michel Le Boulanger, Cap-Sizun. Au pays de la pointe du Raz et de l'île de Sein, Éditions Palantines, 2005, p. 96"
      }
    ],
    "origin": "Livre « Cap-Sizun… » (Duigou et Le Boulanger, 2005), p. 96 — grille 5/10",
    "score": 5
  },
  {
    "id": "eq-audierne-le-seul-vrai-havre-entre-la-torche-et-le",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le seul vrai havre entre la Torche et le Raz",
    "item": {
      "title": "Le seul vrai havre entre la Torche et le Raz",
      "text": "Un port de refuge, malgré sa barre redoutée.",
      "note": 2,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 2 sous le seuil ; fait déjà dans le récit (section port : seul port où s'abriter, barre). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-audierne-le-train-des-mangeurs-de-bouillie",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le train des mangeurs de bouillie",
    "item": {
      "title": "Le train des mangeurs de bouillie",
      "text": "En 1894, une petite ligne à voie métrique relie Douarnenez à Audierne : 19,8 km en 50 à 55 minutes, à 22 km/h de moyenne. On la surnomme Ar Youter, « la ligne des mangeurs de bouillie », youd voulant dire bouillie en breton. Retards et petits accidents y sont légendaires, surtout les jours de marché à Pont-Croix. Pour l'office de tourisme, le surnom de Youtar viendrait plutôt du sifflet du train, qui faisait « Youd ! Youd ! ». Concurrencée notamment par le car, la ligne est arrêtée en 1938. Depuis juin 2024, son tracé revit en voie verte de 12 km, le Youtar, d'Audierne à Pors-Péron.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel) ; détails non repris dans le récit, gardés ici : 19,8 km en 50 à 55 minutes, retards et petits accidents surtout les jours de marché à Pont-Croix. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-audierne-le-train-carottes",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le « train carottes »",
    "item": {
      "title": "Le « train carottes »",
      "text": "Une autre ligne, ouverte en 1912, reliait Pont-l'Abbé à Audierne en traversant le pays bigouden. Surnommée le « train carottes », elle mêlait marchandises et voyageurs, et ne vécut que 33 ans : elle ferme en 1935.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, non reprise pour ne pas allonger le récit ; attention : « 33 ans » est faux (1912-1935 = 23 ans). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-un-pont-qui-s-ouvrait-pour-les-bateaux",
    "place": "audierne",
    "type": "anecdote",
    "title": "Un pont qui s'ouvrait pour les bateaux",
    "item": {
      "title": "Un pont qui s'ouvrait pour les bateaux",
      "text": "En 1856, on construit sur le Goyen un pont métallique à péage dont une arche se lève pour laisser passer les navires vers Pont-Croix. Fermé en 1880, il est remplacé par un pont dont la travée centrale s'ouvre elle aussi au moyen de volées mobiles.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-audierne-un-abri-pour-les-marins",
    "place": "audierne",
    "type": "anecdote",
    "title": "Un abri pour les marins",
    "item": {
      "title": "Un abri pour les marins",
      "text": "En 1901, le port compte près de 500 chaloupes et 3 500 inscrits maritimes. Jacques de Thézac y ouvre en novembre un Abri du marin, près de la grève des Capucins, où les pêcheurs de passage échouaient leurs bateaux : un lieu chauffé où se reposer, lire et se retrouver ailleurs qu'au café. Il fermera en 1956.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-audierne-le-port-des-peintres",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le port des peintres",
    "item": {
      "title": "Le port des peintres",
      "text": "Paul Signac, Albert Marquet, Lucien Simon, Bernard Buffet ou encore Alexis Gritchenko, dont la toile est au Centre Pompidou : de nombreux peintres ont posé leur chevalet sur les quais d'Audierne.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-port-dans-la-ville",
    "place": "audierne",
    "type": "anecdote",
    "title": "Port dans la ville",
    "item": {
      "title": "Port dans la ville",
      "text": "Audierne se découvre à pied, des venelles du centre aux églises perchées, jusqu'à la passerelle des Capucins et au môle du Raoulic. L'office de tourisme propose une visite guidée de la ville le mardi et le jeudi en saison, ainsi qu'une visite de la criée de Poulgoazec.",
      "note": 2,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 2 sous le seuil (information pratique, à verser éventuellement dans `practical`). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-audierne-412-metres-contre-la-houle",
    "place": "audierne",
    "type": "anecdote",
    "title": "412 mètres contre la houle",
    "item": {
      "title": "412 mètres contre la houle",
      "text": "Dans les années 1930, le port compte 450 bateaux et 3 800 inscrits maritimes, mais sa barre reste redoutable. On construit donc à Sainte-Evette un môle de 412 mètres, commencé en 1940 et achevé en 1952 après une pause pendant la guerre, avec une station de sauvetage. La cale d'embarquement pour l'île de Sein suit en 1966.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-une-station-de-sauvetage-reclamee-par-un",
    "place": "audierne",
    "type": "anecdote",
    "title": "Une station de sauvetage réclamée par un amiral",
    "item": {
      "title": "Une station de sauvetage réclamée par un amiral",
      "text": "La digue de Sainte-Evette a rendu possible l'installation d'une station de sauvetage au bout du port. En décembre 1932, le vice-amiral Lacaze, président de la Société centrale de sauvetage des naufragés, plaide dans Le Petit Douarneniste pour une implantation rapide, afin de pouvoir lancer sans délai un canot à moteur. La cale et l'abri du canot de la SNSM sont aujourd'hui recensés au patrimoine régional.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil ; seule la station de sauvetage du môle est reprise dans le récit (section port) ; plaidoyer de Lacaze en 1932 et recensement de la cale et de l'abri SNSM gardés ici. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-199-naufrages-en-65-ans",
    "place": "audierne",
    "type": "anecdote",
    "title": "199 naufrages en 65 ans",
    "item": {
      "title": "199 naufrages en 65 ans",
      "text": "De 1724 à 1789, on a compté 199 naufrages entre Penmarc'h et le raz de Sein, dont 22 à Audierne même.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-la-morue-du-raz-jusquen-catalogne",
    "place": "audierne",
    "type": "anecdote",
    "title": "La morue du raz, jusqu’en Catalogne",
    "item": {
      "title": "La morue du raz, jusqu’en Catalogne",
      "text": "Salé puis séché, le poisson du raz partait d'Audierne vers Bordeaux, Bayonne, l'Espagne, le Portugal et jusqu'à Sète. On ne pouvait, écrit Le Carguet, « s'en procurer assez pour satisfaire les Catalans ».",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-gwaien-pour-le-port-audierne-pour-le-bou",
    "place": "audierne",
    "type": "anecdote",
    "title": "Gwaien pour le port, Audierne pour le bourg",
    "item": {
      "title": "Gwaien pour le port, Audierne pour le bourg",
      "text": "Pour l'Office public de la langue bretonne, les deux noms de la ville ne désignaient pas le même lieu : Gwaien, comme la rivière, faisait sans doute référence au port, et Audierne au bourg voisin. Si les toponymistes Albert Deshayes et Bernard Tanguy rattachent Gwaien à un saint breton, l'Office penche plutôt pour un dérivé de gwazh, « ruisseau ». Quant à Audierne, il viendrait du nom germanique Odgern, formé de od, « richesse », et gern, « généreux ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe sur les noms). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-l-art-de-plumer-la-poule-sans-la-faire-c",
    "place": "audierne",
    "type": "anecdote",
    "title": "« L'art de plumer la poule sans la faire crier »",
    "item": {
      "title": "« L'art de plumer la poule sans la faire crier »",
      "text": "Percepteur à Audierne, Hyacinthe Le Carguet a noté en 1907 les dictons du Cap Sizun sur l'impôt. « Qui possède, doit, mais il ne doit que sur ce qu'il a. » On ne doit taxer que « celui qui dort sur son bien », pas « celui qui n'a que la route pour marcher ». Les mauvaises années, le percepteur doit connaître « l'art de plumer la poule, sans la faire crier ». Sinon, on lui répond : « Là où il n'y a rien, le Roy perd ses droits. »",
      "note": 6,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 6). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-audierne-le-bac-du-pardon-1725",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le bac du pardon, 1725",
    "item": {
      "title": "Le bac du pardon, 1725",
      "text": "Le 17 juin 1725, jour du pardon de Saint-Tujan, le bac qui traverse d'Audierne à Poulgoazec fait naufrage. 52 personnes se noient.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-audierne-le-cholera-de-1885",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le choléra de 1885",
    "item": {
      "title": "Le choléra de 1885",
      "text": "L'épidémie de choléra de 1885-1886 fait 144 morts à Audierne. Envoyé sur place, le docteur Anner décrit des maisons sans plancher, où « le sol que les pieds foulent est la terre même ». L'abbé Mathieu Salaün, dévoué aux malades, reste longtemps vénéré.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, non reprise pour ne pas allonger le récit. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-l-ecole-des-mousses",
    "place": "audierne",
    "type": "anecdote",
    "title": "L'école des mousses",
    "item": {
      "title": "L'école des mousses",
      "text": "En 1942, une école d'apprentissage maritime ouvre à Roz ar Mor. Les marins-pêcheurs la financent en versant 0,5 % de la vente de leur poisson. En 1945, elle compte 44 élèves. Elle s'installe en 1946 dans l'ancien Abri du marin, puis dans un bâtiment neuf en 1964. Elle ferme en 1995.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, non reprise pour ne pas allonger le récit. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-la-deferlante-de-2007",
    "place": "audierne",
    "type": "anecdote",
    "title": "La déferlante de 2007",
    "item": {
      "title": "La déferlante de 2007",
      "text": "En mai 2007, une déferlante frappe l'Enez Sun, le bateau de Sein. Treize passagers sont blessés. Un homme et une femme tombent à la mer. Un chalutier les repêche, puis une vedette de la SNSM les prend en charge.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-audierne-le-forgeron-au-ruban-de-soie",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le forgeron au ruban de soie",
    "item": {
      "title": "Le forgeron au ruban de soie",
      "text": "Le forgeron qui avait le monopole des hameçons pour la pêche à la morue du raz avait un privilège rare : nouer ses cheveux sur la nuque avec un ruban de soie blanche, quand les autres roturiers n'avaient droit qu'à des brins d'étoupe de chanvre.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section port, avec la morue du raz) ; plafond de 15. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-audierne-le-banquet-qui-retarda-le-train",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le banquet qui retarda le train",
    "item": {
      "title": "Le banquet qui retarda le train",
      "text": "Le 28 janvier 1894, l'hôtel du Commerce, à l'angle du quai et de la place, sert le banquet d'inauguration du train Youtar. Au menu : potage, huîtres, langouste, poisson, bouchée à la reine, bœuf, chevreuil, dinde, caneton, haricots, cèpes, jambon d'York, pâté de lièvre, fromage, pièces montées, dessert et café. Le départ du train doit être retardé de plus de deux heures. L'hôtel est celui d'Antoine Batifoulier, un « personnage rabelaisien » selon Henri Peuziat ; mort en 1889, il a laissé la place à son successeur, Victor Courtemanche, qui sert ce banquet.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Batifoulier, l'aubergiste devenu un verbe » (menu abrégé ; « à l'angle du quai et de la place » et « personnage rabelaisien selon Henri Peuziat » non repris). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-baie-des-trepasses-le-chant-des-ames-la-nuit-de-noel",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Le chant des âmes, la nuit de Noël",
    "item": {
      "title": "Le chant des âmes, la nuit de Noël",
      "text": "Selon une croyance bretonne, la nuit de Noël, la baie résonnerait des chants des âmes en peine, ballottées sur le bateau des morts.",
      "note": 3,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil (croyance sans source précise ; la croyance du jour des Morts reste en légende). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-baie-des-trepasses-johnny-et-sylvie-a-la-ville-d-ys",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Johnny et Sylvie à la Ville d'Ys",
    "item": {
      "title": "Johnny et Sylvie à la Ville d'Ys",
      "text": "Deux hôtels se partagent la baie. L'un d'eux, l'hôtel de la Ville d'Ys, aujourd'hui Relais de la pointe du Van, a accueilli plusieurs fois Johnny Hallyday et Sylvie Vartan dans les années 1960.",
      "note": 3,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil, doublon : le fait figure déjà dans le récit (section essentiel). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-baie-des-trepasses-un-polar-au-bout-du-monde",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Un polar au bout du monde",
    "item": {
      "title": "Un polar au bout du monde",
      "text": "En 1968, la romancière Catherine Arley situe ici un roman à suspense, La Baie des Trépassés, succès traduit en plusieurs langues.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section ecrivains). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-baie-des-trepasses-une-baie-qui-n-a-pas-toujours-ete-la",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Une baie qui n'a pas toujours été là",
    "item": {
      "title": "Une baie qui n'a pas toujours été là",
      "text": "Les sédiments du fossé, parfois tourbeux ou charbonneux, sont d'anciens dépôts continentaux redressés par les grands mouvements de l'écorce terrestre. La baie est l'un des sites d'intérêt géologique de Bretagne.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe géologie). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-baie-des-trepasses-sauvee-avec-la-pointe-du-raz",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Sauvée avec la pointe du Raz",
    "item": {
      "title": "Sauvée avec la pointe du Raz",
      "text": "La baie faisait partie de l'Opération Grand Site menée de 1989 à 1996 sur 200 hectares, avec la pointe du Raz et la pointe du Van, pour protéger ces espaces naturels d'une fréquentation devenue trop forte.",
      "note": 2,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 1er paragraphe). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-baie-des-trepasses-une-dune-et-un-etang-proteges",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Une dune et un étang protégés",
    "item": {
      "title": "Une dune et un étang protégés",
      "text": "Derrière la plage, la dune de la baie et l'étang de Laoual sont inventoriés comme Zone naturelle d'intérêt écologique, faunistique et floristique (ZNIEFF), sous le nom « Dune de la baie des Trépassés et étang de Laoual ».",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe de l'étang) ; le nom officiel de la ZNIEFF n'est pas repris dans le texte (il reste dans la source INPN). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-baie-des-trepasses-le-pays-des-moulins",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Le pays des moulins",
    "item": {
      "title": "Le pays des moulins",
      "text": "La baie se trouve sur la commune de Cléden-Cap-Sizun, qui comptait six moulins à vent en 1786 et dix-huit en 1950. Les plus anciens encore debout, Kertanguy et Kersaudy, figurent déjà sur la carte de Cassini ; Kersaudy porte les dates 1651, 1836 et 1839.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Les moulins en deuil » (nombre de moulins de Cléden) ; détails non repris : moulins de Kertanguy et Kersaudy, carte de Cassini, dates 1651, 1836 et 1839. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-baie-des-trepasses-ar-yeun-le-vrai-nom-de-l-etang",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Ar Yeun, le vrai nom de l'étang",
    "item": {
      "title": "Ar Yeun, le vrai nom de l'étang",
      "text": "En breton, l'étang derrière la plage ne s'appelle pas « étang de Laoual ». Selon l'Office public de la langue bretonne, son nom est Ar Yeun, « le marais » : il désigne toute la zone basse entre Cléden-Cap-Sizun et Plogoff, avec son plan d'eau. Laoual est le nom d'un village de Plogoff, et le cadastre de 1836 parlait d'« étang du Loc'h ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section nom, 3e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-baie-des-trepasses-des-prairies-sous-l-eau",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Des prairies sous l'eau",
    "item": {
      "title": "Des prairies sous l'eau",
      "text": "Le 16 juin 1901, le conseil municipal de Cléden demande que les propriétaires des terrains entre l'étang et la baie soient obligés d'ouvrir un passage vers la mer. Par grandes pluies, l'eau de l'étang n'a pas d'issue et noie les prairies voisines. En 1899, le conseil notait déjà que le chemin du bourg à la baie servait aux habitants à venir chercher les engrais marins.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe de l'étang, délibération de 1901) ; la phrase sur 1899 (chemin du bourg à la baie et engrais marins) n'est pas reprise. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-baie-des-trepasses-une-riviere-detournee",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Une rivière détournée ?",
    "item": {
      "title": "Une rivière détournée ?",
      "text": "Pour Hyacinthe Le Carguet, en 1922, la rivière qui suit la vallée centrale du Cap Sizun se jetait autrefois dans la baie des Trépassés. Une colline, entre Kervizinic et Kergaradec, l'aurait ensuite repoussée vers l'est. Depuis, deux courants vont l'un vers l'autre dans le même lit, puis se rejoignent pour se jeter au sud, à l'anse du Loc'h. C'est son explication, pas une étude géologique.",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil (hypothèse d'auteur), sortie pour ne pas allonger le récit. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-baie-des-trepasses-un-casino-sur-la-baie",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "Un casino sur la baie ?",
    "item": {
      "title": "Un casino sur la baie ?",
      "text": "En 1895, Lucien Boulain note qu'« il est question d'établir un casino dans le vallon donnant sur la Baie des Trépassés ». Le projet ne voit pas le jour.",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe des hôtels). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-baie-des-trepasses-100-000-personnes-contre-la-centrale",
    "place": "baie-des-trepasses",
    "type": "anecdote",
    "title": "100 000 personnes contre la centrale",
    "item": {
      "title": "100 000 personnes contre la centrale",
      "text": "Les 24 et 25 mai 1980, au plus fort de la lutte contre le projet de centrale nucléaire de Plogoff, environ 100 000 personnes se retrouvent pour une gigantesque fête à la baie des Trépassés : c'est la « Pentecôte antinucléaire », le sommet de la mobilisation. Un an plus tard, après l'élection de François Mitterrand, le projet est abandonné.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « 100 000 personnes contre la centrale » (même titre, texte enrichi de la fête de 1975 et du drapeau du 31 janvier 1980). Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-ile-de-sein-qui-voit-sein-voit-sa-fin",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "« Qui voit Sein voit sa fin »",
    "item": {
      "title": "« Qui voit Sein voit sa fin »",
      "text": "Ce dicton de marins rappelle les récifs qui entourent l'île. Depuis 2017, le sauvetage y est assuré par le canot tous temps Yves et François Olivaux : Sein a été la première station de France à recevoir ce nouveau modèle.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur les naufrages et le sauvetage). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-ile-de-sein-neuf-pretresses-et-un-oracle",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Neuf prêtresses et un oracle",
    "item": {
      "title": "Neuf prêtresses et un oracle",
      "text": "Au Ier siècle, le géographe romain Pomponius Mela parle de Sena, célèbre pour l'oracle d'une divinité gauloise servi par neuf prêtresses. On leur prêtait le pouvoir de prédire l'avenir, de guérir les maux incurables et de déchaîner la mer et les vents. Que Sena soit bien Sein reste discuté : un article de 1882 penchait plutôt pour Ouessant.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe Sena). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-un-mur-de-7-000-ans-sous-la-mer",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Un mur de 7 000 ans sous la mer",
    "item": {
      "title": "Un mur de 7 000 ans sous la mer",
      "text": "Au large de l'île, par neuf mètres de fond, des archéologues ont étudié entre 2022 et 2024 onze structures de granit construites quand la mer était plus basse, entre 5800 et 5300 avant notre ère. La plus grande est un mur de 120 mètres ; certaines semblent être des barrages à poissons. C'est un géologue originaire de l'île, Yves Fouquet, ancien de l'Ifremer, qui les avait repérées dès 2017 sur des relevés lidar du fond marin, avant de faire vérifier ses intuitions par des plongeurs. L'étude, publiée en 2025, en fait l'une des plus anciennes constructions de pierre connues en Bretagne.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur les structures sous-marines ; reste aussi en funFact). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-ile-de-sein-les-causeurs",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Les Causeurs",
    "item": {
      "title": "Les Causeurs",
      "text": "Sur la place de l'église, deux menhirs classés monuments historiques, surnommés les Causeurs, se dressent toujours au milieu des maisons.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe mégalithes). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-un-canot-baptise-par-le-maire-de-paris",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Un canot baptisé par le maire de Paris",
    "item": {
      "title": "Un canot baptisé par le maire de Paris",
      "text": "Le canot de sauvetage précédent, le Ville de Paris, mis en service en 1980, avait été financé par la capitale : Jacques Chirac, alors maire de Paris, est venu en personne assister à son baptême.",
      "note": 6,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, dernier paragraphe, sauvetage). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-prevenus-par-le-gardien-d-ar-men",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Prévenus par le gardien d'Ar-Men",
    "item": {
      "title": "Prévenus par le gardien d'Ar-Men",
      "text": "C'est le gardien du phare d'Ar-Men qui apprend aux Sénans, le 22 juin 1940, que l'appel d'un général français sera rediffusé le soir même sur la BBC. À l'écoute du message, la décision de partir est vite prise.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (1940, 1er paragraphe). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-cinq-bateaux-vers-l-angleterre",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Cinq bateaux vers l'Angleterre",
    "item": {
      "title": "Cinq bateaux vers l'Angleterre",
      "text": "Le Velleda, le Rouanez ar Mor, le Corbeau des mers, le Marius Stella et le Rouanez ar Péoc'h emmènent les volontaires, âgés de 14 à 54 ans. Le plus jeune, Louis Fouquet, servira sur le contre-torpilleur Léopard, qui escortait les convois de l'Atlantique.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (1940, 2e paragraphe). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-l-abri-du-marin",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "L'abri du marin",
    "item": {
      "title": "L'abri du marin",
      "text": "L'ethnographe et photographe Jacques de Thézac crée les Abris du marin pour offrir aux pêcheurs bretons un lieu d'accueil, de réunion et d'éducation, loin de l'alcool. Celui de Sein ouvre en 1900 ; un second bâtiment s'y ajoute en 1906, avec salles de jeux, atelier pour les voiles et logement du gardien. Il abrite aujourd'hui le musée des Sénans.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit en partie (L'essentiel, 3e paragraphe) : la création des Abris par Thézac, l'ouverture en 1900 et le musée des Sénans sont repris ; le second bâtiment de 1906 (salles de jeux, atelier pour les voiles, logement du gardien) n'est pas repris. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-plutot-mourir",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "« Plutôt mourir »",
    "item": {
      "title": "« Plutôt mourir »",
      "text": "Le 7 septembre 1960, de Gaulle revient sur l'île pour inaugurer le monument aux Forces françaises libres : un Sénan debout devant une croix de Lorraine en granit, sous la devise bretonne « Kentoc'h mervel », plutôt mourir.",
      "note": 8,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (1940, dernier paragraphe). Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-ile-de-sein-molla-coustance-la-sage-femme-legendaire",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Molla Coustance, la sage-femme légendaire",
    "item": {
      "title": "Molla Coustance, la sage-femme légendaire",
      "text": "Constance Le Spinec, dite Molla Coustance, était la sage-femme de l'île dans la première moitié du XVIIIe siècle. En 1901, sa mémoire était encore si vive qu'au chevet d'un malade, la phrase « Molla Coustance aurait fait comme ceci » valait plus qu'une ordonnance de médecin.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Vin d'épave et verveine ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-autant-de-meres-que-de-nourrices",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Autant de mères que de nourrices",
    "item": {
      "title": "Autant de mères que de nourrices",
      "text": "Au XVIIIe siècle, un enfant qui perdait sa mère n'était pas abandonné : il retrouvait parmi les femmes de l'île « autant de mères qu'il y avait de nourrices ». Chacune avait son jour pour l'allaiter et le soigner.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Vin d'épave et verveine ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-la-verveine-contre-le-mauvais-il",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La verveine contre le mauvais œil",
    "item": {
      "title": "La verveine contre le mauvais œil",
      "text": "Les seuls remèdes connus sur l'île étaient le bouillon de poulet et le vin d'épave : tant qu'un malade prenait du vin, on gardait espoir. Seule plante utilisée, la verveine soignait les entorses et protégeait du mauvais œil. On allait la cueillir sur le continent, à la pointe de Lervily, en Esquibien.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Vin d'épave et verveine ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-les-chevaux-de-lile",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Les « chevaux de l’île »",
    "item": {
      "title": "Les « chevaux de l’île »",
      "text": "Le monument mégalithique surmonté de la croix de 1776 a été démoli peu à peu : ses tables servaient à tailler les meules des braou, les moulins à bras de l'île, et les piliers restés debout étaient surnommés les « chevaux de l'île ». Au XVIIIe siècle, un dolmen servit de poudrière aux garde-côtes ; selon Serge Duigou et Jean-Michel Le Boulanger, les Anglais le firent sauter sous le Premier Empire. La destruction s'est achevée en 1897 pour construire une citerne.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe mégalithes). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-un-moulin-a-bras-dans-chaque-maison",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Un moulin à bras dans chaque maison",
    "item": {
      "title": "Un moulin à bras dans chaque maison",
      "text": "Jusqu'à la construction du moulin à vent de l'île, vers 1875, chaque maison avait son braou, un moulin à bras. Après la prière du matin, le premier travail de la ménagère était de moudre la farine du pain de la journée. Le levier prenait appui dans une planche du plafond, et les pierres des braou venaient des coffres de pierre du tumulus de l'Efvran, sous la croix de l'île. Le moulin à vent, au centre de l'île, a été bâti par l'ancien maire Milliner, un « nom prédestiné », note Lucien Boulain, puisqu'il veut dire meunier.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 6) ; un temps intégrée au récit puis retirée pour ne pas l'alourdir. Seule la mention des meules des moulins à bras taillées dans le monument de la croix reste dans le récit. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-le-mais-abandonne-faute-de-moulin",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le maïs, abandonné faute de moulin",
    "item": {
      "title": "Le maïs, abandonné faute de moulin",
      "text": "En 1825, on essaie de cultiver le maïs sur l'île. La récolte est bonne, mais on y renonce vite : les braou, les moulins à bras, ne pouvaient pas moudre ce grain.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 6) ; récit déjà long. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-la-maree-noire-arrive-d-abord-a-sein",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La marée noire arrive d'abord à Sein",
    "item": {
      "title": "La marée noire arrive d'abord à Sein",
      "text": "Le pétrole du Böhlen touche d'abord les rivages de l'île, puis la côte. Trois jours après le naufrage, le maire, Alain Leroy, s'oppose aux produits dispersants, jugés nocifs. Au printemps 1977, le navire de forage Pétrel pompe les 2 500 tonnes de fioul restées dans l'épave. Les 40 tonnes de pétrole ramassées sur l'île sont enfouies près de Quimper, à Toulven. Elles polluent la nappe d'eau des agriculteurs et doivent être déterrées puis brûlées.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 7) ; le naufrage reste dans l'anecdote « Le Böhlen, octobre 1976 » et dans la frise. Pourrait compléter cette anecdote plus tard. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-des-bebes-homards-pres-du-phare",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Des bébés homards près du phare",
    "item": {
      "title": "Des bébés homards près du phare",
      "text": "En 1950, il fallait 20 casiers pour prendre 20 homards autour de l'île. En 1975, il en faut 500. Cette année-là, l'île compte 835 habitants, et 173 des 180 hommes sont marins-pêcheurs. Une coopérative lance une écloserie, construite en 1976 près du grand phare. Elle vise 300 000 jeunes homards par an. L'eau est trop froide : en 1980, la production est nulle. On pense même utiliser l'eau chaude de la future centrale de Plogoff. L'écloserie fonctionne de 1978 à 1986.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 7) ; le fait reste sur la fiche phare-sein (anecdote « Des homards au pied du phare »). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-une-musaraigne-qui-n-existe-qu-ici",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Une musaraigne qui n'existe qu'ici",
    "item": {
      "title": "Une musaraigne qui n'existe qu'ici",
      "text": "Une sous-espèce de musaraigne ne vit que sur l'île : la crocidure de l'île de Sein (Crocidura suaveolens enez-sizunensis).",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, 1er paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-dahut-revenue-en-morse",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Dahut revenue en morse ?",
    "item": {
      "title": "Dahut revenue en morse ?",
      "text": "En avril 1892, après un hiver très froid, un animal marin, sans doute un morse selon Lucien Boulain, longe les côtes de l'île et cherche à accoster. Le soir, on voit sa tête dans les vagues, avec comme de longs cheveux. On dit alors que c'est Dahut, la fille du roi Gradlon, qui revient voir son ancien royaume englouti.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 7, thème croyances déjà couvert par Saint Corentin et les légendes). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-la-mer-mauvaise-elle-est-comme-de-l-huil",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "« La mer mauvaise ? Elle est comme de l'huile »",
    "item": {
      "title": "« La mer mauvaise ? Elle est comme de l'huile »",
      "text": "Les marins de Sein, écrit Lucien Boulain en 1893, haussent les épaules quand on leur parle du danger. Si la mer paraît démontée : « La mer mauvaise ? Mais elle est comme de l'huile ! » ; s'il y a du vent : « Nous n'aurons pas à tirer sur la rame. » L'un d'eux lui raconte avoir vu son père se noyer à quelques mètres de son bateau, sans pouvoir le secourir. Puis il conclut : « Nous prions pour eux, car nous ne mourons pas comme des chiens, et Dieu est là pour nous attendre à notre tour. »",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 7, témoignage rapporté par Boulain). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-le-chapeau-du-capitaine",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le chapeau du capitaine",
    "item": {
      "title": "Le chapeau du capitaine",
      "text": "Au début des années 1890, au lendemain d'un ravitaillement d'Ar-Men, le canot de sauvetage de Sein sauve, après une lutte acharnée, 19 marins espagnols du Mesquidor, coulé avec son minerai de Bilbao. Leur capitaine, lui, s'est noyé en voulant rattraper son chapeau emporté par le vent. Un mois plus tard, on ramène son corps à l'île : il est enterré à la Tombe des naufragés, où reposent des marins de toutes les nations.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur les naufrages ; seul « après une lutte acharnée » n'est pas repris). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-le-pain-cuit-sous-le-goemon",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le pain cuit sous le goémon",
    "item": {
      "title": "Le pain cuit sous le goémon",
      "text": "L'été, le pain frais arrive du continent, et un boulanger s'installe même sur l'île. L'hiver, on le cuit soi-même : la pâte est posée sur une plaque de fer chauffée, recouverte d'un chaudron, puis d'une couche de goémon brûlant que l'on renouvelle pendant deux heures. Lucien Boulain, en 1893, le trouve « savoureux, doré ».",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 7) ; récit déjà long. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-ile-de-sein-21-auberges-pour-805-habitants",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "21 auberges pour 805 habitants",
    "item": {
      "title": "21 auberges pour 805 habitants",
      "text": "En 1893, l'île compte 21 auberges pour 805 habitants l'hiver. Lucien Boulain ne s'en étonne pas : le marin y rentre après 12 à 15 heures de mer, souvent trempé, avec pour tout repas un morceau de pain et de lard froid.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (note 6). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-ile-de-sein-refugies-sur-les-toits",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Réfugiés sur les toits",
    "item": {
      "title": "Réfugiés sur les toits",
      "text": "L'île de Sein ne s'élève en moyenne qu'à 1,50 mètre au-dessus de la mer, et des vagues de 20 mètres se forment parfois tout près. Au XIXe siècle, pendant certaines tempêtes, les Sénans ont dû se réfugier sur leurs toits. En août 1865, la mer passe par-dessus les rochers et se précipite dans les ruelles : des maisons sont détruites, et les habitants surpris dans leur sommeil se réfugient sur les toits et dans le clocher. Sous Louis-Philippe déjà, la mer avait envahi l'île en plein jour : le recteur, l'abbé Charles, avait donné l'absolution aux Îliens réfugiés dans le clocher.",
      "note": 8,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-menez-dregan-de-l-adn-dans-des-os-de-400-000-ans",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "De l'ADN dans des os de 400 000 ans",
    "item": {
      "title": "De l'ADN dans des os de 400 000 ans",
      "text": "En Bretagne, les sols acides dissolvent presque toujours les os. Ici, des conditions chimiques exceptionnelles en ont conservé quelques-uns. Trop abîmés pour être identifiés à l'œil, ils ont parlé grâce à l'ADN : on y a reconnu des animaux de la famille des chevaux et des rhinocéros, et d'autres de celle des cerfs et des bovins.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 (doublon du funFact) : intégrée au récit (section essentiel, 4e paragraphe), texte repris en entier. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-menez-dregan-fouiller-avec-l-eau-de-mer",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Fouiller avec l'eau de mer",
    "item": {
      "title": "Fouiller avec l'eau de mer",
      "text": "Pendant les fouilles, chaque objet était positionné au tachéomètre, et tous les sédiments étaient tamisés à l'eau de mer pour ne perdre aucun minuscule éclat de taille.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, paragraphe sur les fouilles). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-menez-dregan-la-mer-a-dix-kilometres",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "La mer à dix kilomètres",
    "item": {
      "title": "La mer à dix kilomètres",
      "text": "Quand les premiers occupants s'installent, le rivage est à une dizaine de kilomètres, sur une plaine aujourd'hui sous 40 mètres d'eau. Depuis leur abri, ces pré-Néandertaliens dominaient une steppe où ils chassaient éléphants, équidés et bovidés.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section essentiel, 3e paragraphe). Le terme « pré-Néandertaliens » n'est pas repris (point à vérifier en réserve : Homo erectus ou pré-Néandertaliens ?), remplacé par « les hommes ». Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-menez-dregan-80-000-ans-entre-deux-visites",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "80 000 ans entre deux visites",
    "item": {
      "title": "80 000 ans entre deux visites",
      "text": "Les fouilles ont livré plus de 150 000 objets et au moins six niveaux d'occupation. Entre deux séjours humains, il s'est parfois écoulé 80 000 ans : au gré des glaciations, la mer revenait noyer la grotte, puis se retirait.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 6 mais fait de contexte : intégrée au récit (section essentiel, paragraphe sur les niveaux d'occupation ; les 150 000 objets y figuraient déjà). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-menez-dregan-un-pin-sylvestre-de-375-000-ans",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Un pin sylvestre de 375 000 ans",
    "item": {
      "title": "Un pin sylvestre de 375 000 ans",
      "text": "Les charbons de bois des foyers racontent le climat. À la fin de la couche 5, il ne reste presque plus que du pin sylvestre : le signe d'une période interglaciaire qui s'achève et du basculement vers le froid.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (section feu, 2e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-menez-dregan-une-necropole-classee-des-1979",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Une nécropole classée dès 1979",
    "item": {
      "title": "Une nécropole classée dès 1979",
      "text": "La nécropole mégalithique de Menez Dregan, sur la route de la Corniche, est classée monument historique par arrêté du 9 avril 1979. Elle appartient au Département du Finistère.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section mégalithes, 2e paragraphe : arrêté du 9 avril 1979, route de la Corniche, propriété du Département). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-menez-dregan-que-veut-dire-menez-dregan",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Que veut dire Menez Dregan ?",
    "item": {
      "title": "Que veut dire Menez Dregan ?",
      "text": "En breton, menez désigne une colline, une hauteur, et sur la côte le plateau de landes qui couronne les falaises. Dregan est plus ancien qu'il n'y paraît : on lit Tregan en 1670. Le nom associe tre(v), un établissement ou un village remontant au haut Moyen Âge, et kann, « blanc, brillant ». L'article breton, sous-entendu à l'oral, a transformé le T en D.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée en partie au récit (section essentiel, 2e paragraphe : menez, plateau de landes, Tregan en 1670, village du haut Moyen Âge). Non repris dans le récit : le détail tre(v) + kann « blanc, brillant » et le passage du T au D par l'article breton. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-menez-dregan-pors-poulhan-le-port-de-la-mare",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Pors Poulhan, le port de la mare",
    "item": {
      "title": "Pors Poulhan, le port de la mare",
      "text": "En breton, le port voisin s'appelle Porzh Poulc'han. Selon l'Office public de la langue bretonne, porzh veut dire « port » et poull « mare, étendue d'eau ». La suite, écrite Poulcazan dès 1426, reste obscure : peut-être kazh, « le chat », ou kaz, « lieu étroit », sans preuve. Un manoir de Poulhan est cité en 1428.",
      "note": 3,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée en partie au récit (section mégalithes, 3e paragraphe : Porzh Poulc'han, « port » et « mare »). Non repris : forme Poulcazan de 1426, hypothèses kazh « chat » / kaz « lieu étroit », manoir de Poulhan cité en 1428. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-menez-dregan-treouzien-le-val-de-gouzien",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Tréouzien, le val de Gouzien",
    "item": {
      "title": "Tréouzien, le val de Gouzien",
      "text": "Le moulin de Tréouzien, sur le sentier, porte un nom très ancien : on lit Tnougouzien en 1426. Selon l'Office public de la langue bretonne, il associe tnou, « val », et Gouzien, un vieux nom de personne. Pour les toponymistes Bernard Tanguy et Albert Deshayes, c'est ce même nom qui expliquerait Gwaien, le nom breton d'Audierne et du Goyen.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (section mégalithes, 4e paragraphe), texte repris en entier. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-menez-dregan-un-sanctuaire-druidique",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Un « sanctuaire druidique »",
    "item": {
      "title": "Un « sanctuaire druidique »",
      "text": "En 1844, le chevalier de Fréminville décrit la nécropole comme un « sanctuaire druidique », une enceinte de 78,40 mètres sur 39,20. Alexis Grenot la fouille en 1870-1871. Le site sert pourtant de carrière de pierres jusque dans les années 1970. Michel Le Goffic le fouille de 2000 à 2007. Le cairn mesure 42 mètres sur 11.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section mégalithes, 2e paragraphe), texte repris en entier. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-menez-dregan-deux-cargos-coules-en-1918",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Deux cargos coulés en 1918",
    "item": {
      "title": "Deux cargos coulés en 1918",
      "text": "Le 3 août 1918, le sous-marin allemand UB-88 coule deux cargos américains, le Lake Portage et le Berwind, au sud de Pors Poulhan. Le Berwind sombre vite : quatre morts. Des bateaux français recueillent le reste de l'équipage.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : fusionnée dans « Deux guerres au large de Pors Poulhan ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-menez-dregan-sauves-par-des-pecheurs",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Sauvés par des pêcheurs",
    "item": {
      "title": "Sauvés par des pêcheurs",
      "text": "Le 20 mars 1944, un bombardier abattu tombe au large de Plouhinec. Ses aviateurs sont sauvés par l'équipage du bateau de pêche L'Avant-Garde, parti de Pors Poulhan à leur secours.",
      "note": 6,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 6 : fusionnée dans « Deux guerres au large de Pors Poulhan ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-ar-men-ceintures-de-sauvetage-obligatoires",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "Ceintures de sauvetage obligatoires",
    "item": {
      "title": "Ceintures de sauvetage obligatoires",
      "text": "Pour percer la roche, des marins sénans débarquaient sur le récif munis de ceintures de sauvetage. Pendant qu'ils travaillaient, une embarcation croisait tout près pour repêcher ceux que les lames emportaient.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : version courte publiée (note 3) remplacée par la version longue du fichier (manuscrit Lacroix, résumé par Boulain), renommée « Un seul mort sur le chantier », note 8. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-ar-men-une-pierre-de-sculpteur",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "Une pierre de sculpteur",
    "item": {
      "title": "Une pierre de sculpteur",
      "text": "La base du phare est en kersantite, une pierre au grain fin et serré extraite des carrières de la région de Daoulas, et les fondations ont été maçonnées avec un mortier gâché à l'eau de mer.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-ar-men-une-lentille-sur-un-bain-de-mercure",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "Une lentille sur un bain de mercure",
    "item": {
      "title": "Une lentille sur un bain de mercure",
      "text": "Pour tourner avec précision, l'optique d'Ar-Men flottait sur un bain de mercure. En 2019, il a été remplacé par des roulements à billes dans un bain d'huile. La lanterne, démontée en 2022 et restaurée dans les ateliers de Brest, a retrouvé sa place entre 2025 et 2026.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section gardiens, nouveau paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-ar-men-quatorze-ans-de-chantier",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "Quatorze ans de chantier",
    "item": {
      "title": "Quatorze ans de chantier",
      "text": "Selon l'Inventaire, le phare a été construit entre juin 1867 et août 1881, sur les plans de l'ingénieur Georges de Joly. Il est protégé monument historique, soubassement compris (inscrit le 31 décembre 2015, puis classé le 20 avril 2017), sur le rocher d'Ar-Men à l'extrémité ouest de la chaussée de Sein."
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (essentiel : dates d'inscription et de classement ; chantier : juin 1867 - août 1881, plans de Georges de Joly). Sources : celles de la fiche.",
    "score": 0
  },
  {
    "id": "eq-phare-ar-men-les-quatre-premiers-gardiens",
    "place": "phare-ar-men",
    "type": "anecdote",
    "title": "Les quatre premiers gardiens",
    "item": {
      "title": "Les quatre premiers gardiens",
      "text": "Le 18 février 1881, le feu d'Ar-Men est allumé pour la première fois par les quatre premiers gardiens nommés : Jules Vénec, Germain Fouquet, Alain Menou et Michel Le Noret. La date est symbolique : presque un an jour pour jour après la mort du concepteur du phare, Léonce Reynaud, le 14 février 1880."
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier) ; « La date est symbolique » non repris (c'est une interprétation). Sources : celles de la fiche.",
    "score": 0
  },
  {
    "id": "eq-phare-sein-un-bout-de-phare-a-lille",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Un bout de phare à Lille",
    "item": {
      "title": "Un bout de phare à Lille",
      "text": "La pierre offerte au général de Gaulle en 1946 sert aujourd'hui de socle à l'effigie du Général, sous les fenêtres de sa maison natale à Lille.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite et gardée (contexte de 1946 ajouté depuis le funFact, note 6 → 7, thème insolite → guerres). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-sein-une-tete-noire",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Une tête noire",
    "item": {
      "title": "Une tête noire",
      "text": "En 1876, la partie haute du premier phare est peinte en noir, sur 12 mètres de hauteur.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur le premier phare). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-sein-le-premier-tout-en-granite",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Le premier tout en granite",
    "item": {
      "title": "Le premier tout en granite",
      "text": "Le phare de 1839, en granit rose, est le premier phare entièrement bâti en granite. Peint en blanc, sa partie haute est passée au noir en 1876.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit en partie (granit rose, peint en blanc, haut passé au noir en 1876) ; l'affirmation « premier phare entièrement bâti en granite » n'est pas reprise faute de source précise (voir doutes). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-sein-un-enclos-grand-comme-un-quartier",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Un enclos grand comme un quartier",
    "item": {
      "title": "Un enclos grand comme un quartier",
      "text": "Autour de la tour, l'enclos du phare couvre 8 375 m² : de vastes logements de gardiens, des ateliers, des locaux techniques et la centrale électrique de l'île.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur l'enclos et la centrale). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-sein-l-eau-et-la-lumiere-de-l-ile",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "L'eau et la lumière de l'île",
    "item": {
      "title": "L'eau et la lumière de l'île",
      "text": "Le phare n'éclaire pas que la mer : sa centrale électrique alimente l'île, et une station de désalinisation fournit l'eau douce aux habitants.",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Le phare qui alimente l'île ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-sein-un-nouveau-chapitre",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Un nouveau chapitre",
    "item": {
      "title": "Un nouveau chapitre",
      "text": "Le phare a été confié au Conservatoire du littoral en 2020. Le projet prévoit un lieu de visite, des gîtes patrimoniaux et des logements pour les ouvriers de passage. On peut y grimper de juin à septembre : 249 marches pour une vue imprenable sur le raz de Sein.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, dernier paragraphe) ; « vue imprenable » devient « la vue sur le raz de Sein ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-sein-quatre-eclats-toutes-les-25-secondes",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Quatre éclats toutes les 25 secondes",
    "item": {
      "title": "Quatre éclats toutes les 25 secondes",
      "text": "Le feu blanc d'origine du phare actuel lance quatre éclats groupés toutes les 25 secondes, visibles à plus de 27 milles. Le phare est inscrit monument historique depuis le 31 décembre 2015, avec les façades et toitures de ses bâtiments annexes.",
      "note": 2,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, paragraphe sur le phare actuel ; l'inscription de 2015 y figurait déjà). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-phare-sein-le-phare-de-goulenez",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Le phare de Goulenez",
    "item": {
      "title": "Le phare de Goulenez",
      "text": "Pour le Conservatoire du littoral, le grand phare est le phare de Goulenez, à la pointe ouest de l'île. Le site qu'il gère autour couvre 25 hectares.",
      "note": 3,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, 1er et dernier paragraphes). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-sein-des-facades-refaites-avec-france-relance",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Des façades refaites avec France Relance",
    "item": {
      "title": "Des façades refaites avec France Relance",
      "text": "Dans le cadre du plan France Relance, les façades du phare et des bâtiments voisins ont été réhabilitées. La partie gîte patrimonial du projet est estimée à 600 000 euros.",
      "note": 2,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, dernier paragraphe). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-phare-sein-des-homards-au-pied-du-phare",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Des homards au pied du phare",
    "item": {
      "title": "Des homards au pied du phare",
      "text": "En 1976, la coopérative de l'île construit une écloserie à homards près du grand phare. Le site laisse de la place pour s'agrandir. Elle fonctionne de 1978 à 1986, sans atteindre ses objectifs : l'eau est trop froide.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite et gardée (chiffres de l'écloserie repris de la fiche île de Sein, même source Archives du Finistère ; note 6 → 7). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-sein-un-phare-reclame-des-1814",
    "place": "phare-sein",
    "type": "anecdote",
    "title": "Un phare réclamé dès 1814",
    "item": {
      "title": "Un phare réclamé dès 1814",
      "text": "En novembre 1814, le député Delattre demande un phare sur l'île de Sein. Un mois plus tard, le directeur général des Ponts et Chaussées appuie la demande : autour de « l'île des Saints », des roches s'avancent loin en mer et causent de fréquents naufrages. Les troubles politiques arrêtent les études. Le programme de 1825 prévoit un phare de deuxième ordre, puis les études de 1831 réclament un feu de premier ordre. L'adjudication est accordée en 1836 à un entrepreneur de Morlaix, Michel Piquemard.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (L'essentiel, 2e paragraphe, nouveau). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-tevennec-15-ans-de-service-le-record-du-phare",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "15 ans de service : le record du phare",
    "item": {
      "title": "15 ans de service : le record du phare",
      "text": "Alors que la plupart des gardiens ne restaient que quelques mois, Corentin Coquet a tenu quinze ans à Tévennec, de 1881 à 1896 : le record absolu du phare. Viennent ensuite les Quéméré, cinq ans, de 1900 à 1905, avec leur vache venue de Sein.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « 23 gardiens, un seul record » (les Quéméré et leur vache restent dans le récit, le funFact et l'anecdote « Cinq ans sur une terrasse de quatre mètres »). Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-phare-tevennec-une-succession-jamais-vue",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Une succession jamais vue",
    "item": {
      "title": "Une succession jamais vue",
      "text": "Tévennec devait être servi par un seul gardien. En trente-cinq ans, dix-neuf gardiens et quatre gardiennes y sont pourtant nommés, sans compter les auxiliaires et les remplaçants. Selon les auteurs, aucun phare de quatrième ordre en France n'avait connu une telle succession depuis la création du service des Phares.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « 23 gardiens, un seul record ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-phare-tevennec-une-maison-de-vacances-en-plein-raz",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Une maison de vacances en plein raz",
    "item": {
      "title": "Une maison de vacances en plein raz",
      "text": "La maison accolée à la tour s'inspire des villas de bord de mer, un modèle bien peu adapté à un rocher aussi exposé. Pour la DRAC, cette « erreur d'appréciation » de l'administration centrale a fait de Tévennec l'un des phares les plus difficiles à vivre de Bretagne.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Une villa de bord de mer en plein raz ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-phare-tevennec-deux-ou-trois-fois-a-terre-par-an",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Deux ou trois fois à terre par an",
    "item": {
      "title": "Deux ou trois fois à terre par an",
      "text": "Léonce Reynaud, directeur des Phares, croyait l'îlot facile d'accès et agréable à vivre. Il y fait bâtir en 1869 une maison-phare de sa conception. Son gardien permanent n'a le droit de revenir à terre que deux ou trois fois par an.",
      "note": 8,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Une villa de bord de mer en plein raz ». Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-phare-tevennec-sans-inauguration",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Sans inauguration",
    "item": {
      "title": "Sans inauguration",
      "text": "Pas de ministre ni de discours : un simple avis aux navigateurs annonce que le feu sera allumé le 15 mars 1875 à minuit. Un contraste saisissant avec les fêtes données pour d'autres phares.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-tevennec-mefie-toi-du-tevennec",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "« Méfie-toi du Tévennec »",
    "item": {
      "title": "« Méfie-toi du Tévennec »",
      "text": "Le vieil adage sénan rappelle que le plateau rocheux caché sous le rocher barre la sortie nord du raz : tout navire en panne, pris par le courant de flot, y était inévitablement porté.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-tevennec-le-cri-du-rocher-explique",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Le cri du rocher expliqué",
    "item": {
      "title": "Le cri du rocher expliqué",
      "text": "À la fin des années 1980, deux plongeurs avancent une explication aux bruits inquiétants entendus sur l'îlot : la mer s'engouffrerait dans un tunnel sous-marin d'une vingtaine de mètres qui traverse le rocher de part en part.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section légende, 3e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-tevennec-5-5-watts-pour-le-raz",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "5,5 watts pour le raz",
    "item": {
      "title": "5,5 watts pour le raz",
      "text": "Le phare fonctionne aujourd'hui grâce à un générateur solaire, installé en 1994, et à une lampe LED de 5,5 watts. Elle porte pourtant à 9,5 milles dans le secteur blanc.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 5e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-tevennec-un-chantier-de-sauvetage",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Un chantier de sauvetage",
    "item": {
      "title": "Un chantier de sauvetage",
      "text": "En 2022, la DIRM est lauréate du FIM, un fonds pour les monuments historiques, pour restaurer le phare. Les travaux, élaborés avec la DRAC, ont commencé en 2023 et s'étalent sur plusieurs années.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 6e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-tevennec-bati-avec-son-propre-rocher",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Bâti avec son propre rocher",
    "item": {
      "title": "Bâti avec son propre rocher",
      "text": "La tour carrée, de 11 mètres de haut et 2,40 mètres de côté, a été construite en grande partie avec des pierres extraites de l'îlot lui-même.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 3e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-tevennec-les-ouvriers-d-ar-men-en-renfort",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Les ouvriers d'Ar-Men en renfort",
    "item": {
      "title": "Les ouvriers d'Ar-Men en renfort",
      "text": "Les chantiers de Tévennec, commencé en 1869, puis de la Vieille servaient aussi à occuper les équipes d'Ar-Men quand le mauvais temps les empêchait de travailler sur leur rocher.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-phare-tevennec-du-gaz-avant-l-automatisme",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Du gaz avant l'automatisme",
    "item": {
      "title": "Du gaz avant l'automatisme",
      "text": "Le feu passe au gaz le 10 novembre 1898, puis devient automatique le 7 février 1910. En 1939, un feu auxiliaire scintillant, blanc et rouge, est ajouté au sommet de la tourelle.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 5e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-tevennec-une-croix-de-pierre-puis-de-fer",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Une croix de pierre, puis de fer",
    "item": {
      "title": "Une croix de pierre, puis de fer",
      "text": "Selon les Archives du Finistère, la première croix dressée sur l'îlot était en pierre. Brisée par la tempête, elle a été remplacée par une croix de fer, « comme pour conjurer le site ». Depuis la mer, on monte au phare par un escalier taillé dans le rocher.",
      "note": 4,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (croix : section légende, 2e paragraphe ; escalier : section essentiel, 3e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-tevennec-dix-ans-pour-le-restaurer",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Dix ans pour le restaurer",
    "item": {
      "title": "Dix ans pour le restaurer",
      "text": "La Société nationale pour le patrimoine des phares et balises a signé avec l'État une convention qui l'autorise à occuper l'îlot pendant dix ans, à condition de restaurer le logement des gardiens. Selon les Archives du Finistère, le phare pourrait ensuite devenir une résidence d'artistes.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 6e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-tevennec-le-grand-stevennet",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Le Grand Stevennet",
    "item": {
      "title": "Le Grand Stevennet",
      "text": "Sur les cartes du XVIIIe siècle, le rocher s'appelle « le Grand Stevennet ». Le nom « Le Tévennec » apparaît au XIXe siècle sur les cartes de Beautemps-Beaupré.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 1er paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-tevennec-un-cargo-de-charbon",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "Un cargo de charbon",
    "item": {
      "title": "Un cargo de charbon",
      "text": "Le 11 juillet 1897, le vapeur Jules Chagot, chargé de charbon, coule entre la Vieille et Tévennec. L'équipage est sauvé. Des pièces de l'épave sont exposées au musée de l'île de Sein.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-tevennec-de-l-enfer-au-lieu-maudit",
    "place": "phare-tevennec",
    "type": "anecdote",
    "title": "De « l'Enfer » au « lieu maudit »",
    "item": {
      "title": "De « l'Enfer » au « lieu maudit »",
      "text": "Le rocher portait déjà le surnom d'« Enfer ». Avec le phare, l'imagination populaire le soupçonne d'abriter des fantômes, et il gagne un second surnom : « lieu maudit ».",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section légende, 1er paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-vieille-1-000-francs-par-sauveteur",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "1 000 francs par sauveteur",
    "item": {
      "title": "1 000 francs par sauveteur",
      "text": "Les six sauveteurs de 1926 reçoivent chacun 1 000 francs du gouvernement d'Aristide Briand, et trois d'entre eux la médaille de la Société centrale de sauvetage des naufragés.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 5e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-le-mat-arrache",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Le mât arraché",
    "item": {
      "title": "Le mât arraché",
      "text": "Le 10 mars 2008, une violente tempête arrache le mât de charge qui servait à hisser hommes et vivres. Il n'a jamais été remplacé.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 6e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-vieille-une-lanterne-en-helicoptere",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Une lanterne en hélicoptère",
    "item": {
      "title": "Une lanterne en hélicoptère",
      "text": "À l'été 2019, la lanterne posée en 1886, qui prenait l'eau, a été enlevée par hélicoptère pour être restaurée à Brest.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 6e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-un-chantier-juge-presque-impossible",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Un chantier jugé presque impossible",
    "item": {
      "title": "Un chantier jugé presque impossible",
      "text": "Dès 1861, la Commission des phares réclame un feu sur la Vieille. En 1872, le directeur du service des phares envisage carrément l'abandon du projet, tant l'accostage est difficile, et l'on préfère se concentrer sur Ar-Men. Un crédit de 100 000 francs n'est voté qu'en avril 1882.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier, paragraphes 1 et 2). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-vieille-eteint-pendant-la-guerre",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Éteint pendant la guerre",
    "item": {
      "title": "Éteint pendant la guerre",
      "text": "Le 21 janvier 1944, le feu de la Vieille est évacué. Il ne se rallume que le 1er juin 1945.",
      "note": 4,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 6e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-vieille-une-voix-dans-la-brume",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Une voix dans la brume",
    "item": {
      "title": "Une voix dans la brume",
      "text": "Depuis le 15 novembre 1913, le phare a aussi une voix : un signal de brume. Son vibrateur émet deux sons puis un, toutes les soixante secondes.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section architecture, 3e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-vieille-le-cousin-des-triagoz",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Le cousin des Triagoz",
    "item": {
      "title": "Le cousin des Triagoz",
      "text": "Après deux ans d'études, on retient pour la Vieille une tour inspirée de celle des Triagoz, dans les Côtes-d'Armor. Trois ingénieurs se succèdent sur le chantier, mené de 1882 à 1887 : Victor Fenoux, Armand Considère et Armand Miniac.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier, 2e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-vieille-une-grue-pour-la-releve",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Une grue pour la relève",
    "item": {
      "title": "Une grue pour la relève",
      "text": "En 1926, une grue « Temperley » change la vie des gardiens : jusque-là, la relève se faisait en accostant directement sur le rocher.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-branche-sur-l-ile-de-sein",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Branché sur l'île de Sein",
    "item": {
      "title": "Branché sur l'île de Sein",
      "text": "En 1992, le phare est relié électriquement à l'île de Sein, trois ans avant son automatisation. Son signal, trois occultations blanc, rouge et vert toutes les 12 secondes, date de 1939 : il porte à 17 milles en blanc et 13 milles en rouge et vert.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (1992 : section essentiel, 6e paragraphe ; signal : section architecture, 3e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-vieille-monument-historique",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Monument historique",
    "item": {
      "title": "Monument historique",
      "text": "Le phare de la Vieille est inscrit monument historique depuis le 31 décembre 2015, en totalité, soubassement compris.",
      "note": 2,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-phare-vieille-l-ile-de-sein-base-arriere-du-chantier",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "L'île de Sein, base arrière du chantier",
    "item": {
      "title": "L'île de Sein, base arrière du chantier",
      "text": "Pendant les travaux, l'île de Sein sert de relais. Le conducteur des travaux y habite, les ouvriers y embarquent, et les pierres y sont stockées avant d'être portées jusqu'au rocher, puis hissées sur le chantier avec un mât de charge. Ar-Men, l'autre grand chantier du moment, est à quelque 18 kilomètres.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier, paragraphes 3 et 4). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-une-pierre-de-sculpteur",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Une pierre de sculpteur",
    "item": {
      "title": "Une pierre de sculpteur",
      "text": "Le kersanton des angles et des encadrements est une pierre de sculpteur, au grain fin et serré. Il vient des carrières du canton de Daoulas, dans l'arrondissement de Brest.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section architecture, 1er paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-vieille-la-releve-en-canot-de-peche",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "La relève en canot de pêche",
    "item": {
      "title": "La relève en canot de pêche",
      "text": "Jusque dans les années 1930, la relève des gardiens se fait depuis le port de Bestrée, à Plogoff. Ce sont de petits canots de pêcheurs qui tentent d'approcher le rocher. Des vedettes motorisées des Phares et Balises prennent ensuite le relais.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-isoles-par-la-tempete-de-1929",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Isolés par la tempête de 1929",
    "item": {
      "title": "Isolés par la tempête de 1929",
      "text": "En décembre 1929, une tempête de plusieurs jours isole les gardiens de la Vieille. Le cargo danois Aclene fait naufrage près du Loch, entre la pointe du Raz et Plogoff. Selon le journal Le Matin, la côte est couverte d'épaves sur 10 km.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 5e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-au-petrole-jusqu-en-1995",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Au pétrole jusqu'en 1995",
    "item": {
      "title": "Au pétrole jusqu'en 1995",
      "text": "Le feu brûle de l'huile minérale à partir de 1887, puis de la vapeur de pétrole à partir de 1898. Il fonctionne ainsi jusqu'au début de 1995. Les groupes électrogènes servent seulement à la vie des gardiens. Deux vedettes des Phares et Balises, la Blodwen et la Velléda, viennent les ravitailler.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (feu : section architecture, 3e paragraphe ; vedettes : section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-vieille-le-chantier-reporte-a-cause-d-ar-men",
    "place": "phare-vieille",
    "type": "anecdote",
    "title": "Le chantier reporté à cause d'Ar-Men",
    "item": {
      "title": "Le chantier reporté à cause d'Ar-Men",
      "text": "Le 14 janvier 1873, la commission des Phares confirme qu'il faut attendre : les difficultés de la Vieille sont exceptionnelles, et le chantier comparable d'Ar-Men est déjà en cours. Le projet n'est repris qu'après l'allumage d'Ar-Men, en février 1881.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chantier, paragraphes 1 et 2). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-beg-ar-milier-au-cap-depuis-mille-ans",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Beg ar Milier, au Cap depuis mille ans",
    "item": {
      "title": "Beg ar Milier, au Cap depuis mille ans",
      "text": "En breton, la pointe s'appelle Beg ar Milier, beg voulant dire « pointe ». Et sa commune, Beuzec-Cap-Sizun, porte la mention du Cap depuis la première moitié du XIe siècle, sous la forme latine Capsidum : en breton, le Cap se dit Ar C'hab, du latin caput, « tête ». Sur la pointe, au sud-ouest du phare, un minuscule vallon encaissé dans la falaise s'appelle Ar San, « le conduit » ou « le ruisseau ».",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée en partie au récit (section essentiel : Beg ar Milier, beg « pointe »). Non repris : Capsidum (XIe siècle), Ar C'hab du latin caput, le vallon Ar San. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-du-millier-le-bateau-de-pierre-de-saint-conogan",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Le bateau de pierre de saint Conogan",
    "item": {
      "title": "Le bateau de pierre de saint Conogan",
      "text": "Sur la lande, à environ 500 mètres de la falaise, gît un énorme bloc de granit de huit mètres de long, 2,20 mètres de haut et trois de large, posé sur une pierre en travers. Il pèse une vingtaine de tonnes. La légende en a fait le vaisseau de pierre de saint Conogan. Pour l'archéologue Pierre-Roland Giot, ce serait plutôt un menhir couché… qui n'aurait jamais été dressé. Aucun panneau ne l'indique : il faut le chercher. Sa légende est inscrite à l'Inventaire du patrimoine culturel immatériel en France.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 (doublon du funFact et de la section légende) : intégrée au récit (section conogan, 1er et 5e paragraphes : 500 m, dimensions, pierre en travers, 20 t, aucun panneau, avis de Giot, inscription à l'Inventaire PCI). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-sorti-des-broussailles",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Sorti des broussailles",
    "item": {
      "title": "Sorti des broussailles",
      "text": "Après l'achat du site par le Conservatoire du littoral, à partir de 1984, le bateau de pierre, envahi par la végétation, a été dégagé dans les années 1990. Il fait depuis partie d'un circuit de randonnée, « le sentier des Korrigans », avec le moulin et le phare.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel : achat par le Conservatoire à partir de 1984 ; section conogan : dégagé dans les années 1990, sentier des Korrigans). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-du-millier-des-meules-venues-d-ailleurs",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Des meules venues d'ailleurs",
    "item": {
      "title": "Des meules venues d'ailleurs",
      "text": "Les meules du moulin de Kériolet ne sont pas d'origine : elles ont été récupérées au moulin de Lochrist.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section moulin). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-du-millier-un-bois-abattu-pour-rendre-la-lande",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Un bois abattu pour rendre la lande",
    "item": {
      "title": "Un bois abattu pour rendre la lande",
      "text": "En octobre 2020, un bois de cyprès vieillissants a été abattu au-dessus du vallon de Kériolet. Les arbres menaçaient les promeneurs et avaient obligé à dévier le GR34 en 2018. La coupe doit permettre aux landes sèches atlantiques, un milieu d'intérêt européen, de reprendre leur place.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil, non intégrée (récit déjà long). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-une-fougere-tropicale",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Une fougère tropicale",
    "item": {
      "title": "Une fougère tropicale",
      "text": "À la limite des hautes mers, dans les fissures de la falaise, pousse la doradille marine, une fougère à l'écologie tropicale. Plus haut, perce-pierre et cochléaire résistent aux embruns grâce à leurs tissus épais.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, non intégrée (récit déjà long). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-du-millier-phoques-et-dauphins-en-face",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Phoques et dauphins en face",
    "item": {
      "title": "Phoques et dauphins en face",
      "text": "Depuis les pointes du nord du Cap Sizun, on peut observer les mammifères marins de la baie de Douarnenez : phoque gris, dauphin commun, grand dauphin, dauphin de Risso, marsouin ou globicéphale.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section reserve, 3e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-63-hectares-proteges",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "63 hectares protégés",
    "item": {
      "title": "63 hectares protégés",
      "text": "Le Conservatoire du littoral protège 63,59 hectares à la pointe du Millier. Les pointes du nord du Cap Sizun ont servi de refuges aux hommes à l'âge du fer.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : 63,59 hectares intégrés au récit (section essentiel) ; « refuges de l'âge du fer » repris dans la nouvelle anecdote « Le vieux château de Beuzec ». Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-un-phare-reclame-par-les-pecheurs",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Un phare réclamé par les pêcheurs",
    "item": {
      "title": "Un phare réclamé par les pêcheurs",
      "text": "Dans les années 1870, les pêcheurs de Douarnenez n'avaient aucun moyen d'éviter, de nuit, les écueils du Bouc et de la Basse Vieille en rentrant au port. Ils voulaient un feu sur le cap de la Chèvre ; la commission nautique réunie en 1876 préfère la côte sud de la baie, et choisit la pointe du Millier plutôt que celle de Luguenez.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 6 mais fait de contexte : intégrée au récit (section phare, 1er paragraphe), texte repris en entier. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pointe-du-millier-bag-sant-konogan",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Bag Sant Konogan",
    "item": {
      "title": "Bag Sant Konogan",
      "text": "En breton, le bateau de pierre s'appelle Bag Sant Konogan, « la barque de saint Conogan ». L'Office public de la langue bretonne le décrit comme une pierre couchée qui a l'aspect d'une coque de bateau : pour les spécialistes, un menhir abandonné.",
      "note": 3,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : nom breton intégré au récit (section conogan, 1er paragraphe). Non repris : la description de l'Office public de la langue bretonne (pierre couchée à l'aspect de coque, « un menhir abandonné » ; l'avis de Giot, menhir jamais dressé, est dans le récit). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-le-moulin-de-la-cote",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Le moulin de la côte",
    "item": {
      "title": "Le moulin de la côte",
      "text": "En breton, le moulin de Kériolet se dit Meilh Gerioled : meilh est la forme cornouaillaise de milin, « moulin ». Selon des habitants interrogés par l'Office public de la langue bretonne, il y avait deux moulins à cet endroit, aussi appelé Meilh an Aod, « le moulin de la côte ». Kerioled pourrait venir d'un vieux nom breton, Riuuoret, formé sur uuored, « secours », comme le suggère la forme Keryoret de 1617.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, non intégrée (Meilh Gerioled, Meilh an Aod, deux moulins, étymologie Riuuoret / Keryoret 1617). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-du-millier-95-ares-de-lande",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "95 ares de lande",
    "item": {
      "title": "95 ares de lande",
      "text": "Pour bâtir le phare, l'État achète 95 ares de lande à la ferme voisine de Kériolet. Le chantier est confié à Eugène Guillerm (ou Guillerme), entrepreneur à Pont-l'Abbé, qui l'accepte le 2 août 1879. La réception définitive des travaux a lieu le 5 avril 1882.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : seule la date d'adjudication (2 août 1879) est dans le récit (section phare). Non repris : 95 ares achetés à la ferme de Kériolet, Eugène Guillerm (ou Guillerme) de Pont-l'Abbé, réception le 5 avril 1882. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-millier-une-citerne-et-une-etable",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Une citerne et une étable",
    "item": {
      "title": "Une citerne et une étable",
      "text": "Au pignon ouest, une citerne voûtée de 10 mètres cubes recueillait l'eau. Contre l'autre pignon s'adossait un petit bâtiment qui servait de lieux d'aisance et d'étable. Le garde-corps de la plate-forme du feu porte la date de 1880, et le toit de zinc de la lanterne une girouette à double flèche.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil, non intégrée. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-du-millier-la-fete-de-la-mer",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "La fête de la mer",
    "item": {
      "title": "La fête de la mer",
      "text": "Chaque été, en août, Pors-Lanvers organise la fête de la mer : sorties en mer avec la SNSM, poisson fumé, fabrication de casiers, chants de marins et randonnées sur le GR 34.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil, non intégrée (information pratique, pourrait aller dans practical). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-du-raz-l-enfer-de-plogoff",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "L'Enfer de Plogoff",
    "item": {
      "title": "L'Enfer de Plogoff",
      "text": "Sous la pointe, la mer a creusé le Trou de l'Enfer, un gouffre où elle s'engouffre de trois côtés. Un tunnel d'une soixantaine de mètres traverse même la pointe d'est en ouest. La tradition voulait que le flot y dépose les noyés. Surtout, n'y descendez jamais : l'accès est extrêmement dangereux.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 5e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pointe-du-raz-la-baie-des-trepasses-ou-de-la-source",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "La baie des Trépassés… ou de la source ?",
    "item": {
      "title": "La baie des Trépassés… ou de la source ?",
      "text": "Juste au nord, la baie des Trépassés devrait son nom aux corps de naufragés que les courants rejetaient sur la plage, ou aux druides morts qui y embarquaient pour l'île de Sein. L'explication la plus sérieuse, appuyée par le cadastre ancien, serait une erreur de traduction : Bae an Avon, « la baie de la source », serait devenue Bae an Anaon, « la baie des âmes ».",
      "note": 7,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : doublon : le sujet est raconté en détail dans la fiche baie des Trépassés (section « Le nom ») ; battue par des candidates notées 8, la baie reste citée deux fois dans le récit. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-pointe-du-raz-de-la-pointe-du-raz-a-venise",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "De la pointe du Raz à Venise",
    "item": {
      "title": "De la pointe du Raz à Venise",
      "text": "Le sentier européen de grande randonnée E5 part d'ici et rejoint Venise, 3 050 kilomètres plus loin. Moins ambitieux, le GR34, le sentier des douaniers, passe lui aussi par la pointe.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil ; le fait E5 reste dans « Ce qui le rend unique » (records) et le GR34 dans la rubrique pratique « À pied ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-du-raz-deux-millions-de-pieds",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Deux millions de pieds",
    "item": {
      "title": "Deux millions de pieds",
      "text": "En 1994, la télévision constate que, passé le sémaphore, la lande n'existe plus, piétinée par deux millions de pieds chaque année. Pour la faire revenir, on a canalisé les visiteurs, semé des landes pilées et transplanté des mottes de végétation.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section label, 3e et 4e paragraphes). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-du-raz-au-bout-de-45-ans",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "« Au bout de 45 ans »",
    "item": {
      "title": "« Au bout de 45 ans »",
      "text": "Quand la pointe est réhabilitée, commerces et hôtels doivent partir. « Au bout de 45 ans, croyez-moi que j'éprouve beaucoup beaucoup de tristesse », confie Marie Le Coz à la télévision. L'opération est annoncée à 40 millions de francs en 1994 ; elle en coûtera finalement près de 70, selon Serge Duigou et Jean-Michel Le Boulanger.",
      "note": 6,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section label, 4e paragraphe, avec le coût tranché 40 → 70 millions). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pointe-du-raz-une-veille-jour-et-nuit",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Une veille jour et nuit",
    "item": {
      "title": "Une veille jour et nuit",
      "text": "En 2023, le sémaphore reçoit une nouvelle chambre de veille aux larges baies vitrées. Avec Saint-Mathieu et Penmarc'h, il fait partie des 36 sémaphores français de première catégorie, qui surveillent en permanence, à vue et à la radio, la chaussée de Sein et les baies de Douarnenez et d'Audierne.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit en partie (section essentiel, 4e paragraphe : première catégorie, zones surveillées) ; non repris : la chambre de veille de 2023 et la comparaison avec Saint-Mathieu et Penmarc'h. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-du-raz-un-nom-venu-des-vikings",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Un nom venu des Vikings",
    "item": {
      "title": "Un nom venu des Vikings",
      "text": "En breton, la pointe s'appelle Beg ar Raz : beg, « la pointe », et raz, « le courant rapide ». Mais le mot raz est lui-même un emprunt au français, issu du vieux norrois rás par le vieux normand : il est de la même famille que l'anglais race, « course »."
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 (non notée, doublon du récit) : intégrée au récit (section essentiel, 1er et 2e paragraphes : beg = « la pointe », emprunt au français, anglais race). Sources : celles de la fiche.",
    "score": 0
  },
  {
    "id": "eq-pointe-du-raz-la-centrale-qui-n-a-jamais-vu-le-jour",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "La centrale qui n'a jamais vu le jour",
    "item": {
      "title": "La centrale qui n'a jamais vu le jour",
      "text": "Dans une crique de la face sud, à un kilomètre de la pointe, une source, Feunteun aod, « la fontaine de la côte », servait autrefois à ravitailler en eau les navires, car la mer y est très profonde près du rivage. C'est justement cette profondeur qui fit choisir Plogoff par EDF pour une centrale nucléaire : un petit port devait y accueillir l'énorme chaudière. De 1976 à 1981, la mobilisation des habitants est massive : les 9, 10 et 11 juin 1976, ils dressent jour et nuit des barrages pour empêcher les sondages géologiques d'EDF à Feunteun-Aod. Pendant l'enquête d'utilité publique, du 31 janvier au 14 mars 1980, on bâtit des barricades et l'on se retrouve chaque jour à la « messe de 17 h » ; le 16 mars, 50 000 personnes convergent à la pointe du Raz pour « fêter » la fin de l'enquête. Après l'élection de François Mitterrand, Louis Le Pensec, nouveau ministre de la Mer, annonce fin mai 1981 l'abandon du projet, confirmé par le Conseil des ministres le 3 juin.",
      "note": 8,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « La centrale qui n'a jamais vu le jour » (bergerie de 1979, Fontanao 1321, graffitis) ; la chronologie de la lutte passe en résumé dans le récit (section label, 2e paragraphe) et reste détaillée dans la frise ; non repris mot pour mot : les barricades de l'enquête et le nom de Louis Le Pensec (présents dans la frise pour la date). Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-pont-croix-le-seminaire-sauve-par-stephane-bern",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Le séminaire sauvé par Stéphane Bern",
    "item": {
      "title": "Le séminaire sauvé par Stéphane Bern",
      "text": "Le petit séminaire, installé au XIXe siècle dans l'ancien couvent des Ursulines, a été racheté par la commune en 2015. Soutenue par la Mission Patrimoine, sa rénovation, 1,7 million d'euros, s'est achevée en 2024 et a été inaugurée par Stéphane Bern. On y trouve désormais des logements, un cabinet médical et un centre musical et culturel.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section ruelles, paragraphe sur le petit séminaire). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pont-croix-une-date-cachee-derriere-la-chaire",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Une date cachée derrière la chaire",
    "item": {
      "title": "Une date cachée derrière la chaire",
      "text": "Derrière la chaire, une inscription en minuscules gothiques porte « …ANNO MCCII », l'an 1202 : un indice de l'ancienneté de l'église, que les historiens datent du XIIIe siècle.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section roscudon, 1er paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pont-croix-le-donateur-dans-le-vitrail",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Le donateur dans le vitrail",
    "item": {
      "title": "Le donateur dans le vitrail",
      "text": "Vers 1290, Sinquin de Pont-Croix fit agrandir l'église. Une enquête de 1403 rapporte que son portrait, offrant l'édifice à la Vierge, figurait dans la grande verrière du chœur.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (essayée dans le récit, retirée pour ne pas l'allonger). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pont-croix-un-port-pour-la-haute-mer",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Un port pour la haute mer",
    "item": {
      "title": "Un port pour la haute mer",
      "text": "Aux grandes marées, les bateaux remontaient le Goyen jusqu'à Pont-Croix. Du XIVe au XIXe siècle, ce port à l'abri des tempêtes faisait vivre le commerce de la cité.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section ruelles, 2e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pont-croix-porzh-al-listri-le-port-des-navires",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Porzh al Listri, le port des navires",
    "item": {
      "title": "Porzh al Listri, le port des navires",
      "text": "Le premier débarcadère du port de Pont-Croix était l'anse de Porzh al Listri, entre le pont de Keridreuff et les quais de Pennanguer. En breton, porzh veut dire « port » ou « anse », et al listri « les navires, les vaisseaux » : le nom est attesté dès le XVe siècle, sous la forme Porz an listri. Les navires marchands, qui commerçaient par exemple avec l'Espagne, y remontaient l'estuaire et y déchargeaient à marée basse, car c'était un port d'échouage. Le long de la rive droite, d'anciens « magasins », greniers, celliers et entrepôts, en gardent la trace.",
      "note": 6,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée en partie au récit (section ruelles, 2e paragraphe : nom, sens, port d'échouage, commerce avec l'Espagne, entrepôts de la rive droite) ; restent ici l'emplacement exact (entre le pont de Keridreuff et les quais de Pennanguer) et la forme ancienne Porz an listri. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pont-croix-ar-pont-tout-simplement",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Ar Pont, tout simplement",
    "item": {
      "title": "Ar Pont, tout simplement",
      "text": "En breton, la ville s'appelle Pontekroaz, mais les bretonnants disent aussi simplement Ar Pont, « le pont ». Les formes anciennes, Pontecrois en 1306 ou Pontem Crucis, « le pont de la Croix », en 1309, gardent le souvenir de la Sainte Croix : selon l'Office public de la langue bretonne, le site aurait été placé sous sa protection par les Templiers, qui avaient une aumônerie à Lochrist.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pont-croix-roskudon-la-colline-du-ramier",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Roskudon, la colline du ramier ?",
    "item": {
      "title": "Roskudon, la colline du ramier ?",
      "text": "En breton, l'église s'appelle Iliz Itron-Varia Roskudon, « l'église Notre-Dame de Roscudon », un nom déjà écrit en 1540. Selon l'Office public de la langue bretonne, roz désigne la colline, le coteau où elle a été bâtie. Kudon veut dire « pigeon ramier », mais c'est aussi un nom de famille.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pont-croix-pourquoi-les-rues-sont-cheres",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Pourquoi les rues sont « Chères »",
    "item": {
      "title": "Pourquoi les rues sont « Chères »",
      "text": "En breton, on dit Ru Cher Vihan et Ru Cher Vras, la petite et la grande rue Chère. Selon l'historien R. Gargadennec (1964), cité par l'Office public de la langue bretonne, elles menaient à l'ancien château. Leur nom viendrait de leur forte pente : « chère » aurait eu en vieux français le sens de « choir », tomber.",
      "note": 6,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée en partie au récit (section ruelles, 1er paragraphe : origine du nom selon Gargadennec) ; restent ici les noms bretons Ru Cher Vihan / Ru Cher Vras et le lien avec l'ancien château. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pont-croix-la-plus-imposante-de-son-ecole",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "La plus imposante de son école",
    "item": {
      "title": "La plus imposante de son école",
      "text": "En 1909, l'architecte Charles Chaussepied étudie l'« école de Pont-Croix », dont il suit les églises de Pont-l'Abbé à Châteaulin. Pour lui, l'intérieur de Notre-Dame-de-Roscudon en est « l'œuvre la plus imposante » : huit travées dans la nef, quatre dans le chœur. Rien de roman ne se voit plus à l'extérieur, et les quatre piliers de la croisée ont été renforcés pour porter le clocher.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (essayée dans le récit, retirée pour ne pas l'allonger). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pont-croix-un-hopital-dans-le-seminaire",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Un hôpital dans le séminaire",
    "item": {
      "title": "Un hôpital dans le séminaire",
      "text": "Pendant la Première Guerre mondiale, le séminaire abrite l'hôpital complémentaire n° 37. Huit soldats venus d'ailleurs y meurent. Ils reposent dans le carré militaire du cimetière.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pont-croix-l-incendie-de-2006",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "L'incendie de 2006",
    "item": {
      "title": "L'incendie de 2006",
      "text": "Dans la nuit du 27 octobre 2006, un incendie ravage plus de la moitié des bâtiments de l'ancien petit séminaire.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section ruelles, paragraphe sur le petit séminaire). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pont-croix-deux-avocats-guillotines",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Deux avocats guillotinés",
    "item": {
      "title": "Deux avocats guillotinés",
      "text": "Olivier Jean Morvan et Guillaume Herpeu, avocats de Pont-Croix et membres du directoire du département, sont accusés de fédéralisme. Ils sont guillotinés à Brest le 22 mai 1794.",
      "note": 7,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : plafond de 15, plus faible que les gardées (à note égale, les anecdotes « sur place » passent devant). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-pont-croix-ville-de-cinema",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Ville de cinéma",
    "item": {
      "title": "Ville de cinéma",
      "text": "Pont-Croix a servi de décor à La Merveilleuse Visite de Marcel Carné (1974), à Vos gueules, les mouettes ! de Robert Dhéry (1974) et au film allemand Frau Ella (2013).",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pont-croix-voter-jusqua-onze-heures-du-soir",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Voter jusqu’à onze heures du soir",
    "item": {
      "title": "Voter jusqu’à onze heures du soir",
      "text": "En février 1790, les citoyens de Pont-Croix élisent leur première municipalité. À onze heures du soir, un seul candidat a obtenu la majorité : comme la plupart des électeurs sont des ouvriers et des journaliers qui doivent travailler le lendemain, le second tour est renvoyé à plus tard.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Voter la nuit, museler les cochons ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-pont-croix-des-cochons-museles",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Des cochons muselés",
    "item": {
      "title": "Des cochons muselés",
      "text": "Parmi les premiers arrêtés de la municipalité révolutionnaire : défense de laisser errer les bêtes, obligation de balayer devant sa porte, et ordre de museler les cochons et de leur mettre au cou un bâton d'un pied de chaque côté.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Voter la nuit, museler les cochons ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-reserve-cap-sizun-un-fourgon-pour-accueil",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Un fourgon pour accueil",
    "item": {
      "title": "Un fourgon pour accueil",
      "text": "Pendant des années, les visiteurs étaient accueillis dans un vieux fourgon garé à l'entrée. Il n'a été remplacé qu'en 2001 par un petit stand d'accueil, plus discret.",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « De 350 à 42 000 visiteurs ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-reserve-cap-sizun-les-boulettes-du-prestige",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Les boulettes du Prestige",
    "item": {
      "title": "Les boulettes du Prestige",
      "text": "Au printemps 2003, des boulettes de fioul échappées des cuves du pétrolier Prestige ont souillé les criques de la réserve, comme Porz Hir et Porz ar Wreg. Les oiseaux de mer, eux, ont réussi leur saison.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section oiseaux, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-reserve-cap-sizun-de-350-a-42-000-visiteurs",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "De 350 à 42 000 visiteurs",
    "item": {
      "title": "De 350 à 42 000 visiteurs",
      "text": "350 visiteurs en 1959, 11 000 en 1966, 28 000 en 1969, puis 42 000 par an dans les années 1980. Depuis, la fréquentation a baissé, à 11 300 visiteurs en 2008, à mesure que les pingouins, vedettes du site, se raréfiaient.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite et fusionnée avec « Un fourgon pour accueil » sous le même titre (note 5 → 7). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-reserve-cap-sizun-90-de-mer",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "90 % de mer",
    "item": {
      "title": "90 % de mer",
      "text": "Avec sa partie marine, qui s'avance jusqu'à un mille nautique au large, la réserve couvre plus de 560 hectares, dont 90 % en mer. La partie terrestre, elle, compte une cinquantaine d'hectares.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 3e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-reserve-cap-sizun-40-ans-de-moutons",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "40 ans de moutons",
    "item": {
      "title": "40 ans de moutons",
      "text": "En juin 2026, la réserve a fêté les 40 ans du pâturage par les moutons avec une grande « Fête de la lande et du mouton ».",
      "note": 2,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section gestion, 2e paragraphe). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-reserve-cap-sizun-pourquoi-cap-sizun",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Pourquoi « Cap Sizun » ?",
    "item": {
      "title": "Pourquoi « Cap Sizun » ?",
      "text": "En breton, le Cap se dit Ar C'hab, du latin caput, « tête » : la mention figure déjà dans le nom de Cléden en 1314. Sizun, lui, viendrait de l'île de Sein, Enez-Sun en breton, dont il serait la forme pleine, même si son origine reste incertaine. Les gens du Cap sont les Kapiz, les « Capistes » : ur C'haper pour un homme, ur Gapenn pour une femme.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (fait propre à tout le Cap Sizun plus qu'à la réserve : à proposer plutôt sur une fiche générale ou sur Cléden). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-reserve-cap-sizun-une-roche-de-456-millions-d-annees",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Une roche de 456 millions d'années",
    "item": {
      "title": "Une roche de 456 millions d'années",
      "text": "De la pointe du Van à Douarnenez, toute la côte nord du Cap Sizun est taillée dans la trondhjémite de Douarnenez, une roche claire. Elle s'est formée il y a 456 millions d'années, à partir d'un magma refroidi à plusieurs kilomètres sous terre, avant que l'érosion ne la fasse affleurer. Très dure, elle donne les falaises où nichent les oiseaux.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-reserve-cap-sizun-deux-vallons-jusqu-a-la-mer",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Deux vallons jusqu'à la mer",
    "item": {
      "title": "Deux vallons jusqu'à la mer",
      "text": "Côté plateau, la réserve est entaillée par deux vallons : l'un débouche à Porz Kanape, à l'est, l'autre à Porz Loëdec, à l'ouest. Le point le plus haut de la réserve est à 85 mètres.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-reserve-cap-sizun-le-rocher-de-l-ecuelle",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Le rocher de l'Écuelle",
    "item": {
      "title": "Le rocher de l'Écuelle",
      "text": "Sur la côte de Goulien, un rocher porte le nom de Carrec-ar-Skuel, « le rocher de l'Écuelle », à cause des cuvettes creusées à sa surface. En 1893, Le Carguet note que la plupart de ces creux sont dus à l'usure de la roche, mais il se demande si certains n'ont pas servi à écraser le grain.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-reserve-cap-sizun-venus-avec-saint-goulven",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Venus avec saint Goulven ?",
    "item": {
      "title": "Venus avec saint Goulven ?",
      "text": "Selon une tradition locale notée par Le Carguet en 1899, les habitants de Goulien seraient arrivés en Armorique avec saint Goulven. Il en voyait des indices dans le nom de la paroisse, dans la cloche carrée du saint conservée à l'église et dans le village de Ker-Muden, qui rappellerait le nom du serviteur du saint. Cela reste une tradition.",
      "note": 5,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « La cloche sur le front ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-reserve-cap-sizun-kastell-ar-roc-h",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Kastell ar Roc'h",
    "item": {
      "title": "Kastell ar Roc'h",
      "text": "Kastell ar Roc'h, l'une des plus hautes falaises du Cap Sizun, est aussi un poste d'observation des oiseaux de mer. On y voit l'enceinte d'une fortification du haut Moyen Âge, avec les vestiges d'une tour.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite sous le même titre : la datation « haut Moyen Âge » n'est plus présentée comme sûre, l'hypothèse de Pelras (âge du fer) est citée à côté. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-reserve-cap-sizun-dix-sept-barriques-de-vin",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Dix-sept barriques de vin",
    "item": {
      "title": "Dix-sept barriques de vin",
      "text": "Début février 1904, une tempête fait échouer sur la côte de Goulien 17 barriques de vin, venues d'on ne sait où. La mer les brise bientôt contre les rochers.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Ce que la tempête apporte ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-reserve-cap-sizun-les-ruisseaux-de-porz-kanape",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Les ruisseaux de Porz Kanape",
    "item": {
      "title": "Les ruisseaux de Porz Kanape",
      "text": "Dans la crique de Porz Kanape se jettent deux petits ruisseaux, Kouar Kanape et Kouar Kermaden. En breton, kouar signifie « ruisseau ».",
      "note": 3,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-reserve-cap-sizun-la-reserve-en-film",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "La réserve en film",
    "item": {
      "title": "La réserve en film",
      "text": "En 1995, Yvon Le Gars tourne un documentaire de 26 minutes sur la réserve : L'aventure d'une réserve : Goulien, Cap Sizun.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "note-phare-sein-marches",
    "place": "phare-sein",
    "type": "note",
    "title": "À vérifier : 249 ou « pas moins de 360 » marches ?",
    "item": {
      "title": "À vérifier : 249 ou « pas moins de 360 » marches ?",
      "text": "La fiche dit que 249 marches mènent à la lanterne. La page « Phare de Goulenez » de Penn ar Bed (décembre 2026) parle de « pas moins de 360 marches ». Elle indiquait aussi une ouverture les week-ends de mai (11 h 30-16 h) et de juillet à fin août, alors que l'ancien récit disait « de juin à septembre ». À vérifier auprès de la mairie de Sein ou du Conservatoire du littoral."
    },
    "sources": [
      {
        "label": "Penn ar Bed (BreizhGo) : Phare de Goulenez, page « Visiter Sein » (consultée en décembre 2026)"
      }
    ],
    "origin": "Capture d'écran envoyée par l'utilisateur, décembre 2026"
  },
  {
    "id": "note-ile-de-sein-douarnenez",
    "place": "ile-de-sein",
    "type": "note",
    "title": "À vérifier : une traversée vers Sein depuis Douarnenez ?",
    "item": {
      "title": "À vérifier : une traversée vers Sein depuis Douarnenez ?",
      "text": "L'ancien bloc « Traversée » disait : « aussi depuis Douarnenez ». Aucune source trouvée en décembre 2026 (Penn ar Bed part de Sainte-Évette à Audierne ; Finist'mer en haute saison). Retiré du bloc pratique en attendant une confirmation."
    },
    "sources": [],
    "origin": "Mise à jour du bloc « Y aller », décembre 2026"
  },
  {
    "id": "eq-tronoen-sur-les-traces-de-venus",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Sur les traces de Vénus",
    "item": {
      "title": "Sur les traces de Vénus",
      "text": "Selon la tradition reprise par le diocèse, la chapelle a été bâtie sur un très ancien lieu de culte de Vénus. Le Conservatoire du littoral confirme qu'au nord de la chapelle se trouvaient un sanctuaire gaulois puis un temple gallo-romain.",
      "note": 4,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (section essentiel, 3e paragraphe : tradition du culte de Vénus, sanctuaire gaulois et temple gallo-romain). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-tronoen-trois-siecles-de-monnaies-romaines",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Trois siècles de monnaies romaines",
    "item": {
      "title": "Trois siècles de monnaies romaines",
      "text": "Les mêmes fouilles de 1876 livrent plus de cent monnaies romaines, presque toutes en bronze, qui vont d'Auguste à Constantin le Jeune, soit de l'an 27 avant J.-C. à 340 après J.-C. On trouve aussi une tête de statuette en bronze couronnée de laurier, séparée de son corps à coups de marteau : une mutilation volontaire, comme celle des figurines.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, nouveau 4e paragraphe sur les fouilles de 1876). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-deux-baptemes-pour-un",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Deux baptêmes pour un",
    "item": {
      "title": "Deux baptêmes pour un",
      "text": "Le Baptême du Christ apparaît deux fois sur le calvaire, une particularité que relèvent tous les spécialistes.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trois fois le baptême ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-tronoen-la-terre-de-saint-maudez",
    "place": "tronoen",
    "type": "anecdote",
    "title": "La terre de saint Maudez",
    "item": {
      "title": "La terre de saint Maudez",
      "text": "Les fidèles prélevaient de la terre au pied du pilier de saint Maudez, réputée salutaire aux malades. La fontaine voisine, elle aussi dédiée à saint Maudez, passait pour soigner les piqûres. On raconte que le saint chassait les bêtes venimeuses ; pour un remède vraiment efficace, il fallait mêler l'eau de la fontaine à un peu de terre prise au pied de sa statue.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Les « bravigou » de saint Maudez » (la terre au pied du pilier, réputée guérir les malades, était déjà dans le récit, section chapelle). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-tronoen-les-bravigou-de-la-fontaine",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Les « bravigou » de la fontaine",
    "item": {
      "title": "Les « bravigou » de la fontaine",
      "text": "À la fontaine Saint-Maudez, on pratiquait la tradition des bravigou, les « jolies petites choses » : selon ses moyens, on jetait au fond du bassin une pièce ou un morceau de porcelaine en offrande. L'eau alimente aussi un lavoir en pierres de taille et une mare.",
      "note": 7,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Les « bravigou » de saint Maudez ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-tronoen-le-guepier-au-bout-de-son-monde",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Le guêpier au bout de son monde",
    "item": {
      "title": "Le guêpier au bout de son monde",
      "text": "Les dunes de Tronoën abritent le gravelot à collier interrompu, une espèce protégée qui niche en haut de plage, et le guêpier d'Europe, un oiseau multicolore qui atteint ici la limite nord de son aire de reproduction. Le chardon bleu des dunes, le panicaut de mer, y est lui aussi protégé.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite sous le même titre, plus resserrée (note 5 → 6). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-un-decor-de-cinema",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Un décor de cinéma",
    "item": {
      "title": "Un décor de cinéma",
      "text": "Le site a servi de décor à plusieurs films, dont Les Naufrageurs (1958), Doucement les basses (1970) et Vos gueules, les mouettes ! (1974).",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : fusionnée dans « Une noce bretonne pour les Américains ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-tronoen-les-peintres-a-tronoen",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Les peintres à Tronoën",
    "item": {
      "title": "Les peintres à Tronoën",
      "text": "Dès 1846, le calvaire est dessiné par Auguste Mayer et gravé par Victor Petit. En 1912, Germain David-Nillet le peint ; son tableau est aujourd'hui conservé au musée des Beaux-Arts de Nantes.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section pierre, nouveau 3e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-un-calvaire-illumine",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Un calvaire illuminé",
    "item": {
      "title": "Un calvaire illuminé",
      "text": "L'association des sept calvaires monumentaux de Bretagne a organisé des illuminations nocturnes du calvaire, qui ont réuni environ 12 000 personnes.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil, fait non daté qui ne s'intègre pas au récit : sortie. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-tronoen-une-annonciation-qu-on-croyait-de-pierre",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Une Annonciation qu'on croyait de pierre",
    "item": {
      "title": "Une Annonciation qu'on croyait de pierre",
      "text": "Les deux statues de l'Annonciation, la Vierge et l'ange, encadrent le maître-autel. On les datait autrefois du XVIe siècle et on les croyait en pierre. La notice des monuments historiques corrige les deux points : elles sont en bois et datent de la fin du XVe siècle. Elles sont classées depuis le 10 novembre 1958.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section chapelle, 2e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-tronoen-l-ange-qui-tient-le-vetement-du",
    "place": "tronoen",
    "type": "anecdote",
    "title": "L'ange qui tient le vêtement du Christ",
    "item": {
      "title": "L'ange qui tient le vêtement du Christ",
      "text": "Le baptême du Christ n'est pas seulement sculpté deux fois sur le calvaire. Dans la chapelle, une statue en bois du XVIIe siècle représente l'ange qui tient le vêtement du Christ pendant son baptême. Elle est classée depuis le 23 février 1960, comme les deux anges adorateurs du XVIIIe siècle, restaurés en 1990.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trois fois le baptême » (classement 1960 et restauration 1990 des anges adorateurs : intégrés au récit, section chapelle). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-tronoan-le-val-des-b-ufs",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Tronoan, le val des bœufs ?",
    "item": {
      "title": "Tronoan, le val des bœufs ?",
      "text": "En breton, la chapelle s'appelle Chapel Itron-Varia Dronoan, et le lieu Tronoan (Tronohen en 1531). En 1835, le chevalier de Fréminville y voyait Traoñ Houarn, « la vallée du fer ». L'Office public de la langue bretonne écarte cette explication : le début du nom désigne bien un creux, une partie basse, mais la fin viendrait plutôt de oc'hen, « les bœufs », comme le propose Albert Deshayes, à moins qu'il ne s'agisse d'un ancien naouen, formé sur naou, « vallée ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, nouveau 5e paragraphe sur le nom breton). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-les-steles-parties-au-musee",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Les stèles parties au musée",
    "item": {
      "title": "Les stèles parties au musée",
      "text": "Le 19 août 1925, une entreprise de Pont-l'Abbé enlève les deux grandes stèles gauloises de Kerveltré, près de Tronoën, pour les dresser devant le musée de la Préhistoire, à Penmarc'h, ouvert deux ans plus tôt.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-tronoen-une-noce-bretonne-pour-les-americains",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Une noce bretonne pour les Américains",
    "item": {
      "title": "Une noce bretonne pour les Américains",
      "text": "Le 19 mai 1960, le groupe de danse Korollerien an aod tourne à Tronoën une noce bretonne, pour le compte d'Air France et du Commissariat au tourisme. Le film est destiné au public américain.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée avec « Un décor de cinéma » (même titre gardé, texte enrichi des films). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-tronoen-des-saumons-a-tronoen",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Des saumons à Tronoën ?",
    "item": {
      "title": "Des saumons à Tronoën ?",
      "text": "En juin 1972, le conseil municipal de Saint-Jean-Trolimon accueille favorablement un projet d'élevage de saumons près de Tronoën. Le projet est abandonné dès le mois de décembre.",
      "note": 4,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil (projet abandonné, rien à voir sur place) : sortie. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-tronoen-la-plage-qui-rend-les-noyes",
    "place": "tronoen",
    "type": "anecdote",
    "title": "La plage qui rend les noyés",
    "item": {
      "title": "La plage qui rend les noyés",
      "text": "La grande plage de Tronoën, ouverte aux houles de la baie, rend souvent les victimes de la mer. Le 29 juillet 1870, on y retrouve le corps de Joseph Jégou, 41 ans, marin de Penmarc'h. Le 19 octobre 1870, c'est celui de Marie-Louise Levainville, emportée neuf jours plus tôt par une lame sur les rochers de Saint-Guénolé.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite en « La grève qui rend les noyés » (note 6). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-languidou-une-enchere-a-1-825-livres",
    "place": "languidou",
    "type": "anecdote",
    "title": "Une enchère à 1 825 livres",
    "item": {
      "title": "Une enchère à 1 825 livres",
      "text": "Le 4 juin 1795, à une heure de l'après-midi, la chapelle est mise aux enchères à Pont-Croix. On passe de 300 livres au premier feu à 1 825 livres au troisième : Le Berre, Daniélou et Berrivin surenchérissent jusqu'au bout, et Berrivin l'emporte quand le dernier feu s'éteint.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (section ruine, 4e paragraphe : heure, feux, enchérisseurs). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-languidou-un-inconnu-rendu-par-la-mer",
    "place": "languidou",
    "type": "anecdote",
    "title": "Un inconnu rendu par la mer",
    "item": {
      "title": "Un inconnu rendu par la mer",
      "text": "Le 9 avril 1783, on enterre à Languidou « un inconnu, défiguré et putréfié, jeté la veille par la mer sur les rivages de la paroisse », sur ordonnance du lieutenant de l'amirauté.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite sous le même titre (note 4 → 6), avec le contexte du cimetière de la paroisse. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-languidou-la-croix-frappee-par-la-foudre",
    "place": "languidou",
    "type": "anecdote",
    "title": "La croix frappée par la foudre",
    "item": {
      "title": "La croix frappée par la foudre",
      "text": "À environ 200 mètres de la chapelle, à un croisement de sentiers, se dresse une très vieille croix monolithe, Kroaz Pilo. Selon le recteur Pérennès, elle a été frappée par la foudre en 1911 et a tenu bon.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, nouveau 4e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-languidou-une-fontaine-de-l-autre-cote-du",
    "place": "languidou",
    "type": "anecdote",
    "title": "Une fontaine de l'autre côté du ruisseau",
    "item": {
      "title": "Une fontaine de l'autre côté du ruisseau",
      "text": "La fontaine de dévotion de Languidou, à une centaine de mètres en aval, est dédiée à saint Gorgon et non à saint Kido. Une hypothèse veut que le ruisseau ait marqué la limite entre les domaines des deux saints.",
      "note": 5,
      "theme": "croyances"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 : intégrée au récit (section essentiel, nouveau 4e paragraphe, hypothèse gardée comme telle). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-languidou-un-clocher-disparu",
    "place": "languidou",
    "type": "anecdote",
    "title": "Un clocher disparu",
    "item": {
      "title": "Un clocher disparu",
      "text": "Le grand arc diaphragme qui séparait la nef du chœur était si épaulé qu'il devait porter un clocher central, comme dans les autres églises de l'école de Pont-Croix. Il n'en reste aucune pierre identifiée.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (section essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-languidou-la-tribune-a-bien-existe",
    "place": "languidou",
    "type": "anecdote",
    "title": "La tribune a bien existé",
    "item": {
      "title": "La tribune a bien existé",
      "text": "Les corbeaux de la façade ouest portaient sans doute une tribune. Un document de la Révolution le confirme : l'état des objets des chapelles du district de Pont-Croix cite, pour « Saint Guy », trois devants d'autel en bois, des boiseries, deux petites armoires et un Christ, « le tout estimé avec la tribune 60 livres ». L'inventaire du 4 février 1793 compte aussi dix chandeliers en bois.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section rosace, 3e paragraphe ; les dix chandeliers de 1793 dans la section ruine). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-languidou-on-s-y-faisait-enterrer-des-le",
    "place": "languidou",
    "type": "anecdote",
    "title": "On s'y faisait enterrer dès le XVIIe siècle",
    "item": {
      "title": "On s'y faisait enterrer dès le XVIIe siècle",
      "text": "Les registres de Plovan montrent qu'on enterrait déjà dans la chapelle et son cimetière au XVIIe siècle. Le 9 mai 1648, on y inhume Jean Arlinant, originaire de la paroisse d'Ergué, au diocèse de Saint-Brieuc, qui demeurait au manoir de Lesnarvor. En 1720, René Le Quévélec est enterré dans la chapelle elle-même.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section ruine, 1er paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-languidou-une-croix-du-xvie-siecle",
    "place": "languidou",
    "type": "anecdote",
    "title": "Une croix du XVIe siècle",
    "item": {
      "title": "Une croix du XVIe siècle",
      "text": "L'Inventaire général du patrimoine date du XVIe siècle la croix monumentale du placître. Il donne aussi une autre lecture des inscriptions : pour lui, Auffray Le Guirec et Yves de Revesco ont reconstruit la chapelle au début du XVe siècle, sur un édifice d'origine du XIIe ou du XIIIe siècle.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 : intégrée au récit (croix datée : section essentiel, 4e paragraphe ; autre lecture des inscriptions : section date, 2e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-languidou-chapel-langido",
    "place": "languidou",
    "type": "anecdote",
    "title": "Chapel Langido",
    "item": {
      "title": "Chapel Langido",
      "text": "L'Office public de la langue bretonne écrit aujourd'hui le nom en breton Langido, et la chapelle Chapel Langido. Lann y désigne un lieu sacré, une fondation du haut Moyen Âge, et le nom de Kido est attesté anciennement sous la forme Citaw. Les anciens de Plovan prononcent « lan-gui-dou » ou « lin-gui-do ».",
      "note": 3,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section essentiel, 1er paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-languidou-le-baton-plombe-du-douanier",
    "place": "languidou",
    "type": "anecdote",
    "title": "Le bâton plombé du douanier",
    "item": {
      "title": "Le bâton plombé du douanier",
      "text": "En 1868, un poste de porte-amarres est créé à Plovan : on y gardait le matériel pour lancer une corde aux navires en détresse. Le 9 mai 1889, le bateau de pêche « Notre-Dame-de-Lorette », de Plovan, culbute sur des brisants à environ 300 mètres de la côte. Trois hommes gagnent la grève seuls. Un douanier sauve les deux autres grâce à un bâton plombé.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite sous le même titre, plus claire (note 5 → 6). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-languidou-des-amis-pour-la-chapelle",
    "place": "languidou",
    "type": "anecdote",
    "title": "Des amis pour la chapelle",
    "item": {
      "title": "Des amis pour la chapelle",
      "text": "En mai 1962, une Association des amis de la chapelle de Languidou est créée pour veiller sur la ruine.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 : intégrée au récit (section restauration, 2e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-eckmuhl-la-premiere-attraction-du-pays-bigouden",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "La première attraction du pays bigouden",
    "item": {
      "title": "La première attraction du pays bigouden",
      "text": "Selon les entrées payantes, le phare d'Eckmühl est la plus grande attraction touristique du pays bigouden, et la sixième du Finistère, avec près de 55 000 entrées en 2009. La visite mène, par 307 marches, jusqu'à la lanterne.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe sur les visiteurs : 6e du Finistère, 307 marches). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-eckmuhl-le-plus-puissant-du-monde",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Le plus puissant du monde",
    "item": {
      "title": "Le plus puissant du monde",
      "text": "Électrifié dès sa mise en service, le phare tourne d'abord grâce à des machines à vapeur qui brûlent 125 tonnes de charbon par an. En 1901, avec celui du Créac'h à Ouessant, c'est le phare le plus puissant du monde.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : doublon du bloc records (« Le phare le plus puissant du monde en 1901 ») ; intégrée aussi au récit (section palais, paragraphe sur le charbon). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-phare-eckmuhl-mine-mais-epargne",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Miné, mais épargné",
    "item": {
      "title": "Miné, mais épargné",
      "text": "Sous l'Occupation, les soldats allemands s'installent dans le phare en 1940. À la fin de l'été 1943, ils y placent des explosifs. L'optique est mise à l'abri, mais la menace n'est jamais exécutée, et ils partent en juin 1944.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée avec « Neuf mines en août 1944 » (même titre, nouvelle version notée 6). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-neuf-mines-en-aout-1944",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Neuf mines en août 1944",
    "item": {
      "title": "Neuf mines en août 1944",
      "text": "Selon la chronique de Saint-Guénolé, entre le 1er et le 4 août 1944, les Allemands posent neuf mines sur le phare d'Eckmühl. Ils n'ont pas le temps de les faire exploser. Ils font seulement sauter un appareil de radiodétection en cours d'installation dans le vieux phare voisin.",
      "note": 4,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Miné, mais épargné ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-eckmuhl-un-memorial-dans-la-salle-d-honneur",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Un mémorial dans la salle d'honneur",
    "item": {
      "title": "Un mémorial dans la salle d'honneur",
      "text": "Le 8 août 1926, jour de la fête des Cormorans, le journal « Le Matin » remet un mémorial aux marins de Penmarc'h. Ce sont les sauveteurs survivants du naufrage du 23 mai 1925 qui le portent jusqu'à la salle d'honneur du phare d'Eckmühl.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section sauveteurs, dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-un-memorial-tire-par-quatre-chevaux",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Un mémorial tiré par quatre chevaux",
    "item": {
      "title": "Un mémorial tiré par quatre chevaux",
      "text": "Le 27 juillet 1913, Saint-Guénolé fête ses sauveteurs. Le journal « Le Matin » y remet officiellement un mémorial, réalisé par la Société des frères Falize. On le pose sur le canot de sauvetage Maman Poydenot, que quatre chevaux tirent par la route de Saint-Guénolé jusqu'au phare d'Eckmühl. Environ 300 personnes suivent le cortège, avec la fanfare du 118e régiment d'infanterie, pendant que trois torpilleurs mouillent dans le port de Kérity.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section sauveteurs, nouveau 2e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-la-route-des-deux-phares-emportee",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "La route des deux phares emportée",
    "item": {
      "title": "La route des deux phares emportée",
      "text": "Dans la nuit du 8 au 9 janvier 1924, une tempête et un raz de marée ravagent Penmarc'h. La presse parisienne décrit les champs entre Penmarc'h, Saint-Pierre et Saint-Guénolé changés en lac, et note que « la route entre l'ancien et le nouveau phare est défoncée ».",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, nouveau paragraphe sur la tempête de 1924). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-eckmuhl-le-phare-et-les-rochers-l-excursion",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Le phare et les rochers, l'excursion obligée",
    "item": {
      "title": "Le phare et les rochers, l'excursion obligée",
      "text": "Dès la fin du XIXe siècle, les touristes arrivés en train à Quimper font le voyage jusqu'à la pointe : à Penmarc'h, il faut visiter le phare d'Eckmühl et les rochers de Saint-Guénolé, rendus célèbres par le drame de 1870.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe sur les visiteurs). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-eckmuhl-une-fresque-au-pied-de-la-tour",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Une fresque au pied de la tour",
    "item": {
      "title": "Une fresque au pied de la tour",
      "text": "Lève aussi les yeux sur les murs de l'enceinte : une fresque monumentale y a été peinte en 1997. Son histoire est racontée dans l'un des courts métrages « Penmarc'h, d'hier et d'aujourd'hui » proposés par la commune.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, dernier paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-phare-eckmuhl-une-date-erronee-sur-la-carte-postale",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Une date erronée sur la carte postale",
    "item": {
      "title": "Une date erronée sur la carte postale",
      "text": "Une ancienne carte postale du lieu du naufrage, conservée par Dastum, porte la légende « Catastrophe du 25 mai 1925, à cet endroit 27 marins furent noyés ». La date est fausse : le drame a bien eu lieu le 23 mai, comme le rappellent la chronique de l'époque et la commune.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil ; affirme que le 25 mai est faux alors que la date est un point à trancher (le livre hpb p. 178 donne aussi le 25). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-phare-eckmuhl-tour-tan-sant-per-le-phare-de",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Tour-tan Sant Pêr, le phare de Saint-Pierre",
    "item": {
      "title": "Tour-tan Sant Pêr, le phare de Saint-Pierre",
      "text": "En breton, le phare d'Eckmühl s'appelle Tour-tan Sant Pêr, « le phare de Saint-Pierre » (traduit du breton par l'Office public de la langue bretonne) : tour-tan, le mot breton pour « phare », est formé de tour et de tan, « feu ». Le nom vient de la tour de la chapelle Saint-Pierre, aménagée autrefois avec des feux, que le grand phare a remplacée. On l'appelle parfois Tour-tan bras Sant Pêr, « le grand phare », et son prédécesseur Tour-tan bihan, « le petit ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, nouveau paragraphe sur le nom breton). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-un-marechal-en-bronze",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Un maréchal en bronze",
    "item": {
      "title": "Un maréchal en bronze",
      "text": "L'Inventaire du patrimoine signale, dans la tour, une sculpture en bronze du maréchal Davout. En haut, la lanterne de quatre mètres de diamètre est décorée de feuilles d'acanthe et de lions. Le boîtier de la sirène de 1897, signé Sautter-Harlé, est toujours là.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section palais : sculpture de Davout, décor de la lanterne, sirène Sautter-Harlé). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-un-chantier-moins-exemplaire-qu-annonce",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Un chantier moins exemplaire qu'annoncé",
    "item": {
      "title": "Un chantier moins exemplaire qu'annoncé",
      "text": "L'inauguration était prévue en septembre 1895. Elle n'a eu lieu que deux ans plus tard. Selon l'Inventaire, les pierres arrivaient mal de la rade de Brest et leur prix montait, les équipes de maçons manquaient de bras, et certaines plaques d'opaline étaient de qualité douteuse. L'entrepreneur parisien Vabre a multiplié les réclamations, et l'administration a fini par solder les comptes à l'amiable.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section legs, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-phare-eckmuhl-le-charbon-du-phare-en-detresse",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Le charbon du phare en détresse",
    "item": {
      "title": "Le charbon du phare en détresse",
      "text": "Fin avril 1919, par vent d'ouest et mer démontée, le sloop « Étoile du matin », qui apporte du charbon pour le phare d'Eckmühl, doit être secouru près du Guilvinec.",
      "note": 2,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section palais, paragraphe sur le charbon). Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-phare-eckmuhl-trois-secondes-dans-la-brume",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Trois secondes dans la brume",
    "item": {
      "title": "Trois secondes dans la brume",
      "text": "À partir du 1er décembre 1933, par temps de brume, la sirène du phare d'Eckmühl lance un son de trois secondes toutes les minutes.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section palais, paragraphe sur la sirène). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-de-la-torche-une-torche-qui-n-en-est-pas",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Une torche qui n'en est pas une",
    "item": {
      "title": "Une torche qui n'en est pas une",
      "text": "Le nom breton Beg an Dorchenn n'a rien à voir avec une torche. Torchenn désigne un coussin ou un siège : l'abbé Abgrall y voyait le dos arrondi d'un « coussin colossal ». Les cartographes l'ont traduit, à tort, par « pointe de la Torche ».",
      "note": 7,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Torche, coussin ou butte ? ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-pointe-de-la-torche-torche-defendu-en-1951",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "« Torche » défendu en 1951",
    "item": {
      "title": "« Torche » défendu en 1951",
      "text": "En 1951, dans les Annales de Bretagne, H.-F. Buffet conteste l'idée d'un contresens. En breton, torchenn désignait le petit coussin que les femmes posaient sur leur tête pour porter les paniers, ou le sac de paille qui servait de selle. Selon lui, « torche » avait exactement le même sens dans les patois français de l'Ouest, et le dictionnaire de Littré donne ce sens en premier, avant celui de flambeau. Il proposait donc de garder le nom français.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Torche, coussin ou butte ? ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-de-la-torche-ar-gogell-vras-la-grande-butte",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Ar Gogell Vras, la grande butte",
    "item": {
      "title": "Ar Gogell Vras, la grande butte",
      "text": "Pour l'Office public de la langue bretonne, l'origine de Beg an Dorchenn reste incertaine. Torchenn peut venir du français « torche », au sens de coussin ou bouchon de paille, ou de flambeau ; en pays bigouden, « un dorchenn » peut aussi désigner un banc. Piste jugée plausible : un cousin de torgenn, « tertre, éminence ». Les gens de Saint-Guénolé, eux, appellent la pointe Ar Gogell Vras, un nom qui évoque une butte (« la grande butte », traduit du breton par GuideMe).",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Torche, coussin ou butte ? ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-pointe-de-la-torche-des-os-sauves-par-le-sable",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Des os sauvés par le sable",
    "item": {
      "title": "Des os sauvés par le sable",
      "text": "En Bretagne, les sols acides dissolvent presque toujours les squelettes. Ici, les ossements reposaient dans du sable calcaire, qui les a conservés : une chance rare, qui a permis de les dater au carbone 14.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Du fil d'or et des os intacts ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-de-l-or-dans-le-dolmen",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "De l'or dans le dolmen",
    "item": {
      "title": "De l'or dans le dolmen",
      "text": "Lors des fouilles de 1946, le couloir et la chambre centrale du dolmen ont livré des éclats de silex, des poteries et du fil d'or ; la chambre nord, un beau couteau de silex.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Du fil d'or et des os intacts ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pointe-de-la-torche-un-cimetiere-en-deux-temps",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Un cimetière en deux temps",
    "item": {
      "title": "Un cimetière en deux temps",
      "text": "À l'est du tumulus, deux squelettes étaient enterrés sans tombe ni offrande. Pierre-Roland Giot a proposé une explication : les morts auraient d'abord été inhumés là, puis, une fois décharnés, transportés dans l'allée couverte, qui servait d'ossuaire.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Du fil d'or et des os intacts ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-un-poste-de-garde-sur-la-tombe",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Un poste de garde sur la tombe",
    "item": {
      "title": "Un poste de garde sur la tombe",
      "text": "Quand Paul du Châtellier explore le tumulus vers 1881, la construction d'un poste de garde-côtes l'a déjà fortement entamé. Au sommet, il ne trouve plus que des galeries violées, couvertes d'une seule dalle.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Le tumulus). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-de-la-torche-la-torche-en-1893",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "La Torche en 1893",
    "item": {
      "title": "La Torche en 1893",
      "text": "En 1893, un certain M. Imbert décrit la pointe à la Société d'anthropologie de Paris. Le promontoire mesure 250 mètres sur 150. La mer y est si agitée qu'on ne peut pas y aborder en bateau, même à marée basse et par temps calme. Au sommet, il voit les restes d'un petit poste de douaniers, des pierres qui ressemblent à deux dolmens sans leurs dalles, et des trous d'extraction de pierre. Les habitants des environs exploitent aussi le sable, sans doute pour faire du mortier.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Le tumulus). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-le-roi-d-hawai-a-plomeur",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Le roi d'Hawaï à Plomeur",
    "item": {
      "title": "Le roi d'Hawaï à Plomeur",
      "text": "En 1986, l'Hawaïen Robby Naish, champion du monde en titre, gagne deux des trois épreuves de la coupe du monde de funboard à la Torche. Ce printemps-là, la petite pointe bigoudène fait le tour des écrans de télévision.",
      "note": 3,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3, doublon du récit (section La glisse, qui raconte déjà la victoire de Robby Naish en 1986). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-pointe-de-la-torche-la-dune-qui-rendait-ses-dechets",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "La dune qui rendait ses déchets",
    "item": {
      "title": "La dune qui rendait ses déchets",
      "text": "Entre 1967 et 1980, une décharge communale non autorisée a été exploitée dans la dune de la Torche. Avec l'érosion, les vieux déchets ont refait surface : le site a été inscrit au plan national de résorption des décharges littorales, et un marché de travaux a été signé en juillet 2023.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section La baie d'Audierne). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-la-maree-noire-de-1967",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "La marée noire de 1967",
    "item": {
      "title": "La marée noire de 1967",
      "text": "Le 18 mars 1967, le pétrolier « Torrey Canyon » s'échoue sur les côtes des Cornouailles anglaises. Huit chalutiers de Saint-Guénolé partent répandre de la sciure sur les nappes au large de Penmarc'h. En mai, la pointe de la Torche est touchée à son tour par la pollution.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section La baie d'Audierne). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-le-trois-mats-charge-d-orge",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Le trois-mâts chargé d'orge",
    "item": {
      "title": "Le trois-mâts chargé d'orge",
      "text": "Le 2 décembre 1867, le trois-mâts « Georges », chargé d'orge, se brise sur la Torche. Huit hommes meurent, trois sont sauvés. Le 11 novembre 1874, c'est le « Anne et Marie », de Kérity, qui sombre dans les parages de la pointe : six morts, parmi lesquels deux frères et un mousse de 16 ans.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trente marins en sept ans ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-seize-marins-en-une-nuit",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Seize marins en une nuit",
    "item": {
      "title": "Seize marins en une nuit",
      "text": "Dans la nuit du 15 au 16 mars 1871, un coup de vent jette deux chaloupes à la côte, à la Torche : la « Marie-Jeannie » et le « Pierre », de Kérity. Chacune perd huit hommes. Le patron du « Pierre », Jean-Marie Jégou, était aussi pilote.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trente marins en sept ans ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-pointe-de-la-torche-le-charbonnier-qui-voulait-s-echouer",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Le charbonnier qui voulait s'échouer",
    "item": {
      "title": "Le charbonnier qui voulait s'échouer",
      "text": "Le 3 décembre 1918, le « PLM 9 », un charbonnier de 3 150 tonneaux parti de Saint-Nazaire, s'échoue dans la brume devant Le Guilvinec. Il se remet à flot, mais ses avaries sont graves : son capitaine décide d'aller l'échouer dans l'anse de la Torche. La mer ne le permet pas. À 2 h 30 du matin, l'équipage quitte le navire dans les canots, assisté par le canot de sauvetage Maman Poydenot. Tous sont sauvés. Au lever du jour, le charbonnier a coulé.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (tout l'équipage sauvé, peu de lien au lieu) ; le fait reste dans la frise (1918). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-moteur-a-la-torche",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Moteur ! à la Torche",
    "item": {
      "title": "Moteur ! à la Torche",
      "text": "Le 23 juillet 1958, les derniers plans du film « Les Naufrageurs », de Charles Brabant, avec Henri Vidal, Dany Carrel et Charles Vanel, sont tournés à la Torche. Dix ans plus tard, en octobre 1968, Jean-Gabriel Albicocco, le réalisateur du « Grand Meaulnes », y commence le tournage d'un sketch intitulé « Emmanuelle », pour le film « Faire l'amour : de la pilule à l'ordinateur ».",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (simple lieu de tournage) ; le tournage des « Naufrageurs » reste dans la frise (1958). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-pointe-de-la-torche-phrase-du-recit-section-la-baie-d",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Phrase du récit (section La baie d'Audierne)",
    "item": {
      "title": "Phrase du récit (section La baie d'Audierne)",
      "text": "Pendant plus de quarante ans, au printemps, des champs de tulipes ont coloré la palud, jusqu'à la fermeture de l'exploitation en 2026.",
      "note": null,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : phrase coupée : doublon de l'anecdote « La fin des tulipes de la Torche », qui donne les dates précises (années 1960, 1967, 1980, liquidation du 17 novembre 2026). Sources : celles de la fiche.",
    "score": null
  },
  {
    "id": "eq-pointe-de-la-torche-phrase-du-recit-section-bunkers-et-memoire",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Phrase du récit (section Bunkers et mémoire de la guerre)",
    "item": {
      "title": "Phrase du récit (section Bunkers et mémoire de la guerre)",
      "text": "Déplacée à plusieurs reprises à cause de l'érosion de la dune, elle a fait l'objet d'une première réhabilitation en 2022.",
      "note": null,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : phrase coupée : doublon de l'anecdote « La stèle qui recule devant la mer », qui donne les mêmes faits (déplacements, 300 m en 2002, réhabilitation 2022). Sources : celles de la fiche.",
    "score": null
  },
  {
    "id": "eq-rochers-saint-guenole-un-prefet-deja-remplace",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Un préfet déjà remplacé",
    "item": {
      "title": "Un préfet déjà remplacé",
      "text": "On parle toujours du « rocher du Préfet », mais en octobre 1870 Gustave Levainville n'était plus en poste : il avait été remplacé à la chute de l'Empire, le 6 septembre. Il est mis à la retraite l'année suivante.",
      "note": 3,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section drame, 1er paragraphe : remplacé le 6 septembre, retraite l'année suivante). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-rochers-saint-guenole-la-croix-et-le-panneau",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "La croix et le panneau",
    "item": {
      "title": "La croix et le panneau",
      "text": "Cherche la petite croix de fer scellée au sommet d'un rocher : elle marque l'endroit d'où la famille a été emportée. Le panneau posé à proximité raconte l'histoire et sert d'avertissement. Dès 1923, un garde-fou avait été installé pour dissuader les curieux d'approcher.",
      "note": 3,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section drame, paragraphe de la croix : emplacement de la croix, panneau, garde-fou de 1923). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-rochers-saint-guenole-le-rocher-des-cartes-postales",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Le rocher des cartes postales",
    "item": {
      "title": "Le rocher des cartes postales",
      "text": "Au début du XXe siècle, les éditeurs de cartes postales vendent le « Rocher des Victimes » comme une curiosité. Le drame est devenu une attraction, et a contribué à faire connaître Saint-Guénolé.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Un rocher aux mille noms ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-un-rocher-aux-mille-noms",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Un rocher aux mille noms",
    "item": {
      "title": "Un rocher aux mille noms",
      "text": "Avant de devenir le « Rocher du Préfet », la roche du drame s'appelait Tal ifern vras. Ensuite, chacun l'a rebaptisée à sa façon : « Rocher des Cinq-Victimes » en 1892, « Rocher de la catastrophe » en 1902, et sur les cartes postales « Rocher de la croix », « La pierre tragique » ou « Le gouffre ». Le nom de « Rocher du préfet » est celui de la tradition orale.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite et fusionnée avec « Le rocher des cartes postales » (nouvelle version notée 6). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-un-village-ne-vers-1880",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Un village né vers 1880",
    "item": {
      "title": "Un village né vers 1880",
      "text": "Le bourg de Saint-Guénolé tel qu'on le voit aujourd'hui est récent : en 1894, l'écrivain Puig de Ritalongi note que la bourgade ne date que d'environ 1880.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, nouveau paragraphe sur le village). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-rochers-saint-guenole-le-dernier-abri-du-marin",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Le dernier Abri du marin",
    "item": {
      "title": "Le dernier Abri du marin",
      "text": "C'est à Saint-Guénolé qu'a été construit, en 1952, le dernier des Abris du marin, ces maisons créées par Jacques de Thézac pour accueillir les pêcheurs. Le premier avait ouvert au Guilvinec en 1900.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, paragraphe sur le village). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-rochers-saint-guenole-un-bloc-deplace-par-la-tempete",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Un bloc déplacé par la tempête",
    "item": {
      "title": "Un bloc déplacé par la tempête",
      "text": "La chronique de 1874 note qu'une énorme roche de Tal ifern a été déplacée par l'une des nombreuses tempêtes de l'année.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section tempêtes, 1er paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-rochers-saint-guenole-d-autres-victimes-apres-1870",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "D'autres victimes après 1870",
    "item": {
      "title": "D'autres victimes après 1870",
      "text": "Le drame du préfet n'est pas le dernier. Le 20 avril 1875, deux femmes de la Torche, Catherine Mévellec et Marie Cariou, sont emportées alors qu'elles ramassent des moules près du rocher. Le 22 avril 1913, au lendemain d'un mariage à Pont-l'Abbé, quatre invités de la noce sont balayés par une lame : Marie Anne Gourmelen, 18 ans, ne survit pas. Le 28 février 1922, c'est un excursionniste de Carhaix, âgé de 32 ans.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section drame, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-sauve-par-une-inconnue",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Sauvé par une inconnue",
    "item": {
      "title": "Sauvé par une inconnue",
      "text": "Le 18 mars 1934, malgré les rafales, un jeune touriste descend sur les rochers rendus glissants par les embruns, près du rocher du Préfet. Il est sauvé de justesse par une jeune femme qui assistait à la scène. L'avertissement vaut toujours : le 5 septembre 1967, une jeune fille est encore emportée par une lame au trou de l'Enfer.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section drame, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-sant-wennole-le-saint-aux-syllabes-avalees",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Sant Wennole, le saint aux syllabes avalées",
    "item": {
      "title": "Sant Wennole, le saint aux syllabes avalées",
      "text": "En breton, Saint-Guénolé se dit Sant Wennole : après sant, « saint », le g de Gwennole s'adoucit en w. Lors de son enquête auprès des bretonnants de Penmarc'h, l'Office public de la langue bretonne a noté que les anciens appuient si fort sur l'avant-dernière syllabe que les autres deviennent presque inaudibles. La pointe, elle, s'appelle Beg Sant Wennole.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, nouveau paragraphe sur le nom). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-une-complainte-du-moyen-age",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Une complainte du Moyen Âge",
    "item": {
      "title": "Une complainte du Moyen Âge",
      "text": "Au bout du plateau rocheux de la Joie, un grand rocher porte le nom d'Enes Dreo, « l'île de Dréo ». Dréo est un nom très ancien à Penmarc'h : la complainte bretonne Gwerz Penmarc'h, que l'ethnologue Donatien Laurent date du XIVe ou du XVe siècle, fait l'éloge d'un Dreo.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil, ne colle pas au propos du récit. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-la-mer-dans-les-rues-en-1958",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "La mer dans les rues, en 1958",
    "item": {
      "title": "La mer dans les rues, en 1958",
      "text": "Le 14 décembre 1958, après une journée de vent de suroît, avec des rafales de 80 à 100 km/h, la mer commence à déferler dans les rues de Saint-Guénolé vers 5 h 30 du matin, de la coopérative jusqu'à l'Abri du marin. Quand elle se retire, le quartier du port n'est plus qu'un grand bourbier. Les bateaux, eux, n'ont pas souffert.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section tempêtes, nouveau paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-rochers-saint-guenole-une-corniche-jusqu-au-prefet",
    "place": "rochers-saint-guenole",
    "type": "anecdote",
    "title": "Une corniche jusqu'au Préfet",
    "item": {
      "title": "Une corniche jusqu'au Préfet",
      "text": "La corniche entre le port et le rocher du Préfet date de la fin des années 1960. En 1967, l'État accepte de subventionner une voie à l'arrière du mur de défense, et les travaux s'achèvent en janvier 1968. En octobre 1970, la chronique locale note le centenaire du drame de la famille Levainville, photo de la croix du rocher à l'appui.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (corniche 1967-1968 : section tempêtes ; centenaire de 1970 : section drame). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-usine-a-galets-treguennec-le-train-qui-deraille",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Le train qui déraille",
    "item": {
      "title": "Le train qui déraille",
      "text": "Faute d'entretien, la voie ferrée se dégrade vite après la guerre : l'herbe pousse entre les rails. Le 28 février 1947, un train de gravier déraille à un kilomètre de Pen Enez ; le 6 mars, c'est la locomotive du chantier qui sort des rails.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section après-guerre). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-usine-a-galets-treguennec-comme-une-piste-d-atterrissage",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Comme une piste d'atterrissage",
    "item": {
      "title": "Comme une piste d'atterrissage",
      "text": "Vu du ciel, le long mur de béton et l'ancienne plateforme de l'usine font penser à une piste d'atterrissage perdue au milieu des dunes.",
      "note": 3,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil (simple ressemblance). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-usine-a-galets-treguennec-une-breche-creusee-expres",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Une brèche creusée exprès",
    "item": {
      "title": "Une brèche creusée exprès",
      "text": "Jusque dans les années 1990, l'étang de Trunvel se vidait dans la mer par une brèche naturelle, et les truites de mer y remontaient. En septembre 2007, dans le cadre d'un programme européen pour le phragmite aquatique, Bretagne Vivante rouvre une brèche dans le cordon pour faire baisser le niveau de l'eau et rajeunir la roselière.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Trunvel). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-usine-a-galets-treguennec-10-000-oiseaux-par-ete",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "10 000 oiseaux par été",
    "item": {
      "title": "10 000 oiseaux par été",
      "text": "La station de baguage de Trunvel capture environ 10 000 oiseaux chaque année, de juillet à octobre. Mené avec le Muséum national d'histoire naturelle, ce suivi au long cours est d'importance nationale.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Trunvel), doublon partiel du record. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-usine-a-galets-treguennec-une-dune-interdite-aux-carriers-des-1934",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Une dune interdite aux carriers dès 1934",
    "item": {
      "title": "Une dune interdite aux carriers dès 1934",
      "text": "Bien avant la guerre, la fragilité du cordon était connue : un arrêté préfectoral de mars 1934 interdisait déjà toute extraction sur la côte de Plovan, juste au nord.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section L'essentiel). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-usine-a-galets-treguennec-une-mine-sur-la-plage",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Une mine sur la plage",
    "item": {
      "title": "Une mine sur la plage",
      "text": "Le 3 décembre 1920, une mine sous-marine s'échoue à Tréguennec et explose. On entend la détonation à plusieurs kilomètres, mais elle ne fait pas de dégâts.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil, sans suite ni trace sur place. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-usine-a-galets-treguennec-deux-kilometres-de-dune-effondres-des-1948",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Deux kilomètres de dune effondrés dès 1948",
    "item": {
      "title": "Deux kilomètres de dune effondrés dès 1948",
      "text": "Le mois même de la fermeture du site, en février 1948, les grandes marées font s'effondrer le cordon dunaire sur deux kilomètres, entre Prat ar C'hastel et Trunvel. En 1949, l'État vend les installations à une société privée, qui s'en sert pour traiter les pierres d'une carrière voisine. En 1950, on construit l'aqueduc de l'étang de Trunvel.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section après-guerre) ; seule la phrase « En 1950, on construit l'aqueduc de l'étang de Trunvel » n'est pas reprise (détail mineur, à garder en réserve). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-usine-a-galets-treguennec-prad-ar-c-hastell-la-prairie-du",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Prad ar C'hastell, la prairie du château",
    "item": {
      "title": "Prad ar C'hastell, la prairie du château",
      "text": "Le lieu-dit de l'usine s'écrit en breton Prad ar C'hastell (Prat ar Hastel sur les panneaux) : « la prairie du château » (traduit du breton par l'Office public de la langue bretonne). Mais quel château, au milieu des marais ? L'Office s'interroge : peut-être un souvenir des anciens habitants dont on a retrouvé le cimetière préhistorique tout proche. Certains anciens de Tréguennec pensent plutôt au manoir de Kergifineg, dont les maîtres possédaient ces terres.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 sous le seuil (étymologie incertaine, deux hypothèses), non intégrée pour ne pas alourdir le récit. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-usine-a-galets-treguennec-la-coupure-du-cordon",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "La coupure du cordon",
    "item": {
      "title": "La coupure du cordon",
      "text": "L'Office public de la langue bretonne écrit le nom du cordon An Erv Vili : erv, « cordon », et bili, « galets ». Les anciens parlaient aussi du Troc'h an Erv Vili, « la coupure dans le cordon de galets » : le débouché de l'étang de Trunvel (Loc'h Treñvel) sur la plage, une brèche qu'on nettoyait régulièrement pour assécher l'étang. On l'appelait encore Rog al Loc'h, « la déchirure de l'étang ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Trunvel) pour erv/bili (déjà dans L'essentiel) et Troc'h an Erv Vili ; non repris : Loc'h Treñvel et Rog al Loc'h (« la déchirure de l'étang »), pour garder un seul mot breton par paragraphe. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-usine-a-galets-treguennec-des-fresques-sur-le-beton",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Des fresques sur le béton",
    "item": {
      "title": "Des fresques sur le béton",
      "text": "Aujourd'hui, les murs du concasseur portent deux fresques signées de l'artiste Héol, au milieu de graffitis « plus ou moins réussis », note la mairie. Et pour les plus anciens du pays, l'usine reste simplement « le chantier ».",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section L'essentiel). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-usine-a-galets-treguennec-le-tren-bili-le-train-des-galets",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Le « treñ bili », le train des galets",
    "item": {
      "title": "Le « treñ bili », le train des galets",
      "text": "La chronique de Saint-Guénolé appelle la voie ferrée du chantier le « treñ bili », le train des galets (treñ, « train », et bili, « galets », en breton). Selon elle, la ligne entre le chantier de Tréguennec et Pont-l'Abbé est mise en service le 1er juin 1942.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Le chantier). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-usine-a-galets-treguennec-le-cordon-pille-malgre-l-interdiction",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Le cordon pillé malgré l'interdiction",
    "item": {
      "title": "Le cordon pillé malgré l'interdiction",
      "text": "En 1956, la carrière communale voisine reprend du service : son exploitant n'a le droit de concasser qu'un reste de 8 000 m³ et de ramasser quelques galets à l'arrière de la dune. Malgré les interdictions répétées de l'administration, les ouvriers s'attaquent directement au cordon et en prélèvent environ 4 000 m³.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section après-guerre). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-usine-a-galets-treguennec-sept-norvegiens-tires-de-la-plage",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Sept Norvégiens tirés de la plage",
    "item": {
      "title": "Sept Norvégiens tirés de la plage",
      "text": "Le 4 décembre 1876, vers 11 heures, le brick-goélette « Henry », d'Arendal en Norvège, s'échoue sur la plage de Tréguennec, à 150 mètres du rivage. Sous la pluie et devant de nombreux témoins, Quéguiner, douanier à Kérity, lance une amarre avec un canon et installe un va-et-vient. Les sept marins sont sauvés, et la cargaison de liège et d'oranges est récupérée.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Le va-et-vient des douaniers ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-usine-a-galets-treguennec-la-goelette-aux-21-000-morues",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "La goélette aux 21 000 morues",
    "item": {
      "title": "La goélette aux 21 000 morues",
      "text": "Le 19 octobre 1901, la goélette « René », de Saint-Malo, qui rentrait des bancs de Terre-Neuve avec 21 000 morues, s'échoue sur la côte de Tréguennec. Huit hommes se noient. Treize survivent : dix sont sauvés par les douaniers de Plovan grâce à un va-et-vient, une corde tendue entre la grève et le navire, et trois sont recueillis dans la mâture.",
      "note": 6,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Le va-et-vient des douaniers ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-port-du-guilvinec-la-reine-de-la-langoustine",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "La Reine de la langoustine",
    "item": {
      "title": "La Reine de la langoustine",
      "text": "Dès 1926, Le Guilvinec élit une « Reine de la langoustine », couronnée lors de la fête du port. Bien avant le marketing, la langoustine avait déjà sa souveraine.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section histoire, « Le port se réinvente »). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-port-du-guilvinec-un-hameau-de-72-habitants",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Un hameau de 72 habitants",
    "item": {
      "title": "Un hameau de 72 habitants",
      "text": "En 1840, Le Guilvinec ne comptait que 72 habitants. Quarante ans plus tard, porté par la sardine et le chemin de fer, il était assez peuplé pour devenir une commune à part entière, détachée de Plomeur en 1880.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section histoire, 1er paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-port-du-guilvinec-la-lotte-avant-la-langoustine",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "La lotte avant la langoustine",
    "item": {
      "title": "La lotte avant la langoustine",
      "text": "La langoustine fait la réputation du Guilvinec, mais ce n'est pas l'espèce la plus vendue : la lotte (baudroie) pèse à elle seule plus de 18 millions d'euros de ventes en 2025, presque deux fois plus que la langoustine.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 2e paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-port-du-guilvinec-la-criee-des-mareyeurs",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "La criée des mareyeurs",
    "item": {
      "title": "La criée des mareyeurs",
      "text": "La criée du Guilvinec fournit 95 % des achats des mareyeurs installés autour du port : l'essentiel du poisson qu'ils préparent et expédient vient directement de la vente sous leurs fenêtres.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section retour de pêche, paragraphe sur la langoustine). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-port-du-guilvinec-une-flotte-qui-s-est-reduite",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Une flotte qui s'est réduite",
    "item": {
      "title": "Une flotte qui s'est réduite",
      "text": "Après le Brexit, un plan d'accompagnement a financé la déconstruction de bateaux de pêche : 47 navires ont été déconstruits dans l'interrégion Nord Atlantique-Manche Ouest. Selon l'administration maritime, ces départs ont pesé en 2023 sur l'activité des criées de Lorient et du sud du Finistère.",
      "note": 2,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 2 sous le seuil, non intégrée (récit déjà long) : texte gardé ici. Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-port-du-guilvinec-une-lotte-sur-trois",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Une lotte sur trois",
    "item": {
      "title": "Une lotte sur trois",
      "text": "Selon le bilan national de FranceAgriMer pour 2024, seule la criée de Boulogne devance Le Guilvinec en valeur : 44,5 millions d'euros de ventes pour 9 199 tonnes. Pour la lotte, Le Guilvinec est premier, et de loin : 2 834 tonnes sur les 9 261 tonnes vendues dans toutes les halles à marée de France, soit près d'une lotte sur trois.",
      "note": 3,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil ; la lotte est déjà dans le récit (chiffres 2025) et dans records : chiffres 2024 non repris, texte gardé ici. Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-port-du-guilvinec-les-deux-phares-de-l-enclos",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Les deux phares de l'enclos",
    "item": {
      "title": "Les deux phares de l'enclos",
      "text": "En 1871, deux feux alignés sont construits pour guider les bateaux vers l'entrée du port : la grande tour carrée de Croas Malo et un petit phare carré sur la pointe de Léchiagat. Jugé trop petit, ce dernier est remplacé en 1902 par un phare rond de 7,20 m. Le gardien logeait dans la tour de Croas Malo. En breton, on les appelle An Tour Tan Braz, « le grand phare », et An Tour Tan Bihan, « le petit phare ».",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section retour de pêche, nouveau 2e paragraphe). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-port-du-guilvinec-une-mairie-de-conserveur",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Une mairie de conserveur",
    "item": {
      "title": "Une mairie de conserveur",
      "text": "En 1920, l'industriel Riom, propriétaire de la conserverie Aubin-Salles, se fait construire une demeure au bord de la grève du port, avec un escalier extérieur en pierre de taille et un jardin. Elle devient l'hôtel de ville en 1956.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section histoire, paragraphe de la grève de 1926). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-port-du-guilvinec-ar-gelveneg-un-nom-qui-resiste",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Ar Gelveneg, un nom qui résiste",
    "item": {
      "title": "Ar Gelveneg, un nom qui résiste",
      "text": "En breton, Le Guilvinec se dit Ar Gelveneg (Kerluinec en 1381). Son sens reste une énigme. Le début serait une forme altérée de kêr, « village, lieu habité ». Pour la suite, l'historien Bernard Tanguy pensait à maeneg, « pierrier », mais l'Office public de la langue bretonne en doute : la forme de 1381 ne colle pas. D'autres pistes, « endroit ligneux » ou « pourvu d'une pointe », ne correspondent pas non plus aux formes anciennes.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 ; intégrée en partie au récit (section essentiel : nom breton, forme de 1381, sens inconnu) ; le détail des hypothèses (kêr, maeneg) reste ici. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-port-du-guilvinec-le-rocher-sous-le-beton",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Le rocher sous le béton",
    "item": {
      "title": "Le rocher sous le béton",
      "text": "Dans le port, un rocher s'appelait Maen Krenn, « la pierre arrondie et trapue » (traduit du breton par l'Office public de la langue bretonne). Il est aujourd'hui recouvert de ciment.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil, sans place naturelle dans le récit. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-port-du-guilvinec-les-sauveteurs-du-guilvinec",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Les sauveteurs du Guilvinec",
    "item": {
      "title": "Les sauveteurs du Guilvinec",
      "text": "Le canot de sauvetage du Guilvinec a de beaux états de service. Un nouveau canot, l'« Alice », y est baptisé en septembre 1913, et le « Patron Jean-Louis Courtès » arrive en avril 1961. Le 27 octobre 1925, par tempête de sud-ouest, le canot porte secours à six bateaux de Douarnenez en danger devant l'entrée du port. Le 23 septembre 1935, il sauve les cinq marins du yacht anglais « The Blue Shadow ». Le 20 octobre 1937, dans une brume épaisse, il recueille l'équipage du vapeur rochelais « Dairiguerme », 2 600 tonneaux, perdu sur les Fourches. Le 11 janvier 1964, il sauve les six hommes du chalutier « Bugali ar Mor », de Loctudy, brisé sur une roche des Étocs.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5 ; intégrée en partie au récit (section histoire, nouveau paragraphe sur le canot de sauvetage : 1925, 1937, 1964) ; non repris : baptême de l'« Alice » (1913), « Patron Jean-Louis Courtès » (1961), « The Blue Shadow » (1935), tonnage du « Dairiguerme ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-port-du-guilvinec-le-danton-perdu-aux-etocs",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Le « Danton » perdu aux Étocs",
    "item": {
      "title": "Le « Danton » perdu aux Étocs",
      "text": "Le 18 mars 1950, au deuxième jour d'une tempête, le chalutier « Danton », du Guilvinec, fait naufrage dans les parages des Étocs. Huit hommes meurent. Le service funèbre a lieu le 24 mars à l'église de Léchiagat, présidé par Mgr Fauvel, en présence du préfet.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section histoire, paragraphe « La mer prend aussi son tribut »). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-port-du-guilvinec-le-premier-abri-du-marin",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "Le premier Abri du marin",
    "item": {
      "title": "Le premier Abri du marin",
      "text": "C'est au Guilvinec que Jacques de Thézac ouvre, le 18 février 1900, le tout premier de ses « Abris du marin », des maisons où les pêcheurs pouvaient se réchauffer, lire et se retrouver sans passer par le café. D'autres suivront sur la côte bretonne ; le dernier sera construit à Saint-Guénolé, en 1952.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Le premier Abri du marin, la maison rose ». Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-port-du-guilvinec-la-maison-rose-de-l-arriere-port",
    "place": "port-du-guilvinec",
    "type": "anecdote",
    "title": "La maison rose de l'arrière-port",
    "item": {
      "title": "La maison rose de l'arrière-port",
      "text": "L'Abri du marin du Guilvinec, construit à Lostendro grâce à la générosité de l'industriel Ouzille, fut vite trop petit : en 1919, il enregistre 52 874 entrées de marins, deuxième abri le plus fréquenté après Douarnenez. Agrandi en 1923, il ferme en 1985. Sa devise en breton, « Doue, familh, dever, ar mor » (Dieu, famille, devoir, la mer), se lit encore sur la façade de la maison rose.",
      "note": 8,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Le premier Abri du marin, la maison rose ». Sources : celles de la fiche.",
    "score": 8
  },
  {
    "id": "eq-sainte-marine-le-homard-des-tables-parisiennes",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Le homard des tables parisiennes",
    "item": {
      "title": "Le homard des tables parisiennes",
      "text": "Au début du XXe siècle, les poissons nobles et les crustacés de Sainte-Marine partent chez les mareyeurs de Concarneau et de Lesconil : le homard pêché autour des Glénan finit sur les meilleures tables de Paris.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, nouveau paragraphe sur l'apogée de 1910). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-une-chapelle-faite-de-pierres-d-une",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Une chapelle faite de pierres d'une autre",
    "item": {
      "title": "Une chapelle faite de pierres d'une autre",
      "text": "Pour agrandir la chapelle Sainte-Marine en 1962, on a utilisé les pierres de la chapelle Saint-Riou, en ruine, à Lanriec, de l'autre côté de la baie de Concarneau.",
      "note": 7,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : doublon : le fait figure déjà dans le récit (section chapelle, 3e paragraphe, avec les architectes). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "eq-sainte-marine-7-457-visites-en-un-an",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "7 457 visites en un an",
    "item": {
      "title": "7 457 visites en un an",
      "text": "En 1919, l'Abri du marin de Sainte-Marine enregistre 7 457 entrées de marins. C'est peu face à celui de Douarnenez, qui en compte 129 085 la même année.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, 3e paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-un-fort-pour-60-hommes",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Un fort pour 60 hommes",
    "item": {
      "title": "Un fort pour 60 hommes",
      "text": "Le fort de Sainte-Marine, à la pointe de Combrit, porte la date de 1862 au-dessus de sa porte. Entouré d'un fossé, il était prévu pour 60 hommes. Ses salles voûtées accueillent aujourd'hui des expositions.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, 3e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-sainte-marine-une-uvre-toujours-vivante",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Une œuvre toujours vivante",
    "item": {
      "title": "Une œuvre toujours vivante",
      "text": "Les abris ont tous été vendus, mais l'œuvre fondée à Sainte-Marine existe toujours : devenue l'association Les Abris du marin, reconnue d'utilité publique en 1920, elle aide les familles de marins en difficulté. Entre 2020 et 2024, elle leur a attribué 331 000 euros de dons.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-un-lycee-au-nom-de-thezac",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Un lycée au nom de Thézac",
    "item": {
      "title": "Un lycée au nom de Thézac",
      "text": "Le 6 octobre 2023, le lycée professionnel maritime d'Étel, dans le Morbihan, a reçu le nom de Jacques de Thézac, en présence de ses arrière-petits-fils.",
      "note": 3,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-sainte-marine-le-commissaire-dupin-a-l-abri",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Le commissaire Dupin à l'Abri",
    "item": {
      "title": "Le commissaire Dupin à l'Abri",
      "text": "En 2023, l'Abri du marin a servi de décor au tournage d'un épisode de la série télévisée allemande tirée des enquêtes du commissaire Dupin, imaginées par l'auteur Jean-Luc Bannalec.",
      "note": 5,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-sainte-marine-le-bureau-de-thezac-protege",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Le bureau de Thézac protégé",
    "item": {
      "title": "Le bureau de Thézac protégé",
      "text": "Le bureau en bois de Jacques de Thézac, conservé à l'Abri du marin, est inscrit monument historique au titre des objets le 17 juillet 2024. Le meuble appartient à la commune de Combrit.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-sainte-marine-thezac-photographe",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Thézac photographe",
    "item": {
      "title": "Thézac photographe",
      "text": "Jacques de Thézac tenait aussi l'appareil photo. Les Archives départementales du Finistère conservent ses clichés, dont celui d'un hydravion de la base de l'US Navy installée à l'Île-Tudy, opérationnelle en 1918.",
      "note": 4,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Abri du marin, nouveau dernier paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-les-femmes-au-bois",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Les femmes au bois",
    "item": {
      "title": "Les femmes au bois",
      "text": "En septembre 1880, une vingtaine de femmes de Sainte-Marine vont piller le bois de Kergillis Bihan, à Gouesnac'h.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 4 sous le seuil, fait trop maigre pour le récit. Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-ti-napoleon",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Ti Napoléon",
    "item": {
      "title": "Ti Napoléon",
      "text": "À la pointe de Combrit, un corps de garde du XVIIIe siècle, couvert d'épaisses dalles de granit, commandait une batterie de trois canons. On le surnomme « Ti Napoléon », la maison de Napoléon. Restauré par la commune, il est toujours debout.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : réécrite (même titre) avec la reformulation proposée en réserve : Vauban, reprise de service en 1793 ; note 6 → 7. Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-sainte-marine-les-chaloupes-qui-ne-sont-pas-rentrees",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Les chaloupes qui ne sont pas rentrées",
    "item": {
      "title": "Les chaloupes qui ne sont pas rentrées",
      "text": "La chronique de Saint-Guénolé a gardé la trace de plusieurs naufrages de Sainte-Marine. Le 18 janvier 1872, la « Marie » sombre à deux milles du port : trois morts, quatre rescapés. Le 7 décembre 1875, la chaloupe « Marie », du patron Alain-Thomas Biger, fait naufrage devant l'Île-Tudy : six morts. Le 8 juillet 1889, une autre « Marie » chavire dans un grain aux Glénan : quatre morts. Fin mars 1922, aux Glénan encore, seuls deux des quatre marins du canot « Petit Jean » sont sauvés.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trois « Marie » perdues ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-sainte-marine-une-nuit-a-la-rame-jusqu-a",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Une nuit à la rame jusqu'à l'île aux Moutons",
    "item": {
      "title": "Une nuit à la rame jusqu'à l'île aux Moutons",
      "text": "Le 27 décembre 1937, le chalutier concarnois « Labouz Moor » coule près des Glénan après une voie d'eau. Ses huit hommes prennent place dans le canot du bord et rament une partie de la nuit. Une barque de Sainte-Marine les recueille et les dépose sur l'île aux Moutons, où le gardien de phare et sa femme les prennent en charge.",
      "note": 5,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Trois « Marie » perdues ». Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-sainte-marine-un-port-de-caboteurs",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Un port de caboteurs",
    "item": {
      "title": "Un port de caboteurs",
      "text": "Au XXe siècle, Sainte-Marine arme aussi des caboteurs. La goélette « Pêcheuse », de l'armement Donat de Sainte-Marine, sombre en mer d'Irlande le 11 janvier 1936, mais ses marins sont sauvés. Le 1er mai 1954, le sablier « Roger », du même armement, s'échoue sur la pointe de Mousterlin et n'est pas renfloué. Moins heureuse, la goélette « Elsa », de Pont-l'Abbé, partie de Cardiff le 10 décembre 1933 avec du charbon pour Concarneau, disparaît, sans doute dans la tempête du 13 décembre. Quatre de ses six hommes étaient de Sainte-Marine.",
      "note": 3,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 ; intégrée en partie au récit (section essentiel : armement Donat, goélette « Pêcheuse » 1936) ; non repris : le sablier « Roger » (1954) et la goélette « Elsa » (1933, quatre marins de Sainte-Marine). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-sainte-marine-aout-1944-sur-l-odet",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Août 1944 sur l'Odet",
    "item": {
      "title": "Août 1944 sur l'Odet",
      "text": "En août 1944, les Allemands détruisent les feux de Sainte-Marine et de Bénodet. Le même mois, François Cariou, de l'Île-Tudy, est tué par une rafale de mitrailleuse alors qu'il pêche devant Sainte-Marine.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Traverser, 2e paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-sainte-marine-un-cargo-danois-sur-la-greve",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Un cargo danois sur la grève",
    "item": {
      "title": "Un cargo danois sur la grève",
      "text": "Le 29 septembre 1956, le cargo danois « Strib », victime d'une avarie de barre, s'échoue à Sainte-Marine.",
      "note": 3,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 3 sous le seuil ; le fait reste dans la frise (1956). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-sainte-marine-comme-sur-la-mediterranee",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Comme sur la Méditerranée",
    "item": {
      "title": "Comme sur la Méditerranée",
      "text": "En 1899, le géographe Louis Rousselet attend la barque du passeur à Sainte-Marine avec ses compagnons et leurs bicyclettes. Devant les yachts et les villas de Bénodet, il écrit qu'« on se croirait transporté sur quelque rivage de la Méditerranée ». Un matelot entre dans l'eau pour charger les vélos.",
      "note": 5,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : gardée mais réécrite (ordre des faits plus clair) ; note 5 → 6. Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-quelarn-le-lieu-des-renards",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Le lieu des renards",
    "item": {
      "title": "Le lieu des renards",
      "text": "En 1851, Armand du Châtellier proposait de voir dans le nom de Quélarn le breton ker-leern, « le lieu des renards ». Une étymologie à prendre avec prudence.",
      "note": 2,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Kelern, le village des renards ? ». Sources : celles de la fiche.",
    "score": 2
  },
  {
    "id": "eq-quelarn-kelern-un-nom-qui-garde-son-mystere",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Kelern, un nom qui garde son mystère",
    "item": {
      "title": "Kelern, un nom qui garde son mystère",
      "text": "L'Office public de la langue bretonne écrit le nom Kelern (Querlorn en 1738, Quelarne en 1739) et le juge difficile à expliquer. La forme de 1738 fait pencher pour kêr, « village », suivi peut-être de lern, « renards », ce qui rejoindrait l'idée d'Armand du Châtellier. Autre piste : kael, qui veut parfois dire « haie ». L'idée d'y voir kelorn, « seau », l'étonne un peu.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Kelern, le village des renards ? ». Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-quelarn-un-cairn-devenu-carriere",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Un cairn devenu carrière",
    "item": {
      "title": "Un cairn devenu carrière",
      "text": "Au Moyen Âge, les paysans ont exploité le cairn comme une carrière, emportant jusqu'à 1 500 m³ de pierres.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section essentiel, déjà présente : carrière du Moyen Âge, 1 000 à 1 500 m³). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-quelarn-une-porte-de-granite",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Une porte de granite ?",
    "item": {
      "title": "Une porte de granite ?",
      "text": "À l'entrée du couloir de la chambre B, les fouilleurs ont trouvé une fosse garnie de plaquettes de granite posées de chant et à plat. Elle pourrait être le reste d'un dispositif de fermeture du couloir, mais sa fonction reste mystérieuse.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Un « dolmen » qui n'en est pas un ». Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-quelarn-un-tumulus-disparu",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Un tumulus disparu",
    "item": {
      "title": "Un tumulus disparu",
      "text": "Paul du Châtellier signalait, au nord des « 27 chambres de Tronwal », un grand tumulus de 32 mètres de diamètre. Dans les années 1930, il n'en restait déjà plus rien.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section fouilles). Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-quelarn-des-visiteurs-gallo-romains-et-medievaux",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Des visiteurs gallo-romains et médiévaux",
    "item": {
      "title": "Des visiteurs gallo-romains et médiévaux",
      "text": "Devant le cairn, les archéologues ont ramassé des tessons de poterie gallo-romaine et médiévale : le vieux monument a été fréquenté bien après la préhistoire.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section cairn, nouveau paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-quelarn-des-menhirs-disparus",
    "place": "quelarn",
    "type": "anecdote",
    "title": "Des menhirs disparus",
    "item": {
      "title": "Des menhirs disparus",
      "text": "Paul du Châtellier signalait à Plobannalec des menhirs à Kervintic (3,90 m), à Kerlay, au village de Tronwal (2 m) et sur les terres de Tronwal (3,50 m). En 1938, le recteur Pérennès note que ceux de Kervintic et des terres de Tronwal ont disparu. Il ajoute qu'à l'ouest de Tronwal, des cinq chambres décrites jadis, on n'en voit plus que deux.",
      "note": 3,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « La commune aux mégalithes ». Sources : celles de la fiche.",
    "score": 3
  },
  {
    "id": "eq-chateau-pont-l-abbe-une-tete-au-sommet-de-la-tour",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Une tête au sommet de la tour",
    "item": {
      "title": "Une tête au sommet de la tour",
      "text": "En 1595, toujours pendant les guerres de la Ligue, une tête fichée sur une pique fut exposée au sommet de la grosse tour du château, pour l'exemple.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, paragraphe sur la Ligue). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-le-premier-quai",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Le premier quai",
    "item": {
      "title": "Le premier quai",
      "text": "C'est un baron du Pont, Hervé IV, qui fit construire le premier quai de Pont-l'Abbé. Les barons tiraient une bonne part de leurs revenus des bateaux et des marchandises qui abordaient au port.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, nouveau paragraphe sur les droits des barons). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-la-fete-des-brodeuses",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La Fête des brodeuses",
    "item": {
      "title": "La Fête des brodeuses",
      "text": "Créée en 1954, la Fête des brodeuses se tient chaque année en juillet depuis 1955. On y élit chaque année une « reine des brodeuses », et cercles celtiques et musiciens en costume animent la ville. La 72e édition a eu lieu du 9 au 12 juillet 2026.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section coiffe, dernier paragraphe). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-la-plus-bretonne-des-villes",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La plus bretonne des villes",
    "item": {
      "title": "La plus bretonne des villes",
      "text": "En 1879, Guy de Maupassant écrit que Pont-l'Abbé est « la ville la plus bretonne de toute cette Bretagne bretonnante qui va de la pointe du Raz au Morbihan ».",
      "note": 6,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Maupassant conquis, Flaubert pas convaincu ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-chateau-pont-l-abbe-flaubert-pas-convaincu",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Flaubert pas convaincu",
    "item": {
      "title": "Flaubert pas convaincu",
      "text": "Si Maupassant s'enthousiasme, Flaubert ne voit à Pont-l'Abbé qu'une « petite ville fort paisible », au bord d'un étang triste où se reflètent « les restes insignifiants du château ». Une photographie ancienne conservée par Dastum porte d'ailleurs ce titre : « Pont-l'Abbé (Finistère) : restes de l'ancien château ».",
      "note": 6,
      "theme": "personnages"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : fusionnée dans « Maupassant conquis, Flaubert pas convaincu ». Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-chateau-pont-l-abbe-le-berceau-du-kabig",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Le berceau du kabig",
    "item": {
      "title": "Le berceau du kabig",
      "text": "Sur le pont habité, la maison Le Minor, célèbre pour ses broderies, se présente comme la créatrice du kabig, la veste à capuche des marins et des paysans bretons. En 2026, elle a fêté ses 90 ans avec une exposition hors les murs du Musée bigouden.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section coiffe, paragraphe sur la broderie). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-la-maison-pichavant",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La maison Pichavant",
    "item": {
      "title": "La maison Pichavant",
      "text": "Lancé en 1868, l'atelier de broderie Pichavant a fonctionné jusqu'aux années 1950 ; il a fait de Pont-l'Abbé un centre du commerce de la dentelle quand la crise de la sardine, en 1902, plongeait le pays dans la misère. Son gérant, Auguste Le Berre, fut l'un des quatre fondateurs du musée. L'association Dastum conserve une photographie ancienne de l'« atelier de brodeurs » de la maison Pichavant.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section coiffe, paragraphe sur la broderie ; Auguste Le Berre déjà cité dans la section musée). Sources : celles de la fiche.",
    "score": 6
  },
  {
    "id": "eq-chateau-pont-l-abbe-un-musee-restaure-pour-la-premiere-fois",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Un musée restauré pour la première fois",
    "item": {
      "title": "Un musée restauré pour la première fois",
      "text": "Les travaux du Musée bigouden sont les premiers d'une telle ampleur depuis son ouverture, il y a 70 ans : joints à la chaux, traitement de l'humidité, et l'état du donjon impose même de déposer toute la charpente. Plus de 160 donateurs ont participé à la souscription lancée pour le restaurer.",
      "note": 4,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section musée, dernier paragraphe). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-une-devise-sans-detour",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Une devise sans détour",
    "item": {
      "title": "Une devise sans détour",
      "text": "Les sires du Pont avaient une devise orgueilleuse en breton, « Heb Ken » ou « Heb Chench », que l'on traduit tant bien que mal par « ni plus ni moins », « nous-mêmes » ou « sans varier ».",
      "note": 5,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, paragraphe court). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-pont-libre",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Pont-Libre",
    "item": {
      "title": "Pont-Libre",
      "text": "En 1793, la ville est rebaptisée « Pont-Libre » et l'église des Carmes devient « temple de la Raison ». Pendant la Terreur, le château sert de prison : Madame de Pompery, surnommée la « Sévigné bretonne », y est internée.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, paragraphe sur la Révolution). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-le-pont-de-l-abbe",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Le pont de l'abbé",
    "item": {
      "title": "Le pont de l'abbé",
      "text": "En breton, Pont-'n-Abad veut dire littéralement « le pont de l'abbé » (traduit du breton par l'Office public de la langue bretonne) : le nom semble désigner un pont qui appartenait à l'ancien abbé de Loctudy. Jusqu'à la Révolution, Pont-l'Abbé n'était pas une paroisse mais une communauté de ville : le quartier du château, du couvent et du port dépendait de Loctudy, l'ouest de Plobannalec et le faubourg de Lambour, Lanvourc'h en breton, de Combrit. Le donjon, lui, s'appelle Tour ar C'hastell, « la tour du château ».",
      "note": 4,
      "theme": "langue"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (essentiel : sens du nom et communauté de ville ; château : Tour ar C'hastell ; Bonnets rouges : Lanvourc'h). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-la-foudre-sur-la-girouette",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La foudre sur la girouette",
    "item": {
      "title": "La foudre sur la girouette",
      "text": "Le 25 juillet 1868, vers 11 heures du soir, un violent orage éclate sur le pays bigouden. La foudre tombe sur la girouette du château et cause des dégâts à l'intérieur du donjon.",
      "note": 4,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, paragraphe « Que reste-t-il »). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-une-place-forte-de-630-metres-de",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Une place forte de 630 mètres de tour",
    "item": {
      "title": "Une place forte de 630 mètres de tour",
      "text": "D'après une ancienne description reprise par Wikipédia, le château n'était pas qu'un donjon. Son enceinte, presque ovale, faisait 630 mètres de tour. Une muraille de trois mètres d'épaisseur et de cinq à six mètres de haut, garnie de mâchicoulis et de tours, la protégeait. On y entrait par deux portes, au nord et au sud, côté ville. Des douves profondes, remplies par la rivière et l'étang, l'entouraient. Deux très grosses tours, à l'est et à l'ouest, faisaient du château une tête de pont armée de couleuvrines, de petits canons longs.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, nouveau paragraphe sur l'enceinte). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-la-chasse-gardee-des-barons",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La chasse gardée des barons",
    "item": {
      "title": "La chasse gardée des barons",
      "text": "Deux aveux, des déclarations de biens et de droits, datés du 14 août 1694 et du 29 septembre 1732, énumèrent les privilèges des barons du Pont. On y trouve le droit de chasse sur toute la baronnie, y compris les palues, les prairies humides, de Plomeur et de Tréguennec, notamment celle de Tronoën. Les barons avaient aussi le droit de préséance aux États de Bretagne.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section château, paragraphe sur les droits des barons). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-un-meneur-venu-de-combrit",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Un meneur venu de Combrit",
    "item": {
      "title": "Un meneur venu de Combrit",
      "text": "Selon Wikipédia, les paroissiens de Lambour qui prennent part au pillage du château, en juin 1675, sont menés par Germain Le Blond, de Combrit. Ils mettent le château à sac et détruisent le chartrier, la salle où étaient gardés les titres et les archives de la baronnie.",
      "note": 4,
      "theme": "guerres"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : intégrée au récit (section Bonnets rouges, récit du 24 juin 1675, attribution « selon Wikipédia » gardée). Sources : celles de la fiche.",
    "score": 4
  },
  {
    "id": "eq-chateau-pont-l-abbe-un-tapis-sauve-en-quinze-jours",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Un tapis sauvé en quinze jours",
    "item": {
      "title": "Un tapis sauvé en quinze jours",
      "text": "Fin 2010, un tapis tissé à l'école de Kerazan passe en salle des ventes. Le musée exerce son droit de préemption, qui lui permet de prendre la place du dernier enchérisseur. Un appel aux dons réunit la somme en quinze jours, en 2011.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5, sous le seuil ; détail de collection, récit déjà long (non intégré). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "eq-chateau-pont-l-abbe-les-kouigns-plaked-de-kerity",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Les kouigns plaked de Kérity",
    "item": {
      "title": "Les kouigns plaked de Kérity",
      "text": "Le musée a recueilli la recette des kouigns plaked, une spécialité de Kérity presque disparue : de petits pains sucrés à base d'œufs, de lait et de levure, roulés dans la farine puis cuits sur la billig, la plaque à crêpes. Il a aussi publié celle du bara dous, le « pain doux » bigouden, entre pain et brioche.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'équilibrage (décembre 2026) : note 5, sous le seuil ; hors du propos du château, récit déjà long (non intégré). Sources : celles de la fiche.",
    "score": 5
  },
  {
    "id": "lcg-out-ile-de-sein-pas-d-impot-sauf-sur-les-chiens",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Pas d’impôt, sauf sur les chiens",
    "item": {
      "title": "Pas d’impôt, sauf sur les chiens",
      "text": "En 1880, l'île compte 727 habitants, plus environ 350 pêcheurs paimpolais l'été. Ils ne paient ni impôt foncier, ni impôt mobilier, ni patente : la seule contribution inscrite au budget de la commune est la taxe municipale des chiens.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des articles de Le Carguet (décembre 2026) : remplacée par « Rendre de nuit » (8). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "lcg-out-ile-de-sein-le-congre-de-sein-plat-de-fete",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le congre de Sein, plat de fête en Andorre",
    "item": {
      "title": "Le congre de Sein, plat de fête en Andorre",
      "text": "Le congre séché au soleil a longtemps été l'une des grandes exportations de l'île. En 1910, il partait par Bordeaux jusqu'au val d'Andorre : les Andorrains ne concevaient pas un dîner de fête sans une brandade de congre sec.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des articles de Le Carguet (décembre 2026) : remplacée par « Le dernier nourrisson » (8). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "lcg-ile-de-sein-la-foire-des-iliens",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La foire des Îliens",
    "item": {
      "title": "La foire des Îliens",
      "text": "Au XVIIIe siècle, les Îliens achètent leur toile de chanvre, la « Lien-Pont », à la foire de la Saint-Michel à Pont-Croix. Selon Le Carguet, ils la parcourent en file, hommes et femmes se tenant par la main ou par les pans de leurs habits de peur de se perdre. Ils paient sans marchander, avec l'argent du poisson sec vendu aux marchands d'Espagne.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'île de Sein au XVIIIe siècle. État de la population », BSAF 1902, p. 275"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-ile-de-sein-une-ile-sans-viande",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Une île sans viande",
    "item": {
      "title": "Une île sans viande",
      "text": "Au XVIIIe siècle, écrit Le Carguet d'après les registres et la tradition, la viande est inconnue à Sein. Les veaux nés sur l'île sont tués aussitôt et leur chair enterrée, car on la croit malsaine. Poisson frais ou séché et coquillages font presque toute la nourriture.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'île de Sein au XVIIIe siècle. État de la population », BSAF 1902, p. 272"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-ile-de-sein-le-goemon-seul-argent-comptant",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le goémon, seul argent comptant",
    "item": {
      "title": "Le goémon, seul argent comptant",
      "text": "Au XVIIIe siècle, les femmes de Sein laissent pourrir le goémon en tas, puis le portent dans des paniers, sur leur tête, jusqu'aux bateaux de Saint-Nicolas, en Guipavas, venus le chercher comme engrais. C'est le seul commerce payé comptant de l'île. En 1769, la fabrique de l'église en tire 145 livres.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'île de Sein au XVIIIe siècle. État de la population », BSAF 1902, p. 276-277"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-ile-de-sein-la-marmite-de-la-sara",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La marmite de la Sara",
    "item": {
      "title": "La marmite de la Sara",
      "text": "Lors du pillage de la Sara, en 1724, David Porsmoguer et ses deux sœurs, « personnes de force et violentes » selon l'enquête, emportent la marmite de fer du navire. Le beurre y fondait bien mieux que dans les pots de terre de l'île : ils ne la rendirent jamais. En 1741, le recteur Le Gallo revient sur l'île pour célébrer le mariage de David.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'île de Sein au XVIIIe siècle. Joachim-René Le Gallo », BSAF 1901, p. 322 et 333"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-ile-de-sein-un-boulevard-pour-charrette-a-bras",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Un boulevard pour charrette à bras",
    "item": {
      "title": "Un boulevard pour charrette à bras",
      "text": "En 1901, Le Carguet croit qu'une maison partagée en 1732 par le recteur Le Gallo existe encore, pignon face au presbytère. Le maire veut l'abattre pour percer, lui confie-t-il, « un vaste boulevard, assez large pour qu'on y puisse traîner une charrette à bras ».",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Le Carguet, BSAF 1901, p. 330"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-ile-de-sein-mort-de-faim-dans-son-bateau",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Mort de faim dans son bateau",
    "item": {
      "title": "Mort de faim dans son bateau",
      "text": "Au printemps 1723, le pain et le poisson de l'hiver sont épuisés, et les coquillages ramassés jusqu'au dernier. Le 4 avril, un pêcheur de 45 ans, Corentin Couillandre, est trouvé mort de froid et de faim dans son bateau. C'est le premier acte écrit par le nouveau recteur, Joachim-René Le Gallo.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, BSAF 1901, p. 318-319"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-menez-dregan-la-tete-du-korrig",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "La tête du korrig",
    "item": {
      "title": "La tête du korrig",
      "text": "Dans le Cap Sizun, les labours mettent souvent au jour des cercueils de pierre pleins d'ossements. Au début du XXe siècle, sachant qu'ils ne contiennent pas de trésor, les cultivateurs se contentent, selon Le Carguet, de « broyer la tête du Korrik d'un coup de pioche » et de disperser les restes.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « Les coffrets de pierre et les squelettes de Feunteunigou en Plouhinec », BSAF 1911, p. 341 (note)"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-menez-dregan-un-tumulus-change-en-four-a-goemon",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Un tumulus changé en four à goémon",
    "item": {
      "title": "Un tumulus changé en four à goémon",
      "text": "Près du port de Poulhan, un tumulus de 15 à 20 mètres couvrait une petite galerie de dolmens. En 1890, ses pierres ont été brisées au ras du sol et ont servi à faire une fosse pour brûler le goémon, les algues dont on tirait la soude.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Les mégalithes du Soc'h en Plouhinec », BSAF 1890, p. 108-109"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-menez-dregan-une-station-romaine-gardee-sous-le-coude",
    "place": "menez-dregan",
    "type": "anecdote",
    "title": "Une station romaine gardée sous le coude",
    "item": {
      "title": "Une station romaine gardée sous le coude",
      "text": "À côté du Souc'h, Le Carguet découvre en 1884 une station romaine. Il ne la signale qu'en 1911, 27 ans plus tard.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Le Carguet, BSAF 1911, p. 335"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 5/10",
    "score": 5
  },
  {
    "id": "lcg-reserve-cap-sizun-une-terre-donnee-a-saint-guenole",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Une terre donnée à saint Guénolé",
    "item": {
      "title": "Une terre donnée à saint Guénolé",
      "text": "Le cartulaire de l'abbaye de Landévennec rapporte qu'un certain Seluester donna à saint Guénolé la terre de Penkarn, et un lieu au-dessus de la mer, Tolmaen, pour y bâtir une tour. En 1899, Le Carguet rapproche Penkarn du village de Penharn, à Cléden, tout près de la réserve, où un dolmen a livré un tesson de poterie romaine. Il présente lui-même ce rapprochement comme une « simple curiosité ».",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Le Carguet, « Les chapelles du Cap-Sizun (suite) », BSAF 1899, p. 433-434 ; « Le Cap Sizun à l'époque néolithique », BSAF 1922, p. 103-104"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 5/10",
    "score": 5
  },
  {
    "id": "lcg-reserve-cap-sizun-les-soufflets-de-forge",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Les soufflets de forge",
    "item": {
      "title": "Les soufflets de forge",
      "text": "Dans le Cap Sizun, les grottes où s'engouffre le vent d'ouest s'appellent Méginou, « les soufflets de forge » en breton. En 1922, Le Carguet avait relevé les noms d'une centaine de grottes autour du Cap, toutes inexplorées.",
      "note": 5,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Le Carguet, « Le Cap Sizun à l'époque néolithique », BSAF 1922, p. 100"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 5/10",
    "score": 5
  },
  {
    "id": "lcg-reserve-cap-sizun-le-rocher-de-l-ecuelle",
    "place": "reserve-cap-sizun",
    "type": "anecdote",
    "title": "Le rocher de l'Écuelle",
    "item": {
      "title": "Le rocher de l'Écuelle",
      "text": "Sur la côte de Goulien, un rocher porte des cuvettes creusées dans le granit : Carreg-ar-Skudel, « le rocher de l'Écuelle ». En 1893, Le Carguet se demande si de tels rochers ont servi de meules aux hommes de la préhistoire. Selon lui, la plupart de ces creux sont naturels.",
      "note": 4,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Le Carguet, « Meules et molettes… », BSAF 1893, p. 340"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 4/10",
    "score": 4
  },
  {
    "id": "lcg-pointe-du-millier-sainte-brigitte-demenage",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Sainte Brigitte déménage",
    "item": {
      "title": "Sainte Brigitte déménage",
      "text": "La chapelle Sainte-Brigitte se trouvait autrefois à Lannuign, en Beuzec. En 1651, elle est transportée à Traon-Lannuguentel, en Esquibien. Les nourrices y invoquaient la sainte pour avoir du lait.",
      "note": 5,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « Les chapelles du Cap-Sizun (suite) », BSAF 1899, p. 428"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 5/10",
    "score": 5
  },
  {
    "id": "lcg-out-audierne-un-rivage-borde-d-or",
    "place": "audierne",
    "type": "anecdote",
    "title": "Un rivage bordé d’or",
    "item": {
      "title": "Un rivage bordé d’or",
      "text": "Le voyageur Jacques Cambry raconte avoir vu le rivage d'Audierne couvert de glace « bordé d'un cercle d'or » : un navire chargé d'oranges venait de se briser sur les écueils.",
      "note": 7,
      "theme": "drames-mer"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des articles de Le Carguet (décembre 2026) : remplacée par « « Mort en mer », puis une page blanche » (8). Parmi les 7, c'est la seule sans trace sur place ni source d'archive.. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "lcg-audierne-la-mer-dans-la-cuisine",
    "place": "audierne",
    "type": "anecdote",
    "title": "La mer dans la cuisine",
    "item": {
      "title": "La mer dans la cuisine",
      "text": "En 1751, Pétronille Cabrillon, veuve de Simon Bolloré, déclare au fisc sa maison de la rue du Château, sur le quai de Douerin. Elle ne peut pas la louer : aux grandes marées d'équinoxe, au printemps et à l'automne, « il y entre 18 à 20 pouces d'eau de mer », environ 50 centimètres.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'impôt du vingtième à Audierne en 1751 », BSAF 1907 (rôle des déclarations)"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-audierne-le-sou-du-mauvais-il",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le sou du mauvais œil",
    "item": {
      "title": "Le sou du mauvais œil",
      "text": "À Audierne, selon Le Carguet, toute marchandise pouvait être frappée d'un sort. Avant la vente, le vendeur donnait le sou du mauvais œil, après l'achat, l'acheteur donnait le denier à Dieu. Au XVIIe siècle, la fabrique de l'église détourne l'usage : une tirelire dans chaque maison recueille ce denier à Dieu.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « Les chapelles du Cap-Sizun : l'église d'Audierne », BSAF 1899, p. 30"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-audierne-des-ufs-d-autruche-pour-sainte-evette",
    "place": "audierne",
    "type": "anecdote",
    "title": "Des œufs d'autruche pour sainte Evette",
    "item": {
      "title": "Des œufs d'autruche pour sainte Evette",
      "text": "La chapelle Sainte-Evette était autrefois remplie d'ex-voto rapportés par les marins de la baie. En 1899, on y voyait encore quatre œufs d'autruche. Son calice, daté de 1651, servait à la messe des noyés.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « La légende de sainte Evette », BSAF 1899, p. 199-200"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-audierne-des-pots-enterres-pour-jeter-un-sort",
    "place": "audierne",
    "type": "anecdote",
    "title": "Des pots enterrés pour jeter un sort",
    "item": {
      "title": "Des pots enterrés pour jeter un sort",
      "text": "Dans le Cap Sizun, on enterrait sous un seuil, un lit ou à l'entrée d'un champ des pots remplis de plantes, de graines ou de morceaux d'animaux, pour jeter un sort. Le Carguet en signale à Audierne, à Kervréac'h et à Keridreuff, où ils contenaient des feuilles de chêne. À Audierne, la verveine servait au contraire à conjurer la mauvaise pêche.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « Vases pour maléfices dans le Cap-Sizun », BSAF 1906, p. 70-76"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-audierne-les-palets-des-korrigans",
    "place": "audierne",
    "type": "legend",
    "title": "Les palets des korrigans",
    "item": {
      "kind": "Légende",
      "title": "Les palets des korrigans",
      "paragraphs": [
        "À la pointe de Lervily, les tables des deux dolmens de Keriapoc, à Pors-Péré, mesuraient 4 mètres de côté. Selon la tradition recueillie par Le Carguet, les Korriquets (korrigans, des nains) s'en servaient pour jouer au palet à travers la baie, vers les mégalithes du Soc'h, en Plouhinec. Les dolmens ont disparu au XIXe siècle."
      ]
    },
    "sources": [
      {
        "label": "Le Carguet, « Les sépultures préhistoriques de Keroullou », BSAF 1888, p. 331"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-out-chateau-pont-l-abbe-une-legende-qui-ne-tient-pas",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Une légende qui ne tient pas",
    "item": {
      "title": "Une légende qui ne tient pas",
      "text": "On raconte souvent que les Bigoudènes ont élevé leur coiffe pour défier le roi qui avait fait abattre leurs clochers en 1675. C'est faux : la coiffe n'est devenue haute qu'au XXe siècle, plus de deux siècles après la révolte. La légende fait dire aux femmes de Combrit et de Lambour : « Le duc de Chaulnes a rasé nos clochers ? Désormais nous les porterons sur la tête ! »",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des articles de Le Carguet (décembre 2026) : contenu repris intégralement (citation comprise) dans le champ truth de la nouvelle légende « Les coiffes coupées à la foire de la Saint-Michel », pour ne pas doubler la légende. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "lcg-chateau-pont-l-abbe-c-est-un-bigouden",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "« C'est un bigouden ! »",
    "item": {
      "title": "« C'est un bigouden ! »",
      "text": "Selon Hyacinthe Le Carguet, en 1900, la Bigoudène à qui un étranger demande le nom de la pointe de sa coiffe répond toujours « C'est un bigouden ! », avec un sourire narquois : elle sait que c'est la réponse attendue. Pour lui, la pointe s'appelle en réalité an tach, « le clou », car elle servait de repère pour poser la coiffe bien droite.",
      "note": 7,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 335 (contredit le funFact : voir doutes)"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-chateau-pont-l-abbe-des-epines-en-guise-d-epingles",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Des épines en guise d'épingles",
    "item": {
      "title": "Des épines en guise d'épingles",
      "text": "Autrefois, les épingles étaient un luxe qu'on n'achetait qu'au passage du pillaouer, le chiffonnier ambulant. Selon des vieillards interrogés par Hyacinthe Le Carguet en 1877, on fixait donc l'ancienne coiffe bigoudène avec des épines : une à la nuque, une sous le menton et une de chaque côté.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 333"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 7/10",
    "score": 7
  },
  {
    "id": "lcg-chateau-pont-l-abbe-une-baratte-pour-miroir",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Une baratte pour miroir",
    "item": {
      "title": "Une baratte pour miroir",
      "text": "Selon Hyacinthe Le Carguet (1900), la Bigoudène d'autrefois, sans miroir, se penchait au-dessus d'une baratte pleine d'eau pour poser sa coiffe. Elle était droite quand le pli du milieu s'alignait avec le nez.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 344"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-chateau-pont-l-abbe-la-coiffe-des-mariees-taillee-en-six",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La coiffe des mariées taillée en six",
    "item": {
      "title": "La coiffe des mariées taillée en six",
      "text": "Selon Mathel Pichon, veuve Le Pappe, interrogée par Hyacinthe Le Carguet en 1895, sa famille gardait une ancienne coiffe bigoudène en toile fine qui servait seulement aux mariées, depuis plusieurs générations. Vers 1855, on y aurait taillé six coiffes ordinaires.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 333-334 (témoignage unique)"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-chateau-pont-l-abbe-ar-stal-vras-la-grande-boutique",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Ar Stal-vras, la grande boutique",
    "item": {
      "title": "Ar Stal-vras, la grande boutique",
      "text": "Au XIXe siècle, les vieillards de Pont-l'Abbé se réunissaient le samedi soir sous l'auvent d'une vieille maison, entre la place des Échaudés et la place du Marc'hallac'h, pour parler du passé. On appelait l'endroit Ar Stal-vras, « la grande boutique ». Les récits commençaient par : « Je vais vous raconter ce que disait mon grand-père. »",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 340 (repris dans la légende)"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-chateau-pont-l-abbe-un-ruban-rouge-pour-les-pardons-d",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Un ruban rouge pour les pardons d'été",
    "item": {
      "title": "Un ruban rouge pour les pardons d'été",
      "text": "Selon Hyacinthe Le Carguet (1902), aux pardons des Carmes de Pont-l'Abbé et de Tréminou, l'été, la Bigoudène attachait à sa coiffure un large ruban rouge.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « L'élégance de la femme en Basse-Cornouaille », BSAF 1902, p. 35"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-chateau-pont-l-abbe-lopez-et-love",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Lopez et love",
    "item": {
      "title": "Lopez et love",
      "text": "Selon Hyacinthe Le Carguet (1900), le parler bigouden avait emprunté deux mots à l'étranger : une Bigoudène traitait un lourdaud de « lopez », mot venu de l'espagnol, et un égrillard de « love », venu de l'anglais.",
      "note": 6,
      "theme": "langue"
    },
    "sources": [
      {
        "label": "Le Carguet, « Étude ethnographique sur les Bigoudens », BSAF 1900, p. 366, note"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-pointe-du-van-des-arbaletriers-en-tete-de-procession",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "Des arbalétriers en tête de procession",
    "item": {
      "title": "Des arbalétriers en tête de procession",
      "text": "Au XVIIe siècle, des tireurs d'arbalète marchaient en tête de la procession du pardon de Saint-They. C'était la seule attraction en dehors des prières. La fabrique leur offrait une collation : un gâteau de 8 sous.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « La chapelle de Saint-They du Raz-de-Sein », BSAF 1903, p. 210"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-pointe-du-van-la-maison-ou-l-on-fondit-la",
    "place": "pointe-du-van",
    "type": "anecdote",
    "title": "La maison où l'on fondit la cloche",
    "item": {
      "title": "La maison où l'on fondit la cloche",
      "text": "En 1638-1639, la cloche de Saint-They fut fondue dans une maison voisine de la chapelle. En 1905, un tas de décombres à l'angle sud-ouest du cimetière en marquait encore l'emplacement.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Le Carguet, « La cloche de Monsieur Sainct They », BSAF 1905, p. 178"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-pointe-du-raz-les-huttes-de-la-mare-aux-moutons",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Les huttes de la Mare-aux-moutons",
    "item": {
      "title": "Les huttes de la Mare-aux-moutons",
      "text": "Pendant la peste de Lescoff, selon la tradition, les survivants n'osaient plus rester chez eux. Les uns bâtirent des huttes à Poul-Denved, « la mare aux moutons ». Les autres vivaient autour de feux, en plein air, à Parc-ar-C'houlmed. Après l'épidémie, la pointe était si déserte qu'on grimpait sur les talus pour voir passer un homme.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Le Carguet, « La peste de Lescoff », BSAF 1899, p. 21"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 6/10",
    "score": 6
  },
  {
    "id": "lcg-pointe-du-raz-les-barques-de-camaret-au-raz",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Les barques de Camaret au Raz",
    "item": {
      "title": "Les barques de Camaret au Raz",
      "text": "Dans la chanson de Jeannette Le Nortman, quand des hommes débarquent à Bestrée, sa compagne croit d'abord voir des barques de Camaret venues au Raz pour la morue. Le Carguet note que c'est la seule fois qu'il trouve la morue nommée dans un document ancien.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Le Carguet, « Enlèvement d'une jeune fille à la pointe du Raz… », BSAF 1907, p. 326"
      }
    ],
    "origin": "Articles de Hyacinthe Le Carguet (BSAF) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-pont-croix-flaubert-pris-pour-un-suspect",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Flaubert pris pour un suspect",
    "item": {
      "title": "Flaubert pris pour un suspect",
      "text": "En juin 1847, Gustave Flaubert et Maxime Du Camp arrivent à pied à Pont-Croix. Près de la ville, des gendarmes leur demandent leurs passeports « sur notre mauvaise mine », note Flaubert. Il évoque ensuite un « violent déjeuner » à Pont-Croix, chez un aubergiste qui était aussi officier de santé.",
      "note": 7,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Flaubert, Par les champs et par les grèves, Bretagne, chap. VIII (voyage de 1847)"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 7/10",
    "score": 7
  },
  {
    "id": "anc-pont-croix-des-eaux-minerales-au-bord-du-goyen",
    "place": "pont-croix",
    "type": "anecdote",
    "title": "Des eaux minérales au bord du Goyen",
    "item": {
      "title": "Des eaux minérales au bord du Goyen",
      "text": "En 1794, Jacques Cambry signale à Port-ar-Hantic, « à une portée de fusil de Pont-Croix », des eaux minérales « estimées par la médecine ».",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 238"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-audierne-le-puits-des-capucins",
    "place": "audierne",
    "type": "anecdote",
    "title": "Le puits des Capucins",
    "item": {
      "title": "Le puits des Capucins",
      "text": "En 1794, Cambry note que le puits du couvent des Capucins d'Audierne, le seul du canton, a quatre-vingts pieds de profondeur, environ 26 mètres.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 268"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-pointe-du-millier-le-chevalier-qui-n-a-rien-vu",
    "place": "pointe-du-millier",
    "type": "anecdote",
    "title": "Le chevalier qui n'a rien vu",
    "item": {
      "title": "Le chevalier qui n'a rien vu",
      "text": "Dans les années 1830, le chevalier de Fréminville traverse les landes jusqu'à Beuzec-Cap-Sizun et Goulien en cherchant des monuments anciens. Il écrit n'y avoir rien trouvé, et ne parle pas du bateau de pierre de saint Conogan. À vérifier sur un meilleur exemplaire : le texte numérisé est très abîmé à cet endroit.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, Cornouaille, 1835, p. 89-90"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-audierne-une-greve-couverte-d-oranges",
    "place": "audierne",
    "type": "anecdote",
    "title": "Une grève couverte d'oranges",
    "item": {
      "title": "Une grève couverte d'oranges",
      "text": "Le commissaire Jacques Cambry raconte avoir vu, un hiver, la côte d'Audierne couverte de glace et bordée « d'un cercle d'or » à perte de vue : un navire chargé d'oranges s'était brisé sur les rochers. Des milliers de femmes et d'enfants en remplissaient leurs sacs et leurs paniers. Tous les chemins couverts de neige étaient semés de ce fruit des pays chauds. Il publie ce souvenir en 1799.",
      "note": 7,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799 (témoignage unique : plafonné à 7 selon la règle, à publier si une 2e source le confirme)"
      }
    ],
    "origin": "Utilisée dans la fiche (décembre 2026), texte complet gardé ici. Textes anciens (Cambry, Fréminville, Flaubert) — grille 7/10",
    "score": 7
  },
  {
    "id": "anc-out-ile-de-sein-la-coiffe-noire",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La coiffe noire",
    "item": {
      "title": "La coiffe noire",
      "text": "Pendant l'hiver 1885-1886, le choléra qui ravage le Finistère frappe aussi l'île : 24 morts, selon Serge Duigou et Jean-Michel Le Boulanger. Avant, les coiffes des Sénanes étaient blanches. Après l'épidémie, la coiffe de deuil, noire, devient la coiffe de tous les jours. En 1893, Lucien Boulain la décrit : la chupelienn, une cape de drap noir à deux battants qui retombent sur les épaules. Une coiffe blanche, dit-il, n'est jamais celle d'une femme de l'île.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des textes anciens (Cambry, Fréminville, Flaubert) (décembre 2026) : remplacée par « Des champs mesurés au tablier » (8) ; à note égale avec « Saint Corentin, maître du vent », celle-ci garde la trace sur place (chapelle). Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "anc-out-pointe-du-raz-faire-le-tour-des-rats",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Faire le tour des rats",
    "item": {
      "title": "Faire le tour des rats",
      "text": "Les pêcheurs de Sein prenaient le lieu à la voile dans le raz, avec un leurre qui devait « nager » derrière le bateau. Quand le vent tombait, le leurre coulait et les lieus le suçaient sans mordre : rester en panne dans le raz, c'était « ober eur chik leonok », « donner la chique aux lieus ». On sifflait alors en invoquant saint Antoine pour faire revenir la brise. Sinon, il fallait rentrer à l'aviron en faisant tout le tour de l'île, à contre-courant : c'était « faire le tour des rats », et l'équipage devenait la risée de Sein. Beaucoup préféraient risquer les courants du raz.",
      "note": 7,
      "theme": "vie-autrefois"
    },
    "sources": [],
    "origin": "Retirée de la fiche lors de l'ajout des textes anciens (Cambry, Fréminville, Flaubert) (décembre 2026) : remplacée par « Flaubert : « la nature à haute dose » » (8) ; même histoire déjà racontée dans la légende « Siffler saint Antoine pour faire lever le vent » de la fiche île de Sein. Sources : celles de la fiche.",
    "score": 7
  },
  {
    "id": "anc-ile-de-sein-merlin-ne-a-l-ile-de-sein",
    "place": "ile-de-sein",
    "type": "legend",
    "title": "Merlin, né à l'île de Sein ?",
    "item": {
      "kind": "Légende",
      "title": "Merlin, né à l'île de Sein ?",
      "paragraphs": [
        "Selon l'érudit Forcatulus (Étienne Forcadel, XVIe siècle), l'enchanteur Merlin, le compagnon du roi Arthur, serait né à l'île de Sein. Cambry rapporte l'affirmation en 1794 et la classe lui-même parmi les « fables » qui font la célébrité de l'île. Aucune tradition locale ne la confirme."
      ]
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 250-251"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-ile-de-sein-saint-guenole-chasse-de-l-ile",
    "place": "ile-de-sein",
    "type": "legend",
    "title": "Saint Guénolé chassé de l'île",
    "item": {
      "kind": "Légende",
      "title": "Saint Guénolé chassé de l'île",
      "paragraphs": [
        "Selon le récit que reprend le chevalier de Fréminville, saint Guénolé, à peine ordonné prêtre, quitta son maître Corentin pour se retirer à l'île de Sein, loin du monde. Mais les habitants, encore païens, le persécutèrent et l'obligèrent à repartir vers le continent."
      ]
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère (Cornouaille), 1835, p. 43-44"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-ile-de-sein-la-revolution-n-a-rien-change",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "La Révolution n'a rien changé",
    "item": {
      "title": "La Révolution n'a rien changé",
      "text": "En 1794, en pleine Révolution, Jacques Cambry trouve l'île inchangée : la cloche du soir sonne à cinq heures et tout le monde se rend à la prière. Le curé n'a pas quitté sa paroisse et ignore, écrit-il, les divisions de ses confrères. On s'y marie sans cérémonie : le premier jour des noces, le marié ne lâche pas la main de sa promise, et l'on danse au chant, car il n'y a pas une musette dans l'île.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 253-254"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-ile-de-sein-le-congre-des-catalans",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Le congre des Catalans",
    "item": {
      "title": "Le congre des Catalans",
      "text": "Avant la Révolution, les congres pêchés par les Îliens étaient séchés au soleil, sans sel. Des barques les portaient à Bordeaux, où des Catalans les achetaient. En 1794, note Cambry, tout le poisson de l'île se vend à Brest.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 255"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-ile-de-sein-quatre-canons-et-trente-fusils",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Quatre canons et trente fusils",
    "item": {
      "title": "Quatre canons et trente fusils",
      "text": "En 1794, l'île est défendue par quatre petits canons de quatre : deux à l'entrée du port, un au sud, un à l'ouest face à la chapelle Saint-Corentin. Les habitants s'exercent à la cible et possèdent trente fusils. Pas un vaisseau ne sort de Brest sans être aperçu de l'île.",
      "note": 5,
      "theme": "guerres"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 260"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-pointe-du-raz-le-menhir-du-poste-de-signaux",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Le menhir du poste de signaux",
    "item": {
      "title": "Le menhir du poste de signaux",
      "text": "Vers 1830, le seul monument ancien que le chevalier de Fréminville trouve sur la pointe du Raz est un menhir planté près des mâts du poste de signaux. Haut de onze pieds, environ 3,5 mètres, il n'a qu'un pied et demi d'épaisseur : il ressemble, écrit-il, « à une table posée sur champ ».",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère (Cornouaille), 1835, p. 94 — À vérifier : le menhir existe-t-il encore ?"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-pointe-du-raz-les-femmes-aux-champs-les-hommes-en",
    "place": "pointe-du-raz",
    "type": "anecdote",
    "title": "Les femmes aux champs, les hommes en mer",
    "item": {
      "title": "Les femmes aux champs, les hommes en mer",
      "text": "En 1794, Jacques Cambry note que les terres du Bec-du-Raz sont « soigneusement cultivées par les femmes » et riches en froment, pendant que les maris pêchent et naviguent.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 261"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-ile-de-sein-les-feux-qui-courent-sur-la-cote",
    "place": "ile-de-sein",
    "type": "anecdote",
    "title": "Les feux qui courent sur la côte",
    "item": {
      "title": "Les feux qui courent sur la côte",
      "text": "En 1794, Cambry note qu'en hiver, sur ces rivages, les tempêtes sont annoncées par des « feux qui courent sur la côte ».",
      "note": 5,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 258"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-chateau-pont-l-abbe-cent-vingt-navires-dans-le-port",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Cent vingt navires dans le port",
    "item": {
      "title": "Cent vingt navires dans le port",
      "text": "En 1794, Jacques Cambry écrit que Pont-l'Abbé commerçait avec la Catalogne, Sète, Nantes et Bordeaux. Des barques de 20 à 150 tonneaux y chargeaient sardines, congres, merlus, juliennes et raies séchées. On aurait vu jusqu'à cent vingt bâtiments dans le port de la petite ville.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 44"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-chateau-pont-l-abbe-des-artichauts-de-vingt-et-un-pouces",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Des artichauts de vingt et un pouces",
    "item": {
      "title": "Des artichauts de vingt et un pouces",
      "text": "En 1794, le maire de Pont-l'Abbé assure à Jacques Cambry avoir mesuré des artichauts de vingt et un pouces de tour, environ 57 centimètres, et des choux-fleurs de quinze à seize pouces de diamètre. Selon Cambry, fruits et légumes y mûrissent un mois plus tôt qu'à Quimper.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 45"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-chateau-pont-l-abbe-le-basvanal-aux-bas-depareilles",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Le basvanal aux bas dépareillés",
    "item": {
      "title": "Le basvanal aux bas dépareillés",
      "text": "En 1794, Jacques Cambry note que dans les campagnes de Pont-l'Abbé, les mariages sont arrangés par des tailleurs, les basvanal. Pour réussir leur demande, ils portent un bas rouge et un bas bleu, et rebroussent chemin s'ils croisent une pie, oiseau de mauvais augure.",
      "note": 6,
      "theme": "croyances"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 47"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-chateau-pont-l-abbe-les-pecheuses-de-l-ile-tudy-sous",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Les pêcheuses de l'Île-Tudy sous la halle",
    "item": {
      "title": "Les pêcheuses de l'Île-Tudy sous la halle",
      "text": "En 1794, Jacques Cambry décrit les femmes de l'Île-Tudy : en plein hiver, elles ramassent huîtres, crevettes et moules dans l'eau jusqu'à la taille. Trois heures avant le jour, mouillées et sans feu, elles attendent sous la halle de Pont-l'Abbé l'ouverture du marché.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 49"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-chateau-pont-l-abbe-la-fete-de-l-aire-neuve",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "La fête de l'aire neuve",
    "item": {
      "title": "La fête de l'aire neuve",
      "text": "En 1847, près de Pont-l'Abbé, Flaubert assiste à l'inauguration d'une aire à battre. Deux sonneurs de biniou, montés sur le mur de la cour, jouent sans s'arrêter, et deux longues files de danseurs tournent pendant près d'une heure. On vend des noix, du cidre et de l'eau-de-vie. À l'heure dite, le commissaire de police sort sa montre et fait disperser l'assemblée.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Flaubert, Par les champs et par les grèves, chap. VII"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-chateau-pont-l-abbe-herve-ii-tombe-devant-saint-james",
    "place": "chateau-pont-l-abbe",
    "type": "anecdote",
    "title": "Hervé II tombé devant Saint-James",
    "item": {
      "title": "Hervé II tombé devant Saint-James",
      "text": "Le chevalier de Fréminville retrace en 1835 la carrière des barons du Pont : l'un d'eux aide à fonder les Cordeliers de Quimper en 1232, un autre reçoit en 1344 une lettre d'Édouard III d'Angleterre pour sa fidélité à Montfort, Hervé II est tué en 1426 au siège de Saint-James-de-Beuvron, et un baron se distingue à Saint-Aubin-du-Cormier en 1488.",
      "note": 5,
      "theme": "personnages"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, 1835, p. 120-121"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-phare-eckmuhl-la-rue-des-argentiers",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "La rue des Argentiers",
    "item": {
      "title": "La rue des Argentiers",
      "text": "En 1835, le chevalier de Fréminville note qu'entre Penmarc'h et Kérity, les sentiers qui serpentent parmi les ruines gardent des noms de rues : la Grande Rue, la rue des Marchands, la rue des Argentiers, c'est-à-dire des orfèvres. Il signale aussi les restes d'une jetée en pierres de taille partant de Kérity.",
      "note": 6,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, 1835, p. 111"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-phare-eckmuhl-les-maisons-fortes-de-kerity",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "Les maisons fortes de Kérity",
    "item": {
      "title": "Les maisons fortes de Kérity",
      "text": "En 1835, Fréminville décrit à Kérity-Penmarc'h de grandes maisons des XIVe et XVe siècles, entourées d'un mur crénelé à mâchicoulis et flanquées d'une tour à petit beffroi, pour sonner l'alarme quand les pirates approchaient. Sur l'une d'elles, il voit l'écusson des Cheffontaines.",
      "note": 6,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, 1835, p. 101-102"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-phare-eckmuhl-a-verifier-l-ordonnance-de-1404",
    "place": "phare-eckmuhl",
    "type": "anecdote",
    "title": "À vérifier : l'ordonnance de 1404",
    "item": {
      "title": "À vérifier : l'ordonnance de 1404",
      "text": "Fréminville cite une ordonnance du duc Jean V, qu'il date de 1404, interdisant d'exporter beurre, porcs, cuirs et autres vivres, sauf vins, poissons, froment, seigle et sel, parce que les paysans quittaient leurs champs pour le négoce. Il la rattache à Penmarc'h, ce que le texte cité ne dit pas.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, 1835, p. 110-111"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 4/10",
    "score": 4
  },
  {
    "id": "anc-usine-a-galets-treguennec-des-galets-comme-des-sables-mouvants",
    "place": "usine-a-galets-treguennec",
    "type": "anecdote",
    "title": "Des galets comme des sables mouvants",
    "item": {
      "title": "Des galets comme des sables mouvants",
      "text": "En 1794, Jacques Cambry rapporte un « effet très singulier » sur la côte de Plovan : quand l'eau douce met les galets en mouvement, ils s'affaissent comme des sables mouvants et pourraient engloutir hommes et chevaux.",
      "note": 6,
      "theme": "insolite"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. II, p. 265"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 6/10",
    "score": 6
  },
  {
    "id": "anc-pointe-de-la-torche-une-digue-contre-les-sables",
    "place": "pointe-de-la-torche",
    "type": "anecdote",
    "title": "Une digue contre les sables",
    "item": {
      "title": "Une digue contre les sables",
      "text": "En 1794, Jacques Cambry juge « urgent » de faire une digue à Naot-Ven pour arrêter les sables qui menacent de couvrir les terres fécondes de la commune.",
      "note": 4,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 59 (lieu non identifié)"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 4/10",
    "score": 4
  },
  {
    "id": "anc-tronoen-le-menhir-couche-du-buec",
    "place": "tronoen",
    "type": "anecdote",
    "title": "Le menhir couché du Buec",
    "item": {
      "title": "Le menhir couché du Buec",
      "text": "En 1835, le chevalier de Fréminville signale près de Traon-Houarn les ruines pittoresques de Notre-Dame du Buec, avec une croix remarquable et un menhir renversé. Entre les deux chapelles se dresse un autre menhir, haut de quinze pieds.",
      "note": 5,
      "theme": "patrimoine"
    },
    "sources": [
      {
        "label": "Fréminville, Antiquités de la Bretagne. Finistère, 1835, p. 115"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "anc-sainte-marine-un-port-pour-la-compagnie-des-indes",
    "place": "sainte-marine",
    "type": "anecdote",
    "title": "Un port pour la Compagnie des Indes ?",
    "item": {
      "title": "Un port pour la Compagnie des Indes ?",
      "text": "En 1794, Jacques Cambry écrit que des frégates peuvent s'abriter dans la rade de Bénodet, et que la Compagnie des Indes aurait eu le projet d'y faire un port.",
      "note": 5,
      "theme": "vie-autrefois"
    },
    "sources": [
      {
        "label": "Cambry, Voyage dans le Finistère, 1799, t. III, p. 14-15"
      }
    ],
    "origin": "Textes anciens (Cambry, Fréminville, Flaubert) — grille 5/10",
    "score": 5
  },
  {
    "id": "cap-pointe-du-raz-photo-mevel",
    "place": "pointe-du-raz",
    "type": "note",
    "title": "À vérifier : retrouver la photo de Jean Mével",
    "text": "L'anecdote « Le guide qui suspendait les dames » parle d'une photo qui « a fait le tour du monde ». Une version est reproduite dans le livre Cap-Sizun (Duigou et Le Boulanger, 2005, p. 227), créditée « Collection particulière, tous droits réservés » : pas publiable sans autorisation. Recherche en ligne (décembre 2026) : rien trouvé. Demander à la famille Mével (Lescoff), à la mairie de Plogoff ou à la maison de site si un tirage peut être publié avec leur accord.",
    "origin": "Livre « Cap-Sizun » (Duigou et Le Boulanger, 2005), p. 227"
  }
];
