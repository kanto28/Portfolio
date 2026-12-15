# Kanto · Little Digital Universe — V16.5

Version React/TypeScript de la maquette HTML validée. Interface rose poudré, chat Mochi en SVG 2D, curseur en patte de chat, 4 projets phares avec défilement horizontal, catalogue de 9 projets et pages détaillées, atelier compact, parcours horizontal, thème clair/sombre et FR/EN.

Les pages publiques consomment les hooks React Query de `src/hooks/usePublic.ts`, donc la structure admin existante et le mode démo restent disponibles. Les projets présents au démarrage sont définis dans `src/api/mock/seed.ts` ; l'administration de démo les stocke localement dans le navigateur.

**Important :** sans `VITE_API_URL`, le mode démo ne constitue ni un backend, ni une authentification de production. L'espace admin de démo et les données fictives ne doivent pas être considérés comme sécurisés. Le backend Spring Boot/PostgreSQL/JWT reste à construire et à connecter avant publication d'un véritable espace d'administration.

Les visuels des projets sont des concepts CSS (pas de captures d'applications internes). L'ajout de captures et de liens professionnels nécessite les autorisations adéquates. Les résultats/missions non confirmés sont explicitement signalés.
