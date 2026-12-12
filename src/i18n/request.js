import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { LOCALE_COOKIE, fromAcceptLanguage, isLocale } from "@/i18n/locales";

// Picks the language of each request: the one saved in the cookie, else the
// browser's own language, else English. English fills any word a translation
// is missing, so a page never shows an empty label.
export default getRequestConfig(async () => {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved) ? saved : fromAcceptLanguage((await headers()).get("accept-language") ?? "");

  const english = (await import("../../messages/en.json")).default;
  const messages = locale === "en" ? english : merge(english, (await import(`../../messages/${locale}.json`)).default);

  return { locale, messages };
});

// `over` on top of `base`, level by level.
function merge(base, over) {
  const result = { ...base };
  for (const [key, value] of Object.entries(over ?? {})) {
    result[key] = value && typeof value === "object" ? merge(base[key], value) : value;
  }
  return result;
}
