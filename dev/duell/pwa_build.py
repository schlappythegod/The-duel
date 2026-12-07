"""Baut aus index.html die installierbare Web-App (PWA) im Ordner app/.

Aufruf:  python3 pwa_build.py            (nach python3 build.py)
Ergebnis: app/index.html, app/manifest.webmanifest, app/sw.js, Symbole, README.md
"""
import json, os, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'app')
VER = time.strftime('%Y-%m-%d-%H%M')

os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(HERE, 'index.html'), encoding='utf-8').read()

HEAD = (
    '<meta name="theme-color" content="#0a080c">\n'
    '<meta name="mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
    '<meta name="description" content="Das Duell – Dark-Fantasy-Bossrush mit offener Welt.">\n'
    '<link rel="manifest" href="manifest.webmanifest">\n'
    '<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n'
    '<link rel="apple-touch-icon" href="apple-touch-icon.png">\n'
    f'<script>window.DUELL_PWA=1;window.DUELL_VER="{VER}";</script>\n'
)
marker = '<title>Das Duell</title>'
assert src.count(marker) == 1, 'Titel-Tag nicht gefunden'
html = src.replace(marker, marker + '\n' + HEAD)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)

manifest = {
    'name': 'Das Duell',
    'short_name': 'Das Duell',
    'description': 'Dark-Fantasy-Bossrush mit offener Welt, Kristallgrotten und zehn Hütern.',
    'lang': 'de',
    'id': './',
    'start_url': './?app=1',
    'scope': './',
    'display': 'fullscreen',
    'display_override': ['fullscreen', 'standalone'],
    'orientation': 'any',
    'background_color': '#0a080c',
    'theme_color': '#0a080c',
    'categories': ['games'],
    'icons': [
        {'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
    ],
}
json.dump(manifest, open(os.path.join(OUT, 'manifest.webmanifest'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

SW = r"""/* Das Duell – Offline-Dienst. Version: __VER__ */
const V = 'duell-__VER__';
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
"""
open(os.path.join(OUT, 'sw.js'), 'w', encoding='utf-8').write(SW.replace('__VER__', VER))
open(os.path.join(OUT, '.nojekyll'), 'w').write('')

README = f"""# Das Duell

Dark-Fantasy-Bossrush mit offener Welt – als installierbare Web-App.

**Spielen:** Seite im Handy-Browser öffnen und „Als App installieren“ antippen
(oder im Browser-Menü „Zum Startbildschirm hinzufügen“). Danach startet das Spiel
im Vollbild, ohne Browserleiste, und funktioniert auch offline.

**Updates** kommen automatisch: Beim nächsten Öffnen mit Internet lädt die App die neue Version.

**Spielstand übertragen:** ⚙ → System → Spielstand exportieren / importieren.

Dateien: `index.html` (das ganze Spiel), `manifest.webmanifest`, `sw.js` (Offline-Dienst), Symbole.

Version: {VER}
"""
open(os.path.join(OUT, 'README.md'), 'w', encoding='utf-8').write(README)

subprocess.run([sys.executable, os.path.join(HERE, 'mkicons.py'), OUT], check=True)
print('PWA gebaut:', OUT, 'Version', VER, 'Größe', len(html))
