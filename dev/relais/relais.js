/* Relais de « Ça mijote ! » — © 2026 Pandakoda, tous droits réservés.
   Petit programme gratuit chez Cloudflare (Worker), placé entre le jeu et le dépôt privé des parties.
   La clé GitHub reste ici, dans le secret CLE_GITHUB : elle n’est JAMAIS écrite dans ce fichier ni dans le jeu.
   Il ne sait faire que ce dont le jeu a besoin : pas de suppression, pas d’autre dossier, pas d’autre dépôt,
   et personne ne peut relire les parties envoyées ni changer celles des jours passés. */
const DEPOT = 'Salameche63/chaudron-saves';
const JEU = 'https://salameche63.github.io';
const API = 'https://api.github.com/repos/' + DEPOT;

const ID = '((?!(?:boss|amis|cadeaux|parties|test)(?:/|\\.))[a-z0-9]{3,14})', JOUR = '(20\\d\\d-[01]\\d-[0-3]\\d)';
/* t : « test/ » pour la bêta. Tailles en caractères, une fois décodé. */
const REGLES = [
  { n: 'partie', re: new RegExp('^(?:parties|test)/' + ID + '/' + JOUR + '\\.json$'), max: 120000, sha: true, jours: 1, msg: (id, j) => 'partie ' + id + ' ' + j },
  { n: 'colosse', re: new RegExp('^(?:test/)?boss/' + JOUR + '/' + ID + '\\.json$'), max: 600, inv: true, jours: 8, msg: id => 'colosse ' + id },
  { n: 'vitrine', re: new RegExp('^(?:test/)?amis/' + ID + '\\.json$'), max: 1200, msg: id => 'vitrine ' + id },
  { n: 'cadeau', re: new RegExp('^(?:test/)?cadeaux/' + ID + '/' + ID + '\\.json$'), max: 1200, deux: true, msg: (id, a) => 'cadeau ' + a },
];
const LISTES = new RegExp('^(?:test/)?(?:amis|boss/' + JOUR + '|cadeaux/' + ID + ')$');

/* freins : par adresse internet et par tranche de 10 minutes (approximatif, suffisant contre un abus simple) */
const FREIN = { lire: 600, ecrire: 60 };
let tranche = 0, compte = new Map();
function frein(req, quoi) {
  const t = Math.floor(Date.now() / 6e5); if (t !== tranche) { tranche = t; compte = new Map(); }
  const k = quoi + (req.headers.get('CF-Connecting-IP') || '?'), n = (compte.get(k) || 0) + 1;
  if (compte.size < 20000 || compte.has(k)) compte.set(k, n);
  return n > FREIN[quoi];
}

const EN = { 'Access-Control-Allow-Origin': JEU, 'Vary': 'Origin', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const rep = (code, o) => new Response(typeof o === 'string' ? o : JSON.stringify(o || {}), { status: code, headers: { ...EN, 'Content-Type': 'application/json; charset=utf-8' } });
const gh = (env, p, o = {}) => fetch(API + p, { ...o, signal: AbortSignal.timeout(12000), headers: { Authorization: 'Bearer ' + String(env.CLE_GITHUB).trim(), 'User-Agent': 'ca-mijote-relais', 'X-GitHub-Api-Version': '2022-11-28', Accept: 'application/vnd.github+json', ...(o.headers || {}) } });
/* jamais le message de GitHub : seulement un code */
const code = s => [404, 409, 422].includes(s) ? s : s === 403 || s === 429 ? 429 : 502;

async function lire(env, p, brut) {
  const r = REGLES.find(x => x.re.test(p));
  if (!r && !LISTES.test(p)) return rep(403);
  const g = await gh(env, '/contents/' + p);
  if (!g.ok) return rep(code(g.status));
  const j = await g.json();
  if (!r) return rep(200, Array.isArray(j) ? j.filter(f => f && f.type === 'file').map(f => ({ type: 'file', name: f.name, sha: f.sha })) : []);
  if (Array.isArray(j)) return rep(403);
  if (r.sha) return rep(200, { sha: j.sha }); // une partie ne se relit pas
  if (!brut) return rep(200, { sha: j.sha, content: j.content });
  const t = texte(String(j.content || '').replace(/\s/g, '')); return t === null ? rep(502) : rep(200, t);
}

function texte(b64) { try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0))); } catch (e) { return null; } }

async function ecrire(env, p, req) {
  const r = REGLES.find(x => x.re.test(p)); if (!r) return rep(403);
  const m = p.match(r.re), id = r.inv ? m[2] : m[1], b = r.inv ? m[1] : m[2];
  if (r.deux && id === b) return rep(403); // pas de cadeau à soi-même
  if (r.jours) { const e = (Date.now() - Date.parse((r.inv ? m[1] : m[2]) + 'T12:00:00Z')) / 864e5; if (!(e < r.jours + .6 && e > -1.6)) return rep(403); }
  const lim = r.max * 1.5 + 500; if (+(req.headers.get('Content-Length') || 0) > lim) return rep(413);
  const t = await req.text(); if (t.length > lim) return rep(413);
  let j, o; try { j = JSON.parse(t); } catch (e) { return rep(400); }
  if (!j || typeof j.content !== 'string' || (j.sha != null && !/^[0-9a-f]{40}$/.test(j.sha))) return rep(400);
  const d = texte(j.content); if (d === null) return rep(400); if (d.length > r.max) return rep(413);
  try { o = JSON.parse(d); } catch (e) { return rep(400); }
  if (!o || typeof o !== 'object' || Array.isArray(o) || (r.sha && o.did !== id)) return rep(400);
  const g = await gh(env, '/contents/' + p, { method: 'PUT', body: JSON.stringify({ message: r.msg(id, b), content: j.content, sha: j.sha || undefined }) });
  return g.ok ? rep(200, {}) : rep(code(g.status));
}

/* page d’état, à ouvrir dans un navigateur pour vérifier l’installation */
async function etat(env) {
  let ok = false, t;
  if (!env.CLE_GITHUB) t = 'Il manque la clé : ajoute le secret CLE_GITHUB dans Cloudflare.';
  else try {
    const g = await gh(env, '/contents/README.md'); ok = g.ok;
    t = ok ? 'Tout est prêt : la clé fonctionne.' : g.status === 401 ? 'GitHub refuse la clé : elle est mal copiée, expirée ou supprimée.' : g.status === 404 || g.status === 403 ? 'La clé ne voit pas chaudron-saves : vérifie son dépôt et la permission « Contents ».' : 'GitHub ne répond pas bien (code ' + g.status + '). Réessaie dans une minute.';
  } catch (e) { t = 'GitHub ne répond pas. Réessaie dans une minute.'; }
  return new Response('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Relais</title><body style="font:20px/1.5 system-ui;background:#1c1238;color:#fff;display:grid;place-items:center;min-height:90vh;text-align:center;padding:20px"><div><div style="font-size:64px">' + (ok ? '✅' : '⚠️') + '</div><b>Relais de « Ça mijote ! »</b><p>' + t + '</p></div>', { status: ok ? 200 : 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } });
}

export default {
  async fetch(req, env) {
    try {
      const u = new URL(req.url), m = req.method;
      if (u.pathname === '/' && m === 'GET') return frein(req, 'ecrire') ? rep(429) : await etat(env);
      if (!u.pathname.startsWith('/contents/')) return rep(404);
      if (req.headers.get('Origin') !== JEU) return rep(403);
      if (m === 'OPTIONS') return new Response(null, { status: 204, headers: { ...EN, 'Access-Control-Allow-Methods': 'GET, PUT', 'Access-Control-Allow-Headers': 'content-type, accept', 'Access-Control-Max-Age': '86400' } });
      if (m !== 'GET' && m !== 'PUT') return rep(405);
      if (!env.CLE_GITHUB) return rep(503);
      if (frein(req, m === 'PUT' ? 'ecrire' : 'lire')) return rep(429);
      const p = u.pathname.slice(10);
      return m === 'PUT' ? await ecrire(env, p, req) : await lire(env, p, /raw/.test(req.headers.get('Accept') || ''));
    } catch (e) { return rep(502); }
  },
};
