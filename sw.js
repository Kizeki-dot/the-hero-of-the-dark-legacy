
const CACHE_NAME = "hero-dark-legacy-v1";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter(name => name.startsWith("hero-dark-legacy-") && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.pathname.includes("/audio/") ||
    request.headers.has("range")
  ) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const freshRequest = new Request(request, {
          cache: "no-cache"
        });

        const response = await fetch(freshRequest);

        if (response.ok && response.status === 200) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        const cached = await caches.match(request);

        if (cached) return cached;

        if (request.mode === "navigate") {
          const fallbackPath = url.pathname.includes("/chapters/")
            ? "./chapters/volume-01.html"
            : "./index.html";

          const fallback = await caches.match(
            new URL(fallbackPath, self.registration.scope).href
          );

          if (fallback) return fallback;
        }

        throw error;
      }
    })()
  );
});
