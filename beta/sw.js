// Chaudron — service worker : la dernière version en ligne, et le jeu marche hors connexion.
// Source : dev/sw.js. « build.py release » écrit sw.js (numéro + 1), « build.py beta » écrit beta/sw.js. Ne pas modifier les copies.
const P = 'chaudron-beta-', CACHE = P + '126';
const FILES = ['./', './index.html', '../manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const ATTENTE = 2000; // au lancement : au-delà, le jeu s'ouvre avec la copie du téléphone et la nouvelle version arrive au lancement suivant
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  // seulement ses propres anciennes copies : la bêta et l'officiel partagent le même espace
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const page = r.mode === 'navigate', cle = page ? u.origin + u.pathname : r, moi = new URL('./', location).pathname === u.pathname.replace(/index\.html$/, '');
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const net = fetch(r, { cache: 'no-cache' }).then(res => { if (res && res.ok) { const copie = res.clone(); e.waitUntil(c.put(cle, copie).catch(() => {})); } return res; });
    e.waitUntil(net.catch(() => {}));
    const old = await c.match(cle) || (page && moi ? await c.match('./index.html') : undefined);
    if (!page || !old) return net.catch(() => old || Response.error());
    return Promise.race([net.then(res => res && res.ok ? res : old, () => old), new Promise(ok => setTimeout(ok, ATTENTE, old))]);
  })());
});
