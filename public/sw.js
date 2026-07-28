const CACHE_NAME = 'sotaycoithi-nextjs-v2';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.ico',
  '/file.svg',
  '/globe.svg',
  '/next.svg',
  '/vercel.svg',
  '/window.svg'
];

// 1. Install: Lưu trữ các tài nguyên tĩnh cơ bản
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

// 2. Activate: Dọn dẹp cache cũ
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      })
    )).then(() => self.clients.claim())
  );
});

// 3. Fetch: Xử lý cache và network động cho Next.js
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  // Chỉ xử lý GET request từ cùng domain (Bỏ qua API Firebase, Google, Cloudflare Insights, v.v.)
  if (req.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  const isLocalDev = ['localhost', '127.0.0.1', '::1'].includes(url.hostname);

  // Next dev dùng tên chunk ổn định, nên cache-first sẽ giữ UI cũ trên localhost.
  if (isLocalDev && url.pathname.startsWith('/_next/')) {
    event.respondWith(fetch(req));
    return;
  }

  // A. Điều hướng trang (HTML pages): Network-First
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(networkRes => {
          if (networkRes && networkRes.ok) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, resClone));
          }
          return networkRes;
        })
        .catch(() => caches.match(req)) // Nếu mất mạng -> Fallback dùng bản cache gần nhất
    );
    return;
  }

  // B. Next.js Static Assets (_next/static): Cache-First
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(req).then(cachedRes => {
        if (cachedRes) return cachedRes;
        return fetch(req).then(networkRes => {
          if (networkRes && networkRes.ok) {
            const resClone = networkRes.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, resClone));
          }
          return networkRes;
        });
      })
    );
    return;
  }

  // C. Các tài nguyên tĩnh khác (Images, Fonts, CSS): Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then(cachedRes => {
      const fetchPromise = fetch(req).then(networkRes => {
        if (networkRes && networkRes.ok) {
          const resClone = networkRes.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, resClone));
        }
        return networkRes;
      }).catch(() => null);

      return cachedRes || fetchPromise.then(res => res || fetch(req));
    })
  );
});
