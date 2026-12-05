import { defineRouting } from "next-intl/routing";

// The website is available in English and Arabic. The admin stays English only.
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localeDetection: false,
});

/** "ar" stays in the type for the Arabic product names kept in the data. */
export type Locale = "en" | "ar";

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}
