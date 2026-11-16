// Entrée « Multijoueur » du menu : le salon du portail, avec l'état des parties en direct (flux d'événements du portail).
// Fichier à part (et non un script dans la page) : la politique de sécurité du portail interdit les scripts en ligne.
// Absent hors du site (npm run dev, essai local) : le jeu marche sans.
const lib = '/lib/multi-entry.js';
import(lib).then((m) => m.mountMultiEntry(document.getElementById('multi-btn'), { game: 'bulles', existing: true, badge: true })).catch(() => {});
