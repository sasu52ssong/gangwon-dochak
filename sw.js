/* 강원도착 PWA 서비스워커 — 앱 셸 오프라인 캐시 */
const CACHE = 'gangwon-dochak-v32';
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
  './img/cheorwon-goseokjeong.webp',
  './img/cheorwon-jiktang.webp',
  './img/cheorwon-nodong.webp',
  './img/chuncheon-cablecar.webp',
  './img/chuncheon-dakgalbi.webp',
  './img/chuncheon-skywalk.webp',
  './img/donghae-chuam.webp',
  './img/donghae-dojebi.webp',
  './img/donghae-mukho.webp',
  './img/gangneung-anmok.webp',
  './img/gangneung-chodang.webp',
  './img/gangneung-gyeongpo.webp',
  './img/goseong-cheonggan.webp',
  './img/hajodae.jpg',
  './img/hoengseong-beef.webp',
  './img/hoengseong-taegi.webp',
  './img/hoengseong-wellihilli.webp',
  './img/hongcheon-market.webp',
  './img/hongcheon-sutaesa.webp',
  './img/hongcheon-vivaldi.webp',
  './img/hwacheon-festival.webp',
  './img/hwacheon-paroho.webp',
  './img/hwacheon-peace.webp',
  './img/hwajinpo.jpg',
  './img/inje-birch.webp',
  './img/inje-market.webp',
  './img/inje-raft.webp',
  './img/jeongseon-byeongbang.webp',
  './img/jeongseon-high1.webp',
  './img/jeongseon-market.webp',
  './img/market.jpg',
  './img/naksansa.jpg',
  './img/pyeongchang-balwang.webp',
  './img/pyeongchang-sheep.webp',
  './img/pyeongchang-woljeongsa.webp',
  './img/samcheok-hwanseon.webp',
  './img/samcheok-jangho.webp',
  './img/samcheok-jukseo.webp',
  './img/sokcho-seorak.webp',
  './img/sokcho-yeongrang.webp',
  './img/surfyy.jpg',
  './img/taebaek-danggol.webp',
  './img/taebaek-hwangji.webp',
  './img/taebaek-museum.webp',
  './img/tongil.jpg',
  './img/wonju-market.webp',
  './img/wonju-museum.webp',
  './img/wonju-sogeum.webp',
  './img/yanggu-center.webp',
  './img/yanggu-dutayeon.webp',
  './img/yanggu-park.webp',
  './img/yeongwol-bando.webp',
  './img/yeongwol-byulmaro.webp',
  './img/yeongwol-cheongnyeongpo.webp',
  './img/new-v32-chuncheon-art-museum.webp',
  './img/new-v32-chuncheon-leesangwon.webp',
  './img/new-v32-chuncheon-puppet-theater.webp',
  './img/new-v32-chuncheon-water-museum.webp',
  './img/new-v32-donghae-visitor-center.webp',
  './img/new-v32-gangneung-art-museum.webp',
  './img/new-v32-gangneung-chamsori.webp',
  './img/new-v32-gangneung-time-museum.webp',
  './img/new-v32-hongcheon-art-museum.webp',
  './img/new-v32-hongcheon-museum.webp',
  './img/new-v32-hwacheon-coffee-museum.webp',
  './img/new-v32-inje-jinburyeong-art.webp',
  './img/new-v32-inje-naeseorak-art.webp',
  './img/new-v32-inje-rural-museum.webp',
  './img/new-v32-jeongseon-arirang-museum.webp',
  './img/new-v32-pyeongchang-blue-canyon.webp',
  './img/new-v32-pyeongchang-hangang-origin.webp',
  './img/new-v32-pyeongchang-mui-art.webp',
  './img/new-v32-pyeongchang-sillok.webp',
  './img/new-v32-pyeongchang-vienna-doll.webp',
  './img/new-v32-samcheok-city-museum.webp',
  './img/new-v32-samcheok-dogye-glass.webp',
  './img/new-v32-samcheok-science-kids.webp',
  './img/new-v32-sokcho-alive-heart.webp',
  './img/new-v32-sokcho-balhae.webp',
  './img/new-v32-sokcho-cheoksan.webp',
  './img/new-v32-sokcho-city-museum.webp',
  './img/new-v32-sokcho-owl-house.webp',
  './img/new-v32-taebaek-experience-park.webp',
  './img/new-v32-taebaek-safetown-365.webp',
  './img/new-v32-wonju-mureung-museum.webp',
  './img/new-v32-yangyang-energy-farm.webp',
  './img/new-v32-yangyang-oceanplay.webp',
  './img/new-v32-yangyang-osaek-spring.webp',
  './img/new-v32-yeongwol-jcube-art.webp',
  './img/new-v32-yeongwol-religion-art.webp',
  './img/v24-cheorwon-act-ea8d11.webp',
  './img/v24-cheorwon-eat-40c7e6.webp',
  './img/v24-cheorwon-eat-546d56.webp',
  './img/v24-cheorwon-eat-9bf5ca.webp',
  './img/v24-cheorwon-eat-aa10d3.webp',
  './img/v24-cheorwon-eat-b5f228.webp',
  './img/v24-cheorwon-spot-03f186.webp',
  './img/v24-cheorwon-spot-077306.webp',
  './img/v24-cheorwon-spot-0a0e2b.webp',
  './img/v24-cheorwon-spot-55e587.webp',
  './img/v24-cheorwon-spot-d8459d.webp',
  './img/v24-cheorwon-spot-e1d351.webp',
  './img/v24-cheorwon-spot-ff22e7.webp',
  './img/v24-cheorwon-stay-070b33.webp',
  './img/v24-chuncheon-act-2d24e1.webp',
  './img/v24-chuncheon-act-48c975.webp',
  './img/v24-chuncheon-stay-05abcb.webp',
  './img/v24-chuncheon-stay-f34a5d.webp',
  './img/v24-donghae-act-d7b44f.webp',
  './img/v24-donghae-stay-a2174d.webp',
  './img/v24-gangneung-act-8e5028.webp',
  './img/v24-gangneung-stay-de6b35.webp',
  './img/v24-goseong-act-2594cc.webp',
  './img/v24-goseong-act-36d318.webp',
  './img/v24-goseong-stay-c20223.webp',
  './img/v24-goseong-stay-ccd8db.webp',
  './img/v24-hoengseong-act-e729c5.webp',
  './img/v24-hoengseong-stay-bb4abd.webp',
  './img/v24-hongcheon-act-f0604c.webp',
  './img/v24-hongcheon-stay-b1530a.webp',
  './img/v24-hwacheon-act-659435.webp',
  './img/v24-hwacheon-eat-326a5c.webp',
  './img/v24-hwacheon-eat-54d184.webp',
  './img/v24-hwacheon-eat-5a6c99.webp',
  './img/v24-hwacheon-eat-718bd6.webp',
  './img/v24-hwacheon-eat-fcf83f.webp',
  './img/v24-hwacheon-spot-268353.webp',
  './img/v24-hwacheon-spot-7d713f.webp',
  './img/v24-hwacheon-spot-85d50c.webp',
  './img/v24-hwacheon-spot-9cfc2a.webp',
  './img/v24-hwacheon-spot-b7e0f3.webp',
  './img/v24-hwacheon-spot-bfafe7.webp',
  './img/v24-hwacheon-spot-d4c005.webp',
  './img/v24-hwacheon-stay-f549ac.webp',
  './img/v24-inje-act-4e70b5.webp',
  './img/v24-inje-act-e1d13e.webp',
  './img/v24-inje-stay-79e357.webp',
  './img/v24-inje-stay-96a988.webp',
  './img/v24-jeongseon-act-0706ba.webp',
  './img/v24-jeongseon-act-cc54dc.webp',
  './img/v24-jeongseon-stay-d1d328.webp',
  './img/v24-pyeongchang-act-07b6a0.webp',
  './img/v24-pyeongchang-act-22a49c.webp',
  './img/v24-pyeongchang-stay-4f67d2.webp',
  './img/v24-pyeongchang-stay-b6e222.webp',
  './img/v24-samcheok-act-529a4d.webp',
  './img/v24-samcheok-act-baf954.webp',
  './img/v24-samcheok-stay-20f3e9.webp',
  './img/v24-samcheok-stay-c17b5e.webp',
  './img/v24-sokcho-act-45626e.webp',
  './img/v24-sokcho-stay-119658.webp',
  './img/v24-taebaek-act-886c97.webp',
  './img/v24-taebaek-stay-26418c.webp',
  './img/v24-wonju-act-7c5842.webp',
  './img/v24-wonju-stay-8142cd.webp',
  './img/v24-yanggu-act-b77c79.webp',
  './img/v24-yanggu-eat-3afdc2.webp',
  './img/v24-yanggu-eat-73a85b.webp',
  './img/v24-yanggu-eat-bacb17.webp',
  './img/v24-yanggu-eat-f2cba2.webp',
  './img/v24-yanggu-eat-f8ef07.webp',
  './img/v24-yanggu-spot-57d5d3.webp',
  './img/v24-yanggu-spot-6cd97f.webp',
  './img/v24-yanggu-spot-6f9302.webp',
  './img/v24-yanggu-spot-8ffde2.webp',
  './img/v24-yanggu-spot-a31368.webp',
  './img/v24-yanggu-spot-a8c4f2.webp',
  './img/v24-yanggu-spot-d326ae.webp',
  './img/v24-yangyang-act-4d44d8.webp',
  './img/v24-yangyang-act-d42f68.webp',
  './img/v24-yangyang-stay-4a076e.webp',
  './img/v24-yeongwol-act-524f3a.webp',
  './img/v24-yeongwol-eat-056517.webp',
  './img/v24-yeongwol-eat-25f99d.webp',
  './img/v24-yeongwol-eat-2d7fce.webp',
  './img/v24-yeongwol-eat-4d5590.webp',
  './img/v24-yeongwol-eat-c03486.webp',
  './img/v24-yeongwol-spot-38cb43.webp',
  './img/v24-yeongwol-spot-6bf5b2.webp',
  './img/v24-yeongwol-spot-8d4ac5.webp',
  './img/v24-yeongwol-spot-97b25a.webp',
  './img/v24-yeongwol-spot-c73ec3.webp',
  './img/v24-yeongwol-spot-cfa73b.webp',
  './img/v24-yeongwol-stay-68bc84.webp',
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
