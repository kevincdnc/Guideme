# Audit GuideMe.bzh : produit, UX/UI, performances, SEO

*2 décembre 2026. Mesures faites sur le build de production (`dist/`), en local, avec Playwright : iPhone 13 simulé (processeur ralenti ×4) et ordinateur 1440×900. La carte tourne en rendu logiciel dans ces tests ; les temps de blocage sont donc surestimés, mais les écarts entre pages restent parlants.*

---

## 1. Synthèse

| Domaine | État | Le plus gros problème | Le levier n°1 |
|---|---|---|---|
| **Produit / UX** | Riche, ludique, différenciant | Trop de façons de filtrer, de nommer et d'ouvrir une fiche : l'utilisateur doit réapprendre à chaque écran | Un seul « langage » d'interface (mots, filtres, gestes) |
| **UI** | Belle identité (noir, jaune, BD) | Deux styles se mélangent (BD à ombre dure / iOS doux) et la CSS empile des couches de corrections | Un mini design system de 10 composants |
| **Performances** | Premier affichage rapide | Photos servies en pleine taille sur mobile (3 Mo pour une fiche), CSS de 313 Ko, beaucoup de travail au démarrage | Images responsives (`srcset`) + CSS nettoyée |
| **SEO** | Technique très bon (97/100 à notre audit) | Le site vit sur `kevincdnc.github.io/Guideme` au lieu de `guideme.bzh` | Passer sur le domaine `guideme.bzh` **maintenant** |

---

## 2. Produit et UX : les plus grosses incohérences

### 2.1 Quatre systèmes de filtres différents (priorité haute)
- **Accueil ordinateur** : tags en 2 lignes (Tous, Léon, Cornouaille / types) + menu « + » en liste avec nombres.
- **Mode liste ordinateur** : panneau de gauche avec de grands blocs Léon / Cornouaille, les types et les distinctions en tags sans nombres ; au-dessus des résultats, les seuls filtres actifs.
- **Mobile** : une ligne de tags dans le panneau, un menu plein écran, et en mode liste des tags sur 2 lignes avec les compteurs « visité » et « to-do » déplacés.
- **Conséquences** :
  - les nombres de spots apparaissent ici mais pas là ;
  - les sous-régions sont visibles dans un endroit, cachées dans un autre ;
  - les types actifs ont parfois un « × », parfois non ;
  - « Légendaires » est un interrupteur dans le menu et un tag dans la liste.
- **Recommandation** : un seul composant de filtres, avec les mêmes sections, le même ordre (Types → Territoires → Distinctions) et les mêmes nombres. Il s'affiche en panneau (liste, ordinateur), en menu (carte, ordinateur) ou en plein écran (mobile), mais avec un contenu identique.

### 2.2 Le vocabulaire change d'un écran à l'autre (priorité haute)
| Notion | Mots employés aujourd'hui |
|---|---|
| Un lieu | spot · pépite · lieu |
| Le corps de la fiche | « Le récit » (appli) · « L'essentiel » (page lue par Google) |
| Les dates | « Dates » (onglet) · « Repères » (titre) · « Les dates » (sur-titre) |
| Les images | « En images » · « Photos et archives » |
| Infos pratiques | « Y aller » · « Infos pratiques » |
| Carte d'identité | « Le phare » (onglet) · « Carte d'identité » (titre) |
| Exceptionnel | Légendaire · Médailles · Unique / Remarquable · Hors norme |
| Envie d'y aller | to-do list · « je veux y aller » · étoile |
| Progression | « Ta conquête » · % · « lieux visités » |

**Recommandation** : un glossaire de 10 mots, appliqué partout, y compris aux pages HTML pré-générées pour Google (`scripts/prerender.mjs` emploie encore « L'essentiel », « Médailles », « Photos et archives »).

### 2.3 Ouvrir une fiche : trois règles différentes (priorité moyenne)
- **Carte du carrousel mobile** : 1er toucher = sélection, 2e toucher = fiche (geste caché).
- **Liste mobile et liste ordinateur** : 1er clic = fiche.
- **Pin** : pop-over, puis « Voir la fiche ».
- **Colonne ordinateur (mode carte)** : 1er clic = sélection sur la carte.

**Recommandation** : partout, toucher une carte = ouvrir la fiche ; la localisation sur la carte passe par une petite icône « voir sur la carte ». Seul le pin garde l'étape pop-over.

### 2.4 Le côté « jeu » n'est pas expliqué (priorité moyenne)
- Un nouveau visiteur voit d'emblée « 0 % » en gros dans la barre : première impression d'échec, sans explication.
- Les boutons ✓ (visité) et ★ (to-do) n'ont pas de libellé sur les cartes ; on les découvre en tâtonnant.
- Les données (visites, to-do) ne vivent que dans le navigateur : on les perd en changeant de téléphone, alors que « Mon compte » laisse croire à un compte.

**Recommandation** :
- remplacer « 0 % » par une invitation (« Commence ta conquête ») tant qu'aucun lieu n'est coché ;
- un écran d'accueil de 3 cartes ;
- à terme, une synchronisation (lien magique par e-mail) ; sinon, renommer « Mon compte » en « Ma progression ».

### 2.5 Réglages de carte peu découvrables (priorité basse)
Le zoom en % et le choix Icônes / BD n'apparaissent qu'au survol ou pendant le zoom (ordinateur). Le bouton de réglages en contient d'autres. Il y a ainsi trois endroits pour des réglages voisins.

**Recommandation** : tout dans le menu des réglages, et le % seulement pendant le zoom.

### 2.6 Fiches longues et inégales (priorité moyenne)
- Ar-Men fait environ 7 700 px de haut sur mobile, avec 10 blocs. La navigation par onglets aide, mais les blocs secondaires (anecdotes, images, sources) mériteraient d'être repliés par défaut sur mobile.
- Les 13 fiches du Cap Sizun sont enrichies, les 19 autres non : l'expérience varie fortement d'un lieu à l'autre.

### 2.7 Droits des photos (priorité haute, risque juridique)
Pour le Cap Sizun, 6 photos sont certainement protégées (agences, photographes, Airbnb) et 11 ont une origine inconnue (voir `docs/photos-sans-source.md`). C'est acceptable pour une démo, mais bloquant avant une mise en avant publique ou un partenariat avec l'office de tourisme (photothèque à demander au rendez-vous).

### 2.8 Accessibilité
- **Bon** : animations coupées si « réduire les animations » est activé ; contrastes du texte gris corrects.
- **À revoir** :
  - les pins de la carte ne sont pas atteignables au clavier (la liste compense) ;
  - certaines cibles tactiles font 30 px au lieu de 44 (compteurs ✓ / ★ en mode liste mobile, flèches des dates) ;
  - les toggles n'ont pas toujours d'état lu par les lecteurs d'écran.

### 2.9 Code mort et maquettes livrées en production
- Les maquettes `?liste=a|b|c2|c3`, leurs styles (`lux-a`, `lux-b`, `lux-c2`, `lux-c3`) et le mécanisme de tag temporaire (`FOCUS_ZONE`) sont toujours livrés.
- Le Studio (`admin`, 1,1 Mo) est bien chargé à part, mais publié sur le site.

---

## 3. UI : cohérence visuelle

1. **Deux styles qui se battent.**
   - Le style BD (bord noir, ombre dure 2 à 4 px, police Mochiy) est appliqué aux pins, aux bulles de dates et aux étiquettes d'année.
   - Le style iOS (flou, ombres douces, arrondis 12 à 18 px) est appliqué au panneau mobile, aux menus et aux cartes.
   - **Recommandation** : réserver le BD aux éléments « jeu » (pins, progression, médailles, dates) et tout le reste en sobre.
2. **Arrondis** : 5, 6, 8, 9, 10, 12, 14, 18 px et « pilule ». Il en faudrait trois : 8 (petits éléments), 12 (cartes, menus), 18 (panneaux).
3. **Couleurs hors palette** : le bleu de « Le saviez-vous ? », le vert « visité » (cohérent), et l'ancien gris #3a3f47 encore présent dans des règles écrasées.
4. **La CSS est une pile de retouches** : 4 708 lignes, 1 869 `!important`, 45 blocs `@media (max-width: 899px)`, 148 règles pour les seuls chiffres clés.
   - Chaque nouvelle demande ajoute une couche qui écrase les précédentes.
   - C'est la cause directe de plusieurs bugs récents : le « + » invisible (icône à largeur 0), la double barre de tags, des masques de dégradé qui coupent des boutons.
   - **Recommandation** : une passe de refonte par composant (tags, cartes, pop-over, fiche), en supprimant les règles écrasées. Le gain est double : moins de bugs et une CSS divisée par 3 ou 4.

---

## 4. Performances

### 4.1 Mesures
| Page | Premier affichage | Plus grand élément | Blocage (TBT) | Décalages (CLS) | Requêtes | Poids |
|---|---|---|---|---|---|---|
| Mobile, accueil | 0,39 s | 1,42 s | 2,2 s | 0,03 | 59 | 1,5 Mo |
| Mobile, fiche Ar-Men | 0,33 s | 0,44 s | 0,7 s | 0,00 | 26 | **3,0 Mo** |
| Ordinateur, accueil | 0,61 s | 0,72 s | 2,5 s | 0,02 | 102 | 3,1 Mo |
| Ordinateur, fiche Ar-Men | 0,21 s | 0,39 s | 2,4 s | 0,08 | 108 | **5,9 Mo** |

Le premier affichage est très bon : aperçu image de la carte sur mobile, pages pré-générées. Le poids et le temps de blocage sont les points faibles.

### 4.2 Causes et remèdes (par gain décroissant)
1. **Photos en pleine taille partout.**
   - Les photos font en moyenne 1 593 px de large, sans `srcset` : un téléphone de 390 px télécharge des images 4 fois trop grandes.
   - **Remède** : générer des tailles 480, 960 et 1600 px (le script `build-thumbs.py` sait déjà faire 240 px) et utiliser `srcset` et `sizes`.
   - **Gain estimé** : -60 à -70 % du poids des fiches (3 Mo → environ 1 Mo sur mobile).
2. **La fiche ouverte en lien direct charge aussi la carte** derrière elle (18 requêtes de tuiles, MapLibre 217 Ko compressé).
   - **Remède** : ne lancer la carte qu'au retour vers la carte, ou à l'ouverture de la mini-carte.
3. **CSS de 313 Ko** (55 Ko compressée) chargée d'un bloc avant l'affichage. La refonte du point 3.4 la divise par 3 ou 4.
4. **Travail au démarrage (TBT 2,2 à 2,5 s)** : initialisation de la carte, création des icônes de pins dessinées en JavaScript, données de tous les lieux.
   - **Remède** : icônes de pins pré-générées en image au moment du build, initialisation de la carte après le premier affichage, découpage des données par lieu.
5. **Données de tous les lieux dans un seul paquet** de 310 Ko (90 Ko compressés), chargé à l'ouverture d'une fiche. On peut charger seulement le lieu demandé.
6. **Service worker** : vérifier que les 26 Mo de photos ne sont pas tous pré-téléchargés à l'installation (seulement les miniatures et l'image d'aperçu).

---

## 5. SEO

### 5.1 Ce qui est déjà bien fait
- **Pages pré-générées** : 32 pages de lieux, 11 pages de territoires et l'accueil. Le texte est lisible sans JavaScript, environ 1 700 mots pour Ar-Men.
- **Balises** : titres et descriptions uniques, Open Graph et Twitter, adresse canonique.
- **Données structurées** : lieu touristique, coordonnées GPS, fil d'Ariane, images, « speakable ».
- **Fichiers pour les moteurs** : `sitemap.xml` avec images et `robots.txt` propre.
- **Liens** entre fiches voisines et vers les territoires.
- Score à notre audit interne (`npm run seo:audit`) : **97/100**.

### 5.2 Problèmes, par priorité
1. **Mauvais domaine (critique).**
   - Toutes les adresses canoniques, le sitemap et les partages pointent vers `kevincdnc.github.io/Guideme/`.
   - Chaque lien gagné aujourd'hui profite à une adresse qui disparaîtra.
   - **Action** : brancher `guideme.bzh` sur GitHub Pages (domaine personnalisé ; GitHub redirige alors automatiquement l'ancienne adresse), puis passer la base du site de `/Guideme/` à `/`.
2. **Fautes dans les titres des pages territoires.**
   - Erreurs relevées : « Que voir dans **le** Cornouaille ? », « dans **le** Ouessant », « dans **le** Aven », « **1 lieux** à découvrir ».
   - La page Pays Bigouden a un format de titre différent des autres.
   - **Action** : article et préposition par territoire (« en Cornouaille », « à Ouessant », « dans l'Aven », « au pays Bigouden ») et accord du singulier.
3. **Pages territoires trop minces** : Glazik, Haut Léon, Pays Pagan, Penn Sardin et Pays Bigouden n'ont qu'un lieu chacun.
   - **Action** : les enrichir (texte d'introduction, histoire du pays) ou les exclure de l'index (`noindex`) tant qu'elles ont moins de 3 lieux.
4. **Les pages lues par Google ne correspondent pas à l'appli.** Titres de sections différents (point 2.2) ; à harmoniser dans `scripts/prerender.mjs`.
5. **Accueil peu ciblé** : H1 « Connais-tu vraiment le Finistère ? » et seulement 346 mots indexables.
   - **Action** : garder l'accroche, mais ajouter un sous-titre et une courte introduction avec « que voir dans le Finistère », « phares », « pointe du Raz ».
6. **Pages thématiques absentes.** Les recherches portent sur « plus beaux phares du Finistère », « sites naturels Finistère », « que faire au Cap Sizun ».
   - **Action** : créer des pages par type (`/phares/`, `/sites-naturels/`, `/patrimoine/`, `/legendaires/`), avec une introduction rédigée et la liste triée. Le tableau des phares existe déjà et peut servir de base.
7. **Dates du sitemap** : il n'y a que 5 dates différentes pour 44 pages, celles des générations du site. Mieux vaut la date de dernière modification réelle de chaque fiche.
8. **Plus tard** :
   - version anglaise (et `hreflang`) ;
   - balisage FAQ pour les infos pratiques (accès, horaires, accessibilité) ;
   - liens entrants locaux (offices de tourisme, mairies, campings partenaires), qui pèsent plus que tout le reste.

---

## 6. Plan d'action proposé

| # | Action | Effort | Impact |
|---|---|---|---|
| 1 | Domaine `guideme.bzh` + base `/` | ½ jour | SEO critique |
| 2 | Images responsives (`srcset`) | 1 jour | Poids des fiches ÷ 3 |
| 3 | Glossaire + harmonisation des libellés (appli et pré-rendu) | ½ jour | Clarté + SEO |
| 4 | Titres des pages territoires (articles, pluriels) + `noindex` des pages à 1 lieu | 2 h | SEO |
| 5 | Un seul composant de filtres (mêmes sections et nombres partout) | 2 jours | UX majeure |
| 6 | Règle unique « toucher une carte = ouvrir la fiche » | ½ jour | UX |
| 7 | Accueil des nouveaux visiteurs (pas de « 0 % », 3 cartes d'explication) | 1 jour | Engagement |
| 8 | Refonte CSS par composant (fin des `!important`) + suppression des maquettes | 3 jours | Stabilité, perf |
| 9 | Carte non chargée sur les fiches ouvertes en lien direct | ½ jour | Perf fiches |
| 10 | Pages thématiques (phares, sites naturels…) | 2 jours | SEO, trafic |
| 11 | Remplacement des photos protégées (photothèque OT) | selon RDV | Juridique |

Les actions 1, 2, 3 et 4 tiennent en une semaine et corrigent l'essentiel des risques. Les actions 5, 6 et 8 sont le vrai chantier de cohérence.
