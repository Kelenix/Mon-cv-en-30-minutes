# Kit d'acquisition réutilisable

> Guide générique pour faire connaître un site ou une application web et mesurer ce que
> rapporte chaque canal. Il ne contient rien de propre à un projet : à copier tel quel dans
> chaque nouveau projet.
>
> Stack des exemples de code : Next.js (App Router, TypeScript) et Supabase (Postgres, RLS).
> La démarche vaut pour n'importe quelle stack.

## 0. Comment l'utiliser

1. Copie ce fichier dans le nouveau projet, par exemple sous `docs/kit-acquisition.md`.
2. Remplis la fiche du projet (§1).
3. Dis à Claude : « Lis `docs/kit-acquisition.md`, recopie le tableau d'état (§3) dans
   `docs/canaux-acquisition.md`, puis mets en place les canaux dans l'ordre du §4. »
4. Tiens ce tableau d'état à jour : chaque canal, son état, et le fichier ou la décision qui le
   prouve.

Repères à remplacer partout :

| Repère              | Exemple                       | Sens                                                        |
| ------------------- | ----------------------------- | ----------------------------------------------------------- |
| `<domaine>`         | `exemple.com`                 | Domaine du site, sans `https://`                            |
| `<Nom du site>`     | « Mon Outil »                 | Nom de la marque dans la langue principale                  |
| `<objet>`           | un devis, un CV, une facture  | Ce que l'utilisateur crée avec le produit                   |
| `<fuseau>`          | `Europe/Paris`                | Fuseau horaire des compteurs par jour                       |
| `<langue>`          | `fr`                          | Langue principale (marché prioritaire)                      |

## 1. Fiche du projet (à remplir avant tout)

| Question                                                  | Réponse |
| --------------------------------------------------------- | ------- |
| Domaine                                                   |         |
| Nom du site dans chaque langue                            |         |
| Langues proposées, langue de repli (`x-default`)          |         |
| Marché prioritaire                                        |         |
| Public visé (âge, situation)                              |         |
| Promesse en une phrase                                    |         |
| Ce qui est gratuit, exactement                            |         |
| Ce qui est payant, et à quel prix                         |         |
| L'`<objet>` créé et les étapes de conversion (visite, compte, `<objet>` créé, essai, achat) |  |
| Budget de publicité payante                               |         |
| Saisons du public (moments où il cherche le produit)      |         |
| Récompense de parrainage (pour qui, combien, quand)       |         |

## 2. Principes

1. **Mesurer avant d'agir.** La mesure par canal est le levier n° 1. Elle suit la source
   jusqu'aux comptes et aux achats, pas seulement jusqu'aux visites. Sans elle, impossible de
   savoir où mettre son temps et son argent.
2. **Partir de ce que les gens cherchent.** Une étude de mots-clés (volume par mois et
   difficulté, avec un outil comme Ubersuggest) désigne les recherches faciles à viser d'abord.
   Les recherches très disputées sont hors de portée d'un domaine neuf pendant des mois.
3. **Un message unique et honnête**, qui dit exactement ce qui est gratuit. Les recherches du
   type « sans payer », « sans inscription » trahissent une méfiance envers les offres
   « gratuites » qui font payer au dernier moment.
4. **Le gratuit d'abord, le payant ensuite.** Publicité payante seulement quand la mesure dit
   ce que rapporte un visiteur.
5. **Séparer ce que fait le code et ce que fait le fondateur.** Le site, les contenus et les
   textes se préparent ; les publications partent des comptes du fondateur, qui s'engage
   publiquement. Claude rédige, le fondateur publie.
6. **Suivre les saisons** du public : publier les contenus d'une saison avant qu'elle commence.
7. **Revoir chaque semaine** (§8) et garder ce qui rapporte.
8. **Rien d'inventé** : pas de faux chiffre, pas de faux avis, pas de promesse de résultat.
   Toujours dire qu'on est le créateur. Pas d'achat de votes, pas de spam, un seul lien par
   plateforme.
9. **Un domaine neuf est lent** : compter plusieurs semaines avant que Google lui fasse
   confiance. Les objectifs sont des objectifs, pas des promesses.

## 3. Tableau d'état (à recopier dans le projet)

États : ✅ en place · ⏳ en attente d'une tâche manuelle · 📅 prévu · ➖ non prévu.

| #    | Canal                                              | Famille              | État | Preuve (fichier, décision, tâche) |
| ---- | -------------------------------------------------- | -------------------- | ---- | --------------------------------- |
| 5.1  | Mesure par canal et liens `utm_source`             | Mesure               |      |                                   |
| 5.2  | Google Search Console                              | Moteurs de recherche |      |                                   |
| 5.3  | Bing Webmaster Tools                               | Moteurs de recherche |      |                                   |
| 5.4  | Plan du site (`sitemap.xml`)                       | Moteurs de recherche |      |                                   |
| 5.5  | `robots.txt` et pages en `noindex`                 | Moteurs de recherche |      |                                   |
| 5.6  | `hreflang`, adresses canoniques et traduites       | Moteurs de recherche |      |                                   |
| 5.7  | Données structurées et nom du site                 | Moteurs de recherche |      |                                   |
| 5.8  | Aperçu de partage (Open Graph)                     | Moteurs et réseaux   |      |                                   |
| 5.9  | Performance et accessibilité                       | Moteurs de recherche |      |                                   |
| 5.10 | Articles de conseils                               | Contenus             |      |                                   |
| 5.11 | Page vitrine (galerie, catalogue)                  | Contenus             |      |                                   |
| 5.12 | Outil gratuit sans compte                          | Outil gratuit        |      |                                   |
| 5.13 | Liens de contenu dans l'en-tête et le pied de page | Maillage interne     |      |                                   |
| 5.14 | Assistants IA (`llms.txt`, FAQ, page « À propos ») | Assistants IA        |      |                                   |
| 5.15 | Mention de la marque sur ce qui est gratuit        | Boucle produit       |      |                                   |
| 5.16 | Parrainage et partage du lien                      | Boucle produit       |      |                                   |
| 5.17 | Offres d'appel (premier `<objet>` gratuit, essai)  | Boucle produit       |      |                                   |
| 5.18 | Connexion avec Google                              | Conversion           |      |                                   |
| 5.19 | Annuaires et avis                                  | Présence externe     |      |                                   |
| 5.20 | Product Hunt                                       | Présence externe     |      |                                   |
| 5.21 | Comptes de la marque sur les réseaux               | Présence externe     |      |                                   |
| 5.22 | Vidéos courtes et vidéo de démonstration           | Présence externe     |      |                                   |
| 5.23 | LinkedIn du fondateur                              | Présence externe     |      |                                   |
| 5.24 | Communautés                                        | Présence externe     |      |                                   |
| 5.25 | Partenariats                                       | Présence externe     |      |                                   |
| 5.26 | E-mails                                            | E-mails              |      |                                   |
| 5.27 | Publicité payante                                  | Payant               |      |                                   |
| 5.28 | Publicités sur le site (revenu, pas acquisition)   | Revenu               |      |                                   |

## 4. Ordre de mise en place

**Avant la mise en ligne (dans le code)**

- [ ] Mesure par canal : comptage des arrivées, cookie de première arrivée, compteurs par étape,
      tableau d'administration, page Cookies (5.1).
- [ ] Plan du site, `robots.txt`, `noindex` des pages privées (5.4, 5.5).
- [ ] Adresses canoniques, `hreflang` à une seule source, adresses traduites (5.6).
- [ ] Données structurées, un seul nom de site, domaine écrit dans le pied de page (5.7).
- [ ] Image de partage par langue (5.8) ; Lighthouse sur mobile (5.9).
- [ ] `llms.txt` (5.14).
- [ ] Mention de la marque sur ce qui est gratuit (5.15) ; parrainage (5.16) ; offre d'appel
      claire (5.17) ; connexion Google (5.18).
- [ ] Domaine d'envoi d'e-mails vérifié (5.26).

**Le jour de la mise en ligne (comptes)**

- [ ] Search Console : propriété « Domaine », enregistrement TXT, plan du site, demande
      d'indexation (5.2).
- [ ] Bing Webmaster Tools : import depuis Search Console, plan du site (5.3).

**Semaines 1 à 4**

- [ ] Étude de mots-clés, puis premier lot d'articles, page vitrine et outil gratuit
      (5.10 à 5.13).
- [ ] Kit de lancement (§7) : textes, liens `utm_source`, annuaires, Product Hunt, comptes de la
      marque, vidéos, LinkedIn, communautés (5.19 à 5.24).

**Ensuite, chaque semaine**

- [ ] Revue du lundi (§8).
- [ ] 2 articles ; traduction de ceux qui marchent dans Search Console.
- [ ] Partenariats (5.25). Publicité payante seulement quand la valeur d'un visiteur est connue
      (5.27).

## 5. Fiches par canal

Chaque fiche : ce que c'est, comment le mettre en place, les pièges, comment le mesurer, et
quand le considérer comme fait.

### A. Mesure

#### 5.1 Mesure par canal et liens `utm_source`

- **Ce que c'est** : un comptage maison, sans outil tiers ni cookie publicitaire, de l'origine
  des visiteurs et de ce que chaque origine rapporte (comptes, `<objet>` créés, essais, achats,
  revenus).
- **Classement d'une arrivée** :
  - paramètre `utm_source` dans l'adresse : canal « campagne », source = sa valeur ;
  - sinon, d'après le site d'origine (en-tête `Referer`) : moteur de recherche, réseau social
    ou site référent (nom de domaine) ;
  - sans origine : accès direct ;
  - navigation interne, robots et préchargements : non comptés.
- **Mettre en place** (modèles de code : annexe A) :
  1. Dans le middleware (`proxy.ts` avec Next.js 16, `middleware.ts` avant), compter chaque
     arrivée sur une page (requête `GET`, `sec-fetch-dest: document`,
     `sec-fetch-mode: navigate`, hors préchargement et robots) dans une table de compteurs par
     jour, canal, source et pays. Ne garder ni adresse IP ni lien avec un compte. Compter après
     la réponse (`event.waitUntil`) pour ne pas ralentir la page.
  2. Pays : base « IP to Country Lite » de DB-IP (licence CC BY 4.0, à citer), embarquée dans
     le site : aucun appel extérieur.
  3. Poser un cookie propriétaire de première arrivée (canal et source), valable 30 jours, sauf
     si le navigateur envoie Do Not Track (`dnt: 1`) ou Global Privacy Control (`sec-gpc: 1`).
  4. Aux étapes clés (inscription, premier `<objet>` créé, essai, achat), lire ce cookie et
     incrémenter un compteur par source. **Ne jamais enregistrer la source sur le compte.**
  5. Paiement : garder la source avec l'identifiant de la session de paiement ; le webhook la
     compte (essai si le montant est nul, achat sinon) puis l'efface ; une purge quotidienne
     supprime ce qui reste au-delà de 2 jours.
  6. Tables fermées par RLS aux visiteurs et aux comptes ; écriture et lecture par des fonctions
     `security definer` réservées au rôle serveur.
  7. Page d'administration réservée aux adresses d'une variable `ADMIN_EMAILS` : tuiles
     (visites, nouveaux comptes, taux de conversion, part des inscriptions avec Google) et un
     tableau « Ce que rapporte chaque source » (visites, comptes, `<objet>` créés, essais,
     achats, revenus), période de 7, 30, 90 jours ou 12 mois.
  8. Purge quotidienne : compteurs gardés 25 mois.
  9. Déclarer le cookie dans la page Cookies et la politique de confidentialité, dans chaque
     langue (§9).
- **Pièges** :
  - un échec de comptage ne doit jamais bloquer l'inscription, la création ou le paiement :
    journaliser l'erreur et continuer ;
  - un visiteur sans cookie (refus, Do Not Track) est compté en « direct » pour les
    conversions ;
  - un paiement de plus de 2 jours n'est pas attribué ;
  - un outil d'analyse tiers (Google Analytics, PostHog…) impose des cookies tiers et un
    bandeau de consentement.
- **Mesurer** : c'est l'outil qui mesure tous les autres canaux.
- **Fini quand** : une visite de test avec `?utm_source=test` apparaît dans le tableau, puis son
  inscription et son premier `<objet>` dans la même ligne.

### B. Moteurs de recherche

#### 5.2 Google Search Console

- **Ce que c'est** : l'outil gratuit de Google pour déclarer son site, lui donner le plan du
  site, demander l'indexation et voir sur quelles recherches le site apparaît.
- **Mettre en place** :
  1. Ajouter une propriété de type **« Domaine »** (elle couvre `http`, `https` et les
     sous-domaines), la valider par l'enregistrement TXT `google-site-verification=…` dans la
     zone DNS du domaine.
  2. Menu **Sitemaps** : saisir `sitemap.xml`.
  3. Inspection d'URL : demander l'indexation de l'accueil et des pages clés.
  4. Quelques jours plus tard : vérifier dans **Pages** que ces pages sont indexées.
- **Pièges** : ne jamais supprimer l'enregistrement TXT, il garde la propriété validée.
- **Mesurer** : clics, impressions, taux de clic et position par recherche et par page ; pages
  indexées.
- **Fini quand** : plan du site « Opération effectuée » et accueil indexé.

#### 5.3 Bing Webmaster Tools

- **Ce que c'est** : l'équivalent de Search Console pour Bing.
- **Mettre en place** : importer le site depuis Google Search Console (la validation est
  reprise ; Bing reçoit un accès en lecture seule, révocable dans le compte Google), n'importer
  que le site concerné, puis envoyer le plan du site.
- **Mesurer** : rapports de Bing ; source `bing` dans la mesure par canal.

#### 5.4 Plan du site (`sitemap.xml`)

- **Ce que c'est** : la liste des adresses publiques à explorer, avec leurs versions dans les
  autres langues et leur date de mise à jour.
- **Mettre en place** : `src/app/sitemap.ts` (annexe A.5). Adresses absolues construites depuis
  `NEXT_PUBLIC_SITE_URL` ; seulement les pages indexables ; versions linguistiques dans
  `alternates.languages` ; articles tirés de leur catalogue pour n'en oublier aucun ; date de
  mise à jour de chaque article.
- **Pièges** : une page en `noindex` ne va pas dans le plan du site.
- **Fini quand** : un test de bout en bout vérifie que le plan liste les pages publiques.

#### 5.5 `robots.txt` et pages en `noindex`

- **Mettre en place** : `src/app/robots.ts` (annexe A.5) autorise tout sauf les routes
  techniques (`/api/`, retours de connexion) et donne l'adresse du plan du site. Les pages
  privées (création, compte, connexion, invitation, administration) portent
  `robots: { index: false }` dans leurs métadonnées.
- **Pièges** : ne pas bloquer une page privée dans `robots.txt` : le robot ne pourrait plus lire
  sa consigne `noindex`.

#### 5.6 `hreflang`, adresses canoniques et adresses traduites

- **Mettre en place** :
  - chaque page publique déclare son adresse canonique, ses versions dans les autres langues et
    une version `x-default` (la langue de repli) ;
  - une seule source pour ces versions : les métadonnées des pages et le plan du site (annexe
    A.6) ;
  - adresses traduites dans chaque langue (`/en/pricing`, `/fr/tarifs`) ;
  - langue toujours présente dans l'adresse (`localePrefix: "always"` avec next-intl).
- **Pièges** :
  - désactiver tout en-tête `Link` automatique (`alternateLinks: false` avec next-intl) : déduit
    de l'hôte de la requête, il contredit l'adresse canonique sur un domaine de prévisualisation ;
  - un contenu qui n'existe que dans une langue a une adresse canonique, sans `hreflang`.

#### 5.7 Données structurées et nom du site

- **Mettre en place** (annexe A.7) :
  - accueil : `Organization` (éditeur, logo), `WebSite`, `WebApplication` avec son offre
    gratuite (`Offer` à 0) ;
  - tarifs : les offres réelles, tirées du catalogue des prix du code (jamais recopiées à la
    main) ;
  - articles : `Article`, `FAQPage` et `BreadcrumbList` ;
  - échapper `<` dans le JSON-LD injecté dans la page.
- **Un seul nom de site par domaine** : Google n'en retient qu'un. Mettre le même nom dans toutes
  les langues (celui du marché prioritaire), les autres noms et le domaine en `alternateName`,
  et l'adresse à la racine du domaine (`https://<domaine>/`).
- **Écrire le domaine en toutes lettres** dans le pied de page de toutes les pages : sans lui,
  une recherche du domaine, ou d'une faute de frappe proche, ne trouve aucun mot sur le site.
- **Mesurer** : outil de test des résultats enrichis de Google ; rapports de Search Console.

#### 5.8 Aperçu de partage (Open Graph)

- **Mettre en place** : titre, description, type (`website` ou `article`), langue
  (`fr_FR`…), image 1 200 × 630 par langue générée à la compilation
  (`src/app/[locale]/opengraph-image.tsx` avec `ImageResponse`), carte large pour X
  (`summary_large_image`).
- **Pièges** : un bloc `openGraph` déclaré dans une page remplace celui de la mise en page ;
  y redéclarer l'image.
- **Fini quand** : un lien collé dans WhatsApp ou LinkedIn affiche l'image et le titre.

#### 5.9 Performance et accessibilité

- **Mettre en place** : mesurer avec Lighthouse sur mobile, **sur le domaine de production**
  (HTTP/2, compression), médiane de 3 passages ; viser au moins 90 en performance, 100 en
  accessibilité et SEO, un LCP sous 2,5 s.
- Un test de bout en bout d'audit à plusieurs largeurs (1 440, 1 024, 768, 375 px) évite les
  régressions : aucun défilement horizontal, champs d'au moins 16 px et zones tactiles d'au
  moins 44 px sur mobile, axe sans violation, aucune ressource refusée par la CSP.

### C. Contenus et outil gratuit

#### 5.10 Articles de conseils

- **Ce que c'est** : des pages qui répondent à des recherches précises et faciles (longue
  traîne), chacune utile et unique.
- **Contenu d'un article** : deux ou trois exemples complets et réalistes, la structure à
  suivre, les erreurs à éviter, une FAQ, un bouton vers le produit, des données structurées, des
  liens vers les articles voisins.
- **Mettre en place** :
  1. Étude de mots-clés : retenir les recherches de difficulté basse, puis moyenne.
  2. Catalogue typé des articles : adresse, titre de 60 caractères au plus, description de 160
     caractères au plus, titre de page, sections, FAQ, articles liés, date de mise à jour.
  3. Une page par article générée à la compilation, un sommaire de rubrique ; ajout automatique
     au plan du site et à `llms.txt` depuis le catalogue.
  4. Un test unitaire qui contrôle les longueurs et les liens internes.
  5. Vérifier les faits sur les sites officiels et le noter.
  6. Rythme : un premier lot de 20 environ, en commençant par la saison, puis 2 articles par
     semaine ; traduire ceux qui marchent dans Search Console.
  7. Une langue sans article n'a pas de rubrique (ni lien, ni page vide).
- **Pièges** :
  - Google pénalise les pages produites en masse sans valeur : qualité avant quantité ;
  - respecter les règles des organismes cités (si une plateforme interdit l'IA pour un
    document, l'article n'y pousse pas l'IA).
- **Mesurer** : pages indexées et positions dans Search Console ; arrivées par recherche dans la
  mesure par canal. Objectif réaliste à 12 semaines : le premier lot indexé et quelques
  recherches faciles en première page.

#### 5.11 Page vitrine (galerie, catalogue)

- **Ce que c'est** : une page qui vise une recherche à fort volume sur ce que le produit propose
  (modèles, exemples, catalogue), avec un lien direct vers la création.
- **Mettre en place** : miniatures générées depuis le vrai rendu du produit (script, pas de
  capture à la main), adresses traduites, présence dans le plan du site, section reprise sur
  l'accueil.

#### 5.12 Outil gratuit sans compte

- **Ce que c'est** : un outil qui règle un petit problème du public, sans inscription. Il attire
  des recherches, des liens et des partages, et se termine par un bouton vers le produit.
- **Mettre en place** :
  - sans IA si possible : il ne coûte rien à chaque usage ;
  - fichier lu en mémoire, jamais gardé, signature vérifiée, taille limitée ;
  - plafond d'usages par heure et par adresse IP hachée avec un sel secret (`IP_HASH_SALT`) ;
    si la base ne répond pas, l'outil reste utilisable ;
  - disponible dans toutes les langues, adresse traduite, dans le plan du site.
- **Mesurer** : requêtes dans Search Console ; arrivées par les liens qui pointent vers lui.

#### 5.13 Liens de contenu dans l'en-tête et le pied de page

- **Mettre en place** : relier la rubrique d'articles, la vitrine et l'outil gratuit depuis
  toutes les pages. Dans l'en-tête seulement si la place le permet, mesurée par une requête de
  conteneur (CSS, sans script) : rien ne déborde, quelle que soit la langue ou le compte.
  Toujours dans le pied de page.
- **Pièges** : un seuil d'écran fixe déborde dans les langues longues (allemand) et une fois
  connecté ; tester la barre connectée à 1 024 px.

#### 5.14 Assistants IA (`llms.txt`, FAQ, page « À propos »)

- **Ce que c'est** : les assistants (ChatGPT, Perplexity, Gemini) répondent de plus en plus à
  « quel site pour… ». Pour être cité :
  - un fichier `/llms.txt` (format https://llmstxt.org) qui présente honnêtement le site (ce
    qui est gratuit, ce qui est payant), ses pages principales et ses articles, généré depuis
    les catalogues (annexe A.5) ;
  - une FAQ en données structurées ;
  - une page « À propos » : qui, pourquoi, comment l'IA est encadrée ;
  - une présence dans les annuaires et les comparatifs (5.19).
- **Mesurer** : les visites venues d'un assistant apparaissent comme « site référent », sous le
  nom de domaine de l'assistant ; demander régulièrement aux assistants « quel site pour… ».

### D. Boucles dans le produit

#### 5.15 Mention de la marque sur ce qui est gratuit

- **Ce que c'est** : chaque `<objet>` gratuit porte une petite mention « Créé avec `<Nom du
  site>` » : chaque `<objet>` envoyé montre le site à d'autres. La mention disparaît sur ce qui
  est payant.
- **Mettre en place** : mention discrète en bas de chaque page du document, dans la langue du
  document ; mettre aussi le domaine, pour qu'on puisse retrouver le site sans chercher.
- **Mesurer** : pas de mesure directe ; elle se voit dans les accès directs et les recherches du
  nom de la marque dans Search Console.

#### 5.16 Parrainage et partage du lien

- **Ce que c'est** : un lien personnel ; le parrain et le filleul sont récompensés quand le
  filleul fait un premier vrai usage (pas à la simple inscription).
- **Mettre en place** (modèle SQL : annexe A.4) :
  1. Code personnel de 8 caractères créé à la première demande ; lien
     `https://<domaine>/<langue>/invitation/<code>?utm_source=parrainage`.
  2. Page d'invitation en `noindex` qui explique l'offre. Le cookie d'invitation n'est posé que
     si le visiteur accepte (c'est le service qu'il demande), pour 30 jours.
  3. À la première connexion : rattacher le filleul (jamais soi-même, une seule fois).
  4. Au premier `<objet>` créé : récompenser les deux, une seule fois, sous verrou.
  5. Garde-fous : compte neuf seulement, jamais soi-même, plafond mensuel de filleuls
     récompensés par parrain (au-delà, seul le filleul l'est), protection anti-robots à la
     connexion (Cloudflare Turnstile, gratuit).
  6. Carte de partage placée juste après le moment de satisfaction (sous l'`<objet>` créé) et
     dans le compte avec les résultats (amis inscrits, récompenses gagnées) : copie du lien,
     WhatsApp (`https://wa.me/?text=…`), e-mail (`mailto:`), partage natif du téléphone
     (`navigator.share`), LinkedIn si le public y est.
  7. Message de partage court, honnête, avec ce que reçoit l'ami.
- **Mesurer** : ligne `parrainage` de la mesure par canal ; résultats du parrain dans son compte.

#### 5.17 Offres d'appel

- **Ce que c'est** : une porte d'entrée gratuite claire, sans carte bancaire : premier `<objet>`
  gratuit, un premier service payant offert une fois par compte, essai gratuit de quelques jours
  d'une formule.
- **Mettre en place** : une date d'usage sur le profil (« offert utilisé le… ») posée de façon
  atomique, rendue si l'opération échoue ; un plafond d'usages gratuits par adresse IP hachée et
  par jour ; les plafonds par minute et l'anti-robots restent actifs.
- **Pièges** : écrire partout exactement ce qui est gratuit ; jamais « 100 % gratuit » si une
  partie est payante.
- **Mesurer** : colonnes « `<objet>` créés », « Essais » et « Achats » de la mesure par canal.

#### 5.18 Connexion avec Google

- **Ce que c'est** : un bouton « Continuer avec Google » qui retire une étape à l'inscription.
- **Mettre en place** :
  1. Projet Google Cloud ; écran de consentement **Externe** ; portées `openid`, `email` et
     `profile` seulement.
  2. Client OAuth « Application Web » : origines (`http://localhost:3000`, puis
     `https://<domaine>`) et adresses de retour du service d'authentification (Supabase local,
     puis celui de production).
  3. Branding : accueil, politique de confidentialité, conditions, domaine autorisé.
  4. Publier l'application en production. Sans logo ni portée sensible, Google ne demande pas
     d'examen.
  5. Bouton derrière une variable (`GOOGLE_AUTH_ENABLED`) pour pouvoir le couper.
- **Pièges** : derrière un proxy, construire les redirections de retour en chemin relatif, pas
  depuis `request.url` (qui peut valoir l'adresse interne du conteneur).
- **Mesurer** : part des inscriptions avec Google face aux inscriptions par e-mail.

### E. Présence à l'extérieur

Tout le matériel se prépare à l'avance (§7) ; les publications partent des comptes du
fondateur.

#### 5.19 Annuaires et avis

- **Mettre en place** : inscrire le site dans des annuaires de lancement, d'outils IA, de
  logiciels et de startups du pays visé (liste au §7.2), avec les textes préparés (§7.1) et un
  lien tagué par annuaire. Ouvrir un profil Trustpilot, puis demander un avis aux premiers
  utilisateurs réels et contents.
- **Pièges** : prix et conditions changent, les revérifier avant chaque inscription ; refuser
  les services « 100 annuaires en un clic » (fermes de liens) ; jamais de faux avis.
- **Mesurer** : une ligne par `utm_source` ; si l'annuaire refuse les paramètres, la visite
  apparaît sous son nom de domaine.

#### 5.20 Product Hunt

- **Ce que c'est** : un lancement d'un jour sur un site anglophone et tech. Attendre des retours,
  une fiche durable et un lien, plus qu'une vague d'utilisateurs.
- **Mettre en place** : check-list du §7.3.
- **Mesurer** : visites, comptes et achats de `utm_source=producthunt`, pas le classement.

#### 5.21 Comptes de la marque sur les réseaux

- **Mettre en place** : le même nom partout (TikTok, Instagram, YouTube, page LinkedIn, page
  Facebook), un lien de bio tagué par réseau, une adresse e-mail dédiée à la marque.
- **Mesurer** : sources `tiktok`, `instagram`, `youtube`, `linkedin-page`, `facebook-page`.

#### 5.22 Vidéos courtes et vidéo de démonstration

- **Mettre en place** :
  - vidéo de démonstration : un script Playwright qui enregistre le vrai parcours sur le site
    compilé en local, avec un profil fictif et l'IA simulée, en vertical (1080 × 1920, pour
    TikTok, Reels, Shorts) et en horizontal (accueil, Product Hunt) ; fichiers lourds gardés
    hors de Git (`.gitignore`) ;
  - une série de scripts courts (une trentaine) par thème et par saison : démonstration, erreurs
    fréquentes, avant / après, outil gratuit, transparence ; règles au §7.4.
- **Mesurer** : sources des liens de bio ; statistiques des plateformes.

#### 5.23 LinkedIn du fondateur

- **Mettre en place** : une douzaine de posts personnels qui racontent la construction du
  produit (§7.5), 2 par semaine.
- **Mesurer** : `utm_source=linkedin-perso` ; comparer lien dans le post et lien en premier
  commentaire.

#### 5.24 Communautés

- **Mettre en place** : règles et lieux au §7.6 ; 3 partages utiles par semaine.
- **Mesurer** : sources `reddit`, `facebook-groupes`, `discord`, `hackernews`…

#### 5.25 Partenariats

- **Mettre en place** : démarche au §7.7 ; 10 e-mails par semaine, relance à J+7.
- **Mesurer** : une source `partenaire-<nom>` par structure ; point mensuel envoyé à la
  structure si elle le souhaite (compteurs globaux seulement).

### F. E-mails

#### 5.26 E-mails

- **Mettre en place** :
  - vérifier le domaine d'envoi dès le départ (enregistrements DKIM et DMARC fournis par le
    service d'envoi, par exemple Resend en région Union européenne) : sans cela, les codes de
    connexion finissent en indésirables et l'inscription échoue ;
  - clé d'envoi limitée au domaine, adresse `no-reply@<domaine>` ;
  - plafond d'e-mails de connexion par heure (`AUTH_EMAILS_PER_HOUR`) ;
  - le parrainage se partage aussi par e-mail (`mailto:`) ; la prospection des partenaires part
    de la boîte du fondateur, à la main.
- **Pièges** : une offre gratuite (100 e-mails par jour chez Resend fin 2026, partagés entre
  tous les domaines du compte) bloque les connexions un jour d'affluence : passer à l'offre
  payante avant un lancement.
- **Lettre d'information** : seulement avec un consentement explicite et un lien de
  désinscription dans chaque envoi.

### G. Payant et revenus

#### 5.27 Publicité payante

- **Mettre en place** : seulement quand la mesure dit ce que rapporte un visiteur. Premier test
  sur des recherches peu chères (comparer le coût par clic dans l'étude de mots-clés) qui mènent
  à des pages d'exemples, ou la vidéo de démonstration sur un réseau ; un `utm_source` par
  campagne ; un budget plafonné et une date de bilan.
- **Mesurer** : coût par compte et par achat, comparé au revenu par source.

#### 5.28 Publicités sur le site (revenu, pas acquisition)

- **Ce que c'est** : elles rapportent de l'argent par visiteur, elles n'en amènent pas. À
  décider avec l'acquisition, parce qu'elles touchent le même trafic et que leur retrait peut se
  vendre.
- **Mettre en place** :
  1. **Un seul compte AdSense par personne**, qui accepte les sites (un compte créé pour YouTube
     n'a pas de rubrique « Sites ») ; Google Ad Manager n'a pas d'inscription en libre-service.
  2. Ajouter le site, servir `/ads.txt` (`google.com, pub-…, DIRECT, f08c47fec0942fa0`) dès
     l'identifiant d'éditeur connu, valider par « Extrait ads.txt », demander l'examen.
  3. Blocs manuels (bannière, annonce intégrée au contenu) ; **annonces automatiques
     désactivées**, sinon elles vont sur la création et le paiement.
  4. Message de consentement de Google (« Confidentialité et messages », certifié) : « Refuser »
     au même niveau qu'« Accepter », toutes les langues du site, lien vers la page Cookies ;
     chargé avant le script publicitaire.
  5. Mode piloté par une variable (`off`, `simulation` pour les tests sans script externe,
     `adsense`) ; audience décidée par le serveur (rien pour les abonnés) ; hauteur réservée
     pour éviter les décalages ; CSP ouverte seulement dans les modes publicitaires.

## 6. Convention des liens `utm_source`

- Seul `utm_source` est lu : inutile d'ajouter `utm_medium` ou `utm_campaign`.
- Valeurs en minuscules, avec des tirets simples entre les mots.
- Un même lien pour une même plateforme, partout, pour que les chiffres restent comparables. Seule
  la page peut changer selon le sujet du message.
- Si une plateforme refuse les paramètres, mettre l'adresse sans paramètre : la visite est
  comptée sous le nom de domaine d'origine.

| Où                                   | Valeur                     |
| ------------------------------------ | -------------------------- |
| Product Hunt                         | `producthunt`              |
| Chaque annuaire                      | son nom (`saashub`, `uneed`, `betalist`…) |
| Trustpilot                           | `trustpilot`               |
| Bio TikTok, Instagram, YouTube       | `tiktok`, `instagram`, `youtube` |
| Posts LinkedIn personnels            | `linkedin-perso`           |
| Page LinkedIn de la marque           | `linkedin-page`            |
| Page Facebook de la marque           | `facebook-page`            |
| Groupes Facebook                     | `facebook-groupes`         |
| Reddit, Discord, Hacker News         | `reddit`, `discord`, `hackernews` |
| Messages WhatsApp du fondateur       | `whatsapp`                 |
| Lien de parrainage (dans le code)    | `parrainage`               |
| Partenaire                           | `partenaire-<nom-court>`   |
| Campagne payante                     | `<reseau>-<campagne>`      |

## 7. Kit de lancement à préparer

À créer dans `docs/launch-kit/` du projet, un fichier par sujet, avec un `README.md` qui donne
l'ordre et les décisions qui appartiennent au fondateur.

### 7.1 Textes de présentation (gabarit)

1. **Les faits à ne jamais déformer** : ce qui est gratuit, ce qui demande un compte, ce que fait
   le produit, les langues, ce qui est payant, la confidentialité des données.
2. **Ce qu'il ne faut jamais écrire** : « garanti », « 100 % gratuit » (si une partie est
   payante), « sans inscription » (si un compte est demandé), « le meilleur », un nombre
   d'utilisateurs ou un taux de réussite non publié, un faux avis.
3. **Prix** pour les formulaires (modèle : freemium, abonnement…).
4. **Liens** avec leur `utm_source` (§6).
5. **Dans chaque langue de publication** (au moins la langue principale et l'anglais) :
   - nom et adresse ;
   - 3 slogans de 60 caractères au plus ;
   - description courte (160 caractères au plus), moyenne (environ 80 mots), longue (environ
     250 mots) ;
   - liste des fonctionnalités ;
   - catégories et mots-clés.
6. Une date de mise à jour : les prix et fonctions changent, relire avant de publier.

### 7.2 Annuaires

**Avant de commencer** : adresse e-mail dédiée à la marque ; logo carré d'au moins 512 × 512 px
sur fond uni ; 3 à 5 captures réelles ; la vidéo de démonstration (lien YouTube) ; les textes du
§7.1 ; un tableau de suivi (date d'envoi, état, lien de la fiche). Le fondateur crée chaque
compte et accepte lui-même les conditions.

Liste vérifiée le 25/11/2026 (prix et conditions à revérifier) :

| Annuaire               | Type                         | Inscription                                                       | Prix au 25/11/2026                                   | Langue |
| ---------------------- | ---------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------- | ------ |
| Product Hunt           | Lancement                    | https://www.producthunt.com/posts/new                             | Gratuit                                              | EN     |
| AlternativeTo          | Alternatives                 | https://alternativeto.net/manage/new/                             | Gratuit (refuse les paramètres d'adresse)            | EN     |
| SaaSHub                | Logiciels                    | https://www.saashub.com/services/submit                           | Gratuit                                              | EN     |
| Uneed                  | Lancement                    | https://www.uneed.best/submit-a-tool                              | Gratuit (file d'attente) ; options payantes          | EN     |
| Microlaunch            | Lancement                    | https://microlaunch.net                                           | Gratuit (file d'attente) ; options payantes          | EN     |
| Fazier                 | Lancement                    | https://fazier.com/submit                                         | Gratuit ; options payantes ; lien retour possible    | EN     |
| Launching Next         | Startups                     | https://www.launchingnext.com/submit/                             | Gratuit ; option payante plus rapide                 | EN     |
| Tiny Startups          | Lancement                    | https://www.tinystartups.com                                      | Gratuit ; options payantes                           | EN     |
| Peerlist Launchpad     | Lancement hebdomadaire       | https://peerlist.io/launchpad                                     | Non affiché (à vérifier)                             | EN     |
| Future Tools           | Outils IA                    | https://www.futuretools.io/submit-a-tool                          | Gratuit (sélection non garantie)                     | EN     |
| Crunchbase             | Fiche d'entreprise           | https://www.crunchbase.com/add-new                                | Gratuit (compte requis)                              | EN     |
| Trustpilot             | Avis clients                 | https://business.trustpilot.com                                   | Compte entreprise gratuit                            | Toutes |
| AIxploria              | Outils IA (francophone)      | https://www.aixploria.com/en/submit-ai-tool-or-feature-company/   | Non affiché (à vérifier)                             | FR, EN |
| Les Pépites Tech       | Startups françaises          | https://lespepitestech.com/offres-startups                        | Gratuit (attente de 2 à 3 semaines) ; coupe-file payant | FR  |
| MyFrenchStartup        | Startups françaises          | https://www.myfrenchstartup.com/ajouter-ma-startup                | Gratuit                                              | FR     |
| BDM/tools              | Outils du numérique (FR)     | https://www.blogdumoderateur.com/service/ajouter-outil/           | Non affiché (formulaire de contact)                  | FR     |
| BetaList               | Startups                     | https://betalist.com/submit                                       | **Payant**                                           | EN     |
| There's An AI For That | Outils IA                    | https://theresanaiforthat.com/launch/                             | **Payant** (frais unique)                            | EN     |
| Toolify                | Outils IA                    | https://www.toolify.ai/submit                                     | **Payant**                                           | EN     |

Écartés le 25/11/2026 : Futurepedia (plus de formulaire public), TopAI.tools et Dang.ai
(paiement d'abord), OpenTools (devenu payant), SaaSworthy (page d'inscription introuvable), les
services « 100 annuaires en un clic » et les petits annuaires sans trafic (risque pour la
réputation du domaine).

**Ordre conseillé** : d'abord les sites à file d'attente, puis les plus simples ; une deuxième
vague la semaine suivante ; les payants seulement sur décision du fondateur, un seul à la fois,
jugé sur 4 semaines. Les annuaires francophones ne valent que pour un marché francophone.

### 7.3 Product Hunt (check-list)

- **Date** : un mardi, un mercredi ou un jeudi, hors fêtes de fin d'année. La journée commence à
  00 h 01, heure du Pacifique (9 h 01 à Paris en hiver), et dure 24 h. On peut publier soi-même,
  sans « hunter ».
- **Fiche** : nom, slogan, description, premier commentaire du fondateur (pourquoi, pour qui, ce
  qui est gratuit, ce qu'on cherche comme retours), 5 visuels de 1270 × 760 px tirés de captures
  réelles avec un profil fictif (un titre de 8 mots au plus par image), vidéo en premier si elle
  existe.
- **J-7** : profil personnel complet ; quelques commentaires sincères sur d'autres produits les
  semaines d'avant ; parcours testé en anglais sur téléphone et ordinateur ; visite de test avec
  `?utm_source=producthunt` visible dans la mesure ; réponses prêtes aux questions probables
  (gratuit ou payant, IA, données) ; liste des personnes à prévenir personnellement ; lancement
  programmé.
- **J-1** : aperçu vérifié ; prévenir sa liste en demandant un avis, pas un vote ; post LinkedIn
  du jour prêt ; journée libérée.
- **Jour J** : publier le premier commentaire dès l'ouverture ; partager une personne à la fois,
  sans envoi en masse ; répondre à chaque commentaire ; noter bugs et idées ; message de
  remerciement le soir.
- **J+1** : dernières réponses ; relever les chiffres de `producthunt` ; trier bugs et idées. Un
  badge Product Hunt sur le site charge une image externe : à vérifier avec la CSP.
- **Règles** : ne jamais demander ni acheter de votes, aucune contrepartie contre un vote, aucun
  faux compte ni groupe d'échange de votes (le produit peut être déclassé ou retiré).

### 7.4 Vidéos courtes (règles)

- Vertical 1080 × 1920, sous-titres incrustés (beaucoup regardent sans le son).
- La voix ou le visage du fondateur : un plan face caméra au début suffit.
- Écrans réels avec un profil fictif ; les exemples ne sont jamais présentés comme l'histoire
  d'une vraie personne.
- Pas de fausse vitesse : montrer le vrai temps ; si une étape est coupée, l'écrire à l'écran.
- Jamais « garanti » ni chiffre impossible à prouver ; dire quand un outil est payant.
- Public mineur : s'adresser aussi aux parents.
- Lien dans la bio (les légendes n'ont pas de lien cliquable), avec son `utm_source`.
- Musique de la bibliothèque de la plateforme seulement ; 3 à 5 hashtags.

### 7.5 LinkedIn du fondateur

- Lien avec `utm_source=linkedin-perso`, dans le post ou en premier commentaire (essayer les
  deux, comparer).
- Une capture réelle ou une photo du fondateur au travail plutôt qu'une image générique.
- Répondre à chaque commentaire dans la journée. Passages entre [crochets] à remplir avec du vrai.
- Thèmes qui marchent pour une douzaine de posts : pourquoi j'ai créé ce produit ; le choix de
  conception principal ; ce que l'IA fait et ne fait pas ; le jour du lancement (Product Hunt) ;
  ce qui est gratuit et ce qui ne l'est pas ; ce qui distingue le produit ; l'outil gratuit ; un
  contenu de saison ; mesurer sans pister ; ce que j'apprends en construisant ; premier bilan et
  appel aux partenaires.

### 7.6 Communautés (règles et lieux)

Règles :

1. Lire le règlement avant de publier ; en cas de doute, demander au modérateur.
2. Aider d'abord ; le lien seulement s'il répond vraiment à la question, ou si on le demande.
3. Dire qu'on est le créateur dès la première phrase qui cite le site.
4. Un message adapté par groupe, jamais le même texte collé partout le même jour.
5. Ne dire que ce qui est vrai ; rester pour la discussion ; remercier les critiques.
6. Jamais de message privé non sollicité, de faux compte ni de faux avis.
7. Ne jamais demander à quelqu'un de publier des données personnelles dans un groupe.
8. Utiliser le lien de la plateforme (§6).

Lieux à chercher pour chaque projet :

- groupes Facebook du public visé (par ville, par situation), actifs, qui acceptent les liens ;
- Reddit : les communautés du public et du pays ; pour les créateurs, r/SideProject (anglais)
  et, en français, r/EntreprendreenFrance ; beaucoup de communautés interdisent l'autopromotion ;
- Discord : salons « ressources » ou « autopromotion » seulement ;
- Hacker News, rubrique « Show HN » : réservée à ce qu'on peut essayer facilement, idéalement
  sans inscription ; y présenter l'outil gratuit, pas la page commerciale, et ne demander aucun
  vote ;
- Indie Hackers : raconter la construction plutôt que faire de la publicité.

### 7.7 Partenariats (démarche)

1. Lister les structures qui accompagnent le public visé (organismes publics, écoles, centres de
   formation, associations), qui contacter et où trouver le contact. Commencer par sa région.
2. Proposition simple, gratuite et sans engagement : un lien dédié
   (`utm_source=partenaire-<nom>`), un point mensuel avec des compteurs globaux (aucune donnée
   individuelle), ce que leur public a gratuitement, ce qui est payant.
3. E-mail de premier contact court, depuis la boîte du fondateur ; relance à J+7.
4. Tableau de suivi : structure, contact, date d'envoi, date de relance, réponse, lien dédié.
5. Quand une structure dit oui : son lien, un texte de présentation à transmettre, les liens
   utiles avec le même `utm_source`, un rappel du point mensuel.
6. Pièges : les organismes publics doivent rester neutres (proposer un outil gratuit parmi
   d'autres, sans demander de « recommandation ») ; public mineur : mettre en avant ce qui se lit
   sans compte ; ne promettre aucun résultat ; codes de réduction seulement sur décision.

### 7.8 Calendrier de 12 semaines (gabarit)

| Semaines | Claude                                                                 | Fondateur                                   |
| -------- | ---------------------------------------------------------------------- | ------------------------------------------- |
| 1        | Mesure par canal, partage, premiers articles de saison, vidéo de démonstration | Comptes de la marque                 |
| 2 et 3   | Outil gratuit, reste du premier lot d'articles, parrainage, kit de lancement | Annuaires, premières vidéos           |
| 4        | `llms.txt`, page « À propos », FAQ                                     | Product Hunt, communautés                   |
| 5 à 12   | 2 articles par semaine, traductions de ce qui marche, revue du lundi, proposition chiffrée de publicité vers la semaine 8 | Vidéos, LinkedIn, partenariats |

Chaque semaine, côté fondateur : 3 vidéos (2 h), 2 posts LinkedIn (1 h), 3 partages utiles dans
des communautés (1 h), 10 e-mails de partenariat (1 h), la revue du lundi (10 min).

## 8. Revue du lundi

- Visites par canal et par source.
- Conversion à chaque étape : visite vers `<objet>` créé, `<objet>` créé vers compte, compte vers
  premier achat.
- Pages indexées et positions dans Search Console ; requêtes qui montent.
- Décision de la semaine : ce qu'on garde, ce qu'on arrête, ce qu'on traduit.
- Objectifs à 12 semaines, à fixer au départ : le premier lot d'articles indexé, quelques
  recherches faciles en première page, un canal identifié qui amène des achats.

## 9. Cadre légal et honnêteté

- **Mesure d'audience sans consentement (France, CNIL)** : possible seulement si le traceur sert
  uniquement à des statistiques anonymes, sans recoupement avec d'autres données (donc jamais la
  source sur le compte), avec une durée de vie du cookie de 13 mois au plus et des données
  gardées 25 mois au plus. Le déclarer dans la page Cookies et la politique de confidentialité.
  Respecter Do Not Track et Global Privacy Control.
- **Cookie de parrainage** : posé seulement quand le visiteur accepte l'invitation.
- **Publicités** : consentement certifié, refus aussi simple que l'acceptation.
- **Public mineur** : faire vérifier les conditions d'âge de création de compte par un juriste ;
  en attendant, mettre en avant ce qui se lit sans compte et s'adresser aussi aux parents.
- **Honnêteté** : rien d'inventé, aucune promesse de résultat, toujours dire qu'on est le
  créateur, aucun faux avis, aucune contrepartie contre un vote ou un avis.

## 10. Variables d'environnement et comptes

Noms seulement ; les valeurs vont dans `.env.local` (local, jamais versionné) et dans le fichier
d'environnement du serveur.

| Variable                                                   | Canal      | Rôle                                                  |
| ---------------------------------------------------------- | ---------- | ----------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                     | 5.4 à 5.8, 5.14, 5.16 | Adresses absolues : plan du site, canoniques, `llms.txt`, liens d'invitation |
| `ADMIN_EMAILS`                                             | 5.1        | Accès à l'administration et à la mesure par canal     |
| `IP_HASH_SALT`                                             | 5.12, 5.17 | Hachage des adresses IP pour les plafonds             |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`               | 5.16       | Anti-robots à la connexion                            |
| `GOOGLE_AUTH_ENABLED`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | 5.18 | Connexion avec Google                              |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SENDER_EMAIL`, `SMTP_SENDER_NAME`, `AUTH_EMAILS_PER_HOUR` | 5.26 | E-mails |
| `ADS_MODE`, `ADS_PUBLISHER_ID`, `ADS_SLOT_BANNER`, `ADS_SLOT_NATIVE`, `ADS_REMOVAL_ENABLED` | 5.28 | Publicités et leur retrait |

Aucune variable pour Search Console et Bing (validation par le DNS), ni pour un outil d'analyse.

Comptes externes : Google Search Console, Bing Webmaster Tools, Google Cloud (OAuth), service
d'envoi d'e-mails, Cloudflare (Turnstile), outil d'étude de mots-clés, annuaires, Product Hunt,
réseaux sociaux, Trustpilot, AdSense. Le fondateur les crée et accepte lui-même leurs
conditions.

## Annexe A. Modèles de code (Next.js App Router et Supabase)

Modèles tirés d'un projet en production, à adapter : noms des tables, fuseau, étapes de
conversion, langues.

### A.1 Classement d'une arrivée (`src/features/admin/visits.ts`)

```ts
export type VisitChannel =
  | "direct"
  | "search"
  | "social"
  | "referral"
  | "campaign";
export type Visit = { channel: VisitChannel; source: string };

const SEARCH_ENGINES: [string, RegExp][] = [
  ["google", /(^|\.)google\.[a-z.]+$/],
  ["bing", /(^|\.)bing\.com$/],
  ["duckduckgo", /(^|\.)duckduckgo\.com$/],
  ["qwant", /(^|\.)qwant\.com$/],
  ["ecosia", /(^|\.)ecosia\.org$/],
  ["yahoo", /(^|\.)yahoo\.[a-z.]+$/],
  ["brave", /(^|\.)search\.brave\.com$/],
  ["yandex", /(^|\.)yandex\.[a-z.]+$/],
  ["startpage", /(^|\.)startpage\.com$/],
];

const SOCIAL_NETWORKS: [string, RegExp][] = [
  ["facebook", /(^|\.)(facebook\.com|fb\.com|fb\.me)$/],
  ["instagram", /(^|\.)instagram\.com$/],
  ["linkedin", /(^|\.)(linkedin\.com|lnkd\.in)$/],
  ["x", /(^|\.)(x\.com|twitter\.com|t\.co)$/],
  ["tiktok", /(^|\.)tiktok\.com$/],
  ["youtube", /(^|\.)(youtube\.com|youtu\.be)$/],
  ["pinterest", /(^|\.)pinterest\.[a-z.]+$/],
  ["reddit", /(^|\.)reddit\.com$/],
  ["whatsapp", /(^|\.)whatsapp\.(com|net)$/],
  ["telegram", /(^|\.)(t\.me|telegram\.org)$/],
  ["snapchat", /(^|\.)snapchat\.com$/],
  ["threads", /(^|\.)threads\.(net|com)$/],
];

const BOT =
  /bot|crawl|spider|slurp|preview|fetch|monitor|lighthouse|headless|curl|wget|python|axios|scrapy|uptime/i;

const clean = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

export const isBot = (userAgent: string | null) =>
  !userAgent || BOT.test(userAgent);

/** Arrivée depuis `referer` pour l'adresse `url` ; `null` pour une navigation interne. */
export function classifyVisit(
  url: URL,
  referer: string | null,
  siteHostnames: string[],
): Visit | null {
  let origin: string | null = null;
  try {
    origin = referer ? new URL(referer).hostname.toLowerCase() : null;
  } catch {
    origin = null;
  }
  if (origin && siteHostnames.includes(origin)) return null;

  const campaign = url.searchParams.get("utm_source");
  if (campaign && clean(campaign)) {
    return { channel: "campaign", source: clean(campaign) };
  }
  if (!origin) return { channel: "direct", source: "direct" };

  const host = origin.replace(/^www\./, "");
  for (const [name, pattern] of SEARCH_ENGINES) {
    if (pattern.test(host)) return { channel: "search", source: name };
  }
  for (const [name, pattern] of SOCIAL_NETWORKS) {
    if (pattern.test(host)) return { channel: "social", source: name };
  }
  return { channel: "referral", source: clean(host) || "inconnu" };
}
```

### A.2 Comptage dans le proxy et cookie de première arrivée (`src/proxy.ts`)

```ts
// Une arrivée = une page ouverte depuis l'extérieur, hors robots et préchargements.
function arrivalOf(request: NextRequest): Visit | null {
  const h = request.headers;
  if (
    request.method !== "GET" ||
    h.get("sec-fetch-dest") !== "document" ||
    h.get("sec-fetch-mode") !== "navigate" ||
    h.has("next-router-prefetch") ||
    h.get("sec-purpose")?.includes("prefetch") ||
    isBot(h.get("user-agent"))
  ) {
    return null;
  }
  return classifyVisit(request.nextUrl, h.get("referer"), [
    new URL(env.NEXT_PUBLIC_SITE_URL).hostname,
    request.nextUrl.hostname,
  ]);
}

// Dans la fonction du proxy, après la réponse de next-intl :
const arrival = arrivalOf(request);
if (arrival) {
  // Compté après la réponse, sans la retarder ; pays par la base DB-IP embarquée.
  event.waitUntil(recordVisit(request, arrival).catch(() => undefined));
  const optedOut =
    request.headers.get("dnt") === "1" || request.headers.get("sec-gpc") === "1";
  if (!optedOut && !request.cookies.has(ARRIVAL_COOKIE)) {
    response.cookies.set(ARRIVAL_COOKIE, `${arrival.channel}~${arrival.source}`, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
  }
}
```

À la lecture du cookie, vérifier le canal dans la liste et la source avec
`/^[a-z0-9._-]{1,60}$/` ; sans cookie valide : `{ channel: "direct", source: "inconnu" }`.

### A.3 Compteurs en base (migration SQL)

```sql
-- Visites : compteurs anonymes par jour, canal, source et pays. Gardés 25 mois.
create table public.site_visits (
  day date not null,
  channel text not null check (channel in ('direct', 'search', 'social', 'referral', 'campaign')),
  source text not null check (char_length(source) between 1 and 60),
  country text not null check (country ~ '^[A-Z]{2}$'),
  visits int not null default 0 check (visits >= 0),
  primary key (day, channel, source, country)
);

-- Étapes de conversion par source, sans aucun lien avec un compte. Gardés 25 mois.
create table public.acquisition_counts (
  day date not null,
  channel text not null check (channel in ('direct', 'search', 'social', 'referral', 'campaign')),
  source text not null check (source ~ '^[a-z0-9._-]{1,60}$'),
  event text not null check (event in ('signup', 'object', 'trial', 'purchase')),
  count int not null default 0 check (count >= 0),
  amount_cents bigint not null default 0 check (amount_cents >= 0),
  primary key (day, channel, source, event)
);

-- Provenance d'un paiement en cours : effacée dès qu'il est compté, ou après 2 jours.
create table public.acquisition_checkouts (
  checkout_session_id text primary key check (char_length(checkout_session_id) <= 255),
  channel text not null check (channel in ('direct', 'search', 'social', 'referral', 'campaign')),
  source text not null check (source ~ '^[a-z0-9._-]{1,60}$'),
  created_at timestamptz not null default now()
);

alter table public.site_visits enable row level security;
alter table public.acquisition_counts enable row level security;
alter table public.acquisition_checkouts enable row level security;
revoke all on table public.site_visits, public.acquisition_counts, public.acquisition_checkouts
  from anon, authenticated;

create function public.record_visit(p_channel text, p_source text, p_country text)
returns void language sql security definer set search_path = '' as $$
  insert into public.site_visits as v (day, channel, source, country, visits)
  values ((now() at time zone '<fuseau>')::date, p_channel, p_source, p_country, 1)
  on conflict (day, channel, source, country) do update set visits = v.visits + 1;
$$;

create function public.record_acquisition(
  p_channel text, p_source text, p_event text, p_amount_cents bigint default 0
)
returns void language sql security definer set search_path = '' as $$
  insert into public.acquisition_counts as a (day, channel, source, event, count, amount_cents)
  values ((now() at time zone '<fuseau>')::date, p_channel, p_source, p_event, 1,
          greatest(coalesce(p_amount_cents, 0), 0))
  on conflict (day, channel, source, event) do update
  set count = a.count + 1, amount_cents = a.amount_cents + excluded.amount_cents;
$$;

-- Appelée par le webhook de paiement : comptée une fois (essai si gratuit), puis effacée.
create function public.record_acquisition_checkout(p_session_id text, p_amount_cents bigint)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_channel text;
  v_source text;
begin
  delete from public.acquisition_checkouts c
  where c.checkout_session_id = p_session_id
  returning c.channel, c.source into v_channel, v_source;
  if found then
    perform public.record_acquisition(
      v_channel, v_source,
      case when coalesce(p_amount_cents, 0) > 0 then 'purchase' else 'trial' end,
      p_amount_cents
    );
  end if;
end;
$$;

revoke execute on function
  public.record_visit(text, text, text),
  public.record_acquisition(text, text, text, bigint),
  public.record_acquisition_checkout(text, bigint)
from public, anon, authenticated;
grant execute on function
  public.record_visit(text, text, text),
  public.record_acquisition(text, text, text, bigint),
  public.record_acquisition_checkout(text, bigint)
to service_role;

-- Purge quotidienne (pg_cron ou tâche planifiée) :
--   delete from public.site_visits where day < current_date - interval '25 months';
--   delete from public.acquisition_counts where day < current_date - interval '25 months';
--   delete from public.acquisition_checkouts where created_at < now() - interval '2 days';
```

Lecture pour l'administration : une fonction `admin_acquisition(p_days int)` réservée au
`service_role`, qui additionne les visites et les étapes par canal et source sur la période et
les joint (`full join`), triées par revenu, puis comptes, puis visites.

Côté serveur : une première connexion appelle `record_acquisition(…, 'signup')`, le premier
`<objet>` créé `'object'`, la création d'une session de paiement insère dans
`acquisition_checkouts`. Chaque appel journalise son erreur sans bloquer l'utilisateur.

### A.4 Parrainage (migration SQL)

```sql
alter table public.profiles
  add column referral_code text unique check (referral_code ~ '^[a-z0-9]{8}$');

create table public.referrals (
  referee_id uuid primary key references public.profiles (id) on delete cascade,
  referrer_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  rewarded_at timestamptz,
  referrer_rewarded boolean not null default false,
  check (referee_id <> referrer_id)
);
create index referrals_referrer_idx on public.referrals (referrer_id, rewarded_at);

-- Le parrain voit ses filleuls (sans leur identité) ; tout le reste passe par le serveur.
alter table public.referrals enable row level security;
revoke all on table public.referrals from anon, authenticated;
grant select on table public.referrals to authenticated;
create policy referrals_select_referrer on public.referrals
  for select to authenticated using ((select auth.uid()) = referrer_id);

-- Compte neuf arrivé par une invitation : lien noté une fois, jamais avec soi-même.
create function public.attach_referral(p_referee_id uuid, p_code text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_referrer uuid;
begin
  select p.id into v_referrer from public.profiles p where p.referral_code = lower(p_code);
  if v_referrer is null or v_referrer = p_referee_id then
    return false;
  end if;
  insert into public.referrals (referee_id, referrer_id)
  values (p_referee_id, v_referrer)
  on conflict (referee_id) do nothing;
  return found;
end;
$$;

-- Premier <objet> du filleul : récompense pour chacun, une seule fois. Au-delà de
-- p_monthly_cap filleuls récompensés en 30 jours, seul le filleul l'est.
create function public.reward_referral(p_referee_id uuid, p_monthly_cap int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_referrer uuid;
  v_referrer_rewarded boolean;
begin
  select r.referrer_id into v_referrer from public.referrals r
  where r.referee_id = p_referee_id and r.rewarded_at is null
  for update;
  if v_referrer is null then
    return false;
  end if;
  -- Sérialise les récompenses d'un même parrain pour respecter le plafond.
  perform 1 from public.profiles p where p.id = v_referrer for update;
  v_referrer_rewarded := (
    select count(*) from public.referrals r
    where r.referrer_id = v_referrer and r.referrer_rewarded
      and r.rewarded_at >= now() - interval '30 days'
  ) < p_monthly_cap;

  -- <accorder la récompense au filleul> (crédits, mois offert…)
  if v_referrer_rewarded then
    -- <accorder la récompense au parrain>
    null;
  end if;

  update public.referrals r
  set rewarded_at = now(), referrer_rewarded = v_referrer_rewarded
  where r.referee_id = p_referee_id;
  return true;
end;
$$;
-- Plus : ensure_referral_code(p_user_id) qui tire un code de 8 caractères
-- (substr(md5(gen_random_uuid()::text), 1, 8)) et recommence en cas de doublon.
-- Toutes ces fonctions : execute retiré à public, anon, authenticated ; donné à service_role.
```

### A.5 Plan du site, `robots.txt` et `llms.txt`

```ts
// src/app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/auth/"] }],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
```

```ts
// src/app/sitemap.ts : pages publiques dans chaque langue, reliées entre elles, puis articles.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = PUBLIC_PAGES.flatMap(({ pathname, priority }) => {
    const languages = Object.fromEntries(
      Object.entries(pageLanguages(pathname)).map(([lang, path]) => [lang, absolute(path)]),
    );
    return routing.locales.map((locale) => ({
      url: absolute(getPathname({ locale, href: pathname })),
      priority,
      alternates: { languages },
    }));
  });
  const articles = ARTICLE_LOCALES.flatMap((locale) =>
    articlesFor(locale).map((article) => ({
      url: absolute(articlePath(locale, article.slug)),
      lastModified: article.updated,
      priority: 0.6,
    })),
  );
  return [...staticPages, ...articles];
}
```

```ts
// src/app/llms.txt/route.ts : présentation pour les assistants IA (https://llmstxt.org).
export async function GET() {
  const lines = [
    "# <Nom du site>",
    "",
    "> <description du site en une phrase>",
    "",
    "<Ce qui est gratuit, ce qui est payant, ce que fait le produit, langues.>",
    "",
    "## Pages principales",
    "",
    `- [Créer](${url("/<langue>/creer")}) : <en une ligne>`,
    `- [Outil gratuit](${url("/<langue>/outil")}) : sans inscription`,
    `- [Tarifs](${url("/<langue>/tarifs")}) : <en une ligne>`,
    "",
    "## Articles",
    "",
    ...articles.map((a) => `- [${a.title}](${url(a.path)}) : ${a.description}`),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
```

### A.6 Canonique et `hreflang` (`src/i18n/metadata.ts`)

```ts
/** Adresse d'une page dans chaque langue, et la version par défaut (`x-default`). */
export function pageLanguages(pathname: StaticPathname) {
  return {
    ...Object.fromEntries(
      routing.locales.map((l) => [l, getPathname({ locale: l, href: pathname })]),
    ),
    "x-default": getPathname({ locale: routing.defaultLocale, href: pathname }),
  };
}

// Dans generateMetadata de chaque page publique :
// alternates: { canonical: getPathname({ locale, href: pathname }),
//               languages: pageLanguages(pathname) },
// et, dans la configuration next-intl : alternateLinks: false, localePrefix: "always".
```

### A.7 Données structurées de l'accueil

```ts
const site = process.env.NEXT_PUBLIC_SITE_URL;
const names = {
  name: "<Nom du site>", // le même dans toutes les langues
  alternateName: ["<nom dans les autres langues>", new URL(site).host],
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site}/#editeur`,
      ...names,
      url: site,
      logo: `${site}/<logo>.png`,
    },
    {
      "@type": "WebSite",
      ...names,
      url: `${site}/`, // racine du domaine
      inLanguage: routing.locales,
      publisher: { "@id": `${site}/#editeur` },
    },
    {
      "@type": "WebApplication",
      name: "<Nom du site>",
      url: `${site}/<langue>`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher: { "@id": `${site}/#editeur` },
    },
  ],
};
// Injecté avec <script type="application/ld+json">, en échappant « < » (<).
```
