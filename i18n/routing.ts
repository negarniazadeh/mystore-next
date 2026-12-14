import { defineRouting } from "next-intl/routing";

export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const routing = defineRouting({
  locales: ["fa", "en"],

  defaultLocale: "fa",

  // Persian and English share the same URLs. The middleware rewrites
  // internally to /fa/... or /en/... based on the locale cookie.
  localePrefix: "never",

  localeDetection: true,

  localeCookie: {
    name: LOCALE_COOKIE_NAME,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  },
});
