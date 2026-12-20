import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { HTML_LANG, localizePath, splitLangPath } from "./locale-paths.ts";

export type Lang = "en" | "zh";

const STORAGE_KEY = "bizlegate-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
});

/** The language the visitor last chose, saved in this browser. */
export function readStoredLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "zh") return stored;
  } catch {
    // localStorage unavailable (e.g. private browsing) — fall through to default.
  }
  return "en";
}

/**
 * Provides the current site language ("en" | "zh") to the whole app. Must
 * sit inside the router.
 *
 * On the public pages the URL decides the language: /zh-tw/... is Chinese,
 * the same path without the prefix is English (see locale-paths.ts), so
 * each language has its own address for search engines. Switching language
 * there moves to the matching URL in the other language.
 *
 * On pages without a language in the URL (/admin, /library) the visitor's
 * saved choice is used, as before. The choice is saved in localStorage and
 * follows the last localized page the visitor opened. English stays the
 * default for first-time visitors (no browser-locale detection).
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const { lang: urlLang, basePath } = splitLangPath(pathname);
  const [storedLang, setStoredLang] = useState<Lang>(readStoredLang);
  const lang = urlLang ?? storedLang;

  // Remember the language of the page the visitor is on, so /admin and
  // their next visit use it too.
  useEffect(() => {
    if (urlLang && urlLang !== storedLang) setStoredLang(urlLang);
  }, [urlLang, storedLang]);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore write failures — language just won't persist this session.
    }
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      setStoredLang(next);
      if (urlLang && urlLang !== next) {
        navigate(`${localizePath(basePath, next)}${search}${hash}`);
      }
    },
    [urlLang, basePath, search, hash, navigate],
  );
  const toggle = useCallback(
    () => setLang(lang === "en" ? "zh" : "en"),
    [lang, setLang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggle }),
    [lang, setLang, toggle],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

/**
 * Runs once in the browser before the app renders. A returning visitor who
 * chose 中文 before the Chinese pages had their own URLs would otherwise
 * land on English when they open an English address (bizlegate.com,
 * a shared link). Send them to the matching /zh-tw/ page instead, as the
 * site behaved before. Search engines keep no saved choice, so they always
 * get the page at the address they asked for.
 */
export function redirectToSavedLanguage(): void {
  const { pathname, search, hash } = window.location;
  const { lang: urlLang, basePath } = splitLangPath(pathname);
  if (urlLang !== "en" || readStoredLang() !== "zh") return;
  window.history.replaceState(
    window.history.state,
    "",
    `${localizePath(basePath, "zh")}${search}${hash}`,
  );
}
