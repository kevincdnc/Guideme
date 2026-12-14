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
  }
];
