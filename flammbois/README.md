# Flammbois — bois de chauffage en France et en Allemagne

> *La chaleur du bois, livrée · Holzwärme, geliefert.*

Flammbois est une plateforme de **précommande** de bois de chauffage, bois séché, granulés, briquettes, bois d'allumage et accessoires. Elle reprend le même système que Foyerwood, avec sa propre marque (vert forêt et crème), son propre domaine et **sa propre base de données**.

| Pays | URL | Langue | Devise | Unités de vente |
|---|---|---|---|---|
| 🇫🇷 France | `/fr` | Français | EUR | stère, mètre cube apparent, palette, big bag, filet, sac, carton |
| 🇩🇪 Allemagne | `/de` | Allemand | EUR | Ster, Raummeter, Palette, Big Bag, Netz, Sack, Karton |

Le Canada et les États-Unis existent dans le code mais sont fermés (`ACTIVE_MARKETS=fr,de`).

Le site **n'encaisse aucun paiement** : le client envoie une précommande, reçoit une référence unique (`FB-DE-2026-000125`) et sa facture pro forma. L'équipe vérifie la disponibilité, **vérifie le virement (SEPA) ou le paiement PayPal**, puis organise la livraison.

**Design propre à Flammbois** (différent de Foyerwood) : formes arrondies et boutons « pilule » avec flèche dans un rond, typographies Rubik (titres) et Nunito Sans (texte), en-tête flottant en forme de pilule avec un menu « Shop » qui regroupe les catégories, recherche en bulle, bannières et pied de page en cartes arrondies, fiches produit avec bouton rond « + », barre d'onglets en bas de l'écran sur mobile et menu qui monte du bas, panier flottant à gauche sur ordinateur.

Adresses allemandes : `/de/shop`, `/de/rechner`, `/de/lieferung`, `/de/kontakt`, `/de/ueber-uns`, `/de/vorbestellung`, `/de/bestellstatus`, `/de/rechtliches/impressum`, `/de/rechtliches/agb`, `/de/rechtliches/datenschutz`, `/de/rechtliches/widerruf`…

---

## Démarrage rapide

Prérequis : Node.js 20.9 ou plus récent.

```bash
cd flammbois
npm install
npm run dev
```

Ouvrez http://localhost:3000. Sans configuration, l'application utilise une base PostgreSQL embarquée (PGlite, dossier `.data/`), créée et remplie automatiquement au premier lancement.

- Site : http://localhost:3000 (choix du pays), puis `/fr` ou `/de`
- Administration : http://localhost:3000/admin
  - compte de démonstration local : `admin@flammbois.local` / `flammbois-demo` (base locale uniquement, jamais en production)

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` / `npm start` | Build et serveur de production |
| `npm test` | Tests unitaires (calculateur, unités, codes postaux, zones, routage, allemand, WhatsApp) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run db:migrate` | Applique `db/migrations/*.sql` sur `DATABASE_URL` |
| `npm run db:seed` | Insère le catalogue de départ (si la base est vide) et le premier administrateur |
| `npm run admin:create -- email "mot de passe" "Nom"` | Crée ou réinitialise un administrateur |

---

## Mise en ligne sur Vercel

Flammbois est un **projet Vercel séparé** de Foyerwood, dans le même dépôt GitHub.

1. **Importer le projet** : vercel.com → *Add New… → Project* → dépôt `cadexleader-lgtm/cadexleader-lgtm`.
   - **Project Name** : `flammbois`
   - **Root Directory** : `flammbois` (et non `foyerwood`)
2. **Base de données : une base à part, jamais celle de Foyerwood.** Les deux sites utilisent les mêmes tables : avec une base commune, Flammbois afficherait les réglages, le pixel et l'adresse de Foyerwood, le catalogue allemand ne serait jamais créé, et les commandes et comptes admin seraient mélangés.
   - le plus simple : onglet *Storage* du projet `flammbois` → *Create Database* → **Neon (Postgres)** → connectez-la. `DATABASE_URL` est ajoutée automatiquement ;
   - ou, dans votre compte Neon existant : *Databases → New database* `flammbois`, puis copiez sa chaîne de connexion dans `DATABASE_URL`.
3. **Photos** : *Storage* → *Create* → **Blob** → connectez-le (`BLOB_READ_WRITE_TOKEN` ajoutée automatiquement).
4. **Variables d'environnement** (*Settings → Environment Variables*) :
   - `SESSION_SECRET` : 48 caractères aléatoires (`openssl rand -base64 48`), différent de celui de Foyerwood
   - `ACTIVE_MARKETS` : `fr,de`
   - `NEXT_PUBLIC_SITE_URL` : `https://www.flammbois.com`
   - facultatif : `ADMIN_EMAIL` / `ADMIN_PASSWORD` (sinon le compte administrateur intégré est créé), `WHATSAPP_FR`, `WHATSAPP_DE`, `CONTACT_EMAIL`
5. **Déployer**. À la première visite, le site crée les tables, le catalogue français et allemand, et le compte administrateur.

### Nom de domaine flammbois.com

1. Vercel → projet `flammbois` → *Settings → Domains* : ajoutez `www.flammbois.com` (**Production**) et `flammbois.com` (redirection **308** vers `www.flammbois.com`).
2. Chez le registrar : soit les serveurs DNS `ns1.vercel-dns.com` / `ns2.vercel-dns.com`, soit les enregistrements indiqués par Vercel (`A` pour `flammbois.com`, `CNAME` pour `www`). Le certificat HTTPS est automatique.

> Sans `DATABASE_URL`, le site fonctionne en **mode démonstration** (base embarquée, réinitialisée à chaque redémarrage sur Vercel). Ne l'utilisez pas pour de vraies commandes.

---

## Avant le lancement — à compléter dans l'administration

1. **Réglages → entreprise** : raison sociale, adresse, numéro d'immatriculation (RCS/SIREN en France, Handelsregister en Allemagne), numéro de TVA (USt-IdNr.), responsable de publication, médiateur. Ces données alimentent les mentions légales / l'**Impressum** (obligatoire en Allemagne) et les CGV / AGB.
2. **Réglages → pays** : WhatsApp, e-mail, téléphone et horaires pour la France et l'Allemagne ; **coordonnées bancaires (IBAN/BIC)** et adresse PayPal pour la facture pro forma.
3. **Fournisseurs** : compléter les fiches « Fournisseur partenaire — France » et « Partnerlieferant — Deutschland ». Ne publier le nom d'un fournisseur qu'avec son accord écrit.
4. **Zones de livraison** : départ = Île-de-France / Centre-Val de Loire pour la France, **toute l'Allemagne** pour l'Allemagne. À réduire aux zones réellement desservies par le fournisseur.
5. **Produits et prix** : 36 produits par pays (essence × conditionnement) + granulés, briquettes, allumage et accessoires. Prix, prix d'achat et caractéristiques sont **indicatifs**. En Allemagne la TVA est de 7 % sur le bois de chauffage et 19 % sur les accessoires.
6. **Pixel Meta** : *Réglages → Suivi publicitaire*, avec le pixel de Flammbois (pas celui de Foyerwood). Il ne se charge qu'après acceptation des cookies.
7. **Textes légaux** : CGV/AGB, confidentialité/Datenschutz, rétractation/Widerruf (avec formulaire type), Impressum, livraison, réclamations, sécurité. C'est une base solide, **à faire relire par un juriste** en France et en Allemagne.

---

## Fonctionnalités

### Boutique (France et Allemagne)
- Accueil : barre supérieure (recherche, suivi, pays, panier), diaporama photo plein écran animé (fondu, zoom lent, braises), bande défilante, bannières Livraison / Conseils, carrousels « Produits en vedette » et « Bois séché », fiches essences (chaleur, allumage, braise), tuiles photo, calculateur, arguments avec compteurs animés, 4 étapes de commande, avis vérifiés, newsletter et pied de page sombre ; apparitions au défilement (désactivées si l'utilisateur réduit les animations).
- Catalogue par essence × conditionnement, avec filtres par essence et conditionnement ; chaque fiche propose « ce bois dans d'autres conditionnements » et « le même conditionnement dans d'autres essences ».
- Catalogue avec recherche, filtres (catégorie, essence, conditionnement, disponibilité) et tri.
- Fiches produits : essence, humidité, longueur, conditionnement, unité expliquée (« ce que vous recevez exactement » : volume, poids, énergie), quantité minimale, disponibilité, livraison, transparence fournisseur.
- Panier de précommande par marché (conservé dans le navigateur), quantités minimales, **vérification de la zone de livraison avant envoi**, consentement.
- Référence unique par marché et par année (`FB-FR-2026-000001`), page de confirmation, **message WhatsApp prérempli**, suivi de commande.
- Avis **authentiques uniquement** : seuls les clients livrés (référence + e-mail) peuvent publier, après modération.
- Conseils (blog), FAQ par marché, livraison et zones desservies, contact, à propos, pages légales.
- Référencement : métadonnées, `hreflang`, sitemap, robots, données structurées (Product, FAQPage, Article).

### Calculateur de besoins en chauffage
Assistant en 7 étapes : localisation (code postal → référence climatique), surface (m² ou pi²), type de logement, isolation, appareil et combustible, fréquence, durée. Le résultat donne une **fourchette** dans les unités du pays, les hypothèses retenues et des produits recommandés avec une quantité suggérée ajoutable en un clic.

Méthode (détaillée dans `lib/calculator.ts`) : méthode des degrés-jours (normales du Code national du bâtiment du Canada, NOAA, zones climatiques RT 2012), intensités de déperdition dérivées des statistiques ADEME/CEREN et NRCan, rendements saisonniers des appareils (ADEME, Flamme Verte, EPA), pouvoir calorifique selon EN ISO 18125 et densités du *Wood Handbook* (USDA). L'incertitude de chaque paramètre est combinée dans la fourchette affichée.

### Administration (`/admin`)
- Tableau de bord : précommandes (total, du jour), devis envoyés, paiements vérifiés, commandes confirmées et livrées, chiffre d'affaires confirmé et marge estimée **par devise**, pipeline des 11 statuts, liste « À faire ».
- Précommandes : 11 statuts, historique, notes, facture pro forma, paiements, livraison, contact WhatsApp du client.
  - Une commande ne peut passer à « Paiement reçu » ou au-delà **que si des virements vérifiés** (montant, date, référence bancaire) couvrent le devis. Un paiement « annoncé par le client » ne suffit jamais.
  - Le stock est déduit à la confirmation et réintégré en cas d'annulation.
- Produits & stocks, fournisseurs (produits, tarifs d'achat, stocks, zones, délais), zones de livraison (régions, codes postaux exclus, produits exclus, seuil de gratuité), avis, articles (Markdown), messages, newsletter (export CSV), réglages, utilisateurs.

---

## Architecture

```
flammbois/
├── app/
│   ├── page.tsx               Choix du pays
│   ├── [site]/                Boutique (site = fr | us | ca | ca-en)
│   │   └── actions.ts         Actions serveur publiques (précommande, calculateur…)
│   └── admin/                 Administration (actions.ts = actions protégées)
├── proxy.ts                   URL localisées (/fr/boutique → /fr/shop…)
├── components/                Interface (site, panier, calculateur, admin, illustrations)
├── lib/
│   ├── calculator.ts, climate.ts, energy.ts   Moteur du calculateur et unités
│   ├── markets.ts, sites.ts, regions.ts       Marchés, URL, codes postaux
│   ├── i18n/ (fr.ts, en.ts), content/         Textes, FAQ, pages légales
│   ├── data/                  Accès aux données (SQL)
│   └── db/                    Connexion (Supabase ou PGlite), migrations, données de départ
├── db/migrations/             Schéma SQL (tables, contraintes, RLS)
└── tests/                     Tests unitaires (Vitest)
```

Pile technique : Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, PostgreSQL (Supabase) via `postgres`, PGlite en local, Supabase Storage, Zod, Lucide. Polices : DM Serif Display (titres) et Inter (textes).

Tables : `users`, `markets`, `suppliers`, `products`, `product_categories`, `inventory`, `customers`, `orders`, `order_items`, `order_events`, `order_sequences`, `quotations`, `payments`, `deliveries`, `delivery_zones`, `heating_calculations`, `reviews`, `blog_articles`, `site_settings`, `newsletter_subscribers`, `contact_messages`.

## Évolutions suggérées
- Notifications automatiques (e-mail ou WhatsApp Business API) à la réception d'une précommande.
- Génération PDF de la facture pro forma.
- Espace client.
- Limitation de débit partagée (ex. Upstash) si le trafic augmente.
