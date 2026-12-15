# Portfolio — Kanto Andrianaivosoa

Portfolio personnel basé sur React, TypeScript et Vite, inspiré de la maquette **Kanto's Little Digital Universe V16.5**.

## Démarrer

```bash
cd frontend
npm ci
npm run dev
```

Puis ouvrir http://localhost:5173.

```bash
npm run typecheck
npm run lint
npm run build
```

## Contenu

- Accueil rose et prune, Mochi (illustration SVG 2D) et curseur en patte de chat.
- Galerie de quatre projets phares avec navigation horizontale, accessible sur mobile.
- Catalogue de neuf projets, filtres professionnels/académiques et pages d'étude de cas.
- Atelier et frise chronologique horizontale compacts.
- Thème clair/sombre, français/anglais et adaptations au mouvement réduit.

Le frontend consomme les hooks et contrats API existants. Sans `VITE_API_URL`, les données et l'administration fonctionnent **uniquement en mode démonstration local**. Ce mode n'est pas une authentification sécurisée. Voir `frontend/README.md` pour la configuration et les limites avant déploiement.

## État de réalisation

La nouvelle interface publique React/TypeScript et les données des neuf projets sont incluses. Un **backend Spring Boot / PostgreSQL / JWT de production reste à développer** ; ne pas activer `VITE_API_URL` tant qu'une API compatible n'est pas déployée.

Les visuels CSS sont explicitement conceptuels. Aucune capture ou donnée interne des organisations n'a été publiée.
