import {
  HERO_DEFAULTS,
  PAIN_POINTS,
  BENEFITS,
} from "@/pages/home/_lib/home-data.ts";
import { SERVICES } from "@/pages/services/_lib/services-data.ts";
import { PROCESS_STEPS } from "@/pages/process/_lib/process-data.ts";
import {
  INQUIRE_FORM,
  INQUIRE_SUCCESS,
} from "@/pages/inquire/_lib/inquire-data.ts";
import { INTEREST_OPTIONS } from "@/pages/inquire/_lib/interests.ts";
import { LOGO_KEY, LOGO_DEFAULT } from "@/lib/branding.ts";
import { ZH_TRANSLATIONS } from "@/lib/zh-translations.ts";
import { SEO_ROUTES, seoKey } from "@/lib/seo-data.ts";
import {
  BOOK_HERO_DEFAULTS,
  BOOK_VALUE_ITEMS,
  BOOK_VALUE_SECTION_DEFAULTS,
  BOOK_VALUE_PERSONA_FRESHSTART_KEY,
  BOOK_VALUE_PERSONA_FRESHSTART_DEFAULT,
  BOOK_VALUE_PERSONA_TARGETED_KEY,
  BOOK_VALUE_PERSONA_TARGETED_DEFAULT,
  BOOK_STRUCTURE_DEFAULTS,
  BOOK_STRUCTURE_LAYERS,
  BOOK_QUOTE_DEFAULTS,
  BOOK_TIERS,
  BOOK_TIERS_SECTION_DEFAULTS,
  BOOK_TIERS_CTA,
  BOOK_WALLPAPER_INTRO_DEFAULTS,
  BOOK_WALLPAPER_INTRO_IMAGE_KEY,
  BOOK_WALLPAPER_INTRO_IMAGE_DEFAULT,
  BOOK_EXIT_PREVIEW_DEFAULTS,
  BOOK_AUTHOR_NOTE_PARAGRAPHS,
  BOOK_SALE_PRICE_KEY,
  BOOK_SALE_PRICE_DEFAULT,
  BOOK_PREVIEW_DEFAULTS,
  BOOK_CTA_DEFAULTS,
  BOOK_COVER_KEY,
  BOOK_COVER_DEFAULT,
  BOOK_PERSONA_EXEC_KEY,
  BOOK_PERSONA_EXEC_DEFAULT,
  BOOK_PERSONA_TANAKA_KEY,
  BOOK_PERSONA_TANAKA_DEFAULT,
  BOOK_PERSONA_FRUSTRATED_KEY,
  BOOK_PERSONA_FRUSTRATED_DEFAULT,
} from "@/pages/book/_lib/book-data.ts";
import {
  SHOP_HERO_DEFAULTS,
  SHOP_ITEMS,
  SHOP_BUNDLES,
  SHOP_BUNDLES_HEADING,
} from "@/pages/shop/_lib/shop-data.ts";

export type TextFieldKind = "text" | "textarea";

export type TextField = {
  key: string;
  label: string;
  kind: TextFieldKind;
  fallback: string;
};

export type MediaField = {
  key: string;
  label: string;
  fallbackUrl: string;
};

export type FieldGroup = {
  title: string;
  description?: string;
  textFields: TextField[];
  mediaFields: MediaField[];
};

export type PageSchema = {
  id: string;
  label: string;
  groups: FieldGroup[];
};

/**
 * Central registry describing every editable text and media field on the site.
 * This drives the admin editor UI and stays in sync with the page components,
 * which read the same keys and defaults from their own data modules.
 */
export const PAGE_SCHEMAS: PageSchema[] = [
  {
    id: "branding",
    label: "Branding",
    groups: [
      {
        title: "Logo",
        description:
          "The logo shown in the site header and footer. Upload a new image (PNG with transparency works best) or paste an image URL. It updates everywhere instantly.",
        textFields: [],
        mediaFields: [
          {
            key: LOGO_KEY,
            label: "Site logo",
            fallbackUrl: LOGO_DEFAULT.url,
          },
        ],
      },
      {
        title: "Footer",
        description:
          "The short description shown bottom-left of the footer, under the logo, on every page.",
        textFields: [
          {
            key: "footer.description",
            label: "Description",
            kind: "textarea",
            fallback:
              "Premier US–Taiwan business travel architecture. Direct access, lean execution, and effortless comfort for elite executives crossing the US–Taiwan corridor.",
          },
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "home",
    label: "Home",
    groups: [
      {
        title: "Hero",
        textFields: [
          {
            key: "home.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: HERO_DEFAULTS.eyebrow,
          },
          {
            key: "home.hero.title",
            label: "Title",
            kind: "text",
            fallback: HERO_DEFAULTS.title,
          },
          {
            key: "home.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback: HERO_DEFAULTS.subtitle,
          },
          {
            key: "home.hero.tagline",
            label: "Tagline",
            kind: "text",
            fallback: HERO_DEFAULTS.tagline,
          },
        ],
        mediaFields: [
          {
            key: "home.hero.image",
            label: "Background image",
            fallbackUrl: HERO_DEFAULTS.imageUrl,
          },
        ],
      },
      {
        title: "Problem section",
        textFields: [
          {
            key: "home.pain.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: "The Problem",
          },
          {
            key: "home.pain.title",
            label: "Section title",
            kind: "text",
            fallback: "Breaking into Taiwan shouldn't be this hard.",
          },
          ...PAIN_POINTS.flatMap((p, i): TextField[] => [
            {
              key: `home.pain.${p.key}.title`,
              label: `Point ${i + 1} — Title`,
              kind: "text",
              fallback: p.title,
            },
            {
              key: `home.pain.${p.key}.body`,
              label: `Point ${i + 1} — Body`,
              kind: "textarea",
              fallback: p.body,
            },
          ]),
        ],
        mediaFields: [],
      },
      {
        title: "Local associate section",
        textFields: [
          {
            key: "home.guide.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: "You Have Me",
          },
          {
            key: "home.guide.title",
            label: "Section title",
            kind: "text",
            fallback: "Bizlegate, your local associate",
          },
          ...BENEFITS.flatMap((b, i): TextField[] => [
            {
              key: `home.guide.${b.key}.title`,
              label: `Benefit ${i + 1} — Title`,
              kind: "text",
              fallback: b.title,
            },
            {
              key: `home.guide.${b.key}.body`,
              label: `Benefit ${i + 1} — Body`,
              kind: "textarea",
              fallback: b.body,
            },
          ]),
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    groups: [
      {
        title: "Services hero",
        textFields: [
          {
            key: "services.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: "Our Services",
          },
          {
            key: "services.hero.title",
            label: "Title",
            kind: "text",
            fallback: "A complete architecture for the executive visit.",
          },
          {
            key: "services.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback:
              "From boardroom access to the quiet comforts of arrival, every element is engineered so your delegation performs at its best and leaves with relationships that last.",
          },
        ],
        mediaFields: [],
      },
      ...SERVICES.map(
        (service): FieldGroup => ({
          title: service.eyebrow,
          textFields: [
            {
              key: `${service.baseKey}.eyebrow`,
              label: "Eyebrow",
              kind: "text",
              fallback: service.eyebrow,
            },
            {
              key: `${service.baseKey}.title`,
              label: "Title",
              kind: "text",
              fallback: service.title,
            },
            {
              key: `${service.baseKey}.description`,
              label: "Description",
              kind: "textarea",
              fallback: service.description,
            },
            ...service.bullets.map(
              (b, i): TextField => ({
                key: `${service.baseKey}.${b.key}`,
                label: `Bullet ${i + 1}`,
                kind: "text",
                fallback: b.text,
              }),
            ),
          ],
          mediaFields: service.gallery
            ? // Merge gallery + galleryZh (deduped by key) so a zh-only slot
              // like "flights" (see services-data.ts) is still editable from
              // here even though it's absent from the English `gallery`.
              [
                ...service.gallery,
                ...(service.galleryZh ?? []).filter(
                  (zhImg) =>
                    !service.gallery!.some((img) => img.key === zhImg.key),
                ),
              ].map(
                (img, i): MediaField => ({
                  key: `${service.baseKey}.${img.key}`,
                  label: `Gallery image ${i + 1}`,
                  fallbackUrl: img.url,
                }),
              )
            : [
                {
                  key: `${service.baseKey}.image`,
                  label: "Image",
                  fallbackUrl: service.image.url,
                },
              ],
        }),
      ),
      {
        title: "Services call to action",
        textFields: [
          {
            key: "services.cta.title",
            label: "Title",
            kind: "text",
            fallback: "Tell us who you need to meet.",
          },
          {
            key: "services.cta.description",
            label: "Description",
            kind: "textarea",
            fallback:
              "Share your objectives and we'll architect the visit around them. Every engagement begins with a confidential conversation.",
          },
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "process",
    label: "Process",
    groups: [
      {
        title: "Process hero",
        textFields: [
          {
            key: "process.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: "How We Work",
          },
          {
            key: "process.hero.title",
            label: "Title",
            kind: "text",
            fallback:
              "A disciplined path from first contact to flawless execution.",
          },
          {
            key: "process.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback:
              "Every engagement follows a clear, confidential sequence. You always know where things stand, who is doing what, and what comes next.",
          },
        ],
        mediaFields: [],
      },
      {
        title: "Timeline steps",
        textFields: PROCESS_STEPS.flatMap((step, i): TextField[] => [
          {
            key: `${step.baseKey}.title`,
            label: `Step ${i + 1} — Title`,
            kind: "text",
            fallback: step.title,
          },
          {
            key: `${step.baseKey}.body`,
            label: `Step ${i + 1} — Body`,
            kind: "textarea",
            fallback: step.body,
          },
        ]),
        mediaFields: [],
      },
      {
        title: "Process call to action",
        textFields: [
          {
            key: "process.cta.title",
            label: "Title",
            kind: "text",
            fallback: "Ready to take the first step?",
          },
          {
            key: "process.cta.description",
            label: "Description",
            kind: "textarea",
            fallback:
              "It begins with a single, confidential conversation. Tell us what you want to achieve in Taiwan and we'll take care of the rest.",
          },
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "inquire",
    label: "Inquire",
    groups: [
      {
        title: "Inquire hero",
        textFields: [
          {
            key: "inquire.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: "Private Inquiry",
          },
          {
            key: "inquire.hero.title",
            label: "Title",
            kind: "text",
            fallback: "Let's design your visit.",
          },
          {
            key: "inquire.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback:
              "Share a few details and we will respond personally within one business day. Every inquiry is held in strict confidence.",
          },
        ],
        mediaFields: [],
      },
      {
        title: "Form fields & labels",
        description:
          "The labels and placeholder hints shown on each field of the inquiry form.",
        textFields: [
          {
            key: INQUIRE_FORM.fullName.labelKey,
            label: "Full name — label",
            kind: "text",
            fallback: INQUIRE_FORM.fullName.label,
          },
          {
            key: INQUIRE_FORM.fullName.placeholderKey,
            label: "Full name — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.fullName.placeholder,
          },
          {
            key: INQUIRE_FORM.organization.labelKey,
            label: "Organization — label",
            kind: "text",
            fallback: INQUIRE_FORM.organization.label,
          },
          {
            key: INQUIRE_FORM.organization.placeholderKey,
            label: "Organization — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.organization.placeholder,
          },
          {
            key: INQUIRE_FORM.title.labelKey,
            label: "Title — label",
            kind: "text",
            fallback: INQUIRE_FORM.title.label,
          },
          {
            key: INQUIRE_FORM.title.placeholderKey,
            label: "Title — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.title.placeholder,
          },
          {
            key: INQUIRE_FORM.email.labelKey,
            label: "Email — label",
            kind: "text",
            fallback: INQUIRE_FORM.email.label,
          },
          {
            key: INQUIRE_FORM.email.placeholderKey,
            label: "Email — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.email.placeholder,
          },
          {
            key: INQUIRE_FORM.email.descriptionKey,
            label: "Email — helper text",
            kind: "text",
            fallback: INQUIRE_FORM.email.description,
          },
          {
            key: INQUIRE_FORM.linkedin.labelKey,
            label: "LinkedIn — label",
            kind: "text",
            fallback: INQUIRE_FORM.linkedin.label,
          },
          {
            key: INQUIRE_FORM.linkedin.placeholderKey,
            label: "LinkedIn — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.linkedin.placeholder,
          },
          {
            key: INQUIRE_FORM.arrival.labelKey,
            label: "Arrival date — label",
            kind: "text",
            fallback: INQUIRE_FORM.arrival.label,
          },
          {
            key: INQUIRE_FORM.departure.labelKey,
            label: "Departure date — label",
            kind: "text",
            fallback: INQUIRE_FORM.departure.label,
          },
          {
            key: INQUIRE_FORM.datePlaceholder.key,
            label: "Date picker — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.datePlaceholder.text,
          },
          {
            key: INQUIRE_FORM.flexible.labelKey,
            label: "Flexible dates — label",
            kind: "text",
            fallback: INQUIRE_FORM.flexible.label,
          },
          {
            key: INQUIRE_FORM.partySize.labelKey,
            label: "Party size — label",
            kind: "text",
            fallback: INQUIRE_FORM.partySize.label,
          },
          {
            key: INQUIRE_FORM.partySize.placeholderKey,
            label: "Party size — placeholder",
            kind: "text",
            fallback: INQUIRE_FORM.partySize.placeholder,
          },
          {
            key: INQUIRE_FORM.interests.labelKey,
            label: "Areas of interest — label",
            kind: "text",
            fallback: INQUIRE_FORM.interests.label,
          },
          {
            key: INQUIRE_FORM.interests.descriptionKey,
            label: "Areas of interest — helper text",
            kind: "textarea",
            fallback: INQUIRE_FORM.interests.description,
          },
          {
            key: INQUIRE_FORM.objectives.labelKey,
            label: "Objectives — label",
            kind: "text",
            fallback: INQUIRE_FORM.objectives.label,
          },
          {
            key: INQUIRE_FORM.objectives.placeholderKey,
            label: "Objectives — placeholder",
            kind: "textarea",
            fallback: INQUIRE_FORM.objectives.placeholder,
          },
          {
            key: INQUIRE_FORM.privacy.key,
            label: "Confidentiality note",
            kind: "textarea",
            fallback: INQUIRE_FORM.privacy.text,
          },
          {
            key: INQUIRE_FORM.submit.key,
            label: "Submit button",
            kind: "text",
            fallback: INQUIRE_FORM.submit.text,
          },
        ],
        mediaFields: [],
      },
      {
        title: "Areas of interest — options",
        description:
          "The selectable interest tags shown on the form. Rename them here.",
        textFields: INTEREST_OPTIONS.map((option, i) => ({
          key: option.labelKey,
          label: `Option ${i + 1}`,
          kind: "text" as const,
          fallback: option.label,
        })),
        mediaFields: [],
      },
      {
        title: "Confirmation message",
        description: "Shown after a visitor submits the form.",
        textFields: [
          {
            key: INQUIRE_SUCCESS.title.key,
            label: "Title",
            kind: "text",
            fallback: INQUIRE_SUCCESS.title.text,
          },
          {
            key: INQUIRE_SUCCESS.body.key,
            label: "Message",
            kind: "textarea",
            fallback: INQUIRE_SUCCESS.body.text,
          },
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "book",
    label: "Booklet",
    groups: [
      {
        title: "Hero",
        description:
          "The three-tier book funnel, live at /book (renamed back from /book-consult on 2026-10-26). Separate page from /shop, which sells the digital book as a single simplified item instead — turn either on from the toggles above Content, independently of each other.",
        textFields: [
          {
            key: "book.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: BOOK_HERO_DEFAULTS.eyebrow,
          },
          {
            key: "book.hero.title",
            label: "Title",
            kind: "text",
            fallback: BOOK_HERO_DEFAULTS.title,
          },
          {
            key: "book.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback: BOOK_HERO_DEFAULTS.subtitle,
          },
          {
            key: "book.hero.price",
            label: "Regular price",
            kind: "text",
            fallback: BOOK_HERO_DEFAULTS.price,
          },
          {
            key: BOOK_SALE_PRICE_KEY,
            label:
              "Sale price (shown everywhere, regular price struck through — leave blank to run regular price only). Swap to the deeper holiday-sale price during a major promotion, then change it back.",
            kind: "text",
            fallback: BOOK_SALE_PRICE_DEFAULT,
          },
          {
            key: "book.hero.priceNote",
            label: "Price note",
            kind: "text",
            fallback: BOOK_HERO_DEFAULTS.priceNote,
          },
          {
            key: "book.hero.buyLabel",
            label: "Buy button label",
            kind: "text",
            fallback: BOOK_HERO_DEFAULTS.buyLabel,
          },
        ],
        mediaFields: [
          {
            key: BOOK_COVER_KEY,
            label: "Booklet cover",
            fallbackUrl: BOOK_COVER_DEFAULT.url,
          },
        ],
      },
      {
        title: "Wallpaper library intro",
        description:
          "Added 2026-10-26 — sits right above the pricing tiers below, introducing what the Tier 3 'Wallpaper Library' actually is before a visitor hits the price grid. The image is a single placeholder; the client's reference was a desktop + laptop mockup showing sample wallpaper quotes — swap in a real mockup or preview graphic below.",
        textFields: [
          {
            key: "book.wallpaperIntro.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: BOOK_WALLPAPER_INTRO_DEFAULTS.eyebrow,
          },
          {
            key: "book.wallpaperIntro.title",
            label: "Title",
            kind: "text",
            fallback: BOOK_WALLPAPER_INTRO_DEFAULTS.title,
          },
          {
            key: "book.wallpaperIntro.body",
            label: "Body",
            kind: "textarea",
            fallback: BOOK_WALLPAPER_INTRO_DEFAULTS.body,
          },
        ],
        mediaFields: [
          {
            key: BOOK_WALLPAPER_INTRO_IMAGE_KEY,
            label: "Mockup / preview image",
            fallbackUrl: BOOK_WALLPAPER_INTRO_IMAGE_DEFAULT.url,
          },
        ],
      },
      {
        title: "Three-tier pricing",
        description:
          "The three book tiers (replaces the old single price + separate consulting tiers — see claude/00_project_status.md, 2026-09-27). Tier 2's price reuses the Hero's Regular/Sale price fields above rather than having its own — edit those to change Tier 2's price. Tier 1 and Tier 3 prices are set here. Which chapters Tier 1 actually unlocks is set in /admin → Book Access → \"Tier 1 — which chapters\", not here.",
        textFields: [
          {
            key: "book.tiers.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: BOOK_TIERS_SECTION_DEFAULTS.eyebrow,
          },
          {
            key: "book.tiers.title",
            label: "Section title",
            kind: "text",
            fallback: BOOK_TIERS_SECTION_DEFAULTS.title,
          },
          {
            key: "book.tiers.subtitle",
            label: "Section subtitle",
            kind: "textarea",
            fallback: BOOK_TIERS_SECTION_DEFAULTS.subtitle,
          },
          {
            key: "book.tiers.cta",
            label: "Buy button label (all 3 tiers)",
            kind: "text",
            fallback: BOOK_TIERS_CTA,
          },
          ...BOOK_TIERS.flatMap((tier, i): TextField[] => [
            {
              key: `book.tiers.${tier.key}.title`,
              label: `Tier ${i + 1} — Title`,
              kind: "text",
              fallback: tier.title,
            },
            ...(tier.priceKey
              ? [
                  {
                    key: tier.priceKey,
                    label: `Tier ${i + 1} — Price`,
                    kind: "text",
                    fallback: tier.priceDefault ?? "",
                  } satisfies TextField,
                ]
              : []),
            {
              key: `book.tiers.${tier.key}.body`,
              label: `Tier ${i + 1} — Body`,
              kind: "textarea",
              fallback: tier.body,
            },
          ]),
        ],
        mediaFields: [],
      },
      {
        title: "Who it's for (qualifier grid)",
        description:
          "A grid of 3 reader personas, each with its own photo — 'read it if you are...' Item 1/2/3 below map left-to-right. Upload each persona's own photo in the 3 fields at the bottom of this section; all 3 start out sharing the same placeholder photo.",
        textFields: [
          {
            key: "book.value.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: BOOK_VALUE_SECTION_DEFAULTS.eyebrow,
          },
          {
            key: "book.value.title",
            label: "Section title",
            kind: "text",
            fallback: BOOK_VALUE_SECTION_DEFAULTS.title,
          },
          ...BOOK_VALUE_ITEMS.flatMap((item, i): TextField[] => [
            {
              key: `book.value.${item.key}.title`,
              label: `Item ${i + 1} — Title`,
              kind: "text",
              fallback: item.title,
            },
            {
              key: `book.value.${item.key}.body`,
              label: `Item ${i + 1} — Body`,
              kind: "textarea",
              fallback: item.body,
            },
          ]),
        ],
        mediaFields: [
          {
            key: BOOK_PERSONA_EXEC_KEY,
            label: "Item 1 photo — the first-time manager",
            fallbackUrl: BOOK_PERSONA_EXEC_DEFAULT.url,
          },
          {
            key: BOOK_VALUE_PERSONA_FRESHSTART_KEY,
            label: "Item 2 photo — the leader starting fresh",
            fallbackUrl: BOOK_VALUE_PERSONA_FRESHSTART_DEFAULT.url,
          },
          {
            key: BOOK_VALUE_PERSONA_TARGETED_KEY,
            label: "Item 3 photo — the target of the politics",
            fallbackUrl: BOOK_VALUE_PERSONA_TARGETED_DEFAULT.url,
          },
        ],
      },
      {
        title: "Structure & pull-quote",
        description:
          "The two layer cards show an 'Office Original' cast photo with a short caption, one per operating layer described below.",
        textFields: [
          {
            key: "book.structure.title",
            label: "Section title",
            kind: "text",
            fallback: BOOK_STRUCTURE_DEFAULTS.title,
          },
          {
            key: "book.structure.body",
            label: "Section body",
            kind: "textarea",
            fallback: BOOK_STRUCTURE_DEFAULTS.body,
          },
          ...BOOK_STRUCTURE_LAYERS.flatMap((layer, i): TextField[] => [
            {
              key: `book.structure.layer.${layer.key}.title`,
              label: `Layer ${i + 1} — Caption title`,
              kind: "text",
              fallback: layer.title,
            },
            {
              key: `book.structure.layer.${layer.key}.body`,
              label: `Layer ${i + 1} — Caption body`,
              kind: "textarea",
              fallback: layer.body,
            },
          ]),
          {
            key: "book.quote.authorNote",
            label: "Pull-quote (from Author's Note)",
            kind: "textarea",
            fallback: BOOK_QUOTE_DEFAULTS.authorNote,
          },
        ],
        mediaFields: [
          {
            key: BOOK_PERSONA_TANAKA_KEY,
            label: "Photo — Layer One (the tactics)",
            fallbackUrl: BOOK_PERSONA_TANAKA_DEFAULT.url,
          },
          {
            key: BOOK_PERSONA_FRUSTRATED_KEY,
            label: "Photo — Layer Two (the discipline)",
            fallbackUrl: BOOK_PERSONA_FRUSTRATED_DEFAULT.url,
          },
        ],
      },
      {
        title: "Free preview / diagnostic CTA",
        description:
          "This button opens the real Office Politics Self-Diagnostic quiz (5 questions → email → result). The quiz's own questions, results, and matching chapters aren't editable here — they live in src/pages/book/_lib/quiz-data.ts, since it's a structured multi-step flow rather than a few text fields.",
        textFields: [
          {
            key: "book.preview.title",
            label: "Title",
            kind: "text",
            fallback: BOOK_PREVIEW_DEFAULTS.title,
          },
          {
            key: "book.preview.body",
            label: "Body",
            kind: "textarea",
            fallback: BOOK_PREVIEW_DEFAULTS.body,
          },
          {
            key: "book.preview.cta",
            label: "Button label",
            kind: "text",
            fallback: BOOK_PREVIEW_DEFAULTS.cta,
          },
        ],
        mediaFields: [],
      },
      {
        title: "Final call to action",
        textFields: [
          {
            key: "book.cta.title",
            label: "Title",
            kind: "text",
            fallback: BOOK_CTA_DEFAULTS.title,
          },
          {
            key: "book.cta.body",
            label: "Body",
            kind: "textarea",
            fallback: BOOK_CTA_DEFAULTS.body,
          },
        ],
        mediaFields: [],
      },
      {
        title: "Exit-intent popups",
        description:
          "Two independent triggers, not a fixed 1st/2nd sequence — either can fire alone, and both retire permanently once a visitor clicks any 'Get the Book' button. 30s idle → the preview popup below (the Author's Note in full is the only free content on this page by design, no free chapter). A genuine attempt to leave (desktop: mouse toward the browser chrome; any device: cancelling out of the browser's own close/navigate-away prompt) → the Office Politics Self-Diagnostic quiz, a separate structured flow edited in quiz-data.ts, not here. See use-exit-intent.ts.",
        textFields: [
          {
            key: "book.exit.preview.title",
            label: "Preview popup (30s idle) — Title",
            kind: "text",
            fallback: BOOK_EXIT_PREVIEW_DEFAULTS.title,
          },
          {
            key: "book.exit.preview.body",
            label: "Preview popup (30s idle) — Intro line",
            kind: "textarea",
            fallback: BOOK_EXIT_PREVIEW_DEFAULTS.body,
          },
          {
            key: "book.exit.preview.cta",
            label: "Preview popup (30s idle) — Buy button label",
            kind: "text",
            fallback: BOOK_EXIT_PREVIEW_DEFAULTS.cta,
          },
          ...BOOK_AUTHOR_NOTE_PARAGRAPHS.map(
            (paragraph, i): TextField => ({
              key: `book.exit.authorNote.${i}`,
              label: `Author's Note — Paragraph ${i + 1}`,
              kind: "textarea",
              fallback: paragraph,
            }),
          ),
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "shop",
    label: "Shop",
    groups: [
      {
        title: "Hero",
        description:
          "The merch storefront at /shop — a separate page from /book, not a replacement for it. /book-consult (the old printed/video URL) now redirects to /book, not here.",
        textFields: [
          {
            key: "shop.hero.eyebrow",
            label: "Eyebrow",
            kind: "text",
            fallback: SHOP_HERO_DEFAULTS.eyebrow,
          },
          {
            key: "shop.hero.title",
            label: "Title",
            kind: "text",
            fallback: SHOP_HERO_DEFAULTS.title,
          },
          {
            key: "shop.hero.subtitle",
            label: "Subtitle",
            kind: "textarea",
            fallback: SHOP_HERO_DEFAULTS.subtitle,
          },
          {
            key: "shop.cta",
            label: "Buy button label (every item)",
            kind: "text",
            fallback: "Get it",
          },
        ],
        mediaFields: [],
      },
      {
        title: "Products",
        description:
          "Every item shown on /shop, in order, each as its own full promotional section (image placeholder + headline + body + highlights + price) — not a small card. The digital book reuses the Book page's Hero price fields above rather than having its own — edit those to change its price. Every other item's price here is a placeholder — set the real one whenever it's ready; there's no separate on/off switch, the price shown is whatever's set here. The 2-3 short \"why this\" highlight lines under each item aren't editable here — they're in src/pages/shop/_lib/shop-data.ts.",
        textFields: SHOP_ITEMS.flatMap((item): TextField[] => [
          {
            key: `shop.${item.key}.tagline`,
            label: `${item.title} — Small label above the title`,
            kind: "text",
            fallback: item.tagline,
          },
          {
            key: `shop.${item.key}.title`,
            label: `${item.title} — Title`,
            kind: "text",
            fallback: item.title,
          },
          ...(item.priceKey
            ? [
                {
                  key: item.priceKey,
                  label: `${item.title} — Price`,
                  kind: "text",
                  fallback: item.priceDefault ?? "",
                } satisfies TextField,
              ]
            : []),
          {
            key: `shop.${item.key}.body`,
            label: `${item.title} — Body`,
            kind: "textarea",
            fallback: item.body,
          },
        ]),
        mediaFields: [],
      },
      {
        title: "Bundle deals",
        description:
          "Pre-made combination packages — the alternative to a shopping cart (see claude/00_project_status.md, 2026-10-09). Each bundle is bought as a single item, same as everything above. Decide what goes in each bundle and describe it in the \"What's included\" field below — that's plain text, nothing elsewhere in the code needs to change when the contents change. Prices here are placeholders ($0) until real bundles are decided.",
        textFields: [
          {
            key: "shop.bundles.eyebrow",
            label: "Section eyebrow",
            kind: "text",
            fallback: SHOP_BUNDLES_HEADING.eyebrow,
          },
          {
            key: "shop.bundles.title",
            label: "Section title",
            kind: "text",
            fallback: SHOP_BUNDLES_HEADING.title,
          },
          {
            key: "shop.bundles.subtitle",
            label: "Section subtitle",
            kind: "textarea",
            fallback: SHOP_BUNDLES_HEADING.subtitle,
          },
          ...SHOP_BUNDLES.flatMap((bundle): TextField[] => [
            {
              key: `shop.${bundle.key}.tagline`,
              label: `${bundle.title} — Small label above the title`,
              kind: "text",
              fallback: bundle.tagline,
            },
            {
              key: `shop.${bundle.key}.title`,
              label: `${bundle.title} — Title`,
              kind: "text",
              fallback: bundle.title,
            },
            {
              key: bundle.priceKey,
              label: `${bundle.title} — Price`,
              kind: "text",
              fallback: bundle.priceDefault,
            },
            {
              key: `shop.${bundle.key}.body`,
              label: `${bundle.title} — Body`,
              kind: "textarea",
              fallback: bundle.body,
            },
            {
              key: bundle.whatIncludedKey,
              label: `${bundle.title} — What's included`,
              kind: "textarea",
              fallback: bundle.whatIncludedDefault,
            },
          ]),
        ],
        mediaFields: [],
      },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    groups: SEO_ROUTES.map((route) => ({
      title: `${route.path === "/" ? "Home" : route.path} page`,
      description:
        "What search engines and AI tools show for this page: the title (also the browser tab) and the short description under it. Keep titles under about 60 characters and descriptions under about 155.",
      textFields: [
        {
          key: seoKey(route.id, "title"),
          label: "Search title",
          kind: "text" as const,
          fallback: route.title,
        },
        {
          key: seoKey(route.id, "description"),
          label: "Search description",
          kind: "textarea" as const,
          fallback: route.description,
        },
      ],
      mediaFields: [],
    })),
  },
];

/**
 * Chinese (中文) edition of the same schema, generated automatically from
 * PAGE_SCHEMAS so both language tabs in /admin always have an identical
 * layout — same pages, same groups, same field order — without having to
 * hand-maintain two parallel copies.
 *
 * Every field's key gets a ".zh" suffix (e.g. "home.hero.title" becomes
 * "home.hero.title.zh"), which is a completely independent row in the CMS:
 * editing it here never touches the English content, and vice versa. Text
 * field fallbacks pull from the ZH_TRANSLATIONS draft dictionary (falling
 * back to the English default text if a key hasn't been translated yet).
 * Media (image) fields default to the same fallback image as the English
 * side until the admin uploads a Chinese-specific photo.
 */
function toZhKey(key: string): string {
  return `${key}.zh`;
}

function toZhTextField(field: TextField): TextField {
  return {
    ...field,
    key: toZhKey(field.key),
    fallback: ZH_TRANSLATIONS[field.key] ?? field.fallback,
  };
}

function toZhMediaField(field: MediaField): MediaField {
  return {
    ...field,
    key: toZhKey(field.key),
  };
}

function toZhGroup(group: FieldGroup): FieldGroup {
  return {
    ...group,
    textFields: group.textFields.map(toZhTextField),
    mediaFields: group.mediaFields.map(toZhMediaField),
  };
}

export const PAGE_SCHEMAS_ZH: PageSchema[] = PAGE_SCHEMAS.filter(
  // "book" and "shop" are both English-only / US-market only by design (see
  // the revenue plan) and don't participate in the zh bilingual system.
  (page) => page.id !== "book" && page.id !== "shop",
).map((page) => ({
  ...page,
  groups: page.groups.map(toZhGroup),
}));
