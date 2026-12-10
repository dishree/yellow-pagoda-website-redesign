import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ne"],
  defaultLocale: "en",
  // English has no prefix (/stay), Nepali does (/ne/stay)
  localePrefix: "as-needed",
  // Always show English at "/" unless the visitor chooses Nepali
  localeDetection: false,
});