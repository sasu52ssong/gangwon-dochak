/* 강원도착 PWA 서비스워커 — 앱 셸 오프라인 캐시 */
const CACHE = 'gangwon-dochak-v14';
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
  './img/extra/cheorwon-baengma.webp',
  './img/extra/cheorwon-dopian.webp',
  './img/extra/cheorwon-jusangjeolri.webp',
  './img/extra/cheorwon-peace.webp',
  './img/extra/cheorwon-sambuyeon.webp',
  './img/extra/cheorwon-soisan.webp',
  './img/extra/cheorwon-sundam.webp',
  './img/extra/chuncheon-animation.webp',
  './img/extra/chuncheon-cheongpyeongsa.webp',
  './img/extra/chuncheon-deungseon.webp',
  './img/extra/chuncheon-gangchonrail.webp',
  './img/extra/chuncheon-gongjicheon.webp',
  './img/extra/chuncheon-gugok.webp',
  './img/extra/chuncheon-kimyujeong.webp',
  './img/extra/chuncheon-mullegil.webp',
  './img/extra/chuncheon-namiseom.webp',
  './img/extra/chuncheon-soyangdam.webp',
  './img/extra/chuncheon-uiam-sky.webp',
  './img/extra/donghae-cheongok.webp',
  './img/extra/donghae-dojebi-harang.webp',
  './img/extra/donghae-gamchusa.webp',
  './img/extra/donghae-hanseom.webp',
  './img/extra/donghae-mangsang.webp',
  './img/extra/donghae-mukho-lighthouse.webp',
  './img/extra/donghae-mureung-byeol.webp',
  './img/extra/donghae-mureung.webp',
  './img/extra/donghae-nongol.webp',
  './img/extra/donghae-samhwasa.webp',
  './img/extra/donghae-yongchu.webp',
  './img/extra/gangneung-anbandegi.webp',
  './img/extra/gangneung-buchaebawi.webp',
  './img/extra/gangneung-daegwallyeong.webp',
  './img/extra/gangneung-gyeongpodae.webp',
  './img/extra/gangneung-haejung.webp',
  './img/extra/gangneung-haslla.webp',
  './img/extra/gangneung-jeongdongjin-beach.webp',
  './img/extra/gangneung-jumunjin.webp',
  './img/extra/gangneung-ojukheon.webp',
  './img/extra/gangneung-seongyojang.webp',
  './img/extra/gangneung-sogeumgang.webp',
  './img/extra/gangneung-yeongjin.webp',
  './img/extra/goseong-ayajin.webp',
  './img/extra/goseong-baekdo.webp',
  './img/extra/goseong-baekseom.webp',
  './img/extra/goseong-bongpo.webp',
  './img/extra/goseong-cheonhakjeong.webp',
  './img/extra/goseong-daejin.webp',
  './img/extra/goseong-hwaamsa.webp',
  './img/extra/goseong-neungpadae.webp',
  './img/extra/goseong-songjiho.webp',
  './img/extra/goseong-wanggok.webp',
  './img/extra/hoengseong-birch-museum.webp',
  './img/extra/hoengseong-cheongtaesan.webp',
  './img/extra/hoengseong-goradei.webp',
  './img/extra/hoengseong-luge.webp',
  './img/extra/hoengseong-noah.webp',
  './img/extra/hoengseong-sindae.webp',
  './img/extra/hongcheon-alpaca.webp',
  './img/extra/hongcheon-ginkgo.webp',
  './img/extra/hongcheon-gongjak.webp',
  './img/extra/hongcheon-life-science.webp',
  './img/extra/hongcheon-palbong.webp',
  './img/extra/hongcheon-saldun.webp',
  './img/extra/hongcheon-yongso.webp',
  './img/extra/hwacheon-bimok.webp',
  './img/extra/hwacheon-bungeo.webp',
  './img/extra/hwacheon-folk-museum.webp',
  './img/extra/hwacheon-ggeomeok.webp',
  './img/extra/hwacheon-gwangdeok.webp',
  './img/extra/hwacheon-lotus.webp',
  './img/extra/inje-baekdam-valley.webp',
  './img/extra/inje-baekdamsa.webp',
  './img/extra/inje-bangtaesan.webp',
  './img/extra/inje-eulji.webp',
  './img/extra/inje-gombaeryeong.webp',
  './img/extra/inje-jindong.webp',
  './img/extra/inje-manhae.webp',
  './img/extra/inje-sibiseonnyeotang.webp',
  './img/extra/inje-speedium.webp',
  './img/extra/jeongseon-arari.webp',
  './img/extra/jeongseon-auraji.webp',
  './img/extra/jeongseon-gariwang.webp',
  './img/extra/jeongseon-hwaamcave.webp',
  './img/extra/jeongseon-hwaamspring.webp',
  './img/extra/jeongseon-molundae.webp',
  './img/extra/jeongseon-railbike.webp',
  './img/extra/jeongseon-sogeumgang.webp',
  './img/extra/pyeongchang-bongpyeong.webp',
  './img/extra/pyeongchang-botanic-garden.webp',
  './img/extra/pyeongchang-botanic.webp',
  './img/extra/pyeongchang-hyo-seok-moon.webp',
  './img/extra/pyeongchang-leehyoseok.webp',
  './img/extra/pyeongchang-samyang.webp',
  './img/extra/pyeongchang-sangwonsa.webp',
  './img/extra/pyeongchang-yukbaek.webp',
  './img/extra/samcheok-chogok.webp',
  './img/extra/samcheok-daegeum.webp',
  './img/extra/samcheok-deokpung.webp',
  './img/extra/samcheok-haesindang.webp',
  './img/extra/samcheok-mugeonri.webp',
  './img/extra/samcheok-naepyeong.webp',
  './img/extra/samcheok-yonghwa.webp',
  './img/extra/sokcho-cheonbul.webp',
  './img/extra/sokcho-expotower.webp',
  './img/extra/sokcho-hakmujeong.webp',
  './img/extra/sokcho-lighthouse.webp',
  './img/extra/sokcho-mountainmuseum.webp',
  './img/extra/sokcho-seorak-sunrise.webp',
  './img/extra/sokcho-ulsanbawi.webp',
  './img/extra/sokcho-yeonggeumjeong.webp',
  './img/extra/taebaek-coalmuseum.webp',
  './img/extra/taebaek-geomnyongso.webp',
  './img/extra/taebaek-gumunso.webp',
  './img/extra/taebaek-maebongsan.webp',
  './img/extra/taebaek-tongri.webp',
  './img/extra/taebaek-yongyeon.webp',
  './img/extra/wonju-bangye.webp',
  './img/extra/wonju-chiak.webp',
  './img/extra/wonju-chilbong.webp',
  './img/extra/wonju-gamyeong.webp',
  './img/extra/wonju-ganhyeon.webp',
  './img/extra/wonju-geumdae.webp',
  './img/extra/wonju-guryongsa.webp',
  './img/extra/wonju-hanji.webp',
  './img/extra/wonju-sangwonsa.webp',
  './img/extra/yanggu-botanic.webp',
  './img/extra/yanggu-gwangchi.webp',
  './img/extra/yanggu-peninsula.webp',
  './img/extra/yanggu-porcelain.webp',
  './img/extra/yanggu-sangmuryong.webp',
  './img/extra/yangyang-jukdo.webp',
  './img/extra/yangyang-micheongol.webp',
  './img/extra/yangyang-naksanbeach.webp',
  './img/extra/yangyang-namae-sky.webp',
  './img/extra/yangyang-osaek.webp',
  './img/extra/yangyang-songibeach.webp',
  './img/extra/yangyang-songivalley.webp',
  './img/extra/yeongwol-eomdun.webp',
  './img/extra/yeongwol-gossi.webp',
  './img/extra/yeongwol-jangneung.webp',
  './img/extra/yeongwol-panun.webp',
  './img/extra/yeongwol-seondol.webp',
  './img/extra/yeongwol-yeonha.webp',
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
