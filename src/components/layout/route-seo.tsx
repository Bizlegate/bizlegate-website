import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  ContentContext,
  useContentGetter,
  useEffectiveLang,
  useZhEnabled,
} from "@/hooks/use-content.ts";
import { HREFLANG, localizePath, splitLangPath } from "@/lib/locale-paths.ts";
import {
  NOINDEX_PATHS,
  SEO_ROUTES,
  SITE_URL,
  findSeoRoute,
  seoKey,
} from "@/lib/seo-data.ts";

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Points search engines from each page to the same page in the other
 * language (hreflang). Removed where it doesn't apply.
 */
function setAlternates(basePath: string | null) {
  document.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((el) => el.remove());
  if (!basePath) return;
  const links: [string, string][] = [
    [HREFLANG.en, localizePath(basePath, "en")],
    [HREFLANG.zh, localizePath(basePath, "zh")],
    ["x-default", localizePath(basePath, "en")],
  ];
  for (const [hreflang, path] of links) {
    const el = document.createElement("link");
    el.setAttribute("rel", "alternate");
    el.setAttribute("hreflang", hreflang);
    el.setAttribute("href", `${SITE_URL}${path}`);
    document.head.appendChild(el);
  }
}

/**
 * Keeps the page <title>, meta description, canonical URL and social
 * preview tags in step with the current route, so every page has its own
 * title in search results instead of all sharing the home page's.
 *
 * Text comes from the CMS ("seo.<id>.title" / "seo.<id>.description",
 * editable under /admin > SEO). The defaults in seo-data.ts are only used
 * until a value is saved there.
 */
export default function RouteSeo() {
  const { pathname } = useLocation();
  const { basePath } = splitLangPath(pathname);
  const lang = useEffectiveLang();
  const zhEnabled = useZhEnabled();
  const get = useContentGetter();
  const route = findSeoRoute(basePath);
  const home = SEO_ROUTES[0];
  const title = route
    ? get(seoKey(route.id, "title"), route.title)
    : get(seoKey(home.id, "title"), home.title);
  const description = route
    ? get(seoKey(route.id, "description"), route.description)
    : get(seoKey(home.id, "description"), home.description);
  const { content } = useContext(ContentContext);
  // A page switched off in /admin (shop, book) shows only a placeholder, so
  // keep it out of search results while it's off. Decided only once the CMS
  // has loaded, so a page that is on is never marked noindex by mistake.
  const switchedOff = Boolean(
    route?.enabledKey &&
    content !== undefined &&
    content[route.enabledKey] !== "true",
  );
  const noindex =
    !route ||
    switchedOff ||
    NOINDEX_PATHS.some((p) => basePath === p || basePath.startsWith(`${p}/`));

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    const url = route ? `${SITE_URL}${localizePath(route.path, lang)}` : null;
    setCanonical(url);
    if (url) setMeta("property", "og:url", url);
    setMeta("property", "og:locale", lang === "zh" ? "zh_TW" : "en_US");
    setMeta("name", "robots", noindex ? "noindex" : "index, follow");
    setAlternates(route && !noindex && zhEnabled ? route.path : null);
  }, [title, description, route, noindex, lang, zhEnabled]);

  return null;
}
