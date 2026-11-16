---
version: 2.1.0
date: 2026-11-16
title: "Entrée Multijoueur en direct"
---

**Importance : mineure.**

- **Entrée « Multijoueur »** dans le menu (pastille sur le bouton 👥) : le salon du portail `/multi/?game=bulles` et l'état des parties en direct, poussé par le portail (flux d'événements, pas d'interrogation). Absente hors du site : le jeu marche sans. Vérifiée par `scripts/check-multi.mjs` de gameboard.
- Le salon à plusieurs de la fenêtre du jeu (`createLobby`) reste inchangé.

Tests : ce dépôt n'a pas de tests automatiques.
