# Bilan de la refacto (étapes A à E)

Objectif fixé : un code « le plus propre possible à tous les niveaux », sécurité comprise, **sans que le produit
bouge visuellement**, avant de brancher les vrais comptes. Le détail de chaque étape est dans
[etape-A.md](etape-A.md), [etape-B.md](etape-B.md), [etape-C.md](etape-C.md), [etape-D.md](etape-D.md) et
[etape-E.md](etape-E.md).

## En une phrase par étape

| Étape | Ce qu'elle apporte |
|---|---|
| **A. Filet de sécurité** | 146 captures (44 écrans × 7 tailles d'écran) comparées au pixel et propriété par propriété : on peut tout changer en le prouvant |
| **B. CSS réécrit** | 1 fichier de 5 073 lignes → 18 feuilles rangées par composant ; sélecteurs redéfinis divisés par 5 ; CSS mort supprimé |
| **C. JavaScript nettoyé** | la fiche découpée en 10 modules, la carte n'écrit plus dans la bibliothèque, doublons retirés, premiers tests |
| **D. Sécurité** | 0 faille connue, CSP, données du compte vérifiées, échappement HTML unique |
| **E. Qualité permanente** | rien ne part en ligne sans passer tous les contrôles ; plan du code |

## Avant / après, toutes étapes confondues

| | Avant | Après |
|---|---|---|
| **Sécurité** | | |
| Failles connues (dépendances de production) | 1 critique, 2 faibles | **0** |
| Politique de sécurité du contenu (CSP) | aucune | **oui** (aucun script étranger ou en ligne ne peut s'exécuter) |
| Données venues du compte | utilisées telles quelles | **vérifiées** (identifiants, dates, taille, clés piégées) |
| Taille stockée par compte | illimitée | **256 Ko au plus** |
| **CSS** | | |
| Organisation | 1 fichier fourre-tout | **18 feuilles** par composant, ordre de cascade explicite |
| Règles | 4 309 | **3 668** |
| `!important` | 1 679 | **1 354** (ceux qui restent sont nécessaires : animations, styles posés par la carte) |
| Sélecteurs redéfinis (au moins 3 fois) | 673 (270) | **281 (53)** |
| Sélecteurs morts | 91 | **0** |
| **JavaScript** | | |
| Plus gros fichier de l'app | Guide.jsx, 1 405 lignes | MapView.jsx, 913 lignes (Guide.jsx : 513) |
| Propriétés ajoutées à l'objet carte | 109 | **0** |
| Lint | 3 avertissements | **0** |
| **Tests** | | |
| Tests unitaires | 0 | **82** |
| Captures de l'interface | 30 (2 tailles d'écran) | **146** (7 tailles d'écran) |
| Contrôles bloquant la mise en ligne | design system, lint | + tests unitaires, audit, parcours, connexion, position, CSP dans un vrai navigateur |
| **Poids (gzip)** | | |
| Démarrage | 172,9 Ko | **169,4 Ko** |
| CSS | 72,0 Ko | **68,5 Ko** (dont +0,8 Ko de styles MapLibre 5) |
| JS hors Studio | 779,7 Ko | 847,1 Ko (+66 Ko : MapLibre 5, chargé après l'affichage) |

**Visuellement** : aucune différence d'interface sur les 146 captures. Une seule différence voulue, la
correction d'un bug (ci-dessous).

## Bugs trouvés et corrigés en chemin

1. **Popup de progression parfois trop dézoomée** (téléphone, tablette) : la carte pouvait rester au zoom
   minimum au lieu de se recentrer sur le Finistère. Environ 1 ouverture sur 5 sur iPhone, et à chaque fois sur
   tablette dans les captures. Corrigé : 20 ouvertures sur 20 correctes.
2. **Préchargement inversé sur téléphone** : le téléphone téléchargeait les images d'accueil de l'ordinateur
   et ne préchargeait pas les siennes. Corrigé : la carte s'affiche plus vite sur mobile.
3. **Relief de la carte** : son serveur manquait à l'inventaire des domaines utilisés (repéré grâce au test CSP).
4. **Test de géolocalisation** périmé depuis l'arrivée des comptes : remis à jour.

## Ce qui rend le terrain prêt pour les comptes

- La **fusion des progressions** (appareil + compte) est testée : la coche la plus récente l'emporte, rien ne
  se perd, même face à des données invalides ou piégées.
- La **base** est protégée : chaque compte ne lit et n'écrit que sa ligne, et sa taille est plafonnée.
- La **CSP** autorise déjà Supabase, et uniquement lui, pour les comptes.
- Les **tests de connexion** tournent à chaque déploiement.

## Ce qui reste, par ordre d'intérêt

1. **Brancher Supabase** (prochaine étape, voir `docs/comptes.md`). Il faudra adapter le test de connexion :
   aujourd'hui il vérifie aussi que les comptes sont fermés quand Supabase n'est pas configuré.
2. **Découper MapView.jsx** en hooks (repères, nuages, thème). C'est possible maintenant que l'état n'est plus
   sur l'objet carte ; je l'ai gardé pour plus tard, pour ne pas changer deux choses à la fois sur la partie la
   plus sensible.
3. **Les 217 règles CSS « (suite) »** rangées loin de leur composant : les remplacer par des classes dédiées au
   fil des chantiers.
4. **Le cache hors ligne des images d'archives** garde des réponses « opaques » : chaque image compte pour
   beaucoup plus que sa taille dans le quota du navigateur. À revoir si le hors-ligne devient important.
5. **Page de confidentialité et suppression du compte** : nécessaires dès l'ouverture des comptes (RGPD).
