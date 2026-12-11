# Vérification dans les textes originaux : pistes Penn Sardin et Phares

Vérification du 11 décembre 2026. Aucun fichier du dépôt n'a été modifié.

## Méthode et accès

- **archive.org** : textes OCR lus en entier via les pages `archive.org/stream/<id>/<id>_djvu.txt` (les serveurs
  de téléchargement `*.archive.org` restent bloqués, mais la page « stream » suffit). Copies locales dans
  `/tmp/claude-0/-home-user/ca581c28-2d37-58f1-b945-d550db4801c2/scratchpad/legendes/src-verif/`.
- **fr.wikisource.org** : lu par `curl` (WebFetch ne résout pas l'hôte ; l'API MediaWiki renvoie 429, les pages
  normales répondent). Les numéros de page imprimés viennent des balises de page de Wikisource.
- Gallica : non tenté.
- Les citations ci-dessous sont recopiées du texte ; l'orthographe ancienne (Albert Le Grand) est conservée, et
  les coquilles d'OCR ont été corrigées d'après le sens et en recoupant deux éditions quand c'était possible.

## 1. Tableau de vérification

| Piste | Confirmé ? | Référence exacte |
|---|---|---|
| Le Braz : la cathédrale d'Is, Douarnenez 1887 (messe à répondre) | **Oui** | Anatole Le Braz, *La Légende de la mort en Basse-Bretagne*, Paris, Champion, 1893, chap. V « Morts violentes et morts volontaires », **p. 253-254**, « (Conté par Prosper Pierre. — Douarnenez, 1887.) ». Wikisource : [chapitre](https://fr.wikisource.org/wiki/La_L%C3%A9gende_de_la_mort_en_Basse-Bretagne/Morts_violentes_et_morts_volontaires), [p. 253](https://fr.wikisource.org/wiki/Page:Le_Braz_-_La_l%C3%A9gende_de_la_mort_en_Basse_Bretagne_1893.djvu/328), [p. 254](https://fr.wikisource.org/wiki/Page:Le_Braz_-_La_l%C3%A9gende_de_la_mort_en_Basse_Bretagne_1893.djvu/329). Aussi : éd. 1902, t. II, récit LXIX, p. 37-38 ([archive.org](https://archive.org/details/lalgendedelamor00dottgoog)) ; éd. définitive 1923, t. I, chap. XI « Les villes englouties », récit LXXI « La ville d'Is », p. 429-430 ([archive.org](https://archive.org/details/lalgendedelamo01lebruoft/page/429)). Précision : le plongeur voit d'abord « une fenêtre d'église » illuminée ; c'est le recteur qui dit « la cathédrale d'Is ». |
| Le Braz : noyés de la baie portés à la grotte de l'Autel (Morgat) | **Oui** | Même ouvrage, 1893, chap. V, **p. 232** ([page Wikisource](https://fr.wikisource.org/wiki/Page:Le_Braz_-_La_l%C3%A9gende_de_la_mort_en_Basse_Bretagne_1893.djvu/307)), avec une note : informateur « Prosper Pierre, de Douarnenez », qui y ajoute l'histoire du brick anglais et de la jeune naufragée sauvée par un douanier. Éd. 1923, t. I, chap. « Les noyés », p. 397 ([archive.org](https://archive.org/details/lalgendedelamo01lebruoft/page/397)). |
| Souvestre, « Keris » : Ys et ruines sur l'île Tristan | **Oui, mais à corriger** | Émile Souvestre, *Le Foyer breton*, nouvelle éd. « entièrement revue et corrigée », Paris, Michel Lévy frères, 1853, t. I, « Récit du vieux pêcheur. Keris », p. 232-245 ([archive.org](https://archive.org/details/lefoyerbretonco02souvgoog)). Ruines : **note 3, p. 243-244**. Souvestre ne dit pas lui-même que l'île porte « la partie visible » d'Ys : il affirme qu'une grande ville a existé « entre le cap de la Chèvre et la pointe du Raz », preuves à l'appui, et cite le *Catalogue des objets échappés au vandalisme dans le Finistère*, qui décrit de très vieux pans de murs sur l'île Tristan. Autre correction : dans ce conte, c'est un étranger, qui reprend ensuite « sa forme de démon », qui vole les clefs d'argent des écluses **à la princesse Dahut**, pas à Gradlon (p. 241-242). |
| Sébillot : Ys en « débris », baie agrandie (piste moyenne) | **Oui** (en plus) | Paul Sébillot, *Le Folk-lore de France*, t. II, *La mer et les eaux douces*, Paris, Guilmoto, 1905, **p. 42** (baie agrandie, dolmen de l'isthme de l'île Tristan, d'après Fréminville) et **p. 51** (Luzel n'a trouvé que des « débris » de la légende) ([archive.org](https://archive.org/details/lefolkloredefran02sbuoft)). |
| Barzaz Breiz, « La Fontenelle le Ligueur » : lien avec l'île Tristan (piste moyenne) | **Non pour le chant** | Le chant ne nomme pas l'île : La Fontenelle mène l'héritière « à Saint-Malo ». Seule la note de La Villemarqué rappelle que le chanoine Moreau la fait conduire à l'île Tristan, et préfère la version du chant ([Wikisource, éd. 1846](https://fr.wikisource.org/wiki/Barzaz_Breiz/1846/La_Fontenelle_le_Ligueur)). Pas de légende proposée pour ile-tristan. |
| Albert Le Grand : saint Pol et le dragon de Batz | **Oui** | Albert Le Grand, *Les Vies des saints de la Bretagne Armorique* (1re éd. Nantes, P. Doriou, 1636 ou 1637), texte de la 3e éd. (1680) reproduit dans la 5e éd., Quimper, J. Salaün, 1901, annotée par A.-M. Thomas et J.-M. Abgrall, « La Vie de S. Paul », § VII, **p. 100-101** ([archive.org](https://archive.org/details/lesviesdessaints01legr/page/100)). Note d'Abgrall, p. 111 : l'église de l'île de Batz conserve une relique appelée « étole de saint Pol-Aurélien ». Note p. 109-112 : la Vie de saint Pol par Wrmonoc, moine de Landévennec, date de 884, et son dragon est encore plus terrible. |
| Albert Le Grand : reliques de saint Matthieu et saint Tanguy (Saint-Mathieu) | **Oui** | Même édition 1901, « La Vie de saint Tanguy », § XII-XIII, **p. 654** ; annotations d'A.-M. Thomas « Le culte de saint Tanguy » et « Les reliques de l'apôtre saint Mathieu », **p. 656-657** (citations de dom Lobineau et d'Arthur de La Borderie) ([archive.org](https://archive.org/details/lesviesdessaints01legr/page/654)). **Le « rocher qui s'ouvre » est bien chez Albert Le Grand** (« le roc se fendit en deux »), contrairement à ce que disait le premier rapport. La perte du crâne en mer au large de la pointe reste **non confirmée** (non trouvée). |
| Le Braz : « L'Esprit du phare » (Tévennec) | **Oui** | Anatole Le Braz, *La Légende de la mort chez les Bretons armoricains*, éd. définitive annotée par Georges Dottin, Paris, Champion, 1923, **t. II, chap. « Les morts malfaisants », récit CII « L'Esprit du phare », p. 225-231**, « (Conté par Henri Porzmoguer, dit « Tonton Ri » — Île de Sein.) » ([archive.org](https://archive.org/details/lalgendedelamo02lebruoft/page/225)). Absent des éditions 1893 et 1902 : récit ajouté dans l'édition de 1923. Le texte **ne donne pas de date** (la fiche dit « rapporté en 1891 » : non confirmé par Le Braz) ; le nom y est écrit **Porzmoguer**. |
| Le Braz : les conjurés menés à Tévennec (trouvé en plus) | **Oui** | Même éd. 1923, t. II, chap. « Conjurations et conjurés », **p. 294-295**, « (Conté par Gaïd Alain. — Plogoff.) » ([archive.org](https://archive.org/details/lalgendedelamo02lebruoft/page/294)). Déjà dans l'éd. 1902 (« Les conjurés de Tévennec », t. II, p. 319). Absent de l'éd. 1893. |
| Gruyer : « Qui voit Ouessant voit son sang » | **Oui** | Paul Gruyer, « Ouessant (Enez Heussa — l'île de l'épouvante) », *Le Tour du monde*, nouvelle série, 5e année, Paris, Hachette, 1899, p. 289-300 : proverbe en exergue, **p. 289**, et de nouveau **p. 294**, dans une longue citation de Chateaubriand (retour d'Amérique, 1791-1792 : « Les matelots bretons ont ce proverbe »). Wikisource : [texte](https://fr.wikisource.org/wiki/OUESSANT), [p. 289](https://fr.wikisource.org/wiki/Page:Le_Tour_du_monde,_nouvelle_s%C3%A9rie_-_05.djvu/298). **Domaine public** : Paul Gruyer (1868-1930), d'après [sa page d'auteur sur Wikisource](https://fr.wikisource.org/wiki/Auteur:Paul_Gruyer) (notice BnF cb126108017), donc mort il y a plus de 70 ans. |

Statut des autres auteurs : Le Braz (mort en 1926), Dottin (mort en 1928), Souvestre (mort en 1854), Sébillot (mort en 1918) et Albert Le Grand (XVIIe siècle) sont tous dans le domaine public. Les annotateurs de 1901, A.-M. Thomas et J.-M. Abgrall, sont morts au début du XXe siècle (Abgrall en 1926) : leurs notes sont aussi dans le domaine public.

## 2. Propositions rédigées

Format repris de `baie-des-trepasses.js` (l. 157-200). Les paragraphes sont écrits dans nos mots ; les citations
sont exactes. Aucune ne justifie de `records`.

### 2.1 douarnenez : AJOUT (légende)

Pas de doublon : la légende « Ys, Dahut et le trou de Pouldavid » raconte l'engloutissement, pas le récit du
plongeur. Ce récit remplacerait utilement l'anecdote « La ville d'Ys, sous la baie », qui n'a pas de source ancienne.

```js
{
  kind: 'Légende',
  title: "La messe sous la baie",
  paragraphs: [
    "Une nuit, des pêcheurs de Douarnenez mouillés dans la baie n'arrivent plus à remonter leur ancre. L'un d'eux, bon plongeur, descend le long de la chaîne. Il remonte stupéfait : l'ancre est prise dans les barreaux d'une fenêtre d'église, illuminée au fond de la mer.",
    "Par le vitrail, il a vu une foule en riches habits et, à l'autel, un prêtre qui cherchait un enfant de chœur pour lui répondre la messe. Les marins vont tout raconter au recteur, qui leur explique ce qu'ils ont manqué.",
  ],
  quote: {
    text: "Vous avez vu la cathédrale d'Is. Si vous vous étiez proposé au prêtre pour lui répondre sa messe, la ville d'Is tout entière serait ressuscitée des flots et la France aurait changé de capitale.",
  },
  truth: "C'est un récit populaire recueilli par Anatole Le Braz, pas un fait. Paul Sébillot le classe parmi les variantes d'un même motif : la ville engloutie n'est pas morte, et ses habitants attendent qu'on achève leur messe pour être délivrés. Il note aussi qu'après 1844 la légende d'Ys n'a plus été retrouvée qu'en fragments dans la tradition orale.",
  teller: "Conté par Prosper Pierre, Douarnenez, 1887, recueilli par Anatole Le Braz",
  source: {
    label: "Anatole Le Braz, La Légende de la mort en Basse-Bretagne, Champion, 1893, p. 253-254 (Wikisource)",
    url: 'https://fr.wikisource.org/wiki/La_L%C3%A9gende_de_la_mort_en_Basse-Bretagne/Morts_violentes_et_morts_volontaires',
  },
},
```
Sources du `truth` : Sébillot, *Le Folk-lore de France*, t. II, 1905, p. 51 (légende retrouvée seulement
« à l'état fragmentaire » après *Le Foyer breton*) et p. 54 (messe des morts à achever, et variante de Douarnenez
résumée d'après Le Braz).
À ajouter dans `sources` : la page Wikisource de Le Braz et l'archive.org de Sébillot.

### 2.2 douarnenez : AJOUT (croyance)

Aucune fiche Morgat ni grotte de l'Autel dans le dépôt : la croyance va sur douarnenez (elle parle de « la baie de
Douarnenez »). Elle complète bien les chiffres des marins disparus de la légende « Les saints des marins ».

```js
{
  kind: 'Croyance',
  title: "Les noyés de la grotte de l'Autel",
  paragraphs: [
    "On croyait autour de la baie que, après un naufrage, la mer emportait les noyés jusqu'à la grotte de l'Autel, près de Morgat, sur l'autre rive. Leurs âmes y faisaient pénitence pendant huit jours avant de quitter ce monde, et quiconque entrait dans la grotte pendant ce temps risquait d'y mourir.",
    "Le conteur ajoutait une histoire qui finit mieux. Après le naufrage d'un brick anglais sur les rochers de Beg ar Gador, des marins entendent des cris dans la grotte : ce sont les noyés, pensent-ils, et ils s'enfuient en se signant. Un douanier, lui, y entre en barque. Il y trouve une jeune Anglaise accrochée au rocher en forme d'autel qui a donné son nom à la grotte. Selon le récit, elle finit par épouser son sauveur.",
  ],
  quote: {
    text: "Quand il y a des naufrages dans la baie de Douarnenez, la mer transporte les noyés dans la grotte de l'Autel, près de Morgat. Leurs âmes séjournent en ce lieu pendant huit jours, avant de partir définitivement pour l'autre monde.",
  },
  truth: "Croyance rapportée par Anatole Le Braz d'après un seul informateur douarneniste. L'histoire du brick anglais est donnée « on la raconte encore dans le pays », sans date ni nom de navire : elle n'est pas vérifiée. Le Braz indique que la grotte de l'Autel mesure 40 mètres de profondeur et compte parmi les curiosités les plus connues de la baie.",
  teller: "Prosper Pierre, de Douarnenez, informateur d'Anatole Le Braz",
  source: {
    label: "Anatole Le Braz, La Légende de la mort en Basse-Bretagne, Champion, 1893, p. 232 (Wikisource)",
    url: 'https://fr.wikisource.org/wiki/Page:Le_Braz_-_La_l%C3%A9gende_de_la_mort_en_Basse_Bretagne_1893.djvu/307',
  },
},
```

### 2.3 ile-tristan : AJOUT (légende)

Pas de doublon (les légendes actuelles sont Tristan et Iseut, et le trésor de La Fontenelle). Le titre et le
contenu corrigent la piste : ce n'est pas « le dernier morceau d'Ys » dans le conte, mais une note où Souvestre
défend l'existence de la ville en citant des murs anciens vus sur l'île.

```js
{
  kind: 'Légende',
  title: "Les murs de Keris",
  paragraphs: [
    "Dans Le Foyer breton, Émile Souvestre fait raconter la fin de Keris, la ville d'Ys, par un vieux pêcheur. Un étranger barbu fait tourner la tête des danseurs, vole à la princesse Dahut les clefs d'argent des écluses, puis reprend sa forme de démon pour les ouvrir. La mer engloutit la ville, et le roi Grallon ne se sauve qu'en abandonnant sa fille aux flots.",
    "Dans une note, l'écrivain va plus loin que le conteur : il veut croire que la ville a vraiment existé. Pour preuve, il cite un inventaire de l'époque révolutionnaire qui décrit, sur l'île Tristan, de très vieux pans de murs faits de petits carrés de granit liés au mortier.",
  ],
  quote: {
    text: "Nous soutenons que l'existence d'une grande ville entre le cap de la Chèvre et la pointe du Raz est attestée par le plus incontestable des témoignages, les ruines !",
  },
  truth: "Souvestre reconnaît lui-même que sa version « s'éloigne, en plusieurs points importants » de celle d'Albert Le Grand : c'est un conte récrit. Les vestiges de l'île sont réels (objets de l'âge du bronze, monnaies et objets romains, prieuré, fortifications de La Fontenelle), mais rien ne les relie à une ville engloutie. En 1905, Paul Sébillot juge probable qu'une agglomération a disparu sous la mer dans la baie, en s'appuyant sur un dolmen de l'ancien isthme de l'île Tristan qui ne découvre qu'aux grandes marées ; il ajoute qu'on ne sait pas si elle s'appelait Is ou Keris.",
  teller: "Conte d'Émile Souvestre, Le Foyer breton (1844)",
  source: {
    label: "Émile Souvestre, Le Foyer breton, Michel Lévy, 1853, t. I, p. 232-245 et note p. 243-244 (archive.org)",
    url: 'https://archive.org/details/lefoyerbretonco02souvgoog',
  },
},
```
Citations utiles en réserve (exactes) :
- Inventaire cité par Souvestre, p. 244 : « Il existe sur l'île Tristan (dans la baie de Douarnénèz) des pans de murs
  de trois ou quatre pieds carrés, indestructibles, restes de bâtiments de la plus haute antiquité ».
- Sébillot, 1905, t. II, p. 42 : « on voit sur l'emplacement de l'isthme qui réunissait l'île Tristan à la terre
  ferme, un dolmen qui ne découvre qu'aux grandes marées ».

À relire avant publication : l'inventaire cité par Souvestre est connu comme le rapport de **Jacques Cambry** (an III) ;
Souvestre ne nomme pas l'auteur à cet endroit, donc l'attribution n'est pas vérifiée dans ce texte. Le dolmen de
l'isthme vient de Fréminville (*Guide du voyageur dans le Finistère*, p. 109-110), cité par Sébillot : à ne pas
présenter comme encore visible sans autre source.

### 2.4 phare-batz : AJOUT (légende)

La fiche ne parle ni de saint Pol ni du dragon.

```js
{
  kind: 'Légende',
  title: "Saint Pol et le dragon de Batz",
  paragraphs: [
    "Quand saint Pol arrive sur l'île de Batz, le comte qui y vit lui demande de délivrer l'île d'un dragon long de soixante pieds, couvert d'écailles, qui sort de sa caverne pour dévorer hommes, femmes et bêtes. Le saint passe la nuit en prière, dit la messe et marche vers la caverne. Seul un jeune noble de Cléder ose le suivre.",
    "Le dragon sort en sifflant si fort que les rivages en résonnent. Saint Pol lui noue son étole au cou et le confie au jeune homme, qui le mène « comme un chien en lesse » jusqu'à la pointe nord de l'île. Là, le saint lui ordonne de se jeter à la mer. Le jeune noble reçoit le surnom de Kergournadec'h, « celui qui ne sait pas fuir ».",
  ],
  quote: {
    text: "Il luy osta son Estolle & luy commanda de se précipiter dans la mer ; ce qu'il fit, & s'apelle encore à present le lieu d'où il se jetta Toull-ar-Sarpant, c'est à dire, l'abysme du Serpent.",
  },
  truth: "C'est un récit d'hagiographie. Le dragon apparaît déjà dans la Vie de saint Paul Aurélien écrite en 884 par Wrmonoc, moine de Landévennec ; Albert Le Grand le reprend en 1637. En 1901, le chanoine Abgrall signale que l'église de l'île conserve une « étole de saint Pol-Aurélien », un tissu de soie ancien à motifs de cavaliers : on ne peut pas assurer, écrit-il, qu'elle ait servi contre le dragon.",
  teller: "Vie de saint Pol par Albert Le Grand (1637), d'après la Vie latine de Wrmonoc (884)",
  source: {
    label: "Albert Le Grand, Les Vies des saints de la Bretagne Armorique, 5e éd., Quimper, Salaün, 1901, p. 100-101 et 111 (archive.org)",
    url: 'https://archive.org/details/lesviesdessaints01legr/page/100',
  },
},
```
À relire : où se trouve aujourd'hui l'étole (église de Batz ?) et l'emplacement actuel de Toull ar Sarpant
(Albert Le Grand dit seulement « l'extremité de l'Isle vers le Nord »). Ne pas écrire « nord-ouest » sans autre source.

### 2.5 phare-saint-mathieu : AJOUT (légende)

La fiche ne parle pas de la fondation de l'abbaye.

```js
{
  kind: 'Légende',
  title: "Le rocher qui s'ouvrit pour l'apôtre",
  paragraphs: [
    "Selon Albert Le Grand, des marins léonards venus commercer en Égypte y enlèvent en secret le chef de l'apôtre et évangéliste saint Matthieu. En voulant doubler la pointe, le navire qui porte la relique heurte un grand écueil à fleur d'eau. L'équipage se croit perdu, mais le rocher s'ouvre en deux pour le laisser passer.",
    "La relique est déposée à la pointe, et saint Tanguy, à qui la terre appartient, décide d'y bâtir un monastère. On veut le construire plus à l'abri, à cinq ou six cents pas ; mais chaque nuit, dit le récit, le travail de la journée se retrouve transporté au bout du cap. On finit par bâtir l'abbaye à l'endroit choisi par le saint.",
  ],
  quote: {
    text: "Mais (chose merveilleuse !) le roc se fendit en deux, donnant libre passage au vaisseau qui étoit chargé d'un trésor si precieux.",
  },
  truth: "C'est une légende. Dès le XVIIIe siècle, dom Lobineau juge ces récits sur saint Tanguy « des fables si dénuées de toute apparence, qu'on doit les mettre au rang des plus misérables romans ». Un autre récit, connu par une traduction de Pierre Le Baud, place l'arrivée du corps de l'apôtre sous le roi Salomon, au IXe siècle. D'après l'historien Arthur de La Borderie, le corps est ensuite enlevé par des pirates et se trouve à Salerne, en Italie, en 954 ; l'abbaye affirma pourtant, tout au long du Moyen Âge, garder la plus grande partie du chef de son patron.",
  teller: "Vie de saint Tanguy par Albert Le Grand (1637)",
  source: {
    label: "Albert Le Grand, Les Vies des saints de la Bretagne Armorique, 5e éd., Quimper, Salaün, 1901, p. 654-657 (archive.org)",
    url: 'https://archive.org/details/lesviesdessaints01legr/page/654',
  },
},
```
Non confirmé et donc exclu : le crâne perdu en mer au large de la pointe.

### 2.6 phare-tevennec : COMPLÉMENT (source) et AJOUT facultatif (deux légendes)

La fiche raconte déjà l'histoire dans « Le rocher de l'Ankou » et « 35 ans de gardiennage ». Le minimum à faire :
1. Ajouter dans `sources` :
   `{ label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 225-231 (« L'Esprit du phare ») et p. 294-295 (archive.org)", url: 'https://archive.org/details/lalgendedelamo02lebruoft/page/225' }`
2. Revoir « Rapporté en 1891 » : Le Braz ne donne aucune date, et le récit n'entre dans son livre qu'en 1923. Garder
   1891 seulement si une autre source le confirme ; sinon écrire « recueilli par Anatole Le Braz ».
3. La fiche dit « la nuit d'horreur » et « l'esprit de Tévennec » entre guillemets. L'expression « nuit d'horreur »
   n'est pas chez Le Braz (source à retrouver) ; « L'Esprit de Tévennec » y est bien (p. 231).

La fiche n'a pas de bloc `legends`. Si l'on en crée un :

```js
{
  kind: 'Légende',
  title: "L'Esprit du phare",
  paragraphs: [
    "Henri Porzmoguer, de l'île de Sein, est seul gardien sur le rocher. La nuit, il entend des pas au-dessus de sa chambre, un frôlement dans l'escalier, une voix qui l'appelle par son prénom. Il connaît les vieilles histoires : avant le phare, les morts de la mer s'agrippaient au rocher, et un marin naufragé y aurait crié à l'aide pendant quatre jours et quatre nuits avant de mourir, en laissant dans la pierre une tache couleur de sang. On disait que le phare avait enfermé son esprit.",
    "Un soir, un cousin venu de Plogoff lui tient compagnie. Au-dessus, l'esprit semble scier et raboter. Pour faire le brave, le gardien monte inviter l'inconnu à boire un verre. Il reçoit dans la poitrine un choc qui l'assomme et ne se réveille, roué de coups, qu'après minuit ; le cousin s'était caché sous le lit. Quinze jours plus tard, le gardien démissionne.",
  ],
  quote: {
    text: "Du plus loin qu'on se souvienne, cette pierre à naufrages a été considérée comme un endroit hanté par les morts de la mer.",
  },
  truth: "C'est le témoignage d'un gardien, publié par Anatole Le Braz dans l'édition de 1923 de La Légende de la mort, sans date. D'après l'histoire du phare, le premier gardien, Henri Porsmoguer, a démissionné dès août 1875, quelques mois après l'allumage. Les bruits du rocher ont reçu une explication à la fin des années 1980 : la mer s'engouffre dans une faille qui traverse l'îlot.",
  teller: "Conté par Henri Porzmoguer, dit « Tonton Ri », île de Sein, recueilli par Anatole Le Braz",
  source: {
    label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 225-231 (archive.org)",
    url: 'https://archive.org/details/lalgendedelamo02lebruoft/page/225',
  },
},
{
  kind: 'Croyance',
  title: "Les conjurés de Tévennec",
  paragraphs: [
    "Au Cap Sizun, on disait qu'autrefois on emmenait au Tévennec tous les « conjurés » de la région, ces morts malfaisants qu'un prêtre avait chassés par ses prières. Une barque spéciale servait à les transporter. Les nuits de tempête, ce seraient leurs plaintes que l'on entend au loin sur la mer.",
    "Même après la construction du phare, ils n'auraient pas quitté le rocher. Une nuit, un gardien qui n'était pas de service descend pêcher à la ligne au bord de l'eau. Une main invisible le bouscule, et une voix en colère lui lance en breton : « Kerz deuz va flas ! », « Retire-toi de ma place ! »",
  ],
  quote: {
    text: "Dans le Cap-Sizun, il est de tradition constante qu'autrefois on conduisait au récif de Tévennec (Garrek Tovinok), dans le Raz de Sein, tous les conjurés de la région.",
  },
  truth: "Croyance recueillie par Anatole Le Braz à Plogoff, publiée dès l'édition de 1902 de La Légende de la mort. Les « conjurés » sont, dans la tradition bretonne, des âmes en peine qu'un prêtre exorcisait en les envoyant dans un lieu désert. Rien ne permet de dater le récit du gardien.",
  teller: "Conté par Gaïd Alain, Plogoff, recueilli par Anatole Le Braz",
  source: {
    label: "Anatole Le Braz, La Légende de la mort chez les Bretons armoricains, éd. 1923, t. II, p. 294-295 (archive.org)",
    url: 'https://archive.org/details/lalgendedelamo02lebruoft/page/294',
  },
},
```
Remarques : la démission d'août 1875 et l'explication par la faille viennent de la fiche actuelle (Wikipédia, DIRM,
DRAC), pas de Le Braz. L'OCR donne « Kerz deuz va fias » ; c'est « flas », en breton « plas », « place » : à vérifier sur
le fac-similé. La définition des conjurés dans le `truth` résume le chapitre « Conjurations et conjurés » de Le Braz :
à relire au début du chapitre avant publication. Il faut aussi relire le chapitre « Le rocher de l'Ankou » pour ne
pas répéter les cris de naufragés.

### 2.7 phare-creach (Ouessant) : AJOUT (anecdote plutôt que légende)

Un dicton n'est ni un récit ni une croyance : une anecdote suffit.

```js
{
  title: "« Qui voit Ouessant voit son sang »",
  text: "En 1899, Paul Gruyer ouvre son reportage sur Ouessant, « l'île de l'épouvante », par un proverbe breton : « Qui voit Belle-Île voit son île, Qui voit Groix voit sa joie, Qui voit Ouessant voit son sang. » Il cite plus loin Chateaubriand, pris dans une tempête au large de l'île à son retour d'Amérique, en 1791-1792 : « Les matelots bretons ont ce proverbe »."
}
```
Source à ajouter : `{ label: "Paul Gruyer, « Ouessant », Le Tour du monde, 1899, p. 289 et 294 (Wikisource)", url: 'https://fr.wikisource.org/wiki/OUESSANT' }`.
L'origine du dicton n'est pas datée : écrire « proverbe breton » et non « dicton ancien ». Pour la citation de
Chateaubriand, Gruyer ne donne pas la référence (il s'agit des *Mémoires d'outre-tombe* : à vérifier sur leur texte
avant d'en citer le livre et le chapitre).

## 3. Écarts avec les rapports précédents

- Is : la citation donnée dans `penn-sardin.md` était exacte ; les pages 1893 (253-254) le sont aussi.
  L'équivalence avec l'éd. 1928 « p. 430-431 » n'a pas été vérifiée ; l'éd. 1923 donne p. 429-430.
- Souvestre : références « Kiessling 1853, p. 173, 181-182 » non vérifiées ; l'éd. Michel Lévy 1853 donne p. 232-245.
  Le vol des clefs vise Dahut, pas Gradlon. L'île Tristan n'est pas dans le conte mais dans une note citant un inventaire.
- Saint-Mathieu : le rocher qui se fend est bien chez Albert Le Grand (p. 654).
- Tévennec : récit de Le Braz publié en 1923 seulement, sans date ; « 1891 » reste à sourcer ailleurs.
- Gruyer : 1868-1930, domaine public ; l'article date de 1899 (*Le Tour du monde*).
