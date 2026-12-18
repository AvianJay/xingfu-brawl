const CACHE_VERSION="6057aa9ee5cecd5a";
const PRECACHE=[
  "app.css",
  "assets/cuts/cangge.png",
  "assets/cuts/chelsea.png",
  "assets/cuts/chengcheng.png",
  "assets/cuts/guangshun.png",
  "assets/cuts/guoshi.png",
  "assets/cuts/junbao.png",
  "assets/cuts/tim.png",
  "assets/cuts/xiaoqi.png",
  "assets/cuts/yingzhu.png",
  "assets/cuts/zhizhi.png",
  "assets/voice/cc_atk.mp3",
  "assets/voice/cc_ult.mp3",
  "assets/voice/gs_ult.mp3",
  "assets/voice/yz_late.mp3",
  "assets/voice/yz_open.mp3",
  "assets/voice/yz_tui.mp3",
  "assets/voice/yz_ult.mp3",
  "audio/effects.js",
  "audio/music.js",
  "audio/voices.js",
  "engine/base.js",
  "engine/input.js",
  "engine/loop.js",
  "game/characters.js",
  "game/chelsea-zhizhi.js",
  "game/chengcheng.js",
  "game/combat.js",
  "game/cosmetics.js",
  "game/dice.js",
  "game/rhythm.js",
  "game/simulation.js",
  "game/skills.js",
  "game/state.js",
  "game/tim-xiaoqi.js",
  "graphics/characters.js",
  "graphics/chelsea-zhizhi.js",
  "graphics/chengcheng.js",
  "graphics/hud.js",
  "graphics/scene.js",
  "graphics/specials.js",
  "graphics/tim-xiaoqi.js",
  "icons/app-192.png",
  "icons/app-512.png",
  "icons/mask-512.png",
  "icons/touch-180.png",
  "index.html",
  "install-event.js",
  "main.js",
  "manifest.webmanifest",
  "network/account.js",
  "network/channels.js",
  "network/chat.js",
  "network/config.js",
  "network/friends.js",
  "network/lobby.js",
  "network/match.js",
  "network/presence.js",
  "network/session.js",
  "network/transport.js",
  "platform/layout.js",
  "platform/preferences.js",
  "platform/pwa.js",
  "platform/start.js",
  "platform/taps.js",
  "platform/viewport.js",
  "screens/actions.js",
  "screens/admin.js",
  "screens/bindings.js",
  "screens/fullscreen.js",
  "screens/menu.js",
  "screens/moderation.js",
  "screens/results.js",
  "screens/shop.js",
  "session.js",
  "story/battle.js",
  "story/chapters.js",
  "story/dialogue.js",
  "story/hero.js",
  "story/unlocks.js",
  "styles/arcade.css",
  "styles/battle.css",
  "styles/controllers.css",
  "styles/dialogs.css",
  "styles/foundation.css",
  "styles/mobile.css",
  "styles/overlays.css",
  "styles/screens.css",
  "world/backgrounds.js"
];
// Constants CACHE_VERSION and PRECACHE are injected from the build manifest.
const base = self.registration.scope;
const prefix = "xfb-static:" + base + ":";
const cacheName = prefix + CACHE_VERSION;
const allowed = new Set(PRECACHE.map((p) => new URL(p, base).href));
const entry = new URL("index.html", base).href;
self.addEventListener("install", (event) => {
  // No skipWaiting. An update must not replace a running match.
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          [...allowed].map((url) => new Request(url, { cache: "reload", credentials: "same-origin" })),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((k) => k.startsWith(prefix) && k !== cacheName).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("Range") || req.headers.has("Authorization")) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  let key = url.href;
  if (
    req.mode === "navigate" &&
    (url.pathname === new URL(base).pathname || url.pathname === new URL(entry).pathname)
  )
    key = entry;
  // Never use a broad catch-all on authenticated or realtime traffic.
  if (!allowed.has(key)) return;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => (await cache.match(key)) || fetch(req)),
  );
});
