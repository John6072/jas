// keeps product photos on the visitor's device; photo names change whenever a photo changes
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !/\/images\/\w+-(\d+|s)\.(webp|jpg)$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(caches.open("aura-photos").then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) c.put(e.request, res.clone());
    return res;
  }));
});
