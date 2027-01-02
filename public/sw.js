/**
 * Progressive Web App — Workbox Service Worker (`sw.js`) — No-Bundler Fallback
 *
 * Register with:
 *   navigator.serviceWorker.register('/sw.js', { scope: '/' })
 */

importScripts(
  //
  "https://cdnjs.cloudflare.com/ajax/libs/workbox-sw/7.4.1/workbox-sw.js",
);

const REVISION_KEY = "1b6d5711-6d55-5ce8-8591-8697d7a32cd7";

// ---------------------------------------------------------------------------
// 1. Configuration & Cache Keys
// ---------------------------------------------------------------------------
const VERSION = "v1.0.0";
const CACHE_PREFIX = `app:${REVISION_KEY}`;

const CACHES = {
  static: `${CACHE_PREFIX}-static-${VERSION}`,
  runtime: `${CACHE_PREFIX}-runtime-${VERSION}`,
};

const PRECACHE_ASSETS = [
  { url: "/", revision: VERSION },
  { url: "/offline.html", revision: VERSION },
  { url: "/manifest.webmanifest", revision: VERSION },
  // { url: "/styles/main.css", revision: VERSION },
  // { url: "/scripts/app.js", revision: VERSION },
  // { url: "/icons/icon-192.png", revision: VERSION },
];

const BYPASS_PATHS = ["/api/", "/graphql", "/__nuxt_error"];

const isBypassedPath = (pathname) =>
  BYPASS_PATHS.some((prefix) => pathname.startsWith(prefix));

// ---------------------------------------------------------------------------
// 2. Workbox Namespace Setup & Eager Module Loading
// ---------------------------------------------------------------------------
if (!self.workbox) {
  console.warn("Workbox failed to load; falling back to minimal SW.");
} else {
  // Optional: point to self-hosted files instead of CDN:
  // self.workbox.setConfig({ modulePathPrefix: '/third_party/workbox-v7.4.1/' });

  // Eagerly load modules at top-level evaluation so importScripts() is never
  // triggered lazily inside fetch/event handlers.
  self.workbox.loadModule("workbox-core");
  self.workbox.loadModule("workbox-precaching");
  self.workbox.loadModule("workbox-routing");
  self.workbox.loadModule("workbox-strategies");
  self.workbox.loadModule("workbox-cacheable-response");
  self.workbox.loadModule("workbox-expiration");

  const { clientsClaim, cacheNames } = self.workbox.core;
  const { precacheAndRoute, cleanupOutdatedCaches } = self.workbox.precaching;
  const { registerRoute, setCatchHandler, NavigationRoute } =
    self.workbox.routing;
  const {
    //
    NetworkFirst,
    StaleWhileRevalidate,
    // CacheFirst,
  } = self.workbox.strategies;
  const { CacheableResponsePlugin } = self.workbox.cacheableResponse;
  const { ExpirationPlugin } = self.workbox.expiration;

  // -------------------------------------------------------------------------
  // 3. Lifecycle: Precaching, Cleanup & Claiming Clients
  // -------------------------------------------------------------------------
  cleanupOutdatedCaches();
  precacheAndRoute(PRECACHE_ASSETS);

  self.addEventListener("install", (event) => {
    event.waitUntil(
      (async () => {
        const staticCache = await caches.open(CACHES.static);
        await extendInstall(staticCache);
        await self.skipWaiting();
      })(),
    );
  });

  self.addEventListener("activate", (event) => {
    event.waitUntil(
      (async () => {
        const activeNames = new Set([
          ...Object.values(CACHES),
          cacheNames.precache,
        ]);
        const keys = await caches.keys();

        await Promise.all(
          keys
            .filter(
              (key) => key.startsWith(CACHE_PREFIX) && !activeNames.has(key),
            )
            .map((oldKey) => caches.delete(oldKey)),
        );

        await extendActivate();
      })(),
    );
  });

  clientsClaim();

  // -------------------------------------------------------------------------
  // 4. Routing & Caching Strategies
  // -------------------------------------------------------------------------
  self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET" || !request.url.startsWith("http")) return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    if (isBypassedPath(url.pathname)) return;

    const customResponse = extendFetch(event, request, url);
    if (customResponse) {
      event.respondWith(customResponse);
    }
  });

  const navigationHandler = new NetworkFirst({
    cacheName: CACHES.runtime,
    networkTimeoutSeconds: 5,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 7 * 24 * 60 * 60 }),
    ],
  });

  registerRoute(
    new NavigationRoute(navigationHandler, {
      denylist: [new RegExp(`^(${BYPASS_PATHS.map(escapeRegex).join("|")})`)],
    }),
  );

  registerRoute(
    ({ request, url }) =>
      request.method === "GET" &&
      url.origin === self.location.origin &&
      request.mode !== "navigate" &&
      !isBypassedPath(url.pathname),
    new StaleWhileRevalidate({
      cacheName: CACHES.runtime,
      plugins: [
        new CacheableResponsePlugin({ statuses: [0, 200] }),
        new ExpirationPlugin({
          maxEntries: 200,
          maxAgeSeconds: 30 * 24 * 60 * 60,
        }),
      ],
    }),
  );

  setCatchHandler(async ({ request }) => {
    if (request.destination === "document") {
      const offlinePage = await caches.match("/offline.html");
      if (offlinePage) return offlinePage;
    }
    return Response.error();
  });
}

// ---------------------------------------------------------------------------
// 5. Messages (App <-> SW Communication)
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
// 6. Background Sync, Push & Notifications
// ---------------------------------------------------------------------------
self.addEventListener("sync", (event) => {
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
// 7. Utilities & Extension Hooks
// ---------------------------------------------------------------------------
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { body: text };
  }
}

async function extendInstall(_cache) {}
async function extendActivate() {}
function extendFetch(_event, _request, _url) {
  return null;
}
function extendMessage(_event, _type, _payload) {}
function extendSync(_event) {}
