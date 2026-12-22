const CACHE = "ma-hub-shell-v2";
const SHELL = ["./", "./index.html", "./styles.css", "./bank.js", "./studio.js", "./app.js", "./manifest.json"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => { if (new URL(e.request.url).pathname.endsWith(".json")) return; e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
