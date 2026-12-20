import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Shield, Languages } from "lucide-react";
import { cn } from "@/lib/utils.ts";
import { Button } from "@/components/ui/button.tsx";
import { useAccess } from "@/hooks/use-access.ts";
import {
  ContentContext,
  useLocalizedPath,
  useMediaValue,
  useZhEnabled,
} from "@/hooks/use-content.ts";
import { LOGO_KEY, LOGO_DEFAULT } from "@/lib/branding.ts";
import { useLanguage } from "@/lib/language.tsx";
import { useUiText } from "@/lib/ui-strings.ts";
import { BOOK_ENABLED_KEY } from "@/pages/admin/_components/book-site-toggle.tsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const access = useAccess();
  const hasBackendAccess = access === "admin" || access === "staff";
  const logo = useMediaValue(LOGO_KEY, LOGO_DEFAULT);
  const { toggle } = useLanguage();
  const lp = useLocalizedPath();
  const zhEnabled = useZhEnabled();
  // Added 2026-10-26 — a "Shop" button that links to /book (NOT /shop —
  // the client clarified this explicitly: the scenario she's solving is a
  // visitor who arrives at /book from a book/channel ad and then clicks
  // elsewhere on the site (Services, Process) and has no way back to
  // /book without this, losing the sale; /shop was the wrong target even
  // though the button itself is still labeled "Shop"). Shown only once the
  // admin turns /book on (toggled from /admin → Content → Book). This does
  // mean /book is now reachable from every page on bizlegate.com rather
  // than only by direct link, which is a step back from the earlier
  // Bizlegate/Office Original separation strategy (see
  // claude/22_shop_office_original_separation_strategy.md) — the client
  // decided she no longer needs that level of separation, only to keep her
  // own name off of both (2026-10-26).
  //
  // Styled as its own gold button next to Request Access (same look, not a
  // plain text nav link) and placed to its right — per the client's
  // 2026-10-26 follow-up: she wants the existing left-hand nav order
  // (Home/Services/Process/Inquire) left untouched since Inquire belongs
  // with the services items before it, so this goes after Request Access
  // instead of being inserted into that group.
  const { content } = useContext(ContentContext);
  const bookEnabled = content?.[BOOK_ENABLED_KEY] === "true";
  const shopLabel = useUiText("nav", "shop");

  const NAV_LINKS = [
    { to: lp("/"), label: useUiText("nav", "home"), end: true },
    { to: lp("/services"), label: useUiText("nav", "services"), end: false },
    { to: lp("/process"), label: useUiText("nav", "process"), end: false },
    { to: lp("/inquire"), label: useUiText("nav", "inquire"), end: false },
  ];
  const requestAccessLabel = useUiText("nav", "requestAccess");
  const siteManagerLabel = useUiText("nav", "siteManager");
  const langToggleLabel = useUiText("nav", "langToggle");
  const openMenuLabel = useUiText("nav", "openMenu");
  const closeMenuLabel = useUiText("nav", "closeMenu");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A1B2A]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0A1B2A]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to={lp("/")}
          className="flex items-center gap-3"
          aria-label="Bizlegate home"
          onClick={() => setOpen(false)}
        >
          <img
            src={logo.url}
            alt="Bizlegate — Your Local Associate"
            className="h-9 w-auto rounded-sm object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-bold tracking-wide text-primary">
              BIZLEGATE
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.28em] text-white/50">
              Your Local Associate
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-4 py-2 text-sm font-medium tracking-wide transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-white/70 hover:text-white",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button asChild size="sm" className="ml-3">
            <Link to={lp("/inquire")}>{requestAccessLabel}</Link>
          </Button>
          {bookEnabled && (
            <Button asChild size="sm" className="ml-2">
              <Link to={lp("/book")}>{shopLabel}</Link>
            </Button>
          )}
          {zhEnabled && (
            <button
              type="button"
              onClick={toggle}
              className="ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              aria-label="Switch language"
            >
              <Languages className="size-4" />
              {langToggleLabel}
            </button>
          )}
          {hasBackendAccess && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                cn(
                  "ml-1 inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive ? "text-primary" : "text-white/70 hover:text-white",
                )
              }
              aria-label={siteManagerLabel}
            >
              <Shield className="size-4" />
            </NavLink>
          )}
        </nav>

        {/* Mobile toggle */}
        <div className="flex items-center gap-1 md:hidden">
          {zhEnabled && (
            <button
              type="button"
              onClick={toggle}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-white"
              aria-label="Switch language"
            >
              <Languages className="size-5" />
            </button>
          )}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? closeMenuLabel : openMenuLabel}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-white/10 bg-[#0A1B2A] px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "block rounded-md px-4 py-3 text-base font-medium",
                  isActive
                    ? "bg-white/5 text-primary"
                    : "text-white/80 hover:bg-white/5 hover:text-white",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button asChild className="mt-2 w-full" onClick={() => setOpen(false)}>
            <Link to={lp("/inquire")}>{requestAccessLabel}</Link>
          </Button>
          {bookEnabled && (
            <Button asChild className="mt-2 w-full" onClick={() => setOpen(false)}>
              <Link to={lp("/book")}>{shopLabel}</Link>
            </Button>
          )}
          {hasBackendAccess && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-md px-4 py-3 text-base font-medium text-white/80 hover:bg-white/5 hover:text-white"
            >
              <Shield className="size-4" />
              {siteManagerLabel}
            </NavLink>
          )}
        </nav>
      )}
    </header>
  );
}
