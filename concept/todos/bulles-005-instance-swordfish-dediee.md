# instance swordfish dédiée

**Statut** : fait le 2026-12-21 (saqiya-056), essai de bout en bout dans saqiya · créé le 2026-11-16 · chantier `interface-multijoueur` (`concept/tomove/jeux/chantiers/interface-multijoueur/plan.md` du principal)

**En une phrase** : donner à bulles sa propre instance de swordfish (`/jeux/bulles/srv`), comme lili-kart.

## Détails
**Aujourd'hui** (dev, vérifié le 2026-11-16) : bulles tourne dans l'instance commune (module du hub) ; son entrée « Multijoueur » affiche l'état en direct ; le salon de la fenêtre du jeu (`createLobby` de gameboard) se connecte à `/jeux/swordfish/hub`.
**Spécifique à ce jeu** : `site/lib/hub-lobby.js` et `multi.js` joignent un hub unique ; il faut l'adresse du hub du jeu, lue dans sa configuration (`game.json` → `server`), pas écrite en dur. **Prérequis : `gameboard-013`** (le salon `/multi/` agrège plusieurs instances), sinon le salon commun ne voit plus les salles de bulles.

### Référence : lili-kart (fait le 2026-11-16, essayé sur dev)
1. **Configuration de l'installation** (`data/depots/modules.json`, module `swordfish`, `conteneur.instances`) : ajouter l'instance `{ "service": "swordfish-bulles", "env": { "GAMES": "bulles", "BASE_PATH": "/jeux/bulles/srv" }, "routes": [{ "chemin": "/jeux/bulles/srv", "port": 3000 }], "limites": { "memoire": "256m", "cpus": 1, "pids": 128 } }` et retirer `bulles` de `GAMES` de l'instance commune (`swordfish`).
2. **gameboard** : ajouter l'adresse de l'instance (`http://swordfish-bulles:3000/jeux/bulles/srv`) à `SWORDFISH_URLS` (module `gameboard`).
3. **Client** : le jeu joint `/jeux/bulles/srv` au lieu du serveur commun (voir « Spécifique à ce jeu »).
4. **Essai sur dev** : `./setup.sh run infra.generer`, puis `./setup.sh run niveau.start --niveau=dev` (arrêt du niveau dev à demander, règle 12) ; publier le client statique dans `data/services/publication-dev` (publication par niveau, saqiya 0.10.0) ; vérifier `GET /jeux/bulles/srv/api/version` et `/api/v1/multi`, puis une partie dans un navigateur.

**Origine** : demande de l'administrateur du 2026-11-16 (un serveur de jeu dédié par jeu ; lili-kart d'abord, les autres suivent).

## Fait le 2026-12-21 (saqiya-056)

- `game.json` : `"server": "swordfish:0.3.0"`. Dans un niveau de saqiya, ajouter bulles ajoute `swordfish-bulles` (`GAMES=bulles`, `BASE_PATH=/jeux/bulles/srv`), et gameboard le suit (`SWORDFISH_URLS`) : plus de configuration à la main (la procédure de référence ci-dessus date de l'ancien système).
- `multi.js` : le jeu joint le hub de son swordfish, `srv/hub` à côté de sa page (`/jeux/bulles/srv/hub`).
- Prérequis `gameboard-013` fait le même jour (le salon de gameboard lit les salles de bulles dans le flux de son swordfish).
