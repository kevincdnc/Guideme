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
  }
];
