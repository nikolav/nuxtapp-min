import { resolve } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";

import tailwindcssVite from "@tailwindcss/vite";
import {
  default as vitePluginVuetify,
  transformAssetUrls,
} from "vite-plugin-vuetify";

import trimEnd_ from "lodash-es/trimEnd";
import pick_ from "lodash-es/pick";
import isEmpty_ from "lodash-es/isEmpty";

import BUILD_OPTIONS from "./build-options.json";
import ICONS from "./app/assets/icons-client.json";
import ROUTES from "./app/assets/routes-prerender.json";
import { displayDefaults } from "./app/assets/breakpoints";
// import { parseBoolean } from "./shared/utils/parse-boolean/parse-boolean";

const SSR = true;
const PROD = [
  //
  process.env.NODE_ENV,
].some((e) => e && /production/i.test(e));

const defaultLocale = process.env.NUXT_PUBLIC_DEFAULT_LOCALE ?? "sr";
const siteUrl = trimEnd_(
  PROD ? process.env.SITE_URL : process.env.SITE_URL_DEV,
  "/",
);
const siteName = process.env.NUXT_PUBLIC_SITE_NAME ?? "Nuxt App";
const siteDescription = process.env.NUXT_PUBLIC_SITE_DESCRIPTION ?? "Nuxt App";

const isHttps = siteUrl.startsWith("https://");
const { prerender: routesPrerender, ignore: routesIgnore } = ROUTES;

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $development: {
    devtools: { enabled: true },
  },

  $production: {
    sourcemap: {
      client: false,
      server: false,
    },

    nitro: {
      compressPublicAssets: true,
      noExternals: true,
      externals: {
        external: BUILD_OPTIONS.externals,
      },
      rollupConfig: {
        external: (id) =>
          BUILD_OPTIONS.externals.some((name) => id.startsWith(name)),
      },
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

  modules: [
    //
    "@nuxtjs/i18n",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "@nuxt/image",
    "@nuxt/fonts",
    "nuxt-security",
    "@nuxtjs/seo",
    "@nuxt/icon",
  ],

  prerender: {
    routes: [...routesPrerender],
    ignore: [...routesIgnore],
  },

  routeRules: {
    "/": { redirect: `/${defaultLocale}` },
    "/sr": { redirect: "/sr/dobrodosli" },
    "/sr-cyrl": { redirect: "/sr-cyrl/dobrodosli" },
    "/en": { redirect: "/en/welcome" },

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
      viewport:
        "width=device-width, initial-scale=1.0, shrink-to-fit=no, minimum-scale=1",
      title: "nuxtapp • demo.nikolav.rs",
      titleTemplate: "%s • demo.nikolav.rs",
      meta: [
        { name: "description", content: "NuxtApp --starter" },
        { name: "theme-color", content: "#fafafa" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [
        //
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "stylesheet", href: "/layers.css" },
      ],
      bodyAttrs: {},
      script: [],
    },
    pageTransition: { name: "app-route-transition-blur", mode: "in-out" },
    // layoutTransition: { name: "app-route-transition-blur" },
  },
  css: [
    //
    // "~/assets/styles/layers.css",
    "~/assets/styles/app.scss",
    "~/assets/styles/tailwind.css",
  ],

  runtimeConfig: {
    // Server-only (overridden by NUXT_* env vars at runtime)
    sessionSecret: "",
    apiSecret: "",

    production: PROD,

    databaseUrl: "",

    mail: {
      transport: {
        smtp: {
          host: "",
          port: undefined,
          user: "",
          pass: "",
        },
      },
    },

    // Public (exposed to client & server, overridden by NUXT_PUBLIC_*)
    // NUXT_PUBLIC_...
    public: {
      ssr: SSR,

      defaultLocale,

      siteName,
      siteDescription,
      siteSeoImage: "",
      siteSeoImageW: "",
      siteSeoImageH: "",

      siteUrl,
      apiUrl: PROD ? process.env.API_URL : process.env.API_URL_DEV,

      endpoint: {
        api: process.env.ENDPOINT_API,
        graphql: process.env.ENDPOINT_GRAPHQL,
      },

      // firebase cloud messaging vapidKey
      fcmVapidKey: "",
    },
  },

  nitro: {
    preset: "node-server",

    prerender: {
      failOnError: true,
    },
    // storage: {
    //   "redis-cloud": {
    //     driver: "redis",
    //     host: process.env.NUXT_REDIS_HOST,
    //     port: process.env.NUXT_REDIS_PORT,
    //     username: process.env.NUXT_REDIS_USERNAME,
    //     password: process.env.NUXT_REDIS_PASSWORD,
    //     base: "nuxt:redis",
    //     // db: 0,
    //     // tls: {},
    //   },
    // },
  },

  hooks: {
    // include dynamic routes
    "prerender:routes": async (ctx) => {
      // posts.forEach((post) => ctx.routes.add(getPath(post)));
    },

    "vite:extendConfig"(config: any) {
      config.plugins ||= [];
      config.plugins.push(
        ...vitePluginVuetify({
          autoImport: true,
          styles: {
            configFile: "assets/styles/vuetify/settings.scss",
          },
        }),
      );
    },

    // write .output/package.json of external deps
    // (install at host for runtime)
    async close(nuxtapp) {
      if (!PROD) return;
      if (isEmpty_(BUILD_OPTIONS.externals)) return;
      if (nuxtapp.options._prepare || nuxtapp.options.dev) return;

      const pkg = JSON.parse(readFileSync(resolve("package.json"), "utf8"));

      writeFileSync(
        resolve(".output/package.json"),
        JSON.stringify(
          {
            name: `${pkg.name ?? "app"}-prod`,
            type: "module",
            private: true,
            scripts: {
              start: "node ./server/index.mjs",
            },
            dependencies: pick_(pkg.dependencies, BUILD_OPTIONS.externals),
          },
          null,
          2,
        ) + "\n",
      );
    },
  },

  // @@VITE ⚡
  // @@VITE 💚
  vite: {
    plugins: [tailwindcssVite()],
    // server: {
    //   watch: {
    //     ignored: [
    //       "**/.git/**",
    //       "**/node_modules/**",
    //       "**/.nuxt/**",
    //       "**/.output/**",
    //       "**/dist/**",
    //     ],
    //     usePolling: true,
    //     interval: 100,
    //   },
    //   ws: {
    //     // helps when localhost/ipv6 gets weird
    //     protocol: "ws",
    //     host: "localhost",
    //   },
    // },
    build: {
      chunkSizeWarningLimit: 1024,
      // cssMinify: false,
      rollupOptions: {
        output: {
          manualChunks: (id: any) => {
            if (!id.includes("node_modules")) return;

            // big deps standalone
            if (id.includes("/firebase/")) return "firebase";
            if (id.includes("/vuetify/") || id.includes("/@mdi/")) return "ui";

            return;
          },
        },
      },
    },
    vue: {
      template: {
        transformAssetUrls,
      },
    },
    // global scss injection for all preprocessed .scss files
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "~/assets/styles/preprocessor-defaults-overrides.scss" as *;',
        },
      },
    },
    ssr: { noExternal: ["vuetify"] },

    clearScreen: false,
  },

  build: {
    transpile: ["vuetify"],
  },

  vue: {
    compilerOptions: {
      isCustomElement: (tag) => ["suspense"].includes(tag),
    },
  },

  experimental: {
    // payloadExtraction: true,

    // # enable typed routes (⚠ disables custom route names for locales)
    // typedPages: true,

    // keep generated route values / metadata
    scanPageMeta: true,
  },

  // Router config (Vue Router options)
  router: {
    options: { scrollBehaviorType: "smooth" },
  },

  i18n: {
    defaultLocale,
    strategy: "prefix",
    baseUrl: siteUrl,
    customRoutes: "meta",

    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      cookieCrossOrigin: true,
      redirectOn: "root",
      fallbackLocale: "en",
    },

    // https://i18n.nuxtjs.org/docs/api/options#skipsettinglocaleonnavigate
    skipSettingLocaleOnNavigate: true,

    locales: [
      {
        code: "sr",
        iso: "sr-RS",
        name: "Srpski",
        language: "sr-Latn-RS",
        file: "sr.json",
      },
      {
        code: "sr-cyrl",
        iso: "sr-Cyrl-RS",
        name: "Српски",
        language: "sr-Cyrl-RS",
        file: "sr-cyrl.json",
      },
      {
        code: "en",
        iso: "en-US",
        name: "English",
        language: "en-US",
        file: "en.json",
      },
    ],
  },

  image: {
    dir: "assets/images",
    quality: 100,
    domains: [],
    presets: {},
    screens: pick_(displayDefaults?.thresholds ?? {}, [
      "sm",
      "md",
      "lg",
      "xl",
      "xxl",
    ]),
  },

  //  #https://fonts.nuxt.com/get-started/configuration
  fonts: {
    // only use google fonts (avoids unnecessary local/other provider lookups)
    provider: "google",

    defaults: {
      weights: [400, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext", "cyrillic"],
      preload: false,
    },

    priority: ["local", "google"],

    families: [
      {
        name: "Open Sans",
        // Set global: true only if you reference "Open Sans" outside static CSS
        // (e.g., dynamically in JS/inline styles) and want @font-face emitted anyway
        global: true,
      },
      // { name: "Inter" },
    ],
  },

  // nuxt-security (headers + security policies)
  security: {
    // keep off unless needed; sri can conflict with dynamic chunks/cdns
    sri: false,

    // built-in xss validator html-escapes json bodies and can reject valid input with "<"
    // prefer proper output encoding / dompurify or configure per-route rules instead
    xssValidator: false,

    headers: {
      // avoid "require-corp" unless you need cross-origin isolation (sharedarraybuffer);
      // it commonly blocks third-party images/embeds without corp headers
      crossOriginEmbedderPolicy: isHttps ? "credentialless" : false,
      crossOriginOpenerPolicy: isHttps ? "same-origin" : false,
      crossOriginResourcePolicy: isHttps ? "same-origin" : false,

      // only send hsts over https in production so local http dev is never locked
      strictTransportSecurity:
        PROD && isHttps
          ? { maxAge: 15552000, includeSubdomains: true, preload: false }
          : false,

      // enable once domains (scripts, styles, apis, frames, media) are verified
      contentSecurityPolicy: false,
    },
  },

  // @nuxt/icon
  icon: {
    componentName: "NuxtIcon",
    size: "1em",

    customCollections: [
      {
        prefix: "local",
        dir: "./app/assets/icons-local",
        normalizeIconName: false,
      },
    ],

    clientBundle: {
      // explicitly pre-bundle icons
      icons: ICONS.clientBundle,

      includeCustomCollections: true,

      // keep disabled to only use explicit entries (false)
      scan: false,

      // sizeLimitKb: 256,
    },
  },

  ////////
  ////////
  // @@SEO
  site: {
    url: siteUrl,
    name: siteName,
    description: siteDescription,
    trailingSlash: false,
    indexable: PROD,
  },
  robots: {
    // Only cache robots.txt in production
    cacheControl: PROD ? "max-age=14400, must-revalidate" : false,

    // Block common non-SEO / utility paths in production; block everything in staging/dev
    groups: PROD
      ? [
          {
            userAgent: ["*"],
            allow: ["/"],
          },
        ]
      : [
          {
            userAgent: ["*"],
            disallow: ["/"],
          },
        ],
  },
  seo: {
    automaticDefaults: true,
    automaticOgAndTwitterTags: false,
    canonicalQueryWhitelist: ["page", "sort", "filter", "q"],
    redirectToCanonicalSiteUrl: PROD,
  },
  sitemap: {
    // # Enable only if all routes are static/prerendered (disables runtime sitemap generation);
    // # trims runtime sitemap overhead
    zeroRuntime: true,

    // Runtime caching (ignored if zeroRuntime is true)
    cacheMaxAgeSeconds: PROD ? 60 * 60 : 0,

    // Automatically adds <lastmod> from file modification/git dates for static pages
    autoLastmod: true,

    // Exclude private or utility pages (API and _nuxt are already excluded by default)
    exclude: ["/admin/**"],
  },
  schemaOrg: false,
  ogImage: {
    enabled: false,
  },
  linkChecker: {
    // // Active in dev & build (enabled by default)
    // enabled: true,

    // // Audit links during `nuxt build` / `nuxt generate` (great for CI)
    // runOnBuild: true,

    // // Log broken links as warnings without failing the production build
    // failOnError: false,

    // Optional: skip links that always return 401/403 or are handled externally
    excludeLinks: ["/admin/**", "/api/**"],
  },
  aiReady: false,
  skewProtection: false,
  // @@/SEO
  /////////
  /////////
});
