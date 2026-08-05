// =============================================================
// SERVICE WORKER — Balance de Gastos PWA
// Versión: actualizar este número para forzar re-caché
// =============================================================
const CACHE_NAME = 'balance-gastos-v1';

// Todos los recursos a cachear para uso offline
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  // CDN: Google Fonts
  'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap',
  // CDN: Font Awesome
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.woff2',
  // CDN: Chart.js
  'https://cdn.jsdelivr.net/npm/chart.js'
];

// ── INSTALL: cachear todos los recursos al instalar ──────────
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Cacheando recursos de la app...');
      // Cachear recursos propios de forma garantizada
      const localAssets = ['./', './index.html', './styles.css', './app.js', './manifest.json'];
      return cache.addAll(localAssets).then(() => {
        // Intentar cachear CDN (puede fallar si no hay internet, está OK)
        const cdnAssets = ASSETS_TO_CACHE.filter(url => url.startsWith('http'));
        return Promise.allSettled(cdnAssets.map(url =>
          cache.add(url).catch(err => console.warn('[SW] No se pudo cachear CDN:', url))
        ));
      });
    }).then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: limpiar cachés viejas ─────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[SW] Eliminando caché antigua:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// ── FETCH: estrategia Cache-First con fallback a red ─────────
self.addEventListener('fetch', (event) => {
  // Ignorar requests que no sean GET o sean de extensiones del browser
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Recurso en caché: devolver inmediatamente (offline funciona)
        return cachedResponse;
      }

      // No está en caché: buscar en la red y guardar en caché
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }

        // Guardar en caché para el próximo uso offline
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });

        return networkResponse;
      }).catch(() => {
        // Sin red y sin caché: mostrar página de error offline si es una navegación
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
