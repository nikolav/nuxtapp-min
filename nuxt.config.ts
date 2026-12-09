import ROUTES from "./app/assets/routes-prerender.json";

const SSR = true;

const { prerender: routesPrerender, ignore: routesIgnore } = ROUTES;

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $development: {
    devtools: { enabled: true },
  },

  $production: {
    sourcemap: {
      server: false,
      client: false,
    },
    nitro: {
      compressPublicAssets: true,
    },
  },

  ssr: SSR,

  compatibilityDate: "2025-07-15",
  telemetry: false,

  typescript: {
    strict: true,
    shim: false,
  },

  future: {
    // Nuxt 4 compatibility mode / forward-leaning defaults
    compatibilityVersion: 4,

    // // Keep TS “bundler” resolution mode (better with modern exports)
    // typescriptBundlerResolution: true,
  },

  prerender: {
    routes: [...routesPrerender],
    ignore: [...routesIgnore],

    // prevents crawling /en, /about, etc.
    crawlLinks: true,
  },

  routeRules: {
    // // If you have a blog that should be exported as HTML too:
    // "/blog/**": { prerender: true },
    // // spa:auth
    // "/sr/prijava": { ssr: false },
    // "/sr-cyrl/prijava": { ssr: false },
    // "/en/login": { ssr: false },
    // // Never prerender API paths (and they shouldn't exist in a static build anyway)
    // "/api/**": { ssr: false },

    // Baseline security headers for all routes
    "/**": {
      headers: {
        "x-content-type-options": "nosniff",
        "x-frame-options": "SAMEORIGIN",
        "referrer-policy": "strict-origin-when-cross-origin",
      },
    },
    // Immutable cache for hashed build assets
    "/_nuxt/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
    "/api/**": { cors: true, headers: { "Cache-Control": "no-cache" } },
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      charset: "utf-8",
      viewport:
        "width=device-width, initial-scale=1.0, shrink-to-fit=no, minimum-scale=1",
      title: "nuxtapp • nikolav.rs",
      titleTemplate: "%s • nikolav.rs",
      meta: [
        { name: "description", content: "NuxtApp --starter" },
        { name: "theme-color", content: "#fafafa" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      bodyAttrs: {},
      script: [],
    },
    // pageTransition: { name: "ROUTE_TRANSITION_BLUR", mode: "in-out" },
    // layoutTransition: { name: "ROUTE_TRANSITION_BLUR" },
  },
  css: ["~/assets/styles/app.scss"],

  runtimeConfig: {
    // Server-only (overridden by NUXT_* env vars at runtime)
    sessionSecret: "",
    apiSecret: "",

    // Public (exposed to client & server, overridden by NUXT_PUBLIC_*)
    public: {
      appName: "nuxtapp",
      appUrl: "http://localhost:3000",
      apiBase: "/api",
    },
  },

  nitro: {
    preset: "node-server",

    prerender: {
      crawlLinks: true,
      failOnError: false,
      ignore: ["/api/**"],
    },
  },

  experimental: {
    // payloadExtraction: true,

    // # enable typed routes (⚠ disables custom route names for locales)
    // typedPages: true,

    // keep generated route values / metadata
    scanPageMeta: true,
  },

  // Auto-imports config
  imports: {
    scan: false,
  },
});
