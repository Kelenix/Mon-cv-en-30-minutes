# Canaux d'acquisition : inventaire et marche à suivre

> Rédigé le 01/12/2026 par Claude, à partir du dépôt (code, décisions, documentation). Deux
> usages :
>
> 1. savoir ce que **Mon CV en 30 Secondes** (https://cv30secondes.com) a mis en place pour
>    attirer des utilisateurs, et où en est chaque canal ;
> 2. reproduire ces canaux sur un prochain projet.
>
> Chaque fiche sépare deux blocs : **Réutilisable** (valable pour n'importe quel site) et
> **Dans ce projet** (fichiers, variables, comptes et état propres à cv30secondes.com).
> Aucune valeur secrète n'est recopiée : seulement les noms des variables d'environnement.
>
> Documents qui font foi en cas d'écart : `docs/acquisition.md` (plan, ADR-052),
> `docs/launch-kit/`, `docs/manual-tasks.md`, `PROJECT_STATE.md`, `DECISION_LOG.md`.

## Légende des états

- ✅ **En place** : fait et vérifié (code en ligne, ou tâche notée faite dans le dépôt).
- ⏳ **En attente d'une tâche manuelle** : tout est prêt côté site ou kit, il reste un geste de
  ton côté. Quand le dépôt ne dit pas si ce geste est fait, c'est écrit.
- 📅 **Prévu** : décidé dans le plan, pas encore fait.
- ➖ **Non prévu** : absent du dépôt et du plan.

## 1. Vue d'ensemble

| #    | Canal                                              | Famille              | État        | Preuve principale dans le dépôt                         |
| ---- | -------------------------------------------------- | -------------------- | ----------- | ------------------------------------------------------- |
| 3.1  | Tableau « Provenance » et liens `utm_source`       | Mesure               | ✅          | `src/proxy.ts`, `src/app/admin/provenance/page.tsx`     |
| 3.2  | Google Search Console                              | Moteurs de recherche | ✅          | `docs/manual-tasks.md` tâche 13                         |
| 3.3  | Bing Webmaster Tools                               | Moteurs de recherche | ✅          | `docs/manual-tasks.md` tâche 13                         |
| 3.4  | Plan du site (`sitemap.xml`)                       | Moteurs de recherche | ✅          | `src/app/sitemap.ts`                                    |
| 3.5  | `robots.txt` et pages en `noindex`                 | Moteurs de recherche | ✅          | `src/app/robots.ts`                                     |
| 3.6  | `hreflang`, adresses canoniques et traduites       | Moteurs de recherche | ✅          | `src/i18n/metadata.ts`, `src/i18n/routing.ts`           |
| 3.7  | Données structurées et nom du site pour Google     | Moteurs de recherche | ✅          | `src/features/marketing/structured-data.ts`             |
| 3.8  | Aperçu de partage (Open Graph)                     | Moteurs et réseaux   | ✅          | `src/app/[locale]/opengraph-image.tsx`                  |
| 3.9  | Performance et accessibilité                       | Moteurs de recherche | ✅          | ADR-037, `tests/e2e/audit.spec.ts`                      |
| 3.10 | Rubrique « Conseils » (articles)                   | Contenus             | ✅ et 📅    | `src/features/guides/`                                  |
| 3.11 | Page « Modèles de CV »                             | Contenus             | ✅          | `src/app/[locale]/modeles/page.tsx`                     |
| 3.12 | Test ATS gratuit                                   | Outil gratuit        | ✅          | `src/app/api/ats/route.ts`                              |
| 3.13 | Liens de contenu dans l'en-tête et le pied de page | Maillage interne     | ✅          | `src/components/layout/site-header.tsx`                 |
| 3.14 | Assistants IA (`llms.txt`) et page « À propos »    | Assistants IA        | ✅ et 📅    | `src/app/llms.txt/route.ts`                             |
| 3.15 | Mention sur le PDF gratuit                         | Boucle produit       | ✅          | `src/app/api/cv/[id]/export/route.ts`                   |
| 3.16 | Parrainage et partage du lien                      | Boucle produit       | ✅          | `src/features/acquisition/`                             |
| 3.17 | Offres d'appel (CV gratuit, lettre offerte, essai) | Boucle produit       | ✅          | ADR-027, ADR-052, `src/features/plans/catalog.ts`       |
| 3.18 | Connexion avec Google                              | Conversion           | ✅          | `docs/manual-tasks.md` tâche 5                          |
| 3.19 | Annuaires et avis (Trustpilot)                     | Présence externe     | ✅          | `docs/launch-kit/annuaires.md`, journal du 30/11/2026   |
| 3.20 | Product Hunt                                       | Présence externe     | ⏳          | `docs/launch-kit/product-hunt.md`                       |
| 3.21 | Comptes de la marque sur les réseaux               | Présence externe     | ⏳          | `docs/manual-tasks.md` tâche 18                         |
| 3.22 | Vidéos courtes et vidéo de démonstration           | Présence externe     | ⏳          | `scripts/demo-video.mjs`, `docs/launch-kit/videos-courtes.md` |
| 3.23 | LinkedIn du fondateur                              | Présence externe     | ⏳          | `docs/launch-kit/linkedin.md`                           |
| 3.24 | Communautés (Reddit, Facebook, Discord, HN)        | Présence externe     | ⏳          | `docs/launch-kit/communautes.md`                        |
| 3.25 | Partenariats (écoles, missions locales…)           | Présence externe     | ⏳          | `docs/launch-kit/partenariats.md`                       |
| 3.26 | E-mails                                            | E-mails              | ✅ et ➖    | `src/features/retention/`, `docs/manual-tasks.md` tâche 6 |
| 3.27 | Publicité payante (Google Ads, réseaux)            | Payant               | 📅          | `docs/acquisition.md` §4.9, ADR-052 décision 3          |
| 3.28 | Publicités AdSense sur le site                     | Revenu (pas acquisition) | ⏳      | `src/features/ads/`, `docs/manual-tasks.md` tâche 10    |

## 2. Méthode générique (à reprendre telle quelle)

Ce qui a guidé ce projet et vaut pour n'importe quel site (`docs/acquisition.md`) :

1. **Mesurer avant d'agir.** La mesure par canal est le levier n° 1 : sans elle, impossible de
   savoir où mettre son temps et son argent. Elle doit suivre la source jusqu'aux comptes et aux
   achats, pas seulement jusqu'aux visites.
2. **Partir de ce que les gens cherchent.** Une étude de mots-clés (volume par mois et
   difficulté) désigne les recherches faciles à viser d'abord. Ici, avec Ubersuggest : la
   lettre de motivation était la plus grande porte d'entrée, avec une longue traîne facile.
3. **Un message unique et honnête**, qui dit exactement ce qui est gratuit. Les recherches
   « sans payer », « sans inscription » montrent une méfiance envers les sites « gratuits ».
4. **Le gratuit d'abord, le payant ensuite.** Publicité payante seulement quand la mesure dit
   ce que rapporte un visiteur.
5. **Séparer ce que fait le code et ce que fait le fondateur.** Le site, les contenus et les
   textes se préparent ; les publications partent des comptes du fondateur, qui s'engage
   publiquement.
6. **Suivre les saisons** du public visé (ici : stage de 3e en décembre et janvier, Parcoursup
   de janvier à mars, jobs d'été, alternance, rentrée).
7. **Revoir chaque semaine** (ici le lundi) : visites par canal, conversion à chaque étape,
   pages indexées et positions. Garder ce qui rapporte, arrêter le reste.
8. **Règles du kit** : rien d'inventé (pas de faux chiffre, faux avis ni promesse), toujours
   dire qu'on est le créateur, pas d'achat de votes, pas de spam, un seul lien par plateforme.

## 3. Fiches par canal

### A. Mesure

#### 3.1 Tableau « Provenance » et liens `utm_source` ✅

**Réutilisable**

- **Ce que c'est** : un comptage maison, sans outil tiers ni cookie publicitaire, de l'origine
  des visiteurs et de ce que chaque origine rapporte (comptes, objets créés, essais, achats,
  revenus).
- **Comment on classe une arrivée** :
  - paramètre `utm_source` dans l'adresse : canal « campagne », source = sa valeur ;
  - sinon, d'après le site d'origine (en-tête `Referer`) : moteur de recherche, réseau social
    ou site référent ;
  - sans origine : accès direct ;
  - navigation interne, robots et préchargements : non comptés.
- **Mettre en place ailleurs** :
  1. Dans le middleware (ou `proxy.ts` avec Next.js), compter chaque arrivée sur une page
     (requête `GET` de type document) dans une table de compteurs par jour, canal, source et
     pays. Ne garder ni adresse IP ni lien avec un compte.
  2. Poser un cookie propriétaire de première arrivée, valable 30 jours, sauf si le navigateur
     envoie Do Not Track ou Global Privacy Control.
  3. Aux étapes clés (inscription, premier objet créé, essai, achat), lire ce cookie et
     incrémenter un compteur par source. **Ne jamais enregistrer la source sur le compte** :
     c'est ce qui garde la mesure dans l'exemption de consentement de la CNIL.
  4. Pour un paiement, garder la source avec l'identifiant de la session de paiement ; le
     webhook la compte puis l'efface, et une purge supprime ce qui reste au-delà de 2 jours.
  5. Tables de compteurs fermées par RLS aux visiteurs et aux comptes ; écriture et lecture par
     des fonctions réservées au serveur.
  6. Page d'administration : un tableau par source (visites, comptes, objets créés, essais,
     achats, revenus), avec une période au choix.
  7. Déclarer le cookie dans la page Cookies et la politique de confidentialité.
  8. Règle des liens : seul `utm_source` est lu ; valeurs en minuscules avec des tirets ; un
     même lien par plateforme, partout.
- **Mesurer** : c'est l'outil qui mesure tous les autres canaux.

**Dans ce projet**

- Comptage et cookie : `src/proxy.ts`, `src/features/admin/record-visit.ts`.
- Classement : `src/features/admin/visits.ts` (9 moteurs : google, bing, duckduckgo, qwant,
  ecosia, yahoo, brave, yandex, startpage ; 12 réseaux : facebook, instagram, linkedin, x,
  tiktok, youtube, pinterest, reddit, whatsapp, telegram, snapchat, threads).
- Cookies `cv30_arrivee` (première arrivée) et `cv30_parrain` (invitation), 30 jours :
  `src/features/acquisition/cookies.ts`.
- Étapes comptées : `src/features/acquisition/server.ts`, appelé par
  `src/features/auth/after-sign-in.ts` (inscription), `src/features/cv/generation.ts` (CV créé),
  `src/features/billing/actions.ts` et `src/features/billing/webhook.ts` (essai ou achat).
- Base : `supabase/migrations/20261124220000_admin.sql` (`site_visits`) et
  `supabase/migrations/20261125150000_acquisition.sql` (`acquisition_counts`,
  `acquisition_checkouts`). Compteurs gardés 25 mois ; provenance d'un paiement effacée après
  2 jours au plus.
- Pays du visiteur : base DB-IP « IP to Country Lite » embarquée (`src/lib/geo.ts`), sans appel
  extérieur.
- Tableau : `/admin/provenance` (`src/app/admin/provenance/page.tsx`) : tuiles « Visites »,
  « Nouveaux comptes », « Taux de conversion », « Inscriptions avec Google » ; tableau « Ce que
  rapporte chaque source » (visites, comptes, CV créés, essais, achats, revenus) ; visites et
  comptes par jour, canaux, principales sources, pays et langue ; période de 7, 30, 90 jours ou
  12 mois.
- Pages légales (cookie déclaré, 5 langues) : `src/features/legal/content/*.ts`.
- Tests : `tests/unit/acquisition.test.ts`, `tests/db/acquisition.test.ts`.
- Variable : `ADMIN_EMAILS` (seules ces adresses ouvrent `/admin`). Aucune clé d'outil
  d'analyse : il n'y en a pas.
- Décisions : ADR-040, ADR-052. Règles des liens : `docs/launch-kit/textes-de-presentation.md`
  §3.
- Limites connues (ADR-052) : un visiteur sans cookie (refus, Do Not Track) est compté en
  « direct » pour les conversions ; un paiement qui dure plus de 2 jours n'est pas attribué.

### B. Moteurs de recherche

#### 3.2 Google Search Console ✅

**Réutilisable**

- **Ce que c'est** : l'outil gratuit de Google pour déclarer son site, lui donner le plan du
  site, demander l'indexation et voir sur quelles recherches le site apparaît.
- **Mettre en place ailleurs** :
  1. Ajouter une propriété de type **« Domaine »** et la valider par l'enregistrement TXT
     `google-site-verification=…` indiqué, dans la zone DNS du domaine. Ne jamais supprimer cet
     enregistrement : il garde la propriété validée.
  2. Menu **Sitemaps** : saisir `sitemap.xml`.
  3. Demander l'indexation de l'accueil et des pages clés.
  4. Quelques jours plus tard : vérifier dans **Pages** que l'accueil et les pages clés sont
     indexés.
- **Mesurer** : clics, impressions et positions par recherche et par page ; pages indexées. Côté
  site, canal « recherche », source `google`.

**Dans ce projet**

- Fait le 25/11/2026 (tâche 13) : propriété « Domaine » `cv30secondes.com`, TXT sur `@` chez
  Hostinger ; plan du site lu, état « Opération effectuée ».
- Demande d'indexation faite par toi (journal du 30/11/2026 dans `PROJECT_STATE.md`) : rien à
  refaire de ton côté.
- Ni fichier ni variable : la validation vit dans le DNS.
- Sources : `docs/manual-tasks.md` tâche 13, `docs/deployment.md` §10.
- Suivi prévu : pages indexées et positions sur les recherches cibles de
  `docs/acquisition.md` §2. Les langues autres que le français suivent ces résultats
  (ADR-052, décision 4).

#### 3.3 Bing Webmaster Tools ✅

**Réutilisable**

- **Ce que c'est** : l'équivalent de Search Console pour Bing.
- **Mettre en place ailleurs** : importer le site depuis Google Search Console (la validation
  est reprise, Bing reçoit un accès en lecture seule, révocable dans le compte Google), puis
  envoyer le plan du site.
- **Mesurer** : rapports de Bing ; côté site, source `bing`.

**Dans ce projet**

- Fait le 25/11/2026 (tâche 13) : compte existant, seul `cv30secondes.com` importé depuis
  Search Console ; plan du site envoyé.

#### 3.4 Plan du site (`sitemap.xml`) ✅

**Réutilisable**

- **Ce que c'est** : la liste des adresses publiques à explorer, avec leurs versions dans les
  autres langues et leur date de mise à jour.
- **Mettre en place ailleurs** (Next.js) : fichier `src/app/sitemap.ts`. Adresses absolues
  construites depuis l'adresse publique du site ; seulement les pages indexables ; versions
  linguistiques dans `alternates.languages` ; articles tirés de leur catalogue pour n'en
  oublier aucun. L'envoyer à Search Console et à Bing.

**Dans ce projet**

- `src/app/sitemap.ts` : 8 pages publiques (accueil, tarifs, modèles, test ATS et 4 pages
  légales) dans les 5 langues, reliées entre elles, plus la rubrique « Conseils » et ses 22
  articles en français (avec leur date de mise à jour), soit 63 adresses.
- Variable : `NEXT_PUBLIC_SITE_URL`.
- Tests : `tests/e2e/vitrine.spec.ts` et `tests/e2e/modeles.spec.ts`.

#### 3.5 `robots.txt` et pages en `noindex` ✅

**Réutilisable**

- Tout autoriser sauf les routes techniques (API, retours de connexion), et donner l'adresse
  du plan du site.
- Pour les pages privées, mettre `noindex` dans les métadonnées plutôt que les bloquer dans
  `robots.txt` : un robot doit pouvoir lire la consigne.

**Dans ce projet**

- `src/app/robots.ts` : `/api/` et `/auth/` exclus.
- `noindex` sur la création, la génération, la connexion, la bienvenue, le compte, les crédits,
  les CV, l'invitation et l'administration (par exemple
  `src/app/[locale]/connexion/page.tsx`, `src/app/admin/layout.tsx`).
- Décision : ADR-037.

#### 3.6 `hreflang`, adresses canoniques et adresses traduites ✅

**Réutilisable**

- Chaque page publique déclare son adresse canonique, ses versions dans les autres langues et
  une version `x-default`.
- Une seule source pour ces versions (métadonnées et plan du site). Désactiver tout en-tête
  `Link` automatique déduit de l'hôte de la requête : il contredisait l'adresse canonique.
- Adresses traduites dans chaque langue (`/en/cv-templates` plutôt que `/en/modeles`).
- Un contenu qui n'existe que dans une langue a une adresse canonique, sans `hreflang`.

**Dans ce projet**

- `src/i18n/metadata.ts` (`pageLanguages`, `pageMetadata`).
- `src/i18n/routing.ts` : 5 langues (fr, en, it, es, de), langue toujours dans l'adresse,
  `x-default` en anglais (langue de repli, ADR-019), `alternateLinks: false`, chemins traduits
  (`/fr/modeles-cv`, `/en/cv-templates`, `/de/lebenslauf-ats-check`…).
- Articles : `src/features/guides/metadata.ts` (canonique seule).
- Décisions : ADR-037 (`hreflang` à une seule source), ADR-053 (la racine renvoie Googlebot vers
  `/en`).

#### 3.7 Données structurées et nom du site pour Google ✅

**Réutilisable**

- Données schema.org en JSON-LD :
  - accueil : `Organization` (éditeur, logo), `WebSite`, `WebApplication` avec son offre
    gratuite ;
  - tarifs : les offres réelles, tirées du catalogue des prix (jamais recopiées à la main) ;
  - articles : `Article`, `FAQPage` et `BreadcrumbList`.
- **Un seul nom de site par domaine** : Google n'en retient qu'un. Mettre le même nom dans
  toutes les langues, les autres noms et le domaine en `alternateName`, et l'adresse du site à
  la racine du domaine.
- **Écrire le domaine en toutes lettres** dans le pied de page : sans lui, une recherche du
  domaine (ou d'une faute de frappe proche) ne trouve aucun mot sur le site.
- **Mesurer** : outil de test des résultats enrichis de Google et rapports de Search Console.

**Dans ce projet**

- `src/features/marketing/structured-data.ts` : accueil et tarifs ; nom « Mon CV en 30
  Secondes » dans toutes les langues (ADR-053).
- `src/features/guides/presentation/guide-article.tsx` : `Article`, `FAQPage`,
  `BreadcrumbList`.
- `src/components/layout/site-footer.tsx` : domaine écrit dans le pied de page (ADR-053).
- Logo de l'éditeur : `src/assets/brand/logo-badge-fr.png` (ADR-046).
- Test : `tests/e2e/vitrine.spec.ts` (« Référencement (US-39) »).
- Décision : ADR-037, ADR-053. Effet du nom attendu après une nouvelle exploration par Google,
  sans garantie sur la faute de frappe « cv30seconde ».

#### 3.8 Aperçu de partage (Open Graph) ✅

**Réutilisable**

- Titre, description et image 1 200 × 630 par langue, générée à la compilation, plus la carte
  large pour X. Sans cela, un lien partagé sur WhatsApp ou LinkedIn s'affiche sans image.

**Dans ce projet**

- `src/app/[locale]/opengraph-image.tsx` (image par langue), `src/i18n/metadata.ts` (pages),
  `src/features/guides/metadata.ts` (articles, type `article`).
- Décisions : ADR-037, ADR-046 (badge du logo sur l'image en français).

#### 3.9 Performance et accessibilité ✅

**Réutilisable**

- Mesurer avec Lighthouse sur mobile, sur le domaine de production, et viser au moins 90 en
  performance et un LCP sous 2,5 s. Un audit automatique (débordement, tailles, contraste,
  axe) évite les régressions.

**Dans ce projet**

- Mesuré le 25/11/2026 sur le domaine (mobile, médiane de 3) : performance 96 (accueil),
  96 (tarifs), 95 (modèles) ; accessibilité et SEO 100 ; LCP 1,1 s ; CLS 0 (ADR-037).
- Audit : `tests/e2e/audit.spec.ts` (17 pages, 4 largeurs).

### C. Contenus et outil gratuit

#### 3.10 Rubrique « Conseils » ✅ (22 articles) et 📅 (suite)

**Réutilisable**

- **Ce que c'est** : des pages qui répondent à des recherches précises et faciles (longue
  traîne), chacune utile et unique : exemples complets, structure à suivre, erreurs à éviter,
  FAQ, bouton vers le produit, données structurées, liens entre articles.
- **Qualité avant quantité** : Google pénalise les pages produites en masse sans valeur.
- **Mettre en place ailleurs** :
  1. Étude de mots-clés : retenir les recherches de difficulté basse.
  2. Catalogue typé des articles (adresse, titre de 60 caractères au plus, description, titre
     de page, sections, FAQ, articles liés, date de mise à jour).
  3. Une page par article générée à la compilation, un sommaire de rubrique, et l'ajout
     automatique au plan du site et à `llms.txt` depuis le catalogue.
  4. Un test unitaire qui contrôle les longueurs pour Google et les liens internes.
  5. Rythme : un premier lot (en commençant par la saison), puis 2 articles par semaine ;
     traduire ce qui marche dans Search Console.
- **Mesurer** : pages indexées et positions dans Search Console ; arrivées par recherche dans
  le tableau « Provenance ».

**Dans ce projet**

- 22 articles en français (8 lettres, 8 CV, 6 pays) dans `src/features/guides/content/fr/`.
  Faits vérifiés sur les sites officiels (Parcoursup, Onisep, service-public.fr, EURES,
  quebec.ca, Arbeitsagentur, gov.uk).
- Catalogue et rendu : `src/features/guides/catalog.ts` (les autres langues sont vides, donc
  sans rubrique), `types.ts`, `metadata.ts`, `presentation/guide-article.tsx`,
  `guide-cta.tsx`, `guide-example.tsx`.
- Pages : `src/app/[locale]/conseils/page.tsx` et `src/app/[locale]/conseils/[slug]/page.tsx`.
- Tests : `tests/unit/guides.test.ts`, `tests/e2e/conseils.spec.ts`.
- Exception : l'article Parcoursup propose de créer son CV, pas de faire rédiger la lettre par
  l'IA, car Parcoursup demande de ne pas utiliser ce type d'outil.
- 📅 Côté Claude : 2 articles par semaine et traduction des articles qui marchent
  (`docs/acquisition.md` §6, `docs/launch-kit/calendrier.md`).
- Objectifs à 12 semaines (`docs/acquisition.md` §7) : les 22 pages indexées, au moins 5
  recherches faciles en première page de Google.

#### 3.11 Page « Modèles de CV » ✅

**Réutilisable**

- Une vitrine qui vise une recherche à fort volume (« modèle cv » : 33 100 par mois, difficulté
  38, selon `docs/acquisition.md` §2), avec des miniatures tirées du vrai rendu et un lien
  direct vers la création avec le modèle choisi.

**Dans ce projet**

- `src/app/[locale]/modeles/page.tsx`, section de l'accueil
  `src/features/marketing/presentation/templates-section.tsx` et
  `template-showcase.tsx`.
- Miniatures générées depuis le vrai PDF : `npm run templates:thumbnails`
  (`scripts/cv-templates.assets.ts`), servies depuis `public/cv-templates/`.
- Adresses traduites et présentes dans le plan du site. Test : `tests/e2e/modeles.spec.ts`.
- Décision : ADR-050.

#### 3.12 Test ATS gratuit ✅

**Réutilisable**

- **Ce que c'est** : un outil gratuit, sans compte, qui règle un petit problème du public visé.
  Il attire des recherches, des liens et des partages, et se termine par un bouton vers le
  produit.
- Sans IA, il ne coûte rien à chaque usage ; le fichier est lu en mémoire et jamais gardé ; un
  plafond par adresse IP hachée bloque les envois en masse.

**Dans ce projet**

- Page : `src/app/[locale]/test-cv-ats/page.tsx`, dans les 5 langues (`/fr/test-cv-ats`,
  `/en/ats-cv-checker`, `/de/lebenslauf-ats-check`…).
- Analyse : `src/app/api/ats/route.ts` (PDF de 5 Mo au plus, signature vérifiée),
  `src/features/ats/analyze.ts`, `src/features/ats/presentation/ats-checker.tsx`.
- Plafond de 30 analyses par heure et par adresse IP hachée : `src/features/ats/limits.ts`
  (variable `IP_HASH_SALT`).
- Test : `tests/unit/ats.test.ts`. Recherche visée : « test cv ats », 1 600 par mois.
- Décision : ADR-052.

#### 3.13 Liens de contenu dans l'en-tête et le pied de page ✅

**Réutilisable**

- Relier les pages d'acquisition depuis toutes les pages (maillage interne). Dans l'en-tête
  seulement si la place le permet, mesurée par une requête de conteneur (rien ne déborde,
  quelle que soit la langue) ; toujours dans le pied de page.

**Dans ce projet**

- « Modèles de CV », « Conseils » et « Test ATS gratuit » : `src/components/layout/site-header.tsx`
  et `src/components/layout/site-footer.tsx` ; « Conseils » seulement dans les langues qui ont
  des articles.
- Décisions : ADR-054 (emplacement choisi par toi), ADR-053 (domaine dans le pied de page).

#### 3.14 Assistants IA (`llms.txt`) ✅ et page « À propos » 📅

**Réutilisable**

- Les assistants (ChatGPT, Perplexity, Gemini) répondent de plus en plus à « quel site pour… ».
  Pour être cité :
  - un fichier `/llms.txt` (format https://llmstxt.org) qui présente le site, ses pages
    principales et ses contenus, généré depuis les catalogues pour rester à jour ;
  - une FAQ en données structurées ;
  - une page « À propos » (qui, pourquoi, comment l'IA est encadrée) ;
  - une présence dans les annuaires et les comparatifs (3.19).
- **Mesurer** : les visites venues d'un assistant apparaissent dans « Provenance » comme site
  référent, sous le nom de domaine de l'assistant (il n'est ni dans la liste des moteurs ni
  dans celle des réseaux).

**Dans ce projet**

- ✅ `src/app/llms.txt/route.ts` : présentation honnête (ce qui est gratuit, ce qui est
  payant, une IA qui n'invente rien), pages principales, liste des articles, autres langues.
- ✅ FAQ en données structurées dans chaque article (`guide-article.tsx`), pas sur l'accueil.
- 📅 Page « À propos » : prévue par `docs/acquisition.md` §4.6, absente du code.

### D. Boucles dans le produit

#### 3.15 Mention sur le PDF gratuit ✅

**Réutilisable**

- Chaque document gratuit porte une petite mention de la marque : chaque document envoyé
  montre le site à des recruteurs et à des proches. La mention disparaît sur les documents
  payants.
- **Mesurer** : pas de mesure directe ; elle se voit dans les accès directs et les recherches
  du nom de la marque dans Search Console.

**Dans ce projet**

- `src/app/api/cv/[id]/export/route.ts` (mention seulement sans droit),
  `src/features/export/pdf/parts.tsx` (petit texte en bas de chaque page), texte
  `cvDocument.watermark` (« Créé avec {brand} ») dans `messages/*.json`.
- La mention porte le nom de la marque, pas le domaine.

#### 3.16 Parrainage et partage du lien ✅

**Réutilisable**

- **Ce que c'est** : un lien personnel ; le parrain et le filleul sont récompensés quand le
  filleul fait un premier vrai usage (pas à la simple inscription).
- **Mettre en place ailleurs** :
  1. Code personnel créé à la première demande ; lien tagué `utm_source=parrainage`.
  2. Page d'invitation qui explique l'offre ; le cookie d'invitation n'est posé que si le
     visiteur accepte (c'est le service qu'il demande).
  3. À la première connexion, rattacher le filleul ; au premier objet créé, récompenser.
  4. Garde-fous : compte neuf seulement, jamais soi-même, plafond mensuel par parrain,
     récompense versée une seule fois, protection anti-robots à la connexion.
  5. Carte de partage (WhatsApp, e-mail, partage natif du téléphone, copie du lien) placée
     juste après le moment de satisfaction et dans le compte, avec les résultats du parrain.
- **Mesurer** : ligne `parrainage` du tableau « Provenance » ; dans le compte, amis inscrits et
  crédits gagnés.

**Dans ce projet**

- Règles (ADR-052, décision 1) : 5 crédits pour le parrain et 5 pour le filleul au premier CV
  du filleul ; plafond de 20 filleuls récompensés par parrain sur 30 jours (au-delà, seul le
  filleul l'est).
- Code : `src/features/acquisition/referrals.ts` (lien `/{langue}/invitation/{code}`),
  `server.ts` (rattachement et récompense), `actions.ts` (invitation acceptée, cookie
  `cv30_parrain`), `presentation/referral-card.tsx`.
- Pages : `src/app/[locale]/invitation/[code]/page.tsx` ; carte sous chaque CV
  (`src/app/[locale]/cv/[id]/page.tsx`) et dans le compte (`src/app/[locale]/compte/page.tsx`).
- Base : `supabase/migrations/20261125150000_acquisition.sql` (table `referrals`, fonctions
  `ensure_referral_code`, `attach_referral`, `reward_referral`).
- Textes : clés `referral` et `invitation` de `messages/*.json`.
- Anti-robots : Cloudflare Turnstile (`TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, tâche 16,
  ADR-039).
- Test : `tests/e2e/parrainage.spec.ts`.

#### 3.17 Offres d'appel ✅

**Réutilisable**

- Une porte d'entrée gratuite claire, sans carte bancaire, et une phrase qui dit exactement ce
  qui est gratuit et ce qui ne l'est pas.
- **Mesurer** : colonnes « CV créés », « Essais » et « Achats » du tableau « Provenance ».

**Dans ce projet**

- Premier CV gratuit (ADR-027), avec un plafond de 3 CV gratuits par adresse IP et par jour
  (`IP_HASH_SALT`).
- Une lettre de motivation offerte par compte (ADR-052, décision 2) : colonne
  `free_letter_used_at` sur `profiles`, `src/features/cv/tool-actions.ts`,
  `src/app/[locale]/cv/[id]/lettre/page.tsx`.
- Essai gratuit de 3 jours de la formule Pro avec 10 crédits : `TRIAL` dans
  `src/features/plans/catalog.ts` (ADR-006, Q5).

#### 3.18 Connexion avec Google ✅

**Réutilisable**

- Un bouton « Continuer avec Google » retire une étape à l'inscription.
- **Mettre en place ailleurs** :
  1. Projet Google Cloud ; écran de consentement **Externe** ; portées `openid`, `email` et
     `profile` seulement (pas d'examen de Google nécessaire sans accès sensible).
  2. Client OAuth « Application Web » : origine du site et adresse de retour du service
     d'authentification, en local puis en production.
  3. Branding : accueil, confidentialité et conditions ; domaine autorisé ; publier
     l'application en production.
- **Mesurer** : part des inscriptions avec Google face aux inscriptions par e-mail.

**Dans ce projet**

- Fait (tâche 5) : projet `mon-cv-en-30-secondes`, retour
  `https://api.cv30secondes.com/auth/v1/callback`, application publiée le 25/11/2026.
- Variables : `GOOGLE_AUTH_ENABLED` (site), `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET`
  (`deploy/.env` en production), `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID` et
  `SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET` (`supabase/.env` en local), section
  `[auth.external.google]` de `supabase/config.toml`.
- Code : `src/features/auth/presentation/sign-in-form.tsx`, `src/app/auth/callback/`.
- Mesure : tuile « Inscriptions avec Google » de `/admin/provenance`.
- Décision : ADR-011.

### E. Présence à l'extérieur (kit de lancement)

Le kit (`docs/launch-kit/`) suit une règle : Claude rédige, tu publies depuis tes comptes.
Son calendrier couvre 12 semaines, du 30/11/2026 au 21/02/2027 (`calendrier.md`). Tous les
liens à coller, avec leur `utm_source`, sont dans `textes-de-presentation.md` §3.

#### 3.19 Annuaires et avis (Trustpilot) ✅

**Réutilisable**

- Inscrire le site dans des annuaires de lancement, d'outils IA, de logiciels et de startups
  du pays visé, avec des textes préparés dans chaque langue et un lien tagué par annuaire
  (adresse sans paramètre si l'annuaire les refuse : la visite reste comptée sous son nom de
  domaine). Vérifier les prix et conditions avant de publier : ils changent.
- Avis : ouvrir un profil Trustpilot, puis demander un avis aux premiers utilisateurs contents.
  Jamais de faux avis.
- **Mesurer** : une ligne par `utm_source` dans « Provenance ».

**Dans ce projet**

- `docs/launch-kit/annuaires.md` : 19 annuaires (16 vérifiés le 25/11/2026), dont Trustpilot
  (n° 16) ; textes : `textes-de-presentation.md`.
- Inscriptions faites par toi (journal du 30/11/2026 de `PROJECT_STATE.md`). Demander des avis
  aux utilisateurs contents reste un geste au fil de l'eau.
- Annuaires payants (BetaList, There's An AI For That, Toolify) : non retenus au budget actuel
  de 0 €.

#### 3.20 Product Hunt ⏳

**Réutilisable**

- Un lancement d'un jour (mardi, mercredi ou jeudi), préparé à J-7, J-1, le jour J et J+1 :
  fiche, premier commentaire du fondateur, 5 visuels, vidéo facultative ; prévenir son réseau
  la veille ; pas d'achat de votes.

**Dans ce projet**

- Tout est prêt : `docs/launch-kit/product-hunt.md` ; lien
  `https://cv30secondes.com/en?utm_source=producthunt`.
- Décisions qui t'appartiennent (`docs/launch-kit/README.md`) : la date (16/12/2026 proposé,
  ou 12/01/2027) et le nom sur les sites anglophones (« My CV in 30 Seconds » conseillé).
- Le dépôt ne dit pas si le lancement a eu lieu.

#### 3.21 Comptes de la marque sur les réseaux ⏳

**Réutilisable**

- Le même nom partout, un lien de bio tagué par réseau, des publications régulières ; la voix
  ou le visage du fondateur marchent mieux qu'une publicité.

**Dans ce projet**

- Tâche 18, étape 1 (`docs/manual-tasks.md`) : TikTok, Instagram, YouTube, page LinkedIn, page
  Facebook. Liens de bio : `utm_source=tiktok`, `instagram`, `youtube`, `linkedin-page`,
  `facebook-page`.
- Le dépôt ne dit pas si ces comptes sont créés.
- Le site reconnaît déjà 12 réseaux comme canal « réseaux » (`src/features/admin/visits.ts`).

#### 3.22 Vidéos courtes et vidéo de démonstration ⏳

**Réutilisable**

- Enregistrer le vrai parcours (du formulaire au résultat) par un script de navigateur, en
  vertical (TikTok, Reels, Shorts) et en horizontal (accueil, Product Hunt) ; écrire une série
  de scripts courts par thème et par saison, avec légendes et hashtags.

**Dans ce projet**

- `scripts/demo-video.mjs` : enregistre le parcours en français avec Playwright, sur le site
  compilé en local avec l'IA simulée, en formats vertical et horizontal. Les fichiers produits
  vont dans `docs/launch-kit/videos/`, ignoré par Git car lourd (`.gitignore`).
- `docs/launch-kit/videos-courtes.md` : 30 scripts. Rythme prévu : 3 vidéos par semaine.
- Le dépôt ne garde pas les vidéos et ne dit pas si elles sont publiées.

#### 3.23 LinkedIn du fondateur ⏳

**Réutilisable**

- Des posts personnels qui racontent la construction du produit, 2 par semaine, avec des
  passages entre crochets à remplir avec du vrai.

**Dans ce projet**

- `docs/launch-kit/linkedin.md` : 12 posts. Lien : `utm_source=linkedin-perso`.
- La carte de parrainage ne propose pas de bouton LinkedIn (WhatsApp, e-mail, partage du
  téléphone et copie seulement).

#### 3.24 Communautés (Reddit, groupes Facebook, Discord, Hacker News) ⏳

**Réutilisable**

- Aider d'abord, le lien ensuite ; dire qu'on est le créateur ; seulement là où le règlement
  l'autorise ; un lien tagué par communauté.

**Dans ce projet**

- `docs/launch-kit/communautes.md` : règles, lieux et 8 modèles de messages. Rythme prévu :
  3 partages par semaine.
- Liens : `utm_source=reddit`, `facebook-groupes`, `discord`, `hackernews` (vers le test ATS
  en anglais).

#### 3.25 Partenariats ⏳

**Réutilisable**

- Cibler les structures qui accompagnent le public visé ; proposer un lien dédié et suivi ;
  e-mail de premier contact puis relance à J+7.

**Dans ce projet**

- `docs/launch-kit/partenariats.md` : missions locales, services stages et carrières des
  écoles, centres de formation, associations d'aide à l'emploi et d'accueil des migrants,
  associations étudiantes ; e-mails et proposition.
- Lien par partenaire : `utm_source=partenaire-<nom>` (exemple :
  `partenaire-mission-locale-lyon`). Rythme prévu : 10 e-mails par semaine à partir de janvier.
- Codes de réduction pour les partenaires : décision ouverte, rien dans le code.

### F. E-mails

#### 3.26 E-mails ✅ (transactionnels) et ➖ (marketing)

**Réutilisable**

- Vérifier le domaine d'envoi dès le départ (enregistrements DKIM et DMARC fournis par le
  service d'envoi) : sans cela, les codes de connexion finissent en indésirables et
  l'inscription échoue.
- Prévoir le quota d'envoi : une offre gratuite peut bloquer les connexions un jour d'affluence.
- Une lettre d'information demanderait un consentement explicite et un lien de désinscription.

**Dans ce projet**

- ✅ Seulement des e-mails transactionnels : codes de connexion (authentification Supabase,
  par SMTP) et avertissement avant la suppression d'un compte inactif
  (`src/features/retention/`, `src/lib/mailer.ts`).
- Service : Resend, domaine vérifié (région Irlande), tâche 6. Variables : `SMTP_HOST`,
  `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SENDER_EMAIL`, `SMTP_SENDER_NAME`,
  `AUTH_EMAILS_PER_HOUR`. L'offre gratuite plafonne à 100 e-mails par jour, partagés avec tes
  autres domaines ; l'offre Pro est conseillée pour le lancement (`docs/manual-tasks.md`
  tâche 6).
- Le parrainage se partage aussi par e-mail (lien `mailto:` de la carte de parrainage) ; les
  e-mails de partenariat partent de ta boîte, à la main.
- ➖ Aucune lettre d'information ni suite d'e-mails marketing : ni code, ni plan.

### G. Payant et revenus

#### 3.27 Publicité payante (Google Ads, réseaux) 📅

**Réutilisable**

- N'acheter des clics que quand on sait ce que rapporte un visiteur (tableau « Provenance »).
  Premier test sur des recherches peu chères qui mènent à des pages d'exemples, chaque campagne
  avec son `utm_source`.

**Dans ce projet**

- Budget actuel : 0 € (ADR-052, décision 3). Proposition chiffrée prévue en semaine 7 du
  calendrier (11 au 17 janvier 2027), « vers la semaine 8 » du plan.
- Piste notée : Google Ads sur « exemple de lettre de motivation » (environ 0,90 $ le clic,
  contre environ 5 $ sur « cv gratuit »), ou la vidéo de démonstration sur TikTok ou Instagram
  (`docs/acquisition.md` §2 et §4.9).
- Aucun code, aucun compte publicitaire pour cela.

#### 3.28 Publicités AdSense sur le site ⏳ (revenu, pas acquisition)

**Réutilisable**

- Les publicités rapportent de l'argent par visiteur, elles n'en amènent pas. Elles comptent
  ici parce qu'elles touchent le même trafic et que leur retrait peut se vendre.
- **Mettre en place ailleurs** : un seul compte AdSense qui accepte les sites ; ajouter le
  site ; servir `ads.txt` avec l'identifiant d'éditeur ; demander l'examen ; créer des blocs
  manuels (pas d'annonces automatiques, qui iraient sur les pages de paiement) ; message de
  consentement avec « Refuser » au même niveau qu'« Accepter ».

**Dans ce projet**

- Code prêt : `src/features/ads/`, `src/app/ads.txt/route.ts` ; emplacements en bas de
  l'accueil et dans « Mes CV », jamais sur les questions, la génération, l'aperçu, l'export ni
  le paiement ; rien pour les abonnés.
- Variables : `ADS_MODE` (`off`, `simulation`, `adsense`, `google`), `ADS_PUBLISHER_ID`,
  `ADS_NETWORK_CODE`, `ADS_SLOT_BANNER`, `ADS_SLOT_NATIVE`, `ADS_REMOVAL_ENABLED`.
- ⏳ Tâche 10 : garder un seul compte AdSense qui accepte les sites et donner l'identifiant
  `pub-…` ; Claude active alors `ADS_MODE=adsense` sur le serveur.
- Décisions : ADR-036, ADR-047.

## 4. Check-list pour un nouveau projet

Dans l'ordre conseillé. Les numéros renvoient aux fiches.

**Avant la mise en ligne (dans le code)**

- [ ] Mesure par canal : comptage des arrivées, cookie de première arrivée, compteurs par
      étape, tableau d'administration, page Cookies (3.1).
- [ ] Plan du site, `robots.txt`, `noindex` des pages privées (3.4, 3.5).
- [ ] Adresses canoniques, `hreflang` à une seule source, adresses traduites (3.6).
- [ ] Données structurées, un seul nom de site, domaine dans le pied de page (3.7).
- [ ] Image de partage par langue (3.8) ; Lighthouse sur mobile (3.9).
- [ ] `llms.txt` (3.14).
- [ ] Mention de la marque sur ce qui est gratuit (3.15) ; parrainage (3.16) ; offre d'appel
      claire (3.17) ; connexion Google (3.18).
- [ ] Domaine d'envoi d'e-mails vérifié (3.26).

**Le jour de la mise en ligne (comptes)**

- [ ] Search Console : propriété « Domaine », TXT, plan du site, demande d'indexation (3.2).
- [ ] Bing Webmaster Tools : import depuis Search Console, plan du site (3.3).

**Semaines 1 à 4**

- [ ] Étude de mots-clés, puis premier lot d'articles et outil gratuit (3.10 à 3.13).
- [ ] Kit de lancement : textes, liens `utm_source`, annuaires, Product Hunt, comptes de la
      marque, vidéos, LinkedIn, communautés (3.19 à 3.24).

**Ensuite, chaque semaine**

- [ ] Lundi : tableau « Provenance » et Search Console, puis décider où mettre le temps.
- [ ] 2 articles ; traduction de ceux qui marchent.
- [ ] Partenariats (3.25). Publicité payante seulement quand la valeur d'un visiteur est
      connue (3.27).

## 5. Variables d'environnement et comptes externes

Noms seulement. En local : `.env.local` (modèle `.env.example`) et `supabase/.env` ; en
production : `deploy/.env` sur le serveur (modèle `deploy/.env.example`).

| Variable                                      | Canal                          | Rôle                                                     |
| --------------------------------------------- | ------------------------------ | -------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                        | 3.4 à 3.8, 3.14, 3.16          | Adresses absolues : plan du site, canoniques, `llms.txt`, liens d'invitation |
| `ADMIN_EMAILS`                                | 3.1                            | Accès à `/admin` et au tableau « Provenance »            |
| `IP_HASH_SALT`                                | 3.12, 3.17                     | Hachage des adresses IP pour les plafonds                |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`  | 3.16                           | Anti-robots à la connexion (garde-fou du parrainage)     |
| `GOOGLE_AUTH_ENABLED`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | 3.18       | Connexion avec Google (production)                       |
| `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID`, `SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET` | 3.18 | Connexion avec Google (local, `supabase/.env`)     |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SENDER_EMAIL`, `SMTP_SENDER_NAME`, `AUTH_EMAILS_PER_HOUR` | 3.26 | E-mails |
| `ADS_MODE`, `ADS_PUBLISHER_ID`, `ADS_NETWORK_CODE`, `ADS_SLOT_BANNER`, `ADS_SLOT_NATIVE`, `ADS_REMOVAL_ENABLED` | 3.28 | Publicités et leur retrait |

Aucune variable pour Search Console et Bing (validation par le DNS), ni pour un outil
d'analyse (il n'y en a pas).

| Compte externe              | Canal      | État dans ce projet                                  |
| --------------------------- | ---------- | ---------------------------------------------------- |
| Google Search Console       | 3.2        | ✅ propriété « Domaine », TXT chez Hostinger          |
| Bing Webmaster Tools        | 3.3        | ✅ import depuis Search Console                       |
| Google Cloud (OAuth)        | 3.18       | ✅ application publiée                                |
| Resend                      | 3.26       | ✅ domaine vérifié                                    |
| Cloudflare Turnstile        | 3.16       | ✅ widget créé (tâche 16)                             |
| Ubersuggest                 | 3.10       | Outil d'étude de mots-clés utilisé le 25/11/2026     |
| Annuaires, Trustpilot       | 3.19       | ✅ inscriptions faites par toi                        |
| Product Hunt                | 3.20       | ⏳ lancement à dater                                  |
| TikTok, Instagram, YouTube, LinkedIn, Facebook | 3.21 à 3.23 | ⏳ non noté dans le dépôt              |
| Google AdSense              | 3.28       | ⏳ tâche 10                                           |

## 6. Propre à ce projet : repères

- Domaine : `cv30secondes.com`. 5 langues (fr, en, it, es, de), anglais en langue de repli et
  en `x-default`. Marché : France d'abord (ADR-052, décision 4).
- Nom du site pour Google : « Mon CV en 30 Secondes » dans toutes les langues (ADR-053).
- Message : « Ton CV prêt en 30 secondes. Gratuit, sans carte bancaire. »
  (`docs/acquisition.md` §3).
- Liens `utm_source` déjà attribués : `docs/launch-kit/textes-de-presentation.md` §3
  (annuaires, réseaux, communautés, partenaires) et `parrainage` (lien d'invitation, dans le
  code).
- Décisions encore ouvertes, rappelées dans `docs/launch-kit/README.md` : date de Product
  Hunt, nom sur les sites anglophones, annuaires payants, liens retour obligatoires, codes de
  réduction pour les partenaires, conditions d'âge pour les contenus destinés aux collégiens.
- Ce qui n'existe pas encore : page « À propos », articles dans les 4 autres langues,
  lettre d'information, publicité payante.

## 7. Tenir ce fichier à jour

À mettre à jour quand un canal change d'état (un lancement fait, un compte créé, une page
ajoutée), avec la même règle que le reste du dépôt : citer le fichier ou l'ADR qui le prouve.
