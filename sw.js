const CACHE = 'casefiles-v1';

const CORE = [
  '/', '/index.html', '/manifest.json',
  '/style.css', '/theme.css', '/extras.css', '/fx.css', '/modes.css',
  '/ambient.js', '/arctic.js', '/art.js', '/auction.js', '/biryani.js', '/boss.js',
  '/cards.js', '/court.js', '/cover.js', '/culprit.js', '/deepdive.js',
  '/emoji-data.js', '/emoji.js', '/ending.js', '/endings.js', '/engine.js',
  '/epilogue.js', '/faces.js', '/fair.js', '/format.js', '/houseboat.js',
  '/idol.js', '/key.js', '/lib.js', '/lighthouse.js', '/manor.js', '/map.js',
  '/mask.js', '/mirror.js', '/mood.js', '/neonbank.js', '/profile.js',
  '/save.js', '/slip.js', '/stage.js', '/starship.js', '/story.js',
  '/theme.js', '/timeline.js', '/timelines.js', '/torch.js', '/train.js',
  '/trial-data.js', '/validate.js', '/violin.js', '/wedding.js',
  '/favicon.svg', '/favicon.ico', '/favicon-32.png',
  '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      // tolerate a single missing file instead of failing the whole install
      Promise.all(CORE.map(u => c.add(u).catch(() => console.warn('SW skip:', u))))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request)
        .then(res => {
          if (res.ok && new URL(e.request.url).origin === location.origin) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => hit || caches.match('/index.html'));
      return hit || net;
    })
  );
});
