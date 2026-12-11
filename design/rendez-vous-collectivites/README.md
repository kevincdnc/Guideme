# Dossier : rendez-vous collectivités (Cap Sizun en premier)

Sujet mis en pause le 11 décembre 2026, à rouvrir avant le premier rendez-vous avec le responsable du tourisme du Cap Sizun.

## 1. Posture pour le premier rendez-vous

- **On ne vend rien.** On présente un outil qui sert le territoire, on écoute et on ouvre une collaboration.
- Arriver avec des fiches solides : les 13 pépites du Cap Sizun, plus les phares, le Pays Bigouden et le Penn Sardin.
- L'échange proposé : ils nous aident à nous faire connaître, on leur apporte de la visibilité pour leurs lieux, puis des chiffres en fin de saison.

### Déroulé proposé

1. **Montrer :** 2 minutes sur téléphone, la carte puis la fiche Pointe du Raz.
2. **Écouter :** leurs priorités (fréquentation, saisonnalité, lieux à mettre en avant) et leurs outils actuels.
3. **Demander, dans l'ordre :**
   - photos et droits d'usage écrits ;
   - relecture des fiches ;
   - contacts : photographes, Grand Site, associations de patrimoine, conteurs ;
   - infos pratiques à jour ;
   - relais de leur côté.
4. **Ouvrir une suite :** un test sur une saison, puis un point chiffré à la fin de l'été.
5. **Laisser :** une carte de visite et un lien direct vers leurs fiches.

## 2. Ce que les collectivités peuvent apporter

| Ce qu'elles veulent | Ce que GuideMe leur apporte |
|---|---|
| Étaler la fréquentation (la Pointe du Raz sature l'été) | « Les pépites autour », un jeu qui pousse vers des lieux méconnus |
| Valoriser le patrimoine et les légendes | Des récits vérifiés et sourcés, des légendes séparées des faits |
| Toucher un public jeune et connecté | Le jeu : drapeaux, progression, Léon contre Cornouaille |
| Mesurer ce qui intéresse les visiteurs | Des statistiques anonymes : vues, listes, visites |

**Garder l'indépendance éditoriale :** les partenaires apportent des données et des photos, ils ne réécrivent pas les fiches.

## 3. Acquisition avec l'office de tourisme

- **À l'office :**
  - un présentoir de comptoir A5 et une affiche en vitrine, avec un QR code ;
  - le personnel d'accueil qui montre l'appli.
- **Leur réseau d'hébergeurs** (gîtes, campings) : un QR code dans les livrets d'accueil.
- **Leurs canaux :** newsletter, réseaux sociaux, page d'accueil du Wi-Fi public.
- **Les événements :** Journées du patrimoine, programmes du Grand Site.
- **Des QR codes sur les sites eux-mêmes**, par exemple la Maison de site : à demander, car ce sont des sites classés et l'affichage y est encadré.
- **Un défi « Conquête du Cap Sizun »** : on valide des pépites, puis on reçoit une petite récompense à l'office. Il faut d'abord une validation des visites (voir section 5).

## 4. Modèle économique (réflexion, rien de décidé)

- **L'affiliation seule demande beaucoup de volume.** Hypothèse : 1 visiteur sur 100 réserve une activité à 30 € avec 10 % de commission, soit environ 3 centimes par visiteur.
- **Les pistes :**
  1. affiliation aux plateformes de réservation d'activités (sert surtout de test) ;
  2. partenariats directs avec des acteurs locaux : bateaux, guides, sorties nature ;
  3. prestations de contenus pour les acteurs du tourisme : fiches, parcours, version à leurs couleurs, carte-jeu pour un événement ;
  4. un petit pass payant pour les utilisateurs (hors ligne, audio, défis) ;
  5. objets et imprimés : affiche de conquête, cartes à collectionner, carnet ;
  6. partenaires locaux mis en avant, à condition que ce soit affiché clairement.
- **Financements à creuser**, avec une recherche sourcée à faire :
  - aides à l'innovation (Bpifrance, Région Bretagne) ;
  - fonds européens LEADER, via le groupe d'action locale de la Cornouaille ;
  - le gestionnaire du Grand Site Pointe du Raz.
- **Plan proposé pour l'été 2027 :**
  - tester l'affiliation sur quelques fiches ;
  - un partenariat gratuit avec le Cap Sizun ;
  - un objet simple à vendre ;
  - mesurer correctement les vues, les clics sortants et les visites ;
  - choisir le modèle sur ces chiffres.

## 5. À faire avant le rendez-vous

- [ ] Mettre en ligne le domaine guideme.bzh. Aujourd'hui le site tourne sur GitHub Pages.
- [ ] Créer la page d'entrée `guideme.bzh/cap-sizun`, qui ouvre la carte sur les 13 pépites.
- [ ] Mesurer la provenance des visiteurs avec `?via=…` (comptoir, vitrine, autocollant, carte, gîte).
- [ ] Régénérer les QR codes avec les adresses définitives (aujourd'hui, ils ne mènent nulle part).
- [ ] Compléter la carte de visite avec le nom et le téléphone.
- [ ] Enrichir les fiches des 4 zones et faire la liste des photos manquantes, pour les photographes.
- [ ] Optionnel : une validation des visites par géolocalisation, au moment de cocher « Déjà visité » (« visite vérifiée »), puis l'écran « Défi Cap Sizun ».
- [ ] Optionnel : une recherche sourcée sur les financements.

## 6. Supports imprimés (maquettes v1)

Dans `design/print/v1/` :
- `carte.png` : carte de visite, recto et verso ;
- `comptoir.png` : présentoir A5 et affiche A3 ;
- `sticker.png` : autocollants promo et récompense.

Pour régénérer les maquettes : un script Python produit le HTML et les QR codes, puis une capture Playwright. Il est à recréer, il n'est pas versionné.
