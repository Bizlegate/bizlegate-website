import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ContentContext, useContentGetter } from "@/hooks/use-content.ts";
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
  const get = useContentGetter();
  const route = findSeoRoute(pathname);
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
    NOINDEX_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    const url = route
      ? `${SITE_URL}${route.path === "/" ? "/" : route.path}`
      : null;
    setCanonical(url);
    if (url) setMeta("property", "og:url", url);
    setMeta("name", "robots", noindex ? "noindex" : "index, follow");
  }, [title, description, route, noindex]);

  return null;
}
