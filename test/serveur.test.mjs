// Le serveur de l'image : chemin de base, route de santé, fichiers de public/ seulement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { basePath, fichier, creerServeur } from '../scripts/serveur.mjs';

test('basePath : toujours entre deux « / »', () => {
  assert.equal(basePath('/jeux/bulles/'), '/jeux/bulles/');
  assert.equal(basePath('jeux/bulles'), '/jeux/bulles/');
  assert.equal(basePath('/'), '/');
  assert.equal(basePath(undefined), '/jeux/bulles/');
});

test('fichier : rien hors de public/', () => {
  assert.match(fichier(''), /index\.html$/);
  assert.equal(fichier('../package.json'), null);
  assert.equal(fichier('../../etc/passwd'), null);
});

test('le serveur : santé, la racine mène au jeu, 404 hors du jeu, pas d’écriture', async () => {
  const s = creerServeur({ base: '/jeux/bulles/', version: '9.9.9' });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  const b = `http://127.0.0.1:${s.address().port}`;
  try {
    const sante = await fetch(`${b}/jeux/bulles/sante`);
    assert.deepEqual(await sante.json(), { ok: true, jeu: 'bulles', version: '9.9.9' });
    const r = await fetch(`${b}/`, { redirect: 'manual' });
    assert.equal(r.status, 302);
    assert.equal(r.headers.get('location'), '/jeux/bulles/');
    assert.equal((await fetch(`${b}/jeux/bulles`, { redirect: 'manual' })).status, 302);
    assert.equal((await fetch(`${b}/lib/multi-entry.js`, { redirect: 'manual' })).status, 404, 'hors du jeu : 404, pas la page');
    assert.equal((await fetch(`${b}/jeux/bulles/absent.js`)).status, 404);
    assert.equal((await fetch(`${b}/jeux/bulles/`, { method: 'POST' })).status, 405);
  } finally { s.close(); }
});

test('à la racine (BASE_PATH=/) : la page directement, sans boucle de redirection', async () => {
  const s = creerServeur({ base: '/', version: '1' });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  const b = `http://127.0.0.1:${s.address().port}`;
  try {
    const r = await fetch(`${b}/`, { redirect: 'manual' });
    assert.notEqual(r.status, 302, 'pas de redirection vers elle-même (public/ n’existe que dans l’image : 404 ici)');
    assert.equal((await fetch(`${b}/sante`)).status, 200);
  } finally { s.close(); }
});
