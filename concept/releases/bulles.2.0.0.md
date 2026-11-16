---
version: 2.0.0
date: 2026-11-16
title: "Le jeu à plusieurs passe par swordfish"
---

**Importance : majeure (le salon à plusieurs passe de `/api/v1/hub` de gameboard à `/jeux/swordfish/hub` : le jeu à plusieurs exige swordfish).**

- Le salon à plusieurs joint `/jeux/swordfish/hub` au lieu de `/api/v1/hub` de gameboard.
- À plusieurs, le score n'est plus envoyé par le navigateur (`flushScore` retiré de `multi.js`) : c'est le serveur (swordfish) qui l'envoie avec sa clé.
- `game.json` : bloc de classement des modes et du serveur (`modes`, `players`, `controllers`, `modeTags`, `server`, `analysedOn`), pour les cartes du portail (chantier `mise-a-jour-des-cards`).
- Todos, roadmap et chantiers `serveur-de-dev` et `multijoueur-normalise` mis à jour.

Tests : ce dépôt n'a pas de tests automatiques.
