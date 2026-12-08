# Étape D : sécurité

But : que le site soit propre côté sécurité **avant** de brancher les vrais comptes (Supabase), sans changer ce
que voit l'utilisateur.

## Avant / après

| | Avant | Après |
|---|---|---|
| Failles connues dans les dépendances (audit npm, production) | **1 critique**, 2 faibles | **0** |
| Bibliothèque de carte | MapLibre 4.7.1 (faille XSS critique) | **MapLibre 5.24.1** (corrigée) |
| Client des comptes | Supabase 2.4x (faille faible) | **Supabase 2.120** |
| Politique de sécurité du contenu (CSP) | aucune | **oui**, sur la carte, la page 404 et les 66 pages fiches et pays prérendues |
| Script en ligne dans la page | 1 | **0** (déplacé dans `public/boot-screen.js`) |
| Politique de référent | par défaut du navigateur | `strict-origin-when-cross-origin` |
| Données du compte (progression, prénom) | utilisées telles quelles | **vérifiées** avant fusion (`src/state/validate.js`) |
| Échappement du HTML construit à la main | 2 fonctions incomplètes (`'` et `>` non échappés) | **1 fonction** complète (`src/lib/html.js`) |
| Tests unitaires | 73 | **82** |
| Test automatique de la CSP | aucun | `node qa/csp.cjs` |
| JS hors Studio (gzip) | 780,8 Ko | 847,1 Ko (MapLibre 5 pèse 66 Ko de plus ; chargé après l'affichage, le démarrage ne bouge pas : 169,4 Ko) |

## Ce qui a été fait

### 1. Dépendances : 0 faille

- **MapLibre 4 → 5.24.1.** La version 4 avait une faille critique (contournement du nettoyage HTML, XSS).
  J'ai pris la 5.24.1, la plus petite version corrigée, plutôt que la 6.21 : sortie il y a quatre jours et
  avec plus de changements cassants, elle n'avait pas le recul nécessaire.
- **Supabase** mis à jour (faille faible sur l'analyse des adresses).

**Vérification visuelle de MapLibre 5** (146 captures, voir les images avant / après ci-dessous) :
aucun changement visible. Les seuls écarts mesurés sont un `white-space: nowrap` que la bibliothèque ajoute
à l'échelle (le texte tenait déjà sur une ligne) et quelques pixels d'anti-crénelage sur le pointillé de la
frontière du Finistère.

![Carte avant / après MapLibre 5](img/maplibre5-avant-apres.png)

### 2. Politique de sécurité du contenu (CSP)

Ajoutée au build par `scripts/csp.mjs` dans toutes les pages publiques (pas dans le Studio, outil interne, ni en
développement). Elle garantit que **seul le code du site peut s'exécuter** : pas de script en ligne, pas de
script venant d'un autre domaine, pas de plugin. Même si un texte piégé arrivait un jour dans une fiche ou dans
un compte, le navigateur refuserait de l'exécuter.

Chaque domaine autorisé correspond à un usage réel :

| Usage | Domaines |
|---|---|
| Fond de carte, polices de la carte | tiles.openfreemap.org |
| Relief | elevation-tiles-prod.s3.amazonaws.com (trouvé par le test : il manquait) |
| Comptes | *.supabase.co |
| Vidéos | lecteurs officiels YouTube (sans cookie), Vimeo, Dailymotion, Facebook |
| Photos | toute adresse https (les archives viennent de dizaines de fonds différents) |

Le nouveau test `qa/csp.cjs` parcourt la carte, une fiche avec vidéo, une photo en grand et une page fiche, sur
ordinateur et téléphone, et échoue au moindre blocage. Ajouter un service externe = ajouter son domaine dans
`scripts/csp.mjs`.

### 3. Données venues du compte vérifiées

À la connexion, la progression du compte est fusionnée avec celle de l'appareil. Elle viendra désormais d'un
serveur : avant d'y toucher, `cleanProgress` ne garde que des identifiants de fiche valides
(`pointe-du-raz`), des dates valides et au plus 5 000 coches. Les clés piégées (`__proto__`, `constructor`, du
HTML) sont ignorées. Le prénom est limité à 40 caractères, sans caractères de contrôle ni d'inversion du sens
d'écriture. La progression enregistrée dans le navigateur passe par le même contrôle. Couvert par 9 nouveaux tests.

### 4. HTML construit à la main

Les bulles de la carte et les info-bulles des distinctions sont du HTML assemblé en texte. Toutes les valeurs
venant des fiches passaient déjà par un échappement, mais il y avait deux versions incomplètes. Il n'en reste
qu'une (`escapeHtml`), qui échappe les cinq caractères sensibles. Les 12 `innerHTML` restants ont été relus :
ils n'insèrent que des pictogrammes du code ou du texte échappé.

### 5. Déjà en place (vérifié)

- **Studio non indexé** : `noindex, nofollow` dans la page et `Disallow: /Guideme/admin/` dans `robots.txt`.
- **Service worker** : il ne met en cache que les tuiles de carte et les images d'archives ; jamais les requêtes
  de compte. Les pages fiches et le Studio ne sont pas servis hors ligne à la place de la carte.
- **Clés** : seule la clé publique de Supabase sera dans le site (elle est faite pour ça). La sécurité des
  données reposera sur les règles d'accès de la base (chaque compte ne lit et n'écrit que sa ligne) : à poser au
  branchement de Supabase.

## Bonus : préchargement corrigé sur téléphone

Les balises de préchargement des images d'accueil étaient placées avant `<meta viewport>`. À cet instant, le
téléphone se croit large de 980 px : il téléchargeait le loader et l'aperçu **ordinateur** (inutiles) et ne
préchargeait pas son propre aperçu de carte. Elles sont maintenant après : le téléphone ne charge que son aperçu,
plus tôt.

## Vérification

- 146 captures comparées aux passes de référence : **aucun écart d'interface**. Restent le `nowrap` de l'échelle
  (MapLibre 5), l'anti-crénelage du pointillé de la frontière, la mini-carte et l'échelle « 20 km / 30 km »
  (bruit WebGL connu).
- Parcours (29 vérifications), connexion, géolocalisation, CSP : OK. `npm test` : 82/82. Lint : 0.
