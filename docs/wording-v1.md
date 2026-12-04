# Wording V1 : ce qui a changé (et comment revenir en arrière)

*Harmonisation appliquée le 4 décembre 2026, d'après le brief « GuideMe.bzh — Harmonisation du wording V1 ».*

**Version de référence avant la passe : commit `1b966a8`** (le dépôt n'accepte pas les tags).
Pour retrouver un ancien texte : `git show 1b966a8:src/App.jsx` (ou le fichier concerné), ou la table ci-dessous.

Non modifiés, comme le demande le brief : textes rédactionnels des fiches, identifiants de données, URL (`/lieu/…`, `/pays/…`), slugs, données (`src/data/places/*`).

---

## Glossaire appliqué

| Concept | Avant | Après |
|---|---|---|
| Lieu sélectionné | spot, lieu, site (selon l'écran) | **pépite** (accords au féminin) |
| Bouton de visite | « Je l'ai déjà visité » | **Déjà visité** |
| État visité (bouton de la fiche) | « Déjà visité » | **Visitée** |
| Filtre des visites | « Déjà visités », « 2 visités » | **Visitées**, « 2 visitées » |
| Filtre compact to-do | « Ma to-do list » (tag sur la carte) | **To-do** |
| Liste personnelle | Ma to-do list | Ma to-do list (inchangé) |
| Navigation de progression | « Mon compte », « Voir mes statistiques » | **Ma conquête**, « Enregistrée sur cet appareil » |
| Titre de progression | Ta conquête du bout du monde | inchangé |
| Aria progression | « Ta progression : X lieux visités » | « Ta conquête : X pépites visitées » |
| Niveaux de médailles | Unique · Remarquable · Notable | **Or · Argent · Bronze** |
| Labels officiels | « Labels et protections » | **Distinctions** |
| Réinitialiser | « Tout effacer » | **Effacer les filtres** |
| Marque | guideme.bzh, GuideMe | **GuideMe.bzh** (titres de page compris ; adresses inchangées) |

## Sections des fiches (appli, navigation, pages Google)

| Avant | Après |
|---|---|
| L'essentiel (page Google) / Le récit (appli) | **Le récit** |
| Repères (titre), Les dates (sur-titre), Dates (navigation) | **Dates clés** |
| Le phare (navigation) | **Carte d'identité** |
| Anecdotes insolites (titre), Anecdotes (navigation) | **Le savais-tu ?** |
| Le saviez-vous ? (encadré) | **Anecdote** (pour ne pas répéter « Le savais-tu ? » juste en dessous) — *choix à valider* |
| Médailles (page Google) / Hors norme (commentaires) | **Médailles** |
| Photos et archives (page Google) | **En images** |
| Infos pratiques (page Google) | **Y aller** (le repli « Infos pratiques » reste dans la section) |

## Messages et états vides

| Situation | Avant | Après |
|---|---|---|
| Recherche sans résultat | « Aucun spot ne correspond à « … ». », « Aucun spot trouvé. » | « Rien à l'horizon ! Essaie une autre recherche. » |
| Filtres sans résultat | « Aucun spot ne correspond. », « 0 résultat » + « Élargis tes filtres… », « Aucun spot, élargis tes filtres » | « Aucune pépite par ici » + « Modifie tes filtres pour poursuivre l'exploration. » |
| To-do vide | « Touche l'étoile d'un spot pour l'ajouter… » | « Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir. » |
| Aucune visite | « Coche un spot pour le retrouver ici. », « Aucun spot coché pour l'instant… » | « Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées. » |
| Progression | « Coche ton premier lieu… », « Plus que X lieux à découvrir. » | « Coche ta première pépite pour commencer ! », « Plus que X pépites à découvrir. » |

## Touches bretonnes (nouveau)

| Moment | Texte |
|---|---|
| Popup d'accueil | « Demat ! Bienvenue au bout du monde. » · « 32 pépites… sélectionnées avec passion. » |
| Une pépite cochée | « Une pépite de plus ! » · « Tu connais un peu mieux tes terres. » |
| Territoire complété | « Le Cap Sizun n'a plus de secrets pour toi ! » · « Territoire complété à 100 %. » |
| Compteur par défaut | « 32 pépites made in Penn-ar-Bed » (inchangé) |

« Kenavo ! » et « Le bout du monde t'attend. » n'ont pas encore de moment dédié (pas d'écran de départ) ; le second est utilisé pour la to-do vide.

## Pages lues par Google

- Titres : « Que voir **en Cornouaille / à Ouessant / dans l'Aven** ? **13 pépites** à découvrir | GuideMe.bzh » (fini « dans le Cornouaille » et « 1 lieux »).
- Intros, listes et liens : « pépites » partout, GuideMe.bzh.

## Reste ouvert

- **Légendaire** : statut à définir avant déploiement (toujours visible sur ordinateur et dans la popup de progression).
- **Types** : « Types de pépites » remplace « Types de spots » ; « lieu de patrimoine » reste dans les phrases de comptage (« 13 lieux de patrimoine à découvrir »), le brief autorisant « lieu » quand c'est pertinent.
- **Encadré « Anecdote »** : nom provisoire, voir plus haut.
