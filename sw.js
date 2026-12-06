// Offline support for Sìshēng Tone Coach.
// The page itself is fetched network-first so updates arrive as soon as you're online;
// app files are cache-first; Google Fonts are kept for offline use once loaded.
const VERSION = "v2";
const SHELL = `shell-${VERSION}`;
const RUNTIME = `runtime-${VERSION}`;
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  // Native recordings from audio-cmn (CC BY-SA, see audio/CREDITS.md)
  "./audio/syl/ba1.mp3",
  "./audio/syl/ba2.mp3",
  "./audio/syl/ba3.mp3",
  "./audio/syl/ba4.mp3",
  "./audio/syl/fei1.mp3",
  "./audio/syl/fei2.mp3",
  "./audio/syl/fei3.mp3",
  "./audio/syl/fei4.mp3",
  "./audio/syl/hao3.mp3",
  "./audio/syl/ma1.mp3",
  "./audio/syl/ma2.mp3",
  "./audio/syl/ma3.mp3",
  "./audio/syl/ma4.mp3",
  "./audio/syl/qi1.mp3",
  "./audio/syl/qi2.mp3",
  "./audio/syl/qi3.mp3",
  "./audio/syl/qi4.mp3",
  "./audio/syl/qu4.mp3",
  "./audio/syl/shi1.mp3",
  "./audio/syl/shi2.mp3",
  "./audio/syl/shi3.mp3",
  "./audio/syl/shi4.mp3",
  "./audio/syl/shu1.mp3",
  "./audio/syl/tang1.mp3",
  "./audio/syl/tang2.mp3",
  "./audio/syl/tang3.mp3",
  "./audio/syl/tang4.mp3",
  "./audio/syl/wen1.mp3",
  "./audio/syl/wen2.mp3",
  "./audio/syl/wen3.mp3",
  "./audio/syl/wen4.mp3",
  "./audio/syl/wu1.mp3",
  "./audio/syl/wu2.mp3",
  "./audio/syl/wu3.mp3",
  "./audio/syl/wu4.mp3",
  "./audio/syl/yi1.mp3",
  "./audio/syl/yi2.mp3",
  "./audio/syl/yi3.mp3",
  "./audio/syl/yi4.mp3",
  "./audio/syl/yu2.mp3",
  "./audio/words/chun1tian1.mp3",
  "./audio/words/da4xue2.mp3",
  "./audio/words/dian4nao3.mp3",
  "./audio/words/fei1ji1.mp3",
  "./audio/words/gong1zuo4.mp3",
  "./audio/words/han4yu3.mp3",
  "./audio/words/hao3kan4.mp3",
  "./audio/words/hei1ban3.mp3",
  "./audio/words/jin1nian2.mp3",
  "./audio/words/ka1fei1.mp3",
  "./audio/words/lao3shi1.mp3",
  "./audio/words/mei3guo2.mp3",
  "./audio/words/ming2tian1.mp3",
  "./audio/words/niu2nai3.mp3",
  "./audio/words/ping2guo3.mp3",
  "./audio/words/qi4che1.mp3",
  "./audio/words/shui3guo3.mp3",
  "./audio/words/wan3fan4.mp3",
  "./audio/words/xue2xi2.mp3",
  "./audio/words/xue2xiao4.mp3",
  "./audio/words/yin1yue4.mp3",
  "./audio/words/yin2hang2.mp3",
  "./audio/words/zai4jian4.mp3"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // The app page: network first, fall back to the cached copy when offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(SHELL).then((c) => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Other files from this site: cache first.
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
    return;
  }

  // Google Fonts: serve the cached copy, refresh it in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(RUNTIME).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
