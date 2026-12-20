import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/app-layout.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import Index from "./pages/Index.tsx";
import Services from "./pages/services/page.tsx";
import Process from "./pages/process/page.tsx";
import Inquire from "./pages/inquire/page.tsx";
import Shop from "./pages/shop/page.tsx";
import Book from "./pages/book/page.tsx";
import Library from "./pages/library/page.tsx";
import Admin from "./pages/admin/page.tsx";
import NotFound from "./pages/NotFound.tsx";
import { ZH_PREFIX } from "./lib/locale-paths.ts";

/**
 * The site's route table, shared by the browser app (App.tsx, wrapped in a
 * BrowserRouter) and the build-time prerender (src/prerender.tsx, wrapped
 * in a StaticRouter), so both always render exactly the same pages.
 */
export default function AppRoutes() {
  return (
    <Routes>
      {/* Outside layout - no shared nav/footer */}
      <Route path="/auth/callback" element={<AuthCallback />} />

      {/* Inside layout - shared nav + footer */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<Services />} />
        <Route path="/process" element={<Process />} />
        <Route path="/inquire" element={<Inquire />} />
        <Route path="/shop" element={<Shop />} />
        {/* Renamed from /book-consult back to /book (2026-10-26 —
            user decided she's not selling the "consultation" concept
            after all, so the URL reverted to the plain name). Still
            its own real page, independent of /shop, gated by its own
            admin toggle (BookSiteToggle, site.bookEnabled, default
            off) — see claude/22_shop_office_original_separation_
            strategy.md. /book-consult is kept as a redirect below so
            the URL already printed on the physical book's back cover
            and burned into Office Original video end-cards doesn't
            404. */}
        <Route path="/book" element={<Book />} />
        <Route path="/book-consult" element={<Navigate to="/book" replace />} />
        {/* The same public pages in Chinese, at their own URLs
            (bizlegate.com/zh-tw/services, ...). Keep this list in step with
            the English routes above and LOCALIZED_PATHS in
            lib/locale-paths.ts. */}
        <Route path={ZH_PREFIX}>
          <Route index element={<Index />} />
          <Route path="services" element={<Services />} />
          <Route path="process" element={<Process />} />
          <Route path="inquire" element={<Inquire />} />
          <Route path="shop" element={<Shop />} />
          <Route path="book" element={<Book />} />
          <Route
            path="book-consult"
            element={<Navigate to={`${ZH_PREFIX}/book`} replace />}
          />
        </Route>
        <Route path="/library" element={<Library />} />
        <Route path="/admin" element={<Admin />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
