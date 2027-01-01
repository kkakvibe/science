/* 과학이랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'science-'로 시작하고, 옛 저장소를 지울 때도 'science-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'science-v27.01.01.15.39';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'splash/0de281.webp', 'splash/0e0802.webp', 'splash/321ca4.webp', 'splash/3832a3.webp', 'splash/3a54d9.webp', 'splash/6a108e.webp', 'splash/7ca7fa.webp', 'splash/7ff74a.webp', 'splash/a17b00.webp', 'splash/dongle.woff2'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["licenses/ofl-dongle.txt", "licenses/bsd-d3-celestial.txt", "licenses/apache-2.0.txt", "licenses/cc-by-sa-3.0.txt", "licenses/cc-by-2.0.txt", "licenses/cc-by-sa-4.0.txt", "licenses/cc-by-sa-2.0.txt", "licenses/cc-by-sa-2.5.txt", "licenses/cc-by-3.0.txt", "licenses/kogl-1.txt", "licenses/cc0-1.0.txt", "licenses/cc-by-4.0.txt", "licenses/cc-by-2.5.txt", "licenses/cc-by-sa-3.0-igo.txt", "friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "img/ant.webp", "img/apple.webp", "img/astronaut.webp", "img/ball.webp", "img/balloon.webp", "img/beach.webp", "img/bear.webp", "img/bed.webp", "img/bee.webp", "img/beetle.webp", "img/bell.webp", "img/bike.webp", "img/bird.webp", "img/blood.webp", "img/bluewhale.webp", "img/bone.webp", "img/book.webp", "img/box.webp", "img/brain.webp", "img/bread.webp", "img/bus.webp", "img/butterfly.webp", "img/cactus.webp", "img/cap.webp", "img/carrot.webp", "img/caterpillar.webp", "img/cherry.webp", "img/chestnut.webp", "img/chocolate.webp", "img/cloud.webp", "img/coat.webp", "img/coconut.webp", "img/coin.webp", "img/coral.webp", "img/crab.webp", "img/crayon.webp", "img/dog.webp", "img/dolphin.webp", "img/dress.webp", "img/drum.webp", "img/ear.webp", "img/egg.webp", "img/eye.webp", "img/fly.webp", "img/germ.webp", "img/gloves.webp", "img/grin.webp", "img/guitar.webp", "img/hand.webp", "img/heart.webp", "img/herb.webp", "img/house.webp", "img/ice.webp", "img/jelly.webp", "img/kick.webp", "img/kite.webp", "img/ladder.webp", "img/ladybug.webp", "img/log.webp", "img/lungs.webp", "img/meat.webp", "img/milk.webp", "img/mirror.webp", "img/mountain.webp", "img/muscle.webp", "img/nose.webp", "img/octopus.webp", "img/pants.webp", "img/paper.webp", "img/penguin.webp", "img/rain.webp", "img/rainbow.webp", "img/rice.webp", "img/rock.webp", "img/rocket.webp", "img/run.webp", "img/sauropod.webp", "img/scarf.webp", "img/shark.webp", "img/shell.webp", "img/ship.webp", "img/shirt.webp", "img/sit.webp", "img/skate.webp", "img/sleep.webp", "img/slide.webp", "img/sneeze.webp", "img/snow.webp", "img/snowman.webp", "img/soap.webp", "img/spider.webp", "img/spoon.webp", "img/sprout.webp", "img/squirrel.webp", "img/star.webp", "img/storm.webp", "img/sun.webp", "img/sunflower.webp", "img/sweat.webp", "img/swim.webp", "img/table.webp", "img/tent.webp", "img/tomato.webp", "img/tongue.webp", "img/toothbrush.webp", "img/tree.webp", "img/trex.webp", "img/tulip.webp", "img/turtle.webp", "img/umbrella.webp", "img/walk.webp", "img/water.webp", "img/watermelon.webp", "img/whale.webp", "img/window.webp", "photo/가을.webp", "photo/강.webp", "photo/개미.webp", "photo/갯벌.webp", "photo/거미.webp", "photo/건전지.webp", "photo/겨울.webp", "photo/계절.webp", "photo/고체.webp", "photo/공룡.webp", "photo/공룡_발자국.webp", "photo/관성.webp", "photo/구름.webp", "photo/그림자.webp", "photo/금성.webp", "photo/기름과_물.webp", "photo/기체.webp", "photo/기타.webp", "photo/깊은_바다.webp", "photo/꽃.webp", "photo/꿀벌.webp", "photo/나비.webp", "photo/나침반.webp", "photo/낮과_밤.webp", "photo/노을.webp", "photo/녹.webp", "photo/누리호.webp", "photo/눈.webp", "photo/다누리.webp", "photo/달.webp", "photo/달_구덩이.webp", "photo/달의_바다.webp", "photo/대왕고래.webp", "photo/도르래.webp", "photo/돋보기.webp", "photo/돌고래.webp", "photo/동지.webp", "photo/로켓.webp", "photo/마그마와_용암.webp", "photo/마찰력.webp", "photo/메아리.webp", "photo/명왕성.webp", "photo/목성.webp", "photo/무게중심.webp", "photo/무당벌레.webp", "photo/무지개.webp", "photo/문어.webp", "photo/뭉게구름.webp", "photo/민들레.webp", "photo/밀물.webp", "photo/바다.webp", "photo/바다거북.webp", "photo/바람.webp", "photo/바퀴.webp", "photo/배.webp", "photo/번개와_천둥.webp", "photo/번데기.webp", "photo/벨로키랍토르.webp", "photo/별.webp", "photo/별똥별.webp", "photo/보이저_1호.webp", "photo/봄.webp", "photo/부력.webp", "photo/불가사리.webp", "photo/브라키오사우루스.webp", "photo/블랙홀.webp", "photo/비.webp", "photo/비구름.webp", "photo/빗면.webp", "photo/빙하.webp", "photo/빛.webp", "photo/뿌리.webp", "photo/산호.webp", "photo/상어.webp", "photo/새털구름.webp", "photo/색깔.webp", "photo/석회동굴.webp", "photo/선인장.webp", "photo/소금물.webp", "photo/소나기구름.webp", "photo/소리굽쇠.webp", "photo/소행성.webp", "photo/수성.webp", "photo/수증기.webp", "photo/스위치.webp", "photo/스테고사우루스.webp", "photo/스피노사우루스.webp", "photo/썰물.webp", "photo/씨앗.webp", "photo/아르테미스_2호.webp", "photo/아폴로_11호.webp", "photo/안개.webp", "photo/안개구름.webp", "photo/안킬로사우루스.webp", "photo/애벌레.webp", "photo/액체.webp", "photo/양떼구름.webp", "photo/얼음.webp", "photo/여름.webp", "photo/열기구.webp", "photo/열매.webp", "photo/오로라.webp", "photo/온도계.webp", "photo/온천.webp", "photo/용수철.webp", "photo/우박.webp", "photo/우주_망원경.webp", "photo/우주복.webp", "photo/우주인.webp", "photo/우주정거장.webp", "photo/월식.webp", "photo/은하수.webp", "photo/이슬과_서리.webp", "photo/인공위성.webp", "photo/일식.webp", "photo/잎.webp", "photo/자석.webp", "photo/잠자리.webp", "photo/장수풍뎅이.webp", "photo/전구.webp", "photo/전기.webp", "photo/전선.webp", "photo/전자석.webp", "photo/주상절리.webp", "photo/줄기.webp", "photo/중력.webp", "photo/지구.webp", "photo/지레.webp", "photo/지진.webp", "photo/지진해일.webp", "photo/지하수.webp", "photo/천왕성.webp", "photo/춘분과_추분.webp", "photo/콘센트.webp", "photo/태풍.webp", "photo/토성.webp", "photo/퇴적암.webp", "photo/트리케라톱스.webp", "photo/티라노사우루스.webp", "photo/파도.webp", "photo/파라사우롤로푸스.webp", "photo/파란_하늘.webp", "photo/파리지옥.webp", "photo/펭귄.webp", "photo/프리즘.webp", "photo/프테라노돈.webp", "photo/해마.webp", "photo/해왕성.webp", "photo/해파리.webp", "photo/햇무리구름.webp", "photo/현무암.webp", "photo/혜성.webp", "photo/화강암.webp", "photo/화산.webp", "photo/화석.webp", "photo/화성.webp", "photo/화성_탐사차.webp", "photo/힘.webp", "snd/fx-0.wav", "snd/fx-1.wav", "snd/fx-2.wav", "snd/fx-5.wav", "snd/fx-7.wav", "snd/fx-start.wav"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('science-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('science-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd|flags|photo)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
