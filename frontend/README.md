# Portfolio de Kanto Andrianaivosoa · frontend

Site public (accueil, projets, détail d’un projet) et espace admin, en React + TypeScript + Vite.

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

## Animations

| Où | Effet |
| --- | --- |
| Partout | Barre de progression rose en haut, transition douce entre les pages, étoile « retour en haut » |
| Boutons | Suivent légèrement la souris ; petite explosion d’étincelles et de cœurs au clic |
| Thème | Le nouveau thème s’ouvre en cercle depuis le bouton (View Transitions API, sinon bascule simple) |
| Langue, filtres | La pastille active glisse d’un choix à l’autre |
| Hero | Titre lettre par lettre, photo qui s’incline vers la souris, traînée d’étincelles, badge rond qui tourne, décorations qui flottent |
| Sous le hero | Deux rubans croisés qui défilent (arrêt au survol) |
| Titres de section | Le titre monte derrière un masque, le petit mot manuscrit s’écrit de gauche à droite |
| Compétences | Les étiquettes apparaissent une à une |
| Projets phares | Léger effet de profondeur au défilement |
| Contact | Pluie de cœurs et d’étincelles quand le message est envoyé |

Les effets « cute » sont dans `src/lib/fx.ts`. Tout est coupé si le système demande moins de mouvement (`prefers-reduced-motion`).

## Touches de chats et curseur

- **Curseur** : un petit cœur, qui devient une patte de chat sur les liens et boutons. Seulement sur le site public et avec une souris (`theme.css`, classe `cute-cursor`).
- **Chats** (`src/components/decor/Cats.tsx`, dessinés à la main) :
  - un chat passe la tête au-dessus du bloc contact et de la carte de connexion admin ; ses yeux suivent la souris et clignent ;
  - des traces de pattes mènent jusqu’à lui ;
  - une tête de chat fait partie des autocollants des polaroids ;
  - un chat dort en boule sur la page 404.
