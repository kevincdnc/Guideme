# GuideMe.bzh : règles éditoriales

- Toutes les réponses et tous les textes sont en français.
- Faits vérifiés uniquement : ne rien inventer, citer ses sources dans `sources`.
- **Accroche (`teaser`) de chaque fiche** : toujours la (ré)écrire de façon accrocheuse et
  chaleureuse, en tutoyant le lecteur, avec 2 à 3 phrases courtes qui donnent envie de lire
  la suite (terminer par une invitation propre au lieu : « Les 198 marches t'attendent »…). Les faits
  cités doivent figurer dans la fiche.
- **Ton et style des fiches** : suivre `docs/charte-redaction.md` (accroche vivante, histoire factuelle
  sans romancer, phrases simples, mot breton toujours avec son équivalent français). Agent : `redacteur`.
- Photos : uniquement libres de droits (Wikimedia Commons…) avec auteur et licence.
- **« Ce qui le rend unique » (`records`)** : uniquement des faits vraiment exceptionnels et vérifiés,
  à l'échelle de la France, de l'Europe ou du monde (un « premier », un « seul », un record mesurable).
  Un fait régional (Bretagne, Finistère) peut aussi être médaillé s'il est vraiment marquant et vérifié
  (« monument préféré des Bretons », « dernières colonies du Finistère ») : niveau choisi selon son
  importance, souvent `bronze`. Pas de superlatif communal (« la plus vaste chapelle de la commune »),
  pas d'hypothèse présentée comme un fait, pas de simple ressemblance ou de citation : ces informations
  vont dans les anecdotes. Si un lieu n'a rien de tel, pas de `records` (le bloc ne s'affiche pas).
  Niveaux : `or` (unique au monde / en France, ou fait majeur), `argent` (remarquable),
  `bronze` (notable).
- **Information non établie** (hypothèse, tradition, chiffre ou date invérifiable) : ne pas la supprimer
  ni la présenter comme un fait. La garder en anecdote ou en légende (`legends`, selon le plus approprié),
  avec ce qu'on en sait vraiment dans le champ `truth` ou dans le texte (« selon la tradition »,
  « d'après l'hypothèse de… »), et sa source.

## Design system (interface web et mobile)

- **Source unique** : les tokens de `src/styles/tokens.css` (bloc `:root`) — couleurs (`--g-*`, `--y-*`,
  `--green-*`, `--blue-*`, `--red-*`), tailles de texte `--fs-*`, interlignages `--lh-*`, graisses `--fw-*`,
  espacements de lettres `--ls-*`, espacements `--sp-*` (grille de 4 px), rayons `--r-*`, ombres `--shadow-*`,
  tags `--tag-h` / `--tag-fs` / `--tag-r`, médailles `--medal-*` (palette illustrative à part).
- **Modifier le design system à l'oral** : quand on demande « texte courant en 15 px », « rayon des cartes
  plus grand », « jaune un peu plus chaud »… on change la valeur du token concerné, et tout le produit suit.
  Toujours dire quel token a changé et où il est utilisé.
- **Réutiliser avant de créer** : un nouvel écran se construit avec les composants existants (tag, bouton,
  carte de lieu, en-tête de panneau, libellé de section…) et les tokens. Pas de nouvelle variante de taille,
  de couleur ou d'arrondi sans l'avoir proposée et fait valider. Une valeur vraiment nouvelle devient d'abord
  un token dans `:root`.
- **Rangement du CSS** : `src/styles/index.css` importe les feuilles dans l'ordre de la cascade (jetons, socle,
  composants partagés dans `components/`, écrans dans `screens/`). Une règle va dans le fichier de son composant
  (classe la plus à droite du sélecteur). Ne pas changer l'ordre des imports sans relancer `qa/snap.cjs` / `qa/diff.cjs`.
- **Pas de valeur en dur ni de pixel à virgule** hors des tokens : le contrôle `npm run ds:check` (lancé à
  chaque `npm run build`) bloque toute nouvelle valeur en dur. Les exceptions historiques assumées sont
  listées dans `design/ds-baseline.json` ; après en avoir corrigé, `npm run ds:baseline` met la liste à jour.
  Ne jamais y ajouter une valeur pour contourner le contrôle.
- **Web et mobile** : mêmes composants et mêmes détails visuels (couleurs, pastilles, tailles, rayons) ;
  seules la mise en page et l'UX propres à chaque support diffèrent (l'UX mobile est travaillée : ne pas la casser).

## Enrichissement par les livres (règles validées)

- **Anecdotes : la qualité avant le nombre.** Sur une fiche, seulement des anecdotes notées **6 ou plus**, et **15 au plus**
  (mieux vaut 10 bonnes que 15 dont 5 faibles). **6 anecdotes suffisent** : une fiche qui en a 6 bonnes est complète, 15 reste le maximum. Une nouvelle n'entre que si elle bat la plus faible de la fiche, qui part
  alors en réserve. Une anecdote notée 5 ou moins va en réserve ; si le fait est fort mais mal raconté, la réécrire plutôt
  que la sortir. Exception : depuis le Studio, l'utilisateur peut ajouter à la main une anecdote de plus ou plus faible.
- **Légendes : 5 au plus par fiche**, légendes communes comprises ; les plus fortes restent, les autres partent en réserve
  (appliqué à l'équilibrage, avec avant / après). Une légende qui vaut pour plusieurs lieux (ville d'Ys, barque des âmes…)
  s'écrit une seule fois dans `src/data/legends.js` (champ `places`) ; une fiche peut la placer avec `{ shared: '<id>' }`.
  Pas de légende forcée : une fiche sans légende pertinente n'en a pas.
- **Réserve** : idées classées de la meilleure note à la moins bonne ; une anecdote notée sous 5 est rangée dans
  « Archivées » (repliée, toujours ajoutable) dès que la fiche a au moins 10 anecdotes.
- **Points à trancher** : chaque doute en attente d'une réponse extérieure (mairie, association, Inventaire…) est une note
  « À vérifier » dans la réserve de la fiche, et listé dans `docs/points-a-trancher.md`. Ne jamais le trancher seul.
- **Fiches qui dépassent déjà ces règles** : mises en conformité lors de la phase d'équilibrage.
- **Bilan pour les collectivités** : quand l'utilisateur demande ce qui manque ou ce qui reste à trancher sur des fiches
  (« que manque-t-il aux fiches du Cap Sizun ? »), lancer `npm run fiches:bilan -- <pays ou id>`, puis compléter par une
  lecture des fiches : ce qu'il faudrait ajouter pour monter la note, et les questions précises à poser.
- **Critère « sur place »** : à note égale, une anecdote dont on peut encore voir la trace sur place (route, cale, croix,
  ex-voto…) passe devant celle dont il ne reste rien.
- **Témoignage d'une seule personne** (souvenir non recoupé) : toujours au conditionnel ou attribué (« selon… »),
  plafonné à 7/10, donc jamais publié directement, sauf s'il est confirmé par une 2e source.
  Exception validée : un **témoignage écrit ancien** (auteur publié des XVIIIe-XIXe siècles : Cambry, Fréminville,
  Flaubert, Le Carguet, Boulain…) n'est pas plafonné s'il est vraiment intéressant ; il est toujours attribué
  (« D'après les écrits de Cambry, publiés en 1799… »), jamais présenté comme un fait établi.
- **Phase d'équilibrage** (après les derniers livres Cap Sizun et Pays bigouden) : quand le récit est court et les
  anecdotes nombreuses, réécrire un peu le récit pour y intégrer les anecdotes qui collent au propos (avant / après
  à faire valider). Ces fiches serviront de référence pour les sous-régions suivantes.

## Studio et textes des fiches (règle validée)

- **Deux façons de modifier une fiche** : ici, dans les fichiers (`src/data/places/<id>.js`), et dans le Studio, qui peut
  tout éditer (textes, anecdotes : tri, ordre, suppression, coquilles ; photos). Ses publications vont dans
  `src/data/studioPublished.js` et **remplacent** en ligne les champs du fichier de la fiche.
- **Répartition actuelle** : la rédaction (récit, anecdotes, wording) se fait ici avec l'utilisateur ; dans le Studio, il trie
  et ordonne les anecdotes, corrige des coquilles, gère les photos. Le travail de fond sur le wording attend le retour des
  collectivités, après l'équilibrage de la zone.
- **Jamais de conflit** : avant de modifier le texte d'une fiche, lancer `npm run studio:check` (aussi lancé à chaque build).
  Si la fiche a des champs de texte publiés depuis le Studio, partir de cette version publiée (c'est la plus récente pour ce
  que l'utilisateur a touché), y apporter les changements, l'écrire dans le fichier de la fiche sans rien perdre, puis retirer
  la clé de `studioPublished.js`, et le dire à l'utilisateur. Ne jamais écraser un tri, un ordre ou une correction faite au Studio.
