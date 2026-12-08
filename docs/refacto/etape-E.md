# Étape E : qualité permanente

But : que la propreté obtenue aux étapes A à D **ne se perde pas** au fil des prochains changements (comptes,
nouvelles fiches, nouveaux écrans), sans dépendre de la mémoire de qui que ce soit.

## Avant / après

| | Avant | Après |
|---|---|---|
| Contrôles qui bloquent une mise en ligne | design system, lint | design system, lint, **82 tests unitaires**, **audit des dépendances**, **parcours visité / to-do**, **connexion**, **position**, **CSP** (dans un vrai navigateur) |
| Où ils tournent | sur la machine qui construit | **à chaque déploiement** (GitHub Actions), avant la mise en ligne |
| Plan du code | README (liste de fichiers) | **ARCHITECTURE.md** : arborescence, flux, règles du code, contrôles |
| Mise en forme | selon l'éditeur | `.editorconfig` commun (UTF-8, 2 espaces, fin de ligne Unix) |
| Base des comptes | règles d'accès par compte | + **taille de la progression plafonnée** (256 Ko par compte) : un compte ne peut pas remplir l'offre gratuite |

## Ce qui se passe maintenant à chaque publication

1. `npm run build` vérifie le design system (aucune nouvelle valeur en dur), le lint (0 erreur) et les tests
   unitaires (fusion des progressions, validation des données du compte, échappement HTML, liens vidéo, contrôle
   des 55 fiches : sources, crédits photo, coordonnées, médailles).
2. L'audit des dépendances refuse toute faille élevée ou critique.
3. Chromium ouvre le site construit et rejoue le parcours visité / to-do (29 vérifications), la connexion
   (mode test), la position, et vérifie que la CSP ne bloque rien.
4. Seulement si tout est vert, le site est mis en ligne. Sinon, la version précédente reste en ligne.

## Coût

Un déploiement prend maintenant **environ 7 minutes au lieu d'une** (dont 5 pour les tests dans le navigateur).
Ça reste dans l'offre gratuite de GitHub Actions (illimitée pour un dépôt public, 2 000 minutes par mois sinon) ; le prix à payer est un peu de patience entre la
publication et la mise en ligne.

## Mise au point en intégration continue

Trois réglages ont été nécessaires pour que les tests navigateur tournent sur les machines de GitHub :
le rendu WebGL logiciel (pas de carte graphique, `qa/browser.cjs`), la même adresse de base que le build
(le site est configuré pour un domaine personnalisé, donc servi à la racine) et un diagnostic d'ouverture
(`qa/diag.cjs`) qui affiche les erreurs de la page dans le journal si un test échoue. Pendant cette mise au
point, les déploiements en échec ont bien été bloqués : la version précédente est restée en ligne.

## Choix assumés

- **Pas de reformatage automatique de tout le code** (Prettier) : il aurait réécrit des milliers de lignes d'un
  coup, rendant l'historique illisible, pour un gain faible. L'`.editorconfig` fixe les bases ; on pourra activer
  un formateur fichier par fichier, au fil des modifications.
- **Les 146 captures ne tournent pas à chaque déploiement** : elles prennent 10 minutes et la carte WebGL produit
  un petit bruit d'une passe à l'autre (elles demandent un œil humain). Elles restent l'outil à lancer avant un
  changement visuel risqué (`qa/snap.cjs` puis `qa/diff.cjs`).
