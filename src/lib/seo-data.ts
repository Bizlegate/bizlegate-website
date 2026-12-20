/**
 * Search-engine metadata (page <title>, meta description, canonical URL)
 * for each public page.
 *
 * The title/description below are only the starting defaults. Each one is
 * an ordinary CMS key ("seo.<id>.title" / "seo.<id>.description", plus the
 * usual ".zh" twin) editable from /admin under the "SEO" tab, and whatever
 * is saved there always wins over these defaults, both in the browser and
 * in the prerendered HTML (scripts/prerender.mjs reads the CMS at build
 * time).
 */
export const SITE_URL = "https://bizlegate.com";

export type SeoRoute = {
  /** CMS key prefix: seo.<id>.title / seo.<id>.description */
  id: string;
  path: string;
  title: string;
  description: string;
  /** CMS flag that hides the page behind a placeholder (kept out of the sitemap while off). */
  enabledKey?: string;
};

export const SEO_ROUTES: SeoRoute[] = [
  {
    id: "home",
    path: "/",
    title:
      "Bizlegate | US-Taiwan Business Facilitation & Executive Delegations",
    description:
      "Bizlegate plans Taiwan business trips and executive delegations for American corporate, government, academic and startup leaders: market entry, corporate matchmaking and on-the-ground facilitation.",
  },
  {
    id: "services",
    path: "/services",
    title: "Taiwan Business Delegation Services | Bizlegate",
    description:
      "Taiwan business delegation services from Bizlegate: market entry, corporate matchmaking, executive travel planning and on-the-ground facilitation for US leaders visiting Taiwan.",
  },
  {
    id: "process",
    path: "/process",
    title: "How Our Taiwan Executive Visits Work | Bizlegate",
    description:
      "How a Bizlegate Taiwan business visit works, step by step: from your first inquiry to planning, meetings on the ground and follow-up.",
  },
  {
    id: "inquire",
    path: "/inquire",
    title: "Plan Your Taiwan Business Trip | Inquire | Bizlegate",
    description:
      "Tell Bizlegate about your planned Taiwan business trip or delegation, and we will reply with how we can help.",
  },
  {
    id: "shop",
    path: "/shop",
    title: "Shop | Bizlegate",
    description: "The Bizlegate shop.",
    enabledKey: "site.shopEnabled",
  },
  {
    id: "book",
    path: "/book",
    title: "Be the Outsmarter | The Office Politics Playbook | Bizlegate",
    description:
      "Be the Outsmarter: the office politics playbook for the executive who was never taught how power actually works. Buy once and read it online at bizlegate.com/library.",
    enabledKey: "site.bookEnabled",
  },
];

/** Paths that should never be indexed (private or utility pages). */
export const NOINDEX_PATHS = ["/admin", "/library", "/auth/callback"];

export function seoKey(id: string, field: "title" | "description"): string {
  return `seo.${id}.${field}`;
}

export function findSeoRoute(pathname: string): SeoRoute | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return SEO_ROUTES.find((r) => r.path === clean);
}
