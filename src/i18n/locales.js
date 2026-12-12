// The languages of the menus and buttons (the lessons themselves stay in
// English). `name` is written in the language itself, so people can find their
// own. `dir` is the reading direction. Safe to use in the browser.
export const LOCALES = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "ur", name: "اردو", dir: "rtl" },
  { code: "ur-Latn", name: "Roman Urdu", dir: "ltr" },
  { code: "hi", name: "हिन्दी", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
  { code: "bn", name: "বাংলা", dir: "ltr" },
  { code: "fr", name: "Français", dir: "ltr" },
  { code: "de", name: "Deutsch", dir: "ltr" },
  { code: "es", name: "Español", dir: "ltr" },
  { code: "pt", name: "Português", dir: "ltr" },
  { code: "tr", name: "Türkçe", dir: "ltr" },
  { code: "zh", name: "中文", dir: "ltr" },
];

export const DEFAULT_LOCALE = "en";

// The cookie that remembers the pick (a year).
export const LOCALE_COOKIE = "locale";

export const isLocale = (value) => LOCALES.some((locale) => locale.code === value);

export const directionOf = (code) => LOCALES.find((locale) => locale.code === code)?.dir ?? "ltr";

// The best match for a browser's language list ("fr-CA,fr;q=0.9,en;q=0.8"), for a
// first visit. Falls back to English.
export function fromAcceptLanguage(header = "") {
  for (const part of header.split(",")) {
    const tag = part.split(";")[0].trim();
    if (!tag) continue;
    // Roman Urdu is Urdu in Latin letters.
    if (/^ur-latn/i.test(tag)) return "ur-Latn";
    const base = tag.split("-")[0].toLowerCase();
    if (isLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}
