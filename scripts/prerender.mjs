// Runs after `vite build` (see the "build" script in package.json).
//
// For every public page it writes a real HTML file into dist/ (for example
// dist/services.html, which GitHub Pages serves at /services with a 200
// status), with that page's own title, description and canonical URL, and
// the page's text already in the HTML so search engines and AI tools that
// don't run JavaScript can read it. It also writes dist/404.html (the
// single-page-app fallback for every other route, such as /admin) and
// dist/sitemap.xml.
//
// /admin always has the final say over the text:
// - Page text, titles and descriptions are read from the live CMS (the same
//   Convex content the browser loads), never typed in here.
// - If the CMS can't be reached during the build, the page text is left
//   out of the HTML instead of guessing it, and the browser fills it in
//   from the CMS as before.
// - In the browser, React replaces this HTML with a fresh render that
//   loads the current CMS content, so an /admin edit shows to visitors
//   immediately. The HTML snapshot itself refreshes on every deploy and on
//   the daily scheduled rebuild (.github/workflows/deploy.yml).
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";

const root = path.resolve(import.meta.dirname, "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-prerender", "prerender.js");

const { renderPage, SEO_ROUTES, NOINDEX_PATHS, SITE_URL, seoKey } =
  await import(pathToFileURL(ssrEntry).href);

const escapeAttr = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeXml = escapeAttr;

async function loadCms(convexUrl) {
  if (!convexUrl) {
    console.warn(
      "[prerender] VITE_CONVEX_URL is not set; writing pages without body text.",
    );
    return null;
  }
  try {
    const client = new ConvexHttpClient(convexUrl);
    const [content, media] = await Promise.all([
      client.query(anyApi.content.getAllContent, {}),
      client.query(anyApi.content.getAllMedia, {}),
    ]);
    return { content, media };
  } catch (err) {
    console.warn(
      "[prerender] Could not load CMS content; writing pages without body text.",
      err instanceof Error ? err.message : err,
    );
    return null;
  }
}

function setMetaTag(html, attr, key, value) {
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?\\/?>`);
  return re.test(html)
    ? html.replace(re, tag)
    : html.replace("</head>", `    ${tag}\n  </head>`);
}

function buildPage(shell, { title, description, canonical, noindex, body }) {
  let html = shell.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeAttr(title)}</title>`,
  );
  html = setMetaTag(html, "name", "description", description);
  html = setMetaTag(html, "property", "og:title", title);
  html = setMetaTag(html, "property", "og:description", description);
  html = setMetaTag(html, "name", "twitter:title", title);
  html = setMetaTag(html, "name", "twitter:description", description);
  html = setMetaTag(
    html,
    "name",
    "robots",
    noindex ? "noindex" : "index, follow",
  );
  if (canonical) {
    html = setMetaTag(html, "property", "og:url", canonical);
    html = html.replace(
      "</head>",
      `    <link rel="canonical" href="${escapeAttr(canonical)}" />\n  </head>`,
    );
  }
  if (body) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${body}</div>`,
    );
  }
  return html;
}

const shell = await readFile(path.join(distDir, "index.html"), "utf8");
const convexUrl = process.env.VITE_CONVEX_URL;
const cms = await loadCms(convexUrl);
const content = cms?.content ?? {};

// 404.html: the untouched app shell, used by GitHub Pages for every route
// without its own file (/admin, /library, /auth/callback, unknown URLs).
// The app still loads and routes there as before; noindex keeps those
// URLs out of search results.
await writeFile(
  path.join(distDir, "404.html"),
  setMetaTag(shell, "name", "robots", "noindex"),
);

const pick = (key, fallback) => {
  const v = content[key];
  return v !== undefined && v !== "" ? v : fallback;
};

const sitemapUrls = [];
for (const route of SEO_ROUTES) {
  // A page switched off in /admin (shop, book) shows only a placeholder,
  // so keep it out of search results and the sitemap while it's off.
  // Only decide this from real CMS data: if the CMS couldn't be read,
  // keep the page indexable rather than hide a live page (such as /book,
  // where the book is sold) by mistake.
  const hidden = Boolean(
    cms && route.enabledKey && content[route.enabledKey] !== "true",
  );
  const noindex = hidden || NOINDEX_PATHS.includes(route.path);
  const canonical = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
  let body = "";
  if (cms) {
    try {
      body = renderPage(route.path, convexUrl, cms.content, cms.media);
    } catch (err) {
      console.warn(
        `[prerender] Could not render ${route.path}; leaving its body to the browser.`,
        err instanceof Error ? err.message : err,
      );
    }
  }
  const html = buildPage(shell, {
    title: pick(seoKey(route.id, "title"), route.title),
    description: pick(seoKey(route.id, "description"), route.description),
    canonical,
    noindex,
    body,
  });
  const file =
    route.path === "/" ? "index.html" : `${route.path.replace(/^\//, "")}.html`;
  await writeFile(path.join(distDir, file), html);
  if (!noindex) sitemapUrls.push(canonical);
  console.log(
    `[prerender] ${route.path} -> dist/${file}${body ? "" : " (no body text)"}${noindex ? " (noindex)" : ""}`,
  );
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) =>
      `  <url>\n    <loc>${escapeXml(u)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
await writeFile(path.join(distDir, "sitemap.xml"), sitemap);
console.log(`[prerender] sitemap.xml with ${sitemapUrls.length} pages`);
