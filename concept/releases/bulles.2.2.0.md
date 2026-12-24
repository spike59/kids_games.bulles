---
version: 2.2.0
date: 2026-12-24
title: "Une image Docker pour Bulles (standard saqiya)"
---

**Importance : mineure** (ajoute une façon de servir le jeu ; la publication par copie reste possible).

- **Image Docker** : `Dockerfile` en deux étapes (copie des fichiers de `game.json`, puis un petit serveur Node sans dépendance). Utilisateur sans privilège, système de fichiers en lecture seule possible, route de santé, `HEALTHCHECK`.
- **`scripts/serveur.mjs`** : sert `public/` sous `BASE_PATH` (`/jeux/bulles/` par défaut, `/` permis), port `PORT` (8080). Route de santé `<BASE_PATH>sante`. Rien ne sort de `public/`. La racine mène au jeu ; un autre chemin hors du jeu (`/lib/…`, servi par le portail) répond 404, et le menu multijoueur reste absent sans bruit.
- **`game.json`, section `docker`** : le standard proposé par saqiya (`saqiya-045`) : famille `statique`, Dockerfile, commande de démarrage, port, santé, variables, volumes, limites.
- **Tests** : `npm test` (3 tests du serveur).

Essai : `docker build` puis `docker run --read-only --cap-drop ALL` : la page s'ouvre, la santé répond, l'état Docker passe à « healthy ».

## Ajouté ensuite, avant la publication (2026-12-24)

- **Son serveur** (`bulles-005`) : `"server": "swordfish:0.3.0"` dans `game.json` ; le jeu rejoint son hub par `/jeux/bulles/srv/hub`.
- **Salons et discussion** (`saqiya-057`) : le prénom commun du site est lu en premier et n'est plus redemandé ; la discussion du site est en bas à gauche ; la salle passe au lobby standard (l'écran `/lib/lobby.js` de gameboard : durée de manche, couleur unique, prêt, lancer) quand il est là, et garde l'ancienne salle sinon.
- **Tests** : `npm test` : 4 tests, 4 réussis, 0 échec.
