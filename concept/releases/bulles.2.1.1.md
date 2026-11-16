---
version: 2.1.1
date: 2026-11-16
title: "Entrée Multijoueur : script dans un fichier à part"
---

**Importance : correctif.**

- **Correctif** : l'entrée « Multijoueur » du menu était montée par un script en ligne, que la politique de sécurité du portail (`default-src 'self'`) bloque sur le vrai serveur ; elle est maintenant dans un fichier à part (`multi-menu.js`, copié par le build). Trouvé en essayant dev dans un navigateur.

Tests : ce dépôt n'a pas de tests automatiques.
