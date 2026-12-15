# Kanto Andrianaivosoa · Little Digital Universe (V16.5)

**Frontend React + TypeScript.** Direction artistique soft girly, mascotte Mochi en SVG 2D, curseur patte de chat et portfolio orienté réalisations professionnelles.

## Lancer le projet

```bash
npm install
npm run dev
```

Le site s’ouvre sur http://localhost:5173.

## Mode démo (sans backend)

Tant que `VITE_API_URL` est vide, le site utilise des **données de test** (`src/api/mock/`).
Les modifications faites dans l’admin sont enregistrées dans le navigateur (localStorage).

- Admin : http://localhost:5173/admin
- Identifiants de démo : `kantoandrianaivosoa28@gmail.com` / `demo1234`
- Bouton « Réinitialiser les données de démo » sur le tableau de bord admin.

## Brancher le backend Spring Boot

1. Copier `.env.example` en `.env.local`.
2. Renseigner `VITE_API_URL=http://localhost:8080/api`.
3. Relancer `npm run dev`.

Les appels réels sont dans `src/api/real.ts`. Ils suivent les routes du cahier des charges (section 8).
Les types attendus par le frontend (les DTO) sont dans `src/types/index.ts`.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Vérification TypeScript + build de production dans `dist/` |
| `npm run preview` | Tester le build de production en local |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm run typecheck` | Vérification TypeScript seule |

## Organisation

```
src/
├── api/          contrat de l’API, appels réels (Axios + JWT) et données de démo
├── components/
│   ├── admin/    mise en page admin, champs, liste réordonnable, confirmation
│   ├── decor/    nœud, étoile, fleur, ligne ondulée (SVG)
│   ├── layout/   barre de navigation, mise en page publique
│   └── ui/       bouton, timbre, polaroid, icônes, titres de section
├── context/      thème clair/sombre, connexion admin
├── hooks/        données (TanStack Query) et langue
├── lib/          dates, slug
├── locales/      textes d’interface fr.json / en.json
├── pages/        public/ et admin/
├── styles/       theme.css (variables des deux thèmes)
└── types/        types partagés
```

## Choix techniques

- **Données** : TanStack Query. La langue fait partie de la clé de cache ; après un enregistrement dans l’admin, le cache public est vidé.
- **Animations** : Framer Motion en version allégée (`LazyMotion`). Elles sont coupées si le système demande moins de mouvement.
- **Polices** : Fraunces, Inter et Caveat sont hébergées avec le site (paquets `@fontsource`), sans appel à Google Fonts.
- **Thème** : un script dans `index.html` applique le thème avant l’affichage, donc pas de flash au chargement.
- **Déploiement Vercel** : `vercel.json` renvoie toutes les adresses vers `index.html` (routes React).

## Fonctionnalités validées

- Accueil avec nom complet et mascotte Mochi 2D, animations légères.
- Curseur en patte de chat sur ordinateur, désactivé sur mobile et en mode réduction des animations.
- Galerie horizontale contrôlable (flèches, tactile, défilement natif), quatre projets phares.
- Catalogue de neuf projets avec filtres, pages détaillées et visuels conceptuels sans captures confidentielles.
- Sections « À propos », « Mon univers », « Atelier » et « Parcours » compactes.
- FR/EN, thèmes rose clair et prune foncé ; espace admin de démonstration conservé.

## Limites avant production

Le dépôt contient le frontend et un adaptateur de données pour une future API, mais **aucun backend Spring Boot/JWT/PostgreSQL n’est implémenté ici**. Sans `VITE_API_URL`, l’administration utilise une session et des données de démo en localStorage. **Ne pas présenter cette authentification comme sécurisée ni publier de contenus sensibles.**

Pour la mise en ligne d’un admin réel, développer et tester l’API Spring Boot, la gestion des accès, la persistance PostgreSQL, les uploads sécurisés et le traitement du formulaire de contact.

## Animations

Les animations de la page publique sont définies dans `src/pages/public/v16/V16.css` et respectent `prefers-reduced-motion`. Les anciens composants restent dans le dépôt pour faciliter la migration de l’interface admin.
