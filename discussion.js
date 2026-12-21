// La discussion du site (saqiya-057) : la bulle en bas à gauche, servie par gameboard (/lib/discussion.js), commune à tous les jeux.
// Fichier à part (et non un script dans la page) : la politique de sécurité du portail interdit les scripts en ligne.
// Absente hors du site (npm run dev, essai local) : le jeu marche sans.
const lib = '/lib/discussion.js';
import(lib).then(({ monterDiscussion }) => {
  const discussion = monterDiscussion({ jeu: 'bulles' });
  // dans une salle à plusieurs : les autres voient laquelle (multi.js annonce les changements)
  addEventListener('bulles:salle', (e) => discussion.lieu({ jeu: 'bulles', salle: e.detail }));
}).catch(() => {});
