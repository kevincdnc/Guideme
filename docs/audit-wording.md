# Audit wording GuideMe.bzh

*4 décembre 2026. Recherche dans tout le texte affiché : appli mobile et ordinateur (`src/App.jsx`, `src/components/*`), pages lues par Google (`scripts/prerender.mjs`, `src/data/seo.js`, `index.html`). Pour chaque incohérence : les variantes trouvées, où elles sont, et une proposition de mot unique.*

---

## 1. Le mot pour désigner un lieu (le plus gros problème)

| Variante | Où on la trouve |
|---|---|
| **spot / spots** | Partout dans l'appli : « Types de spots », « Tous les spots », « Mes spots visités », « Aucun spot ne correspond », « Voir les 19 spots », popup d'accueil, page Filtrer |
| **lieu / lieux** | Progression (« 3 lieux visités sur 32 », « Coche ton premier lieu », « Plus que X lieux »), bouton « Mes lieux visités », « Voir tous mes lieux visités », compteur visités (« 2 lieux visités »), aria « Ta progression : X lieux visités », adresse des pages `/lieu/…`, page « Lieux à découvrir » des territoires |
| **pépite / pépites** | Compteur par défaut : « 32 pépites made in Penn-ar-Bed » (panneau mobile, colonne et liste ordinateur) |
| **site / sites** | Types : « site naturel », « site préhistorique » ; distinctions : « site classé », « site Natura 2000 », « Grand Site de France » |
| **fiche** | Le contenu détaillé : « Voir la fiche », « Fermer la fiche », « Dans la fiche » |

**Incohérences concrètes**
- Le même écran mélange les mots : dans la progression, « 3 **lieux** visités sur 32 », puis le bouton « Tous les **spots** ».
- Dans le menu compte, « Mes **spots** visités » ; dans la progression, « Mes **lieux** visités ».
- Le compteur dit « 32 **pépites** » quand rien n'est filtré, mais « 19 phares » ou « 12 **spots** à découvrir » dès qu'un filtre est actif.
- Les pages territoires lues par Google disent « 13 **lieux** à découvrir », alors que l'appli dit « spots ».

**Proposition**
- **spot** = le mot de la marque, partout, pour désigner un lieu sélectionné par GuideMe.
- **pépite** = réservé à l'accroche (« 32 pépites made in Penn-ar-Bed ») ; c'est un clin d'œil, à garder à un seul endroit.
- **lieu** = disparaît de l'interface (il reste dans l'adresse `/lieu/`, invisible).
- **site** = seulement dans les noms officiels (Site classé, Grand Site de France, site Natura 2000) et dans le type « Site naturel ».
- **fiche** = le contenu détaillé d'un spot (« Voir la fiche »).

---

## 2. Visité / to-do : trois façons de dire la même chose

| Notion | Variantes trouvées |
|---|---|
| Visité | « Déjà visité », « déjà visités », « Je l'ai déjà visité » (pop-over carte, fiche), « Visités », « visité », tampon « VISITÉ » ; compteurs « 2 visités » / « 2 lieux visités » / « spots déjà visités » |
| À faire | « Ma to-do list », « Ajouter à ma to-do list », « Dans ma to-do list », « dans ta to-do list », « À faire » (maquettes), et une ancienne trace « Je veux y aller » (pop-over carte) |
| Les deux listes | « Mon compte », « Mon compte et ma to-do list », « Voir mes statistiques », « Mes spots visités », « Mes lieux visités » |

**Proposition**
- Action : **« Déjà visité »** (bouton ✓) et **« Ajouter à ma to-do »** (bouton ★). On abandonne « Je l'ai déjà visité » et « Je veux y aller ».
- États : **« Visité »** et **« Dans ma to-do »**.
- Listes : **« Mes spots visités »** et **« Ma to-do list »**, identiques dans le menu compte, la progression et la page Filtrer.
- Possessif : toujours « **ma** » dans les boutons (« Ma to-do list ») ; « **ta** » seulement dans les phrases (« 3 spots dans ta to-do list »).

---

## 3. Le jeu et la progression

| Notion | Variantes trouvées |
|---|---|
| Le score | « Ta conquête », « Ta conquête du bout du monde », « Ta conquête du Finistère, spot après spot », « Ta progression » (aria), « Progression par catégorie / par grand pays » (aria), « Fais grimper ta conquête » |
| Les comptes | « Mon compte » (alors que rien n'est synchronisé), « Voir mes statistiques » |

**Proposition**
- **« Ta conquête »** partout (titre de la popup, menu, accueil, aria). « Progression » disparaît du texte visible et lu.
- **« Mon compte »** → **« Ma conquête »** ou **« Mon carnet »** tant qu'il n'y a pas de vrai compte (sinon on promet une sauvegarde qui n'existe pas).

---

## 4. L'exceptionnel : six mots pour une idée

| Variante | Où |
|---|---|
| **Légendaire / Légendaires** | Filtre « Légendaires uniquement », tag « Légendaires », type de spot « Légendaire », « spots légendaires » |
| **Médailles** | Compteur sur les cartes et pop-over (« 3 médailles »), titre de section lue par Google (« Médailles ») |
| **Hors norme** | Titre de section dans la fiche |
| **Unique / Remarquable / Notable** | Niveaux or / argent / bronze affichés dans la fiche |
| **Ce qui le rend unique** | Nom interne de la section (règles éditoriales) |

**Incohérences concrètes**
- La carte affiche « 3 **médailles** », la fiche ouvre sur « **Hors norme** », Google lit « **Médailles** ».
- « Légendaire » est à la fois un **type de spot** (dans la popup de progression) et un **filtre transversal** (désormais retiré du mobile).

**Proposition**
- **Médailles** = les faits exceptionnels d'un spot (compteur + section de la fiche : « Ses médailles »). Niveaux : **Or · Argent · Bronze** (plus de « Unique / Remarquable / Notable » à l'écran).
- **Légendaire** = une étiquette de spot (les 9 incontournables), jamais un type. Soit on l'assume partout (petit badge), soit on le retire partout.

---

## 5. Distinctions, labels, protections

| Variante | Où |
|---|---|
| **Distinctions** | Filtres (mobile et ordinateur) |
| **Labels et protections** | Section de la fiche |
| **Protection** | Libellés internes visibles en info-bulle |

**Proposition** : **« Distinctions »** partout (filtres, fiche, Google). Le mot couvre Monument historique, Grand Site de France, Natura 2000…

---

## 6. Territoires : pays, grands pays, territoires

| Variante | Où |
|---|---|
| **Territoires** | Filtres, popup de progression (« Les territoires », volet « Territoires ») |
| **Pays / grand pays** | « Les pays du Léon », « Tous les spots, par pays », aria « Progression par grand pays », pages `/pays/…`, « Par territoire » (page compte) |
| **Sous-régions** | Vocabulaire de travail (pas affiché) |

**Proposition**
- **Territoires** = le titre de section partout.
- **Léon / Cornouaille** = nommés directement, sans « grand pays ».
- **Pays** = seulement pour les sous-territoires (« Les pays du Léon »), c'est le terme breton juste.

---

## 7. Les sections de la fiche : appli ≠ Google

| Appli | Page lue par Google | Navigation de la fiche |
|---|---|---|
| Le récit | **L'essentiel** | Le récit |
| Repères (sur-titre « Les dates ») | Repères | **Dates** |
| En images | **Photos et archives** | En images |
| Y aller | **Infos pratiques** | Y aller |
| Carte d'identité | — | **Le phare** |
| Hors norme | **Médailles** | — |
| Anecdotes insolites | Anecdotes insolites | Anecdotes |

**Proposition** : un seul nom par section, repris à l'identique dans la navigation, l'appli et `scripts/prerender.mjs` :
**Le récit · Les dates · Anecdotes · Le saviez-tu ? · En images · Y aller · Carte d'identité · Ses médailles**.

---

## 8. Tutoiement / vouvoiement

- Toute l'appli tutoie (« Coche ton premier lieu », « Ta conquête », « Élargis tes filtres », popup d'accueil).
- Exception : **« Le saviez-vous ? »** (fiche, page Google, icône) vouvoie.

**Proposition** : **« Le savais-tu ? »** partout.

---

## 9. Actions et boutons

| Action | Variantes |
|---|---|
| Ouvrir le contenu | « Voir la fiche », « En savoir plus », « Lire la suite », « Lire le passage », « Fermer la fiche » |
| Basculer l'affichage | « Afficher la liste (19) », « Carte / Liste » |
| Filtrer | « Filtrer », « Filtres », « Filtrer les spots », « + » (ancien bouton), « Toutes les catégories » (aria) |
| Réinitialiser | « Tout effacer », « Tous » (tag), « Tout le Finistère » |
| Résultats | « Voir les 19 spots », « Voir le spot », « 0 résultat », « Aucun spot ne correspond », « Aucun spot trouvé », « Aucun spot, élargis tes filtres » |

**Proposition**
- **« Voir la fiche »** pour ouvrir un spot ; **« Lire la suite »** pour déplier un texte ; **« En savoir plus »** seulement pour les médailles.
- **« Filtrer »** (bouton), **« Filtres »** (titre), **« Tout effacer »** (réinitialiser).
- Résultats vides : **« Aucun spot »** + une phrase d'aide, identique partout.

---

## 10. Nom de la marque et du territoire

| Variante | Où |
|---|---|
| **GuideMe.bzh** | Logo, popup |
| **guideme.bzh** | Titres de page (Google), signature des sources, e-mail |
| **GuideMe** | Textes divers |
| **Finistère / Penn-ar-Bed / bout du monde** | « Connais-tu vraiment le Finistère ? », « made in Penn-ar-Bed », « Ta conquête du bout du monde », « Ta conquête du Finistère » |

**Proposition**
- **GuideMe.bzh** dans les textes, **guideme.bzh** seulement dans les adresses (site, e-mail).
- **Finistère** = le nom courant ; **Penn-ar-Bed** = la touche bretonne, toujours avec cette orthographe ; **le bout du monde** = l'accroche du jeu. Les trois cohabitent, mais chacun à sa place.

---

## Glossaire proposé (à valider)

| On dit | On ne dit plus |
|---|---|
| spot | lieu, site (hors noms officiels), endroit |
| pépite (accroche uniquement) | — |
| fiche | page, article |
| Déjà visité / Visité | Je l'ai déjà visité, validé |
| Ajouter à ma to-do / Ma to-do list | Je veux y aller, À faire |
| Ta conquête | Ta progression, Mon compte |
| Médailles (Or · Argent · Bronze) | Hors norme, Unique, Remarquable, Notable |
| Légendaire (étiquette) | type « Légendaire » |
| Distinctions | Labels et protections, protections |
| Territoires · Léon · Cornouaille · pays | grand pays, sous-région |
| Le savais-tu ? | Le saviez-vous ? |
| GuideMe.bzh | GuideMe, guideme.bzh (hors adresses) |

Une fois le glossaire validé, je peux appliquer les remplacements dans l'appli et dans les pages lues par Google en une seule passe.
