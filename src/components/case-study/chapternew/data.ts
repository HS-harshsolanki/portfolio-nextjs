/**
 * ChapterNew case study: shared content. Section builders import from here and add their
 * own data files for demos. Never add a figure that is not true.
 */

export const TITLE = "ChapterNew: an owner-to-buyer property marketplace I built with AI | Harsh Solanki";
export const DESCRIPTION =
  "My own product, live and pre-traction: an owner-to-buyer property marketplace for India, built end to end with AI. Browse on a map, search in plain words, post with an AI writer, and share contact only with consent.";
export const OG_IMAGE = "/images/work/cn-home-hero.png";
export const SITE_URL = "https://chapternew.com";
/** Public repo. FLAG for owner: the only known URL carries the old working name in its path; swap if a neutral repo exists. Never shown as text. */

/* ───────────── images ───────────── */

export interface Shot {
  src: string;
  alt: string;
  w: number;
  h: number;
}
const D = (name: string, alt: string): Shot => ({ src: `/images/work/cn-${name}.png`, alt, w: 1440, h: 900 });
const M = (name: string, alt: string): Shot => ({ src: `/images/work/cn-${name}.png`, alt, w: 390, h: 844 });

/** Real screenshots from the live site, observed 2026-11-28. Desktop 1440x900, mobile 390x844. */
export const SHOTS = {
  home: D("home-hero", "ChapterNew homepage hero: Buy or sell a home. Let AI do the hard work. A pill search bar with an AI toggle and two calls to action."),
  ai: D("ai-assistant", "Homepage section Every listing gets a smarter start, with three columns: listing writer, quality score and buyer match score."),
  latest: D("latest-empty", "Dark Latest listings section showing a dashed empty state that reads Be the first to list your property."),
  how: D("how-it-works", "Dark how-it-works section with a five-step timeline and owner, buyer and both role chips."),
  faq: D("faq", "Common questions section with five FAQ answers expanded."),
  map: D("browse-map", "Browse page in map mode: a map of India, zero properties, a Near me button and a Map and List toggle."),
  where: D("browse-filter-where", "Browse search where popover with city search, quick city chips and a locality field disabled until a city is chosen."),
  aiSearch: D("browse-ai-search", "Browse page in AI search mode with a natural-language prompt and three suggestion chips."),
  login: D("login", "Login page with a single Continue with Google button."),
  about: D("about", "About page with three pillars and a four-step list."),
  mHome: M("mobile-home", "Mobile homepage hero with a bottom tab bar for Browse and Sell."),
  mBrowse: M("mobile-browse", "Mobile browse empty state with a compact search pill and a floating Post button."),
} as const;
export type ShotKey = keyof typeof SHOTS;

export const TOTAL_COMMITS = 189;
export const TRAILER_COMMITS = 175;

/* ───────────── sections (one array: rail, crumb, shell, sheet all read it) ───────────── */

export interface SectionDef {
  id: string;
  num: string;
  /** Short label for rail and crumb. */
  label: string;
  /** Headline with one *italic phrase*, is italic only. "|" splits masked lines. */
  headline: string;
}

/** The hero. Not a rail tick. */
export const OVERVIEW: SectionDef = { id: "overview", num: "", label: "Overview", headline: "" };

/** Ids are the ones the section components already use. Do not rename without updating the owner. */
export const SECTIONS: readonly SectionDef[] = [
  { id: "problem", num: "01", label: "Problem", headline: "Buying a home in India starts with *a broker taking 1 to 2 percent*" },
  { id: "live-product", num: "02", label: "Product", headline: "One product, *eight capabilities*" },
  { id: "browse", num: "03", label: "Search", headline: "Search the way *you would tell a friend*" },
  { id: "sell", num: "04", label: "Posting", headline: "Six steps to post, with an AI writer that *never publishes*" },
  { id: "consent", num: "05", label: "Trust", headline: "Nothing moves until *someone says yes*" },
  { id: "ai-build", num: "06", label: "AI build", headline: "175 of 189 changes were paired with *Claude, under rules I wrote*" },
  { id: "system", num: "07", label: "Outcome", headline: "Live today, *and what comes next*" },
];

export const sectionById = (id: string): SectionDef => SECTIONS.find((x) => x.id === id) ?? OVERVIEW;

/* ───────────── hero ───────────── */

export const HERO = {
  h1Plain: "A home without brokers. So I built the whole thing.",
  /** Dashed stamp beside "Case study": the single live and pre-traction honesty line. */
  pill: "Live · Pre-traction",
  dek: "An owner-to-buyer marketplace for India with no broker in the middle, where contact is shared only with consent.",
  /** The single page-level sample-data note. */
  footnote: "Demos on this page use sample data. The homepage frames are the live site.",
  role: "Founder: idea, product, design and engineering, built with Claude.",
  facts: [
    { k: "Role", v: "Founder, solo" },
    { k: "Stack", v: "Next.js, Supabase, Claude" },
    { k: "Status", v: "Live, pre-traction" },
    { k: "Year", v: "2026" },
  ],
  /** Real counts of work only. `n` counts up; `pre`/`post` are static text around it. */
  stats: [
    { n: 100, pre: "~", post: "", label: "days, first change to latest" },
    { n: 175, pre: "", post: " of 189", label: "changes paired with Claude" },
    { n: 6, pre: "", post: "", label: "steps to post a property" },
    { n: 8, pre: "", post: "", label: "capabilities in one product" },
  ],
  statsNote: "Counts of work, not outcomes.",
  /** Hero loop: four real product screens, then rest on the first. */
  loop: [
    { shot: "home", label: "Home" },
    { shot: "ai", label: "AI tools" },
    { shot: "how", label: "How it works" },
    { shot: "where", label: "Filters" },
  ],
  /** Phone plate: Shuffle swaps between these two real mobile screens. */
  phone: [
    { shot: "mHome", label: "Home" },
    { shot: "mBrowse", label: "Browse" },
  ],
  tldr: [
    { h: "The problem", p: "Brokers take 1 to 2 percent of a home and phone numbers leak the moment a listing goes up." },
    { h: "My part", p: "Founder, solo: the idea, the product, the design and the engineering, built end to end with Claude under rules I wrote." },
    { h: "Where it stands", p: "Live at chapternew.com and pre-traction. This is a case study about the build, not the numbers." },
  ],
  ctas: { map: "See what I built", visit: "Visit chapternew.com" },
} as const;
