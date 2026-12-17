/* 강원도착 PWA 서비스워커 — 앱 셸 오프라인 캐시 */
const CACHE = 'gangwon-dochak-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-32.png',
  './img/beach.jpg',
  './img/cheongcho.jpg',
  './img/hajodae.jpg',
  './img/hwajinpo.jpg',
  './img/market.jpg',
  './img/naksansa.jpg',
  './img/surfyy.jpg',
  './img/tongil.jpg',
  './chars/cheorwon.webp',
  './chars/chuncheon.webp',
  './chars/donghae.webp',
  './chars/gangneung.webp',
  './chars/goseong.webp',
  './chars/hoengseong.webp',
  './chars/hongcheon.webp',
  './chars/hwacheon.webp',
  './chars/inje.webp',
  './chars/jeongseon.webp',
  './chars/pyeongchang.webp',
  './chars/samcheok.webp',
  './chars/sokcho.webp',
  './chars/taebaek.webp',
  './chars/wonju.webp',
  './chars/yanggu.webp',
  './chars/yangyang.webp',
  './chars/yeongwol.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 페이지 이동: 네트워크 우선, 실패하면 캐시된 셸로
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // 정적 자원: 캐시 우선, 없으면 받아서 캐시
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
    })
  );
});
