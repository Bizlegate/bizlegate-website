import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useZhEnabled } from "@/hooks/use-content.ts";
import { localizePath, splitLangPath } from "@/lib/locale-paths.ts";
import Navbar from "./navbar.tsx";
import Footer from "./footer.tsx";
import RouteSeo from "./route-seo.tsx";

export default function AppLayout() {
  const { pathname, search, hash } = useLocation();
  const { lang, basePath } = splitLangPath(pathname);
  const zhEnabled = useZhEnabled();

  // Scroll to top on route change for a clean page-to-page experience.
  // Switching language keeps the page (same basePath), so it keeps the
  // scroll position too.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [basePath]);

  // While the Chinese site is switched off in /admin, its /zh-tw/ URLs
  // show the English page at the English address instead.
  if (lang === "zh" && !zhEnabled) {
    return (
      <Navigate
        to={`${localizePath(basePath, "en")}${search}${hash}`}
        replace
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <RouteSeo />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
