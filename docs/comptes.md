# Comptes GuideMe : mise en route

Les écrans de connexion sont prêts. Tant que les étapes ci-dessous ne sont pas faites, rien ne change pour les visiteurs : l'avatar ouvre le menu habituel et la progression reste sur l'appareil.

Pour tester les écrans sans compte réel, ajoute `?dev=1` à l'adresse. C'est le mode test : les comptes y sont simulés sur l'appareil et le code est 123456.

## 1. Créer le projet Supabase (gratuit)
1. Crée un projet sur supabase.com, région Europe (Paris ou Francfort).
2. Ouvre SQL Editor, colle le contenu de `supabase/schema.sql`, puis clique sur Run. Le script crée les comptes et la mesure d'audience. Il peut être relancé sans risque.
3. Donne-toi l'accès aux statistiques du Studio : dans une nouvelle requête SQL, lance
   `insert into public.admins (email) values ('ton-adresse@gmail.com');` avec l'adresse de ton compte Google.
   Seules les adresses de cette table peuvent lire les chiffres.
4. Dans Project Settings › API, relève deux valeurs :
   - Project URL ;
   - la clé publique `anon`. Elle est faite pour être visible dans le site.

## 2. Connexion par e-mail (code à 6 chiffres)
- Authentication › Emails › Magic Link : remplace le modèle par un texte qui affiche le code `{{ .Token }}`. Par exemple : « Ton code GuideMe : {{ .Token }} (valable 1 heure) ».
- Pour envoyer des e-mails en nombre, branche un service d'envoi : Authentication › Emails › SMTP Settings, par exemple Brevo ou Resend. Le service intégré à Supabase est limité à quelques e-mails par heure.

## 3. Connexion Google
1. Dans Google Cloud Console › APIs & Services › Credentials, crée un identifiant OAuth de type « Application Web ».
   - URI de redirection autorisée : `https://<ton-projet>.supabase.co/auth/v1/callback`.
2. Dans Supabase › Authentication › Providers › Google : colle l'identifiant client et le secret, puis active.
3. Dans Supabase › Authentication › URL Configuration :
   - Site URL : `https://guideme.bzh/` ;
   - Redirect URLs : `https://guideme.bzh/**`, plus `http://localhost:5173/**` pour les essais.

## 4. Brancher le site
Dans GitHub › dépôt › Settings › Secrets and variables › Actions › Variables, ajoute deux variables :
- `VITE_SUPABASE_URL` : le Project URL ;
- `VITE_SUPABASE_ANON_KEY` : la clé publique `anon` (ou la nouvelle clé `sb_publishable_…`), jamais la clé secrète.

Le déploiement suivant ouvre les comptes. En local, ces deux lignes vont dans un fichier `.env.local`, qui n'est pas versionné.

## Fonctionnement
- **Clic sur l'avatar sans être connecté** : la pop-up de connexion s'ouvre, avec deux choix (Google, ou e-mail puis code). Un nouveau compte est créé au passage, puis le prénom est demandé. « Continuer sans compte » ouvre le menu habituel.
- **Première connexion** : la progression de l'appareil est fusionnée avec celle du compte. Pour chaque pépite, la coche la plus récente l'emporte, donc rien n'est perdu. Ensuite, chaque coche est envoyée au compte.
- **Déconnexion** : Mon compte › Réglages.

## Statistiques de l'app (Studio › App › Statistiques)
- **Mesure** : `src/lib/track.js`, chargé seulement quand Supabase est branché. Ni cookie, ni adresse IP, ni e-mail : identifiants tirés au hasard (gardés en empreinte), pays d'après le fuseau horaire, domaine d'origine seul, purge après 25 mois. Rien n'est envoyé en mode test (`?dev=1`), par les robots et tests automatisés, ni depuis le navigateur de l'administrateur (marqué à l'ouverture du Studio).
- **Événements** : page vue, fiche ouverte, pépite cochée « visité » ou ajoutée à la to-do (avec l'endroit : fiche, carte, liste, compte), clic sur un bouton marqué `data-track="…"`, compte créé.
- **Lecture** : le Studio se connecte avec Google et appelle `admin_stats()`, réservé aux adresses de la table `admins` (étape 1). La page `https://guideme.bzh/admin/` est couverte par la Redirect URL `https://guideme.bzh/**` (étape 3).
- **Sans Supabase** : le bouton « Voir avec des données d'exemple » montre le tableau de bord avec des chiffres fictifs.
- **Nouveau bouton à suivre** : ajouter `data-track="mon-bouton"` sur l'élément, et son libellé lisible dans `LABELS` (`src/admin/AppStats.jsx`).

## Comptes et e-mails (Studio › App › Comptes et e-mails)
- Tous les comptes, connexion Google comprise : prénom, adresse e-mail, moyen de connexion, pépites visitées et to-do, rôle, dates. Recherche, export CSV (Excel, séparateur « ; ») de tous les comptes ou des seules adresses, bouton « Copier toutes les adresses ».
- Données : `admin_users()` (`supabase/schema.sql`), réservé aux adresses de la table `admins`.
- Les adresses ont été données pour se connecter : avant toute newsletter, recueillir l'accord de chacun (case « Recevoir les nouveautés ») et mettre à jour la page Confidentialité.

## Configuration (Studio › App › Configuration)
- Vérifie en direct : https, version en ligne comparée au dernier commit de `main` (et état de la dernière mise en ligne), page Confidentialité, sitemap et robots.txt, Supabase (réponse, clé bien publique), connexion Google, inscriptions ouvertes, connexion par code e-mail, puis côté base (administrateur connecté) : version de `schema.sql`, tables et fonctions présentes, protections, administrateurs, comptes, dernières mesures d'audience.
- Données de la base : `admin_health()`. **À chaque modification de `supabase/schema.sql`**, augmenter la date `version` dans `admin_health()` et `SCHEMA_VERSION` dans `src/admin/AppConfig.jsx` : l'onglet signale alors une base pas à jour tant que le script n'a pas été recollé.
- Valeurs à recopier (Google Cloud, Supabase) affichées avec un bouton « Copier ».

## Confidentialité et suppression de compte
- Page publique : `https://guideme.bzh/confidentialite/` (générée par `scripts/prerender.mjs`), à indiquer dans Google Cloud › Branding. À mettre à jour si un nouveau service externe est ajouté (envoi d'e-mails Brevo…).
- « Supprimer mon compte » (Mon compte › Réglages) appelle `delete_my_account()` : après toute mise à jour de `supabase/schema.sql`, le recoller dans SQL Editor et lancer **Run**.
- Connexion par code e-mail : masquée tant que l'envoi d'e-mails (SMTP) n'est pas branché. Une fois Brevo branché et le modèle d'e-mail modifié (étape 2), ajouter la variable GitHub `VITE_AUTH_EMAIL` = `1`.

## Connexion à l'admin par Face ID / empreinte (clés d'accès)

Tout l'admin (`/admin/`) est derrière la connexion : il ne s'ouvre que pour un compte de la table `admins`
(vérifié par la base, fonction `is_admin`).

1. Supabase › **Authentication › Passkeys** : activer « Enable Passkey authentication ».
   Relying Party Display Name : `GuideMe.bzh` · Relying Party ID : `guideme.bzh` · Origins : `https://guideme.bzh`.
   Ne plus changer le Relying Party ID ensuite (les clés existantes ne marcheraient plus).
2. Se connecter à l'admin avec Google, puis **Configuration › Accès à l'admin › Ajouter Face ID / empreinte**,
   sur chaque appareil (iPhone, Mac…).
3. Se déconnecter puis se reconnecter avec « Se connecter avec Face ID ou empreinte ».
4. Une fois que ça marche : réserver l'admin aux seules clés d'accès (à faire dans `is_admin`, `supabase/schema.sql`).
