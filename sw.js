// Permet à l'appli de s'ouvrir et de lancer les dés sans réseau.
// La page : réseau d'abord (dernière version en ligne), copie gardée si pas de réseau.
// Le reste (dés 3D, sons, images, police) : copie gardée tout de suite, mise à jour en arrière-plan.
const CACHE = 'sprawls-v1';
const SONS = ['bell', 'bell3']
  .concat([1, 2, 3, 4, 5, 6, 7, 8].map(i => 'dice' + i))
  .concat([1, 2, 3, 4, 5, 6, 7].map(i => 'felt' + i))
  .concat([1, 2, 3, 4, 5].map(i => 'rim' + i))
  .map(n => 'sounds/' + n + '.mp3');
const FICHIERS = ['./', 'manifest.webmanifest', 'logo.jpg', 'lib/three.min.js', 'lib/cannon.min.js',
  'icon-180.png?v=4', 'icon-192.png?v=4', 'icon-512.png?v=4'].concat(SONS);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FICHIERS.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Réseau avec délai max : dans une salle où le réseau est très lent, on n'attend pas indéfiniment
function reseau(req, ms) {
  return new Promise((ok, ko) => {
    const t = setTimeout(() => ko(new Error('lent')), ms);
    fetch(req, { cache: 'no-cache' }).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); ko(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const ici = url.origin === location.origin;
  const police = /^(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  if (!ici && !police) return;
  const page = ici && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));

  if (page) {
    e.respondWith(
      reseau(req, 4000).then(r => {
        if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put('./', c)); }
        return r;
      }).catch(() => caches.match('./').then(r => r || fetch(req)))
    );
    return;
  }

  // Copie gardée d'abord, puis mise à jour en arrière-plan
  e.respondWith(caches.open(CACHE).then(k => k.match(req).then(gardee => {
    const maj = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) k.put(req, r.clone());
      return r;
    }).catch(() => gardee);
    if (gardee) { e.waitUntil(maj); return gardee; }
    return maj.then(r => r || Response.error());
  })));
});
