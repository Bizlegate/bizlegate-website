import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  HTML_LANG,
  LANG_STORAGE_KEY,
  localizePath,
  readStoredLang,
  splitLangPath,
} from "./locale-paths.ts";

export type Lang = "en" | "zh";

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
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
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
