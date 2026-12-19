// Service worker do Diário de Obra UKA
// Sempre busca a versão mais nova na internet; o cache só serve de reserva.
const C = "uka-v7";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: "no-cache" })
      .then((res) => {
        const cp = res.clone();
        caches.open(C).then((c) => c.put(r, cp));
        return res;
      })
      .catch(() => caches.match(r).then((m) => m || caches.match("./"))),
  );
});
