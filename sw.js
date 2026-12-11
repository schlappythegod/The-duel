/* Das Duell – Offline-Dienst. Version: 2026-12-11-2359 */
const V = 'duell-2026-12-11-2359';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('duell-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Spielseite: zuerst aus dem Netz (immer die neueste Version), ohne Netz aus dem Speicher */
async function page(req) {
  const c = await caches.open(V);
  try {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 5000);
    const res = await fetch(new URL('./index.html', self.registration.scope).href, { cache: 'no-store', signal: ctl.signal });
    clearTimeout(tm);
    if (res.ok) { c.put('./index.html', res.clone()); return res; }
    throw new Error('HTTP ' + res.status);
  } catch (err) {
    return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
  }
}

/* Symbole & Manifest: aus dem Speicher, sonst aus dem Netz */
async function asset(req) {
  const c = await caches.open(V);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) c.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const p = u.pathname;
  if (r.mode === 'navigate' || p.endsWith('/') || p.endsWith('/index.html')) e.respondWith(page(r));
  else e.respondWith(asset(r));
});
