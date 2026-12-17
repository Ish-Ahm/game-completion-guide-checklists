// Bump CACHE (a version like 1.3.0) whenever any file changes, so phones pick up the new version.
const CACHE = "checklists-v1.4.25";
const FILES = [
  "./",
  "manifest.json",
  "img/icons/steam-trophy.svg",
  "sync.js",
  "steam-sync.js",
  "steam-map.json",
  "icon-192.png",
  "icon-512.png",
  "img/cards/re4.webp",
  "img/cards/gta4.webp",
  "img/cards/p4g.webp",
  "img/cards/halo-mcc.webp",
  "img/cards/vanquish.webp",
  "img/cards/dmc1.webp",
  "img/cards/sunset-overdrive.webp",
  "img/cards/stick-of-truth.webp",
  "img/cards/re7.webp",
  "img/cards/ace-attorney-trilogy.webp",
  "img/cards/ac-syndicate.webp",
  "img/cards/metal-gear-solid.webp",
  "img/cards/mgs2.webp",
  "img/cards/re8.webp",
  "img/cards/re2.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-loadout-no-training.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-loadout-training.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-menu.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-raccoon-1-map.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-raccoon-1.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-raccoon-2-map.webp",
  "img/guides/re2/re2-gs-forgotten-soldier-raccoon-2.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-loadout-no-training.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-loadout-training.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-menu.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-1-map.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-1.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-2-map.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-2.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-3-map.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-3.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-4-map.webp",
  "img/guides/re2/re2-gs-no-time-to-mourn-raccoon-4.webp",
  "img/guides/re2/re2-gs-no-way-out-loadout-no-training.webp",
  "img/guides/re2/re2-gs-no-way-out-loadout-training.webp",
  "img/guides/re2/re2-gs-no-way-out-menu.webp",
  "img/guides/re2/re2-gs-no-way-out-raccoon-1.webp",
  "img/guides/re2/re2-gs-runaway-loadout-no-training.webp",
  "img/guides/re2/re2-gs-runaway-loadout-training.webp",
  "img/guides/re2/re2-gs-runaway-menu.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-1-map.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-1.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-2-map.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-2.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-3-map.webp",
  "img/guides/re2/re2-gs-runaway-raccoon-3.webp",
  "img/cards/borderlands-1.webp",
  "img/guides/borderlands-1/borderlands-1-base-map-pandora.webp",
  "img/guides/borderlands-1/borderlands-1-base-map-treachers-landing-boat.webp",
  "img/guides/borderlands-1/borderlands-1-ned-map-jakobs-cove.webp",
  "img/guides/borderlands-1/borderlands-1-ned-map-tk-baha.webp",
  "img/cards/mouse-pi-for-hire.webp",
  "img/cards/unpacking.webp",
  "img/guides/unpacking/unpacking-1997-music-player.webp",
  "img/guides/unpacking/unpacking-1997-rubiks-cube.webp",
  "img/guides/unpacking/unpacking-2004-cookie-jar.webp",
  "img/guides/unpacking/unpacking-2004-mannequin.webp",
  "img/guides/unpacking/unpacking-2004-toaster-in-tub.webp",
  "img/guides/unpacking/unpacking-2007-console.webp",
  "img/guides/unpacking/unpacking-2007-hat-on-mannequin.webp",
  "img/guides/unpacking/unpacking-2010-coffee-equipment.webp",
  "img/guides/unpacking/unpacking-2010-underwear-drawer.webp",
  "img/guides/unpacking/unpacking-2012-unicorn-poster.webp",
  "img/guides/unpacking/unpacking-2013-fridge-magnets.webp",
  "img/guides/unpacking/unpacking-2013-microwave.webp",
  "img/guides/unpacking/unpacking-2015-tiger-and-pig.webp",
  "img/guides/unpacking/unpacking-2018-baby-blocks.webp",
  "img/cards/escapists-2.webp",
  "img/guides/escapists-2/escapists-2-base-centre-perks-instruments.webp",
  "img/guides/escapists-2/escapists-2-base-multiplayer-area-passage.webp",
  "img/guides/escapists-2/escapists-2-big-top-nero-location-map.webp",
  "img/guides/escapists-2/escapists-2-transport-air-force-con-escape-point.webp",
  "img/guides/escapists-2/escapists-2-transport-cougar-creek-escape-point.webp",
  "img/guides/escapists-2/escapists-2-transport-hms-orca-escape-point.webp",
  "img/guides/escapists-2/escapists-2-wicked-ward-ghost-route.webp",
  "img/cards/cod-mw1-remastered.webp",
  "img/cards/lego-incredibles.webp",
  "img/cards/powerwash-simulator.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-ancient-statue-bucket-1.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-ancient-statue-bucket-2.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-ancient-statue-bucket-3.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-ancient-statue-bucket-4.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-back-garden-stepping-stones.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-bungalow-gutters-last-todo.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-drill-head-front-gripper.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-fairground-coconut-stall.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-helter-skelter-stairs-gnome.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-mars-rover-mystery-hatch.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-penny-farthing-stepladder.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-playground-football-stegoslide.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-shoe-house-sole-last-todo.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-shoe-house-sole.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-skatepark-bowl-ball.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-subway-advert-board-1.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-subway-advert-board-2.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-subway-advert-board-3.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-subway-advert-board-4.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-temple-roof-gnome.webp",
  "img/guides/powerwash-simulator/powerwash-simulator-washroom-toilets-last-todo.webp",
  "img/cards/powerwash-simulator-2.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-bandstand-hatch.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-car-and-trailer-satellite-dish.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-fun-house-giant-piano.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-fun-house-rotating-floor-disc.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-gas-station-playground-ball.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-home-base-cat-bubbles.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-home-base-cat-squeak.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-home-base-cat-ulysses.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-shooting-gallery-bigfoot-target.webp",
  "img/guides/powerwash-simulator-2/powerwash-simulator-2-town-floats-mouse.webp",
  "img/cards/lego-harry-potter-collection.webp",
  "img/cards/lego-avengers.webp",
  "img/cards/lego-marvel-super-heroes.webp",
  "img/cards/lego-star-wars-skywalker-saga.webp",
  "img/logos/lego-harry-potter-collection.webp",
  "img/banners/lego-harry-potter-collection.webp",
  "img/guides/lego-harry-potter-collection/lego-harry-potter-collection-gringotts-become-a-builder.webp",
  "img/guides/lego-harry-potter-collection/lego-harry-potter-collection-hagrids-garden-grandfather-clock.webp",
  "img/guides/lego-harry-potter-collection/lego-harry-potter-collection-hogwarts-library-door.webp",
  "img/guides/lego-harry-potter-collection/lego-harry-potter-collection-quibbler-dispenser.webp",
  "img/guides/lego-harry-potter-collection/lego-harry-potter-collection-red-cap-mushrooms.webp",
  "img/logos/lego-avengers.webp",
  "img/banners/lego-avengers.webp",
  "img/logos/lego-marvel-super-heroes.webp",
  "img/banners/lego-marvel-super-heroes.webp",
  "img/logos/lego-star-wars-skywalker-saga.webp",
  "img/banners/lego-star-wars-skywalker-saga.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-galaxy-map.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-gnk-droid.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-minikit.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-missions-tab-trials.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-pause-character-counter.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-pause-kyber-brick-counter.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-pause-level-challenges-counter.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-tie-fighter.webp",
  "img/guides/lego-star-wars-skywalker-saga/lego-star-wars-skywalker-saga-upgrades-menu.webp",
  "img/cards/dead-rising-deluxe-remaster.webp",
  "img/logos/dead-rising-deluxe-remaster.webp",
  "img/banners/dead-rising-deluxe-remaster.webp",
  "img/cards/black-mesa.webp",
  "img/logos/black-mesa.webp",
  "img/banners/black-mesa.webp",
  "img/cards/half-life-2.webp",
  "img/logos/half-life-2.webp",
  "img/banners/half-life-2.webp"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) return; // never cache the sync API
  if (url.origin === location.origin) {
    // Cache-first for our own files; fall back to the network and keep a copy.
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => req.mode === "navigate" ? caches.match("./") : Response.error()))
    );
  } else if (url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    // Web fonts used by some checklists: cached on first use so they work offline too.
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
  }
});
