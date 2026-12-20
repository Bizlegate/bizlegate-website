/**
 * Build-time prerender entry (server-side render, run by
 * scripts/prerender.mjs after the normal Vite build).
 *
 * It renders each public page to plain HTML so search engines and AI
 * tools that don't run JavaScript can still read the page text.
 *
 * The text always comes from the CMS: the script fetches the live
 * /admin content and media first and passes them in here, exactly as the
 * browser's ContentProvider would. Nothing here writes to the CMS. In the
 * browser, React replaces this HTML with a fresh render that loads the
 * current CMS content again, so an /admin edit shows to visitors right
 * away, even before the next build refreshes this snapshot.
 */
/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { LanguageProvider } from "./lib/language.tsx";
import { ContentContext, type MediaValue } from "./hooks/use-content.ts";
import { QueryClientProvider } from "./components/providers/query-client.tsx";
import { TooltipProvider } from "./components/ui/tooltip.tsx";
import AppRoutes from "./routes.tsx";

export { SEO_ROUTES, NOINDEX_PATHS, SITE_URL, seoKey } from "./lib/seo-data.ts";
export {
  HTML_LANG,
  HREFLANG,
  localizePath,
} from "./lib/locale-paths.ts";
export { ZH_TRANSLATIONS } from "./lib/zh-translations.ts";
export { ZH_ENABLED_KEY } from "./hooks/use-content.ts";

export function renderPage(
  url: string,
  convexUrl: string,
  content: Record<string, string>,
  media: Record<string, MediaValue>,
): string {
  const client = new ConvexReactClient(convexUrl);
  try {
    return renderToString(
      <ConvexProvider client={client}>
        <QueryClientProvider>
          <TooltipProvider>
            <ContentContext.Provider value={{ content, media }}>
              <StaticRouter location={url}>
                <LanguageProvider>
                  <AppRoutes />
                </LanguageProvider>
              </StaticRouter>
            </ContentContext.Provider>
          </TooltipProvider>
        </QueryClientProvider>
      </ConvexProvider>,
    );
  } finally {
    void client.close();
  }
}
