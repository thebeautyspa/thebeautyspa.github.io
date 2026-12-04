const CACHE = "the-beauty-spa-v1";
const FILES = ["./", "index.html", "app.js", "supabase.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("the-beauty-spa-") && n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
// Red primero, para que siempre abra la versión más nueva; sin señal, abre la guardada.
// Solo se guardan los archivos de la app (mismo origen). Los datos (Supabase) nunca pasan por la caché.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("index.html"))));
});
