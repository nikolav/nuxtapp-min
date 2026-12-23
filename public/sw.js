/**
 * Progressive Web App — Service Worker Starter (`sw.js`)
 *
 * Register in your app with:
 *   navigator.serviceWorker.register('/sw.js', { scope: '/' })
 *   // Or if using ES module imports inside sw.js:
 *   // navigator.serviceWorker.register('/sw.js', { scope: '/', type: 'module' })
 */

// ---------------------------------------------------------------------------
// 1. Core Imports / Includes (Uncomment what you need)
// ---------------------------------------------------------------------------
// Classic worker (default):
// importScripts('/sw/config.js', '/sw/utils.js');
//
// ES Module worker (requires `{ type: 'module' }` during registration):
// import { CACHE_CONFIG, PRECACHE_ASSETS } from './sw/config.js';
// import { staleWhileRevalidate } from './sw/strategies.js';

// ---------------------------------------------------------------------------
// 2. Configuration & Cache Keys
// ---------------------------------------------------------------------------
const VERSION = "v1.0.0";
const CACHE_PREFIX = "app:ac8eeb42-2dbd-5397-b805-65f317ffbaec-";

const CACHES = {
  static: `${CACHE_PREFIX}-static-${VERSION}`,
  runtime: `${CACHE_PREFIX}-runtime-${VERSION}`,
};

const PRECACHE_ASSETS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  // '/styles/main.css',
  // '/scripts/app.js',
  // '/icons/icon-192.png',
];

const BYPASS_PATHS = ["/api/", "/graphql", "/__nuxt_error"];

// ---------------------------------------------------------------------------
// 3. Lifecycle: Install
// ---------------------------------------------------------------------------
self.addEventListener("install", (event) => {
  event.waitUntil(onInstall());
});

async function onInstall() {
  const cache = await caches.open(CACHES.static);
  await cache.addAll(PRECACHE_ASSETS);

  // Extension hook: run custom setup before activation
  await extendInstall(cache);

  // Activate immediately instead of waiting for old tabs to close
  await self.skipWaiting();
}

// ---------------------------------------------------------------------------
// 4. Lifecycle: Activate
// ---------------------------------------------------------------------------
self.addEventListener("activate", (event) => {
  event.waitUntil(onActivate());
});

async function onActivate() {
  const activeNames = new Set(Object.values(CACHES));
  const keys = await caches.keys();

  await Promise.all(
    keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && !activeNames.has(key))
      .map((oldKey) => caches.delete(oldKey)),
  );

  // Extension hook: run custom migrations or IndexedDB cleanup
  await extendActivate();

  // Take control of all open clients immediately
  await self.clients.claim();
}

// ---------------------------------------------------------------------------
// 5. Lifecycle: Fetch (Routing & Caching Strategies)
// ---------------------------------------------------------------------------
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only handle GET requests over http(s)
  if (request.method !== "GET" || !request.url.startsWith("http")) {
    return;
  }

  const url = new URL(request.url);

  // Skip cross-origin requests by default
  if (url.origin !== self.location.origin) {
    return;
  }

  // Skip API / dynamic endpoints
  if (BYPASS_PATHS.some((path) => url.pathname.startsWith(path))) {
    return;
  }

  // Extension hook: intercept custom routes before default strategies
  const customResponse = extendFetch(event, request, url);
  if (customResponse) {
    event.respondWith(customResponse);
    return;
  }

  // Navigation requests (HTML): Network-first with offline fallback
  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, "/offline.html"));
    return;
  }

  // Static assets (images, fonts, CSS, JS): Stale-while-revalidate
  event.respondWith(staleWhileRevalidate(request, CACHES.runtime));
});

// ---------------------------------------------------------------------------
// 6. Lifecycle: Messages (App <-> SW Communication)
// ---------------------------------------------------------------------------
self.addEventListener("message", (event) => {
  const { type, payload } = event.data || {};

  switch (type) {
    case "SKIP_WAITING":
      self.skipWaiting();
      break;
    case "CLEAR_CACHE":
      event.waitUntil(
        caches.delete(CACHES.runtime).then(() => {
          event.ports[0]?.postMessage({ ok: true });
        }),
      );
      break;
    default:
      extendMessage(event, type, payload);
  }
});

// ---------------------------------------------------------------------------
// 7. Background Sync, Push & Notifications (Optional Extensions)
// ---------------------------------------------------------------------------
self.addEventListener("sync", (event) => {
  // Example: if (event.tag === 'sync-queue') event.waitUntil(flushQueue());
  extendSync(event);
});

self.addEventListener("push", (event) => {
  const data = event.data ? safeJson(event.data.text()) : {};
  const title = data.title || "Notification";
  const options = {
    body: data.body || "",
    icon: data.icon || "/icons/icon-192.png",
    data: data.url || "/",
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data || "/";

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clients) => {
        const existing = clients.find(
          (c) => c.url === targetUrl && "focus" in c,
        );
        if (existing) return existing.focus();
        return self.clients.openWindow(targetUrl);
      }),
  );
});

// ---------------------------------------------------------------------------
// 8. Caching Strategies
// ---------------------------------------------------------------------------
async function cacheFirst(request, cacheName = CACHES.static) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(cacheName);
    cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(
  request,
  fallbackUrl = null,
  cacheName = CACHES.runtime,
) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (fallbackUrl) return caches.match(fallbackUrl);
    return new Response("Offline", {
      status: 503,
      statusText: "Service Unavailable",
    });
  }
}

async function staleWhileRevalidate(request, cacheName = CACHES.runtime) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkFetch = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => cached);

  return cached || networkFetch;
}

// ---------------------------------------------------------------------------
// 9. Utilities & Extension Hooks
// ---------------------------------------------------------------------------
function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { body: text };
  }
}

async function extendInstall(_cache) {
  // Add custom install tasks here
}

async function extendActivate() {
  // Add custom activation/migration tasks here
}

function extendFetch(_event, _request, _url) {
  // Return a Promise<Response> to override default routing, or null to continue
  return null;
}

function extendMessage(_event, _type, _payload) {
  // Handle custom postMessage events from client pages
}

function extendSync(_event) {
  // Handle Background Sync API tags
}
