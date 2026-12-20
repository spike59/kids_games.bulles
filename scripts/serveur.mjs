// Serveur de l'image Docker de Bulles (famille « statique », standard saqiya : section « docker » de game.json).
// Sert les fichiers de public/ (copiés depuis la liste « files » de game.json) sous BASE_PATH, en lecture seule.
//   PORT       port d'écoute (8080 par défaut)
//   BASE_PATH  chemin sous lequel le jeu est servi (/jeux/bulles/ par défaut) ; « / » est permis
// Route de santé : GET <BASE_PATH>sante → 200 { ok: true, jeu, version }.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2' };
const SECURITE = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'SAMEORIGIN' };

/** Le chemin de base, toujours entre deux « / ». */
export const basePath = (v = '/jeux/bulles/') => `/${String(v).replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');

/** Le fichier de public/ demandé, ou null si le chemin sort de public/. */
export function fichier(nom) {
  const f = normalize(join(PUBLIC, nom || 'index.html'));
  return f === PUBLIC || f.startsWith(PUBLIC + sep) ? f : null;
}

export function creerServeur({ base = basePath(process.env.BASE_PATH), version = 'inconnue' } = {}) {
  return createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, SECURITE); return res.end(); }
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400, SECURITE); return res.end(); }
    // la racine (ou le chemin sans « / » final) mène au jeu ; tout autre chemin hors du jeu n'existe pas ici (le portail sert /lib/, pas l'image)
    if (base !== '/' && (path === '/' || path === base.slice(0, -1))) { res.writeHead(302, { ...SECURITE, location: base }); return res.end(); }
    if (!path.startsWith(base)) { res.writeHead(404, { ...SECURITE, 'content-type': 'text/plain; charset=utf-8' }); return res.end('introuvable'); }
    const nom = path.slice(base.length);
    if (nom === 'sante') {
      res.writeHead(200, { ...SECURITE, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      return res.end(JSON.stringify({ ok: true, jeu: 'bulles', version }));
    }
    const f = fichier(nom);
    const contenu = f && await readFile(f).catch(() => null);
    if (!contenu) { res.writeHead(404, { ...SECURITE, 'content-type': 'text/plain; charset=utf-8' }); return res.end('introuvable'); }
    res.writeHead(200, { ...SECURITE, 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': extname(f) === '.html' ? 'no-cache' : 'public, max-age=3600' });
    res.end(req.method === 'HEAD' ? undefined : contenu);
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === normalize(process.argv[1])) {
  const { version } = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
  const port = Number(process.env.PORT || 8080);
  const serveur = creerServeur({ version });
  serveur.listen(port, '0.0.0.0', () => console.log(`bulles ${version} : port ${port}, chemin ${basePath(process.env.BASE_PATH)}`));
  const arreter = () => serveur.close(() => process.exit(0));
  process.once('SIGTERM', arreter);
  process.once('SIGINT', arreter);
}
