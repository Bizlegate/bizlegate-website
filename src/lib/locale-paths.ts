/**
 * Chinese (Traditional, Taiwan) pages have their own URLs under /zh-tw/,
 * so search engines can list them on their own: bizlegate.com/services is
 * the English page and bizlegate.com/zh-tw/services the Chinese one.
 *
 * Only the public pages are localized this way. Utility pages (/admin,
 * /library, /auth/callback) keep one URL and follow the visitor's saved
 * language choice, as before.
 *
 * The text itself is unchanged: both versions read the same CMS content
 * ("key" for English, "key.zh" for Chinese) that /admin edits.
 */
import type { Lang } from "./language.tsx";

export const ZH_PREFIX = "/zh-tw";

/** Pages that exist in both languages (English path). */
export const LOCALIZED_PATHS = [
  "/",
  "/services",
  "/process",
  "/inquire",
  "/shop",
  "/book",
  "/book-consult",
];

/** Language codes for <html lang> and hreflang. */
export const HTML_LANG: Record<Lang, string> = {
  en: "en",
  zh: "zh-Hant-TW",
};
export const HREFLANG: Record<Lang, string> = {
  en: "en",
  zh: "zh-TW",
};

function clean(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * Splits a URL path into its language and the English path it matches.
 * Paths under /zh-tw are Chinese. Localized paths without the prefix are
 * English. Anything else (such as /admin) has no language of its own, so
 * lang is null there.
 */
export function splitLangPath(pathname: string): {
  lang: Lang | null;
  basePath: string;
} {
  const path = clean(pathname);
  if (path === ZH_PREFIX || path.startsWith(`${ZH_PREFIX}/`)) {
    return { lang: "zh", basePath: clean(path.slice(ZH_PREFIX.length)) };
  }
  return {
    lang: LOCALIZED_PATHS.includes(path) ? "en" : null,
    basePath: path,
  };
}

/** The URL of an English path in the given language. */
export function localizePath(basePath: string, lang: Lang): string {
  const path = clean(basePath);
  if (lang === "en" || !LOCALIZED_PATHS.includes(path)) return path;
  return path === "/" ? `${ZH_PREFIX}/` : `${ZH_PREFIX}${path}`;
}
