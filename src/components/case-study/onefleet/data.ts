/**
 * OneFleet case study: page-level data and ALL real content.
 * Every string is copied from one of: Harsh's résumé, the future-state prototypes (sample data) at
 * html-prototypes/global-search, or /tmp/proto-gs/GAPS.md. Nothing here is invented.
 * Strings are copied in, never imported from other case-study folders.
 * The shared level store lives in ./level.ts (it needs React), this file is pure data.
 */

export const TITLE = "OneFleet: one platform, not four products | Harsh Solanki";
export const DESCRIPTION =
  "OneFleet is bp's fleet platform for Europe. With 500K+ customers. Future-state prototypes for its dashboard, transactions and cards (sample data), from the Design Lead.";
export const OG_IMAGE = "/images/work/of-card.png";

/* ───────────── sections: ONE source for rail, crumb and headers ───────────── */

export interface SectionDef {
  id: string;
  num: string;
  label: string;
}
export const SECTIONS: readonly SectionDef[] = [
  { id: "overview", num: "00", label: "Overview" },
  { id: "context", num: "01", label: "Context" },
  { id: "scale", num: "02", label: "Scale" },
  { id: "dashboard", num: "03", label: "Dashboard" },
  { id: "transactions", num: "04", label: "Transactions" },
  { id: "filters", num: "05", label: "Filters" },
  { id: "cards", num: "06", label: "Cards" },
  { id: "gaps", num: "07", label: "Gaps" },
  { id: "deepdives", num: "08", label: "Deep dives" },
  { id: "edges", num: "09", label: "Role and results" },
] as const;

export function sectionById(id: string): SectionDef {
  return SECTIONS.find((x) => x.id === id) ?? SECTIONS[0];
}

/* ───────────── screenshots (real prototype screens, sample data) ───────────── */

export interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
  name: string;
  caption?: string;
}

export const SHOT_ORDER = [
  "dashIssuer",
  "dashCle",
  "dashIag",
  "dashAccount",
  "dashWidgetmap",
  "txInsights",
  "txTall",
  "txCle",
  "txIag",
  "fmMap",
  "fmTable",
  "fmCombine",
  "fmSlates",
  "cardsList",
  "cardsCols",
  "colsTx",
] as const;
export type ShotKey = (typeof SHOT_ORDER)[number];

const SAMPLE = "";

export const SHOTS: Record<ShotKey, Shot> = {
  dashIssuer: {
    name: "Issuer dashboard",
    src: "/images/work/of-dash-issuer.png",
    w: 1440,
    h: 900,
    alt: "Issuer dashboard: a Needs you today panel with three priorities, 757 transactions, 131 cards used, 12 alerts (sample data).",
    caption: "Issuer level. The hero sentence and the top three priorities are written for a portfolio owner." + SAMPLE,
  },
  dashCle: {
    name: "CLE dashboard",
    src: "/images/work/of-dash-cle.png",
    w: 1440,
    h: 900,
    alt: "CLE dashboard: Fuel Card Services Ltd has £52.9k waiting to be invoiced across 5 invoices, 450 transactions, 77 cards used, 9 alerts (sample data).",
    caption: "CLE level. Same page, a company's own question." + SAMPLE,
  },
  dashIag: {
    name: "IAG dashboard",
    src: "/images/work/of-dash-iag.png",
    w: 1440,
    h: 900,
    alt: "IAG dashboard: Fleet Services North, next invoice £8,757 so far, 118 transactions, 21 cards used, 7 alerts (sample data).",
    caption: "IAG level. The question is about the next invoice and the cards." + SAMPLE,
  },
  dashAccount: {
    name: "Account dashboard",
    src: "/images/work/of-dash-account.png",
    w: 1440,
    h: 900,
    alt: "Account dashboard: drivers on ACK Logistics Manchester have spent £4,592 this month, 45 transactions, 4 cards used, 4 alerts (sample data).",
    caption: "Account level. The question is about drivers and anything wrong." + SAMPLE,
  },
  dashWidgetmap: {
    name: "Widget map",
    src: "/images/work/of-dash-widgetmap.png",
    w: 1180,
    h: 1158,
    alt: "Widget map modal: 13 widgets in rows against 2019 vision, Issuer, CLE, IAG and Account, with shaded cells where a widget is not shown (sample data).",
    caption: "Widget map: one catalogue, four audiences. Shaded cells mean not shown at that level." + SAMPLE,
  },
  txInsights: {
    name: "All transactions, Issuer",
    src: "/images/work/of-tx-insights.png",
    w: 1440,
    h: 900,
    alt: "All transactions at Issuer level: period selector, a Portfolio lens band, a plain-language summary, and five tiles including €135.0k gross value and 10 in dispute (sample data).",
    caption: "All transactions, Issuer lens. Summary sentence first, rows later." + SAMPLE,
  },
  txTall: {
    name: "All transactions, full page",
    src: "/images/work/of-tx-insights-tall.png",
    w: 1200,
    h: 2200,
    alt: "Full All transactions page at Issuer level: summary, KPI tiles, value over time against the previous period, a Needs attention list, a customers table with a credit meter, network and product mix, and a grouped transactions table (sample data).",
    caption: "The full page at Issuer level, top to bottom." + SAMPLE,
  },
  txCle: {
    name: "All transactions, CLE",
    src: "/images/work/of-tx-cle.png",
    w: 1440,
    h: 900,
    alt: "All transactions at CLE level: a Company lens, with Fuel Card Services Ltd spending £76.6k this period (sample data).",
    caption: "All transactions, Company lens." + SAMPLE,
  },
  txIag: {
    name: "All transactions, IAG",
    src: "/images/work/of-tx-iag.png",
    w: 1440,
    h: 900,
    alt: "All transactions at IAG level: a Fleet operations lens, with Fleet Services North spending £17.2k across 175 transactions (sample data).",
    caption: "All transactions, Fleet operations lens." + SAMPLE,
  },
  fmMap: {
    name: "Page map",
    src: "/images/work/of-fm-map.png",
    w: 1440,
    h: 900,
    alt: "Workshop page map: the All transactions page with 20 numbered controls grouped as search, filter panel, view and header, colour-coded by kind (sample data).",
    caption: "Where everything sits today. Numbers match the table." + SAMPLE,
  },
  fmTable: {
    name: "Every control",
    src: "/images/work/of-fm-table.png",
    w: 1440,
    h: 900,
    alt: "Workshop table of every control: kind, how many values, overlaps, a suggestion, and Keep, Club, Move, Drop and Later buttons, with a running count of decisions.",
    caption: "Every control on the page. The suggestion is a starting point, not a decision." + SAMPLE,
  },
  fmCombine: {
    name: "What to combine",
    src: "/images/work/of-fm-combine.png",
    w: 1440,
    h: 1400,
    alt: "Workshop cards for six pairs of controls: where it was bought, products, customer references, cards, header search against hierarchy filter, and view settings, each with options A, B and C.",
    caption: "What to combine. Six pairs, a suggested option marked on each." + SAMPLE,
  },
  fmSlates: {
    name: "Search line-ups",
    src: "/images/work/of-fm-slates.png",
    w: 1440,
    h: 900,
    alt: "Three possible search line-ups: A as today, B suggested with a new driver or vehicle option, and C one smart box with grouped results.",
    caption: "Three possible line-ups for the search box." + SAMPLE,
  },
  cardsList: {
    name: "Cards list",
    src: "/images/work/of-cards-list.png",
    w: 1440,
    h: 900,
    alt: "Cards list: a Columns button with a 7 badge, a Reveal card numbers switch, an Active filter chip, and a table of cards with Active, Inactive and Blocked status badges (sample data).",
    caption: "Cards list. The Columns button carries a 7." + SAMPLE,
  },
  cardsCols: {
    name: "Cards, column chooser",
    src: "/images/work/of-cards-cols.png",
    w: 1440,
    h: 900,
    alt: "Cards list with the Columns popover open: a 7 of 7 meter, a limit banner, drag handles, Required locks on Card number, Status and Action, and Reset to default and Required only links (sample data).",
    caption: "The Columns popover at the limit." + SAMPLE,
  },
  colsTx: {
    name: "Transactions, column chooser",
    src: "/images/work/of-cols-tx.png",
    w: 1440,
    h: 900,
    alt: "All transactions with the Columns popover open: 7 of 7, Required locks on Date, Product and Amount, and Reset to default and Required only links (sample data).",
    caption: "The same pattern on All transactions." + SAMPLE,
  },
};

/* ───────────── hero ───────────── */

export const HERO = {
  pill: "Live platform · future-state prototypes, sample data",
  h1Plain: "One platform for 500K+ customers.",
  dek: "OneFleet is bp's fleet platform for Europe. I lead design for it. This page shows the future-state prototypes I built for its dashboard, transactions and cards.",
  footnote: "Prototype, sample data.",
  facts: [
    { label: "Role", value: "Design Lead, fleet portfolio" },
    { label: "Company", value: "bp, since 2022" },
    { label: "Scale", value: "500K+ customers, ~12M transactions a month across Europe" },
    { label: "Team", value: "I manage 5 to 12 designers across UK, EU and ANZ" },
  ],
  desks: ["cardsCols", "txInsights", "dashIssuer"] as const,
  desksSr:
    "Three desktop screens from my prototypes: the dashboard for an issuer, the all-transactions page with insights, and the cards column selector.",
  deskCaption: "Dashboard, all transactions, cards columns",
  stats: [
    { v: "500K+", label: "customers" },
    { v: "~12M", label: "transactions a month" },
    { v: "5 to 12", label: "designers managed" },
  ],
  tldr: [
    { h: "The platform", p: "OneFleet is bp's fleet platform for Europe, with 500K+ customers." },
    {
      h: "My part",
      p: "Design leadership: a team of 5 to 12, roadmap partnership with product and business leaders, and leading bpCore.",
      link: { href: "/work/bpcore", label: "bpCore case study" },
    },
    { h: "Status", p: "Future-state prototypes on sample data." },
  ],
} as const;

/* ───────────── 01 context ───────────── */

export const PULL = {
  quote: "Co-leading roadmap decisions with product and business leaders: $7M+ estimated cost impact (bp business estimate).",
  cite: "bp business estimate",
};

/* ───────────── levels (ladder, board, frames) ───────────── */

export type LevelId = "issuer" | "cle" | "iag" | "account";
export const LEVEL_IDS: readonly LevelId[] = ["issuer", "cle", "iag", "account"];

export interface LevelDef {
  id: LevelId;
  name: string;
  /** "Answers:" line in the prototype. */
  question: string;
  /** Hero sentence on the dashboard, as written. */
  sentence: string;
  login: string;
  counts: { transactions: number; cards: number; alerts: number };
  priorities: { sev: "Critical" | "Warning"; title: string; sub: string }[];
  shot: ShotKey;
  /** How the prototype's own text names the level (not expanded further). */
  gloss: string;
}

export const LEVELS: Record<LevelId, LevelDef> = {
  issuer: {
    id: "issuer",
    name: "Issuer",
    question: "Is my portfolio healthy, and where is the risk?",
    sentence: "Your portfolio has processed €85.8k this month, up 3.3% on the same days in October. 1 customer is close to their credit limit.",
    login: "GB-PLUS-600112-UAT",
    counts: { transactions: 757, cards: 131, alerts: 12 },
    priorities: [
      { sev: "Critical", title: "P&P Logistik GmbH at 93% of credit limit", sub: "€14,872 of €16,000 · invoice closes 30 Nov" },
      { sev: "Critical", title: "Invoice INV-2015560-202610 is overdue", sub: "TransEuropa DACH · €1,329 · due 15 Nov 2026, 9 days late" },
      { sev: "Critical", title: "3 wrong-fuel transactions", sub: "Petrol on a diesel vehicle · Fuel Card Services Ltd, P&P Logistik GmbH" },
    ],
    shot: "dashIssuer",
    gloss: "Issuer",
  },
  cle: {
    id: "cle",
    name: "CLE",
    question: "What is my company spending, and is it under control?",
    sentence: "Fuel Card Services Ltd has £52.9k waiting to be invoiced across 5 invoices, down 0.0% on October. Invoices close on 30 Nov.",
    login: "Fuel Card Services Ltd",
    counts: { transactions: 450, cards: 77, alerts: 9 },
    priorities: [
      { sev: "Critical", title: "2 wrong-fuel transactions", sub: "Petrol on a diesel vehicle · Managed Customer Fleet, Fleet Services South" },
      { sev: "Critical", title: "7 fills over tank capacity", sub: "Possible card misuse · UK Commercial Fleet, Fleet Services North +1" },
      { sev: "Warning", title: "1 card reached the monthly limit", sub: "Further transactions will be declined until 1 Dec" },
    ],
    shot: "dashCle",
    gloss: "The prototype's own text says \"Customers (CLEs)\".",
  },
  iag: {
    id: "iag",
    name: "IAG",
    question: "What will I be invoiced, and what needs action on my cards?",
    sentence: "Your next invoice is £8,757 so far, up 5.8% on October, and closes on 30 Nov. ~£10.9k expected by month end.",
    login: "Fleet Services North",
    counts: { transactions: 118, cards: 21, alerts: 7 },
    priorities: [
      { sev: "Critical", title: "1 fill over tank capacity", sub: "Possible card misuse · Mia Lindqvist" },
      { sev: "Warning", title: "2 repeat fills on the same day", sub: "More than one tank in a day · Hannah Ahmed, Jonas Schmidt" },
      { sev: "Warning", title: "3 out-of-hours transactions", sub: "Between 23:00 and 05:00 in the last 30 days" },
    ],
    shot: "dashIag",
    gloss: "The prototype's own text says \"IAGs\" and, on transactions, \"invoice account groups\".",
  },
  account: {
    id: "account",
    name: "Account",
    question: "What are my drivers doing, and is anything wrong?",
    sentence: "Drivers on ACK Logistics Manchester have spent £4,592 this month, up 14.9% on October.",
    login: "ACK Logistics Manchester",
    counts: { transactions: 45, cards: 4, alerts: 4 },
    priorities: [
      { sev: "Warning", title: "1 repeat fill on the same day", sub: "More than one tank in a day · Hannah Ahmed" },
      { sev: "Warning", title: "1 out-of-hours transaction", sub: "Between 23:00 and 05:00 in the last 30 days" },
    ],
    shot: "dashAccount",
    gloss: "Account",
  },
};

/** The hierarchy as the prototype writes it. */
export const HIERARCHY = ["Issuer", "CLE", "IAG", "Account", "card"] as const;
/** Roles shown beside the level switch in the prototype. */
export const ROLES = ["Admin", "Finance", "Fleet ops"] as const;
export const LADDER_FOOTNOTE = "Reaches only entities at or below the login.";

/* ───────────── 02 scale ───────────── */

export const SCALE = {
  customers: "500K+",
  perDot: 5000,
  dots: 100,
  transactions: "~12M a month",
  derived: "about 24",
};

/* ───────────── 03 dashboard ───────────── */

export interface MatrixCell {
  /** Text as printed in the Widget map modal. */
  text: string;
  /** False for shaded cells (widget not shown at that level). */
  shown: boolean;
  /** Small print under the cell. */
  note?: string;
}
export interface MatrixRow {
  widget: string;
  vision: string;
  issuer: MatrixCell;
  cle: MatrixCell;
  iag: MatrixCell;
  account: MatrixCell;
}
const on = (text: string, note?: string): MatrixCell => ({ text, shown: true, note });
const off = (note?: string): MatrixCell => ({ text: "–", shown: false, note });

/** The 13 rows of the Widget map modal, transcribed from the screen. */
export const WIDGET_MATRIX: readonly MatrixRow[] = [
  {
    widget: "Header",
    vision: "\"Good morning\" + clock",
    issuer: on("Portfolio name, issuer currency (EUR)"),
    cle: on("Company name, invoice currency"),
    iag: on("IAG name, invoice currency"),
    account: on("Account name; billed via IAG"),
  },
  {
    widget: "Portfolio pulse",
    vision: "Not in vision",
    issuer: on("Lead widget. Value, transactions, active customers and cards, credit exposure, overdue receivables"),
    cle: off(),
    iag: off(),
    account: off(),
  },
  {
    widget: "Uninvoiced total",
    vision: "Total + empty pie",
    issuer: off("covered by Portfolio pulse"),
    cle: on("Total across all IAG invoices, split by IAG, projection.", "Issuer sees credit used"),
    iag: on("This IAG's next invoice, split by account, projection"),
    account: on("\"Your spend this month\", split by product, names the IAG invoice it lands on"),
  },
  {
    widget: "Latest invoice",
    vision: "Carousel of invoices",
    issuer: on("Billing run: invoiced / paid / overdue, overdue list drills to the customer"),
    cle: on("October invoices, one per IAG, with payment status"),
    iag: on("Latest invoice + 6-month history"),
    account: off("accounts aren't invoiced"),
  },
  {
    widget: "Alerts",
    vision: "Critical / Warning / General",
    issuer: on("Credit above 75/85%, overdue receivables, fraud patterns grouped by customer", "Credit above 75/85% is issuer only"),
    cle: on("Overdue invoices, misuse, limits, rolled up by IAG"),
    iag: on("Cards, limits, misuse, own invoice"),
    account: on("Own cards and drivers only"),
  },
  {
    widget: "Your organisation",
    vision: "Not in vision",
    issuer: on("Customers (CLEs) + credit meter → drill"),
    cle: on("IAGs → drill"),
    iag: on("Accounts → drill"),
    account: on("Drivers & cards (end of hierarchy)"),
  },
  {
    widget: "Cards overview",
    vision: "Gauge + 3 tiles",
    issuer: on("Card portfolio; inactive share = churn signal"),
    cle: on("Cards across company"),
    iag: on("Cards in IAG"),
    account: on("Cards on account"),
  },
  {
    widget: "Spending limits",
    vision: "Ring + 3 tiles",
    issuer: off(),
    cle: on("Limit coverage % + bulk apply"),
    iag: on("Who is closest to their cap + bulk apply"),
    account: on("Read-only; no bulk action"),
  },
  {
    widget: "Live transactions + map",
    vision: "Latest 4 + map",
    issuer: on("Network-wide, alerted only by default, tagged by customer"),
    cle: on("Alerted only by default, tagged by IAG"),
    iag: on("All by default, latest 4"),
    account: on("All, latest 4"),
  },
  {
    widget: "Product spend",
    vision: "Pie + YoY line",
    issuer: on("Ranked bars + YoY, portfolio"),
    cle: on("Same, company"),
    iag: on("Same, IAG"),
    account: on("Same, account"),
  },
  {
    widget: "CO2 footprint",
    vision: "Empty gauge",
    issuer: on("Portfolio tonnes + YoY"),
    cle: on("Company"),
    iag: on("IAG"),
    account: on("Account"),
  },
  {
    widget: "bp Target Neutral",
    vision: "Promo + offset tiles",
    issuer: on("Opportunity: enrolled count, top unenrolled emitters"),
    cle: on("Offset status + can buy / increase cover"),
    iag: on("Effect only; \"ask your company admin\""),
    account: on("Effect only (your share)"),
  },
  {
    widget: "bp News",
    vision: "Carousel",
    issuer: on("Portfolio and policy news"),
    cle: on("Customer news"),
    iag: on("Customer news"),
    account: on("Customer news"),
  },
] as const;

/** Widgets shown at a level, in matrix order. Derive counts from this, never type them. */
export function widgetsAt(level: LevelId): MatrixRow[] {
  return WIDGET_MATRIX.filter((r) => r[level].shown);
}

export const DASH_SMALL_PRINT = [
  "Same position, same title, same look. Only the data, the default filter and the actions change.",
  "The level switch in the prototype only simulates who is logged in. It is not a navigation pattern.",
  "Four ways to drill: global search, Switch view tree, the rows and alerts, the breadcrumb. All reach only entities at or below the login.",
  "Currency follows the person, not the scope.",
] as const;

export const DESIGN_NOTES = [
  {
    area: "Alerts",
    text: "Issuer alerts are about the business: credit, overdue receivables, fraud patterns across customers. Alerts are grouped by customer so a large fleet's cards don't produce one line each.",
  },
  {
    area: "Live transactions",
    text: "At this level the default is \"Alerted only\", because a stream of normal fills across thousands of cards is noise.",
  },
  {
    area: "Product spend",
    text: "2019 vision: a pie of five greens and yellows. It needs a legend to read, the greens can't be told apart, and green clashes with \"OK\" status. Replaced with ranked bars that can be read directly.",
  },
] as const;
export const DESIGN_NOTES_LABEL = "The reasoning behind each change.";

/** "Why this design" modal: area, what changed, why. The impact column and its 25% estimate are not repeated. */
export const WHY_ROWS = [
  { area: "Layout", changed: "\"Today\" hero with a one-line story and the top 3 priorities", why: "The 2019 vision opened with a calm, personal hero, and that was most of its warmth. Today's dashboard opened straight into 12 equal-weight widgets." },
  { area: "Layout", changed: "Rows always fill the 12 columns and widgets in a row share a height; footers line up", why: "Uneven bottoms and ragged right edges read as unfinished and make the eye work to find the next thing." },
  { area: "Breathing space", changed: "More padding (24–28px), 24px gaps, 16px corners, larger key numbers; content capped at 1760px on large screens", why: "The vision had generous white space. Dense data needs room to be read, and very long lines on wide monitors are tiring." },
  { area: "Breathing space", changed: "Comfortable / Compact density switch", why: "Occasional users want calm; analysts and support staff want more on screen. One density can't serve both." },
  { area: "Colour", changed: "Tinted icon chips per domain (billing green, alerts amber, cards blue, transactions violet, sustainability teal)", why: "The vision used brand colour for warmth. Colour works best for wayfinding, and it must stay separate from data and status colour." },
  { area: "Colour", changed: "Data colours fixed (blue = this year, grey dashed = last year, orange = partner sites); status colours only for critical/warning/ok, always with an icon and label", why: "The vision's pies used five similar greens and also used green for OK, so colour carried no reliable meaning." },
  { area: "Responsive", changed: "Four breakpoints: mobile <640 (one column), iPad 640–1023 (two columns, drawer nav), laptop 1024–1359, large ≥1360", why: "Fleet managers check cards and alerts on the move; finance teams work on large monitors. One fixed grid fails both." },
  { area: "Responsive", changed: "Lower-priority columns (share, active cards, vehicle) hide on small screens; live list stacks above the map", why: "Tables that scroll sideways on phones hide the column people came for." },
  { area: "Accessibility", changed: "Skip link, landmarks, one h1 and h2 per widget, a table alternative for every chart, screen-reader summaries on charts", why: "Screen-reader and keyboard users need structure and a non-visual way to read charts (WCAG 1.1.1, 1.3.1, 2.4.1)." },
  { area: "Accessibility", changed: "44px touch targets, visible focus, focus trapped in dialogs, Esc closes, every drag has a button alternative, reduced-motion and high-contrast support", why: "Drag-only and hover-only interactions exclude keyboard, switch and touch users (WCAG 2.1.1, 2.5.7, 2.5.8)." },
  { area: "Control", changed: "Views, customise, resize and reorder, limited by role and login level", why: "Different jobs need different first screens. Showing widgets someone can't use creates \"no permission\" dead ends." },
] as const;
export const WHY_A11Y = "Designed to WCAG 2.2 AA.";

/* ───────────── 04 transactions ───────────── */

export interface InsightBand {
  id: string;
  label: string;
  /** Percentage of the tall image height (2200px at 1200 wide). Measured on capture. */
  yFrom: number;
  yTo: number;
  /** One line from the prototype's own copy. */
  reading: string;
}
export const INSIGHT_BANDS: readonly InsightBand[] = [
  { id: "summary", label: "Summary sentence", yFrom: 13.6, yTo: 22, reading: "Every number links to the rows below." },
  { id: "kpis", label: "KPI tiles", yFrom: 22, yTo: 32.6, reading: "Gross transaction value, Transactions, Active cards, Credit exposure (unbilled), In dispute." },
  {
    id: "value",
    label: "Value over time and Needs attention",
    yFrom: 32.6,
    yTo: 57.2,
    reading: "Comparing against the previous period of the same length removes the \"is this normal?\" guesswork. This list turns 10,000+ rows into a short work queue.",
  },
  {
    id: "customers",
    label: "Customers and network mix",
    yFrom: 57.2,
    yTo: 80.7,
    reading: "Value bar shows concentration; the credit meter shows risk. Colour is reserved for status: amber at 75%, red at 85%, always with an icon.",
  },
  { id: "table", label: "Grouped transactions", yFrom: 80.7, yTo: 100, reading: "Group by CLE, IAG, Product or Each transaction. Same rows at every level; only the default grouping changes." },
] as const;
export const INSIGHT_LENS = "Lens: Issuer";
export const INSIGHT_SAMPLE_NOTE = "Figures in the screens, such as €135.0k and 1,135 transactions, are sample data.";

export interface TxLevel {
  id: "issuer" | "cle" | "iag";
  name: string;
  lens: string;
  question: string;
  summary: string;
  grouping: string;
  shot: ShotKey;
}
export const TX_LEVELS: readonly TxLevel[] = [
  {
    id: "issuer",
    name: "Issuer",
    lens: "Portfolio lens",
    question: "Where is value and risk concentrated across my customers?",
    summary:
      "Portfolio value is up 10.4% on the previous period at €135.0k. Fuel Card Services Ltd moved most (+€7,064). 2 customers are above 75% of their credit limit and 10 transactions are in dispute.",
    grouping: "Opens grouped by customer",
    shot: "txInsights",
  },
  {
    id: "cle",
    name: "CLE",
    lens: "Company lens",
    question: "What is my company spending, where, and is it under control?",
    summary:
      "Fuel Card Services Ltd spent £76.6k this period, 8.5% more than the previous one. Managed Customer Fleet is the biggest group (27%). Premium diesel is 25% of diesel volume. Standard diesel would have saved about £1,764.",
    grouping: "Opens grouped by invoice group",
    shot: "txCle",
  },
  {
    id: "iag",
    name: "IAG",
    lens: "Fleet operations lens",
    question: "What happened on my cards, what will I be invoiced, and what needs checking?",
    summary: "Fleet Services North: £17.2k across 175 transactions this period (up 5.4%). 9 transactions need checking, mostly out of hours. 3 cards have not been used.",
    grouping: "Opens at single transactions",
    shot: "txIag",
  },
] as const;
export const TX_LEVEL_NOTE =
  "Partner badges show to issuer and CLE (cost). Flags show to CLE and IAG (control). Same data set, same table, different first read.";
export const TX_LEVEL_LABEL = "Prototype, sample data";

/* ───────────── 05 filters ───────────── */

export type ControlKind = "Search" | "Filter" | "View" | "Context";
export interface Control {
  n: number;
  name: string;
  sub: string;
  kind: ControlKind;
  /** The prototype's "how many values" label. */
  values: "Unique" | "Many" | "Few" | "Dozens";
  /** True when the prototype flags the control as missing today. */
  missing?: boolean;
  overlaps: number[];
  suggestion: string;
  why: string;
  ask?: string;
}
export const CONTROLS: readonly Control[] = [
  { n: 1, name: "Reference no", sub: "Receipt number, Uniref ID, authorisation ID", kind: "Search", values: "Unique", overlaps: [], suggestion: "Keep in search", why: "One value per transaction, read off a receipt or a dispute.", ask: "Which reference do callers quote most: receipt, Uniref or authorisation ID?" },
  { n: 2, name: "Card no", sub: "Full number or last 6 digits", kind: "Search", values: "Many", overlaps: [13], suggestion: "Keep in search", why: "Support calls usually start from a card.", ask: "Can customers type a full card number here, or only the last digits?" },
  { n: 3, name: "Site", sub: "Site name or site ID", kind: "Search", values: "Many", overlaps: [14], suggestion: "Keep in search, with Brand next to it", why: "Thousands of sites, so a list doesn't work. Brand is a property of the site.", ask: "Do people search by site name, site ID or town?" },
  { n: 4, name: "Product", sub: "Product name or product ID", kind: "Search", values: "Dozens", overlaps: [], suggestion: "Move to filters as a product list", why: "Only a few dozen products, and people often want several at once (all diesel). Search finds one at a time." },
  { n: 5, name: "Invoice no", sub: "e.g. INV-2026-004512", kind: "Search", values: "Unique", overlaps: [12], suggestion: "Keep in search", why: "Read straight off an invoice.", ask: "Do people look up invoices here, or in Billing?" },
  { n: 6, name: "Driver or vehicle reg", sub: "Shown in columns, but not searchable on this page", kind: "Search", values: "Many", missing: true, overlaps: [7], suggestion: "Consider adding as a search option", why: "Fleet managers think in drivers and vehicles. Today this is only in the header search, which switches account instead.", ask: "How often do customers ask \"what did this driver or vehicle buy\"?" },
  { n: 7, name: "Account name", sub: "Header search: Account name · Reference number · Associated with. Picks a CLE, IAG or account and switches to it", kind: "Context", values: "Many", overlaps: [10, 6], suggestion: "Keep separate, but label it as switching account", why: "It changes whose data you see, unlike the filters. Users may expect it to filter the list.", ask: "Do users understand that the header search takes them to another account?" },
  { n: 8, name: "Quick date ranges", sub: "Last 30 days (default) · This month · Last month", kind: "Filter", values: "Few", overlaps: [9], suggestion: "Keep these 3 with the date range", why: "Matches monthly billing. Year ranges were removed as slow and rarely needed.", ask: "Do any customers bill weekly or quarterly, needing \"Last 7 days\" or \"Last quarter\"?" },
  { n: 9, name: "Date range", sub: "From and to dates", kind: "Filter", values: "Many", overlaps: [8], suggestion: "Keep", why: "Needed for any period that isn't a quick range.", ask: "What is the longest range we allow before asking people to download instead?" },
  { n: 10, name: "Hierarchy: CLE and IAG", sub: "Multi-select, searchable, many CLEs and IAGs", kind: "Filter", values: "Many", overlaps: [7], suggestion: "Keep", why: "The main way to narrow a large customer. Hidden for users who only see one CLE or IAG." },
  { n: 11, name: "Customer reference 1 and 2", sub: "Dropdowns listing the values found", kind: "Filter", values: "Many", overlaps: [], suggestion: "Discuss: may fit better as one search option", why: "Free text such as PO numbers, so the lists get long. People usually paste a value they already have.", ask: "What do customers put in customer reference 1 and 2? Is it the same kind of value in both?" },
  { n: 12, name: "Billing status", sub: "Billed · Unbilled · Pending", kind: "Filter", values: "Few", overlaps: [5], suggestion: "Keep", why: "Common question: \"what hasn't been billed yet?\"", ask: "Is the difference between Pending and Unbilled clear to customers?" },
  { n: 13, name: "Card type", sub: "Fuel card · Fuel & Charge · Charge card", kind: "Filter", values: "Few", overlaps: [2], suggestion: "Discuss: keep only if customers mix card types", why: "Only useful when a fleet has more than one card type." },
  { n: 14, name: "Brand", sub: "bp · Aral · Esso · Total", kind: "Filter", values: "Few", overlaps: [3], suggestion: "Club with Site", why: "Brand describes the site. Grouping them makes \"where was it bought\" one place." },
  { n: 15, name: "Resolution state", sub: "Resolved · Open · In dispute", kind: "Filter", values: "Few", overlaps: [], suggestion: "Discuss: may belong in a disputes view", why: "Only matters for disputed transactions, which are a small share.", ask: "Who uses this: customers, colleagues, or both?" },
  { n: 16, name: "Processed / Authorisations tabs", sub: "Two separate lists", kind: "View", values: "Few", overlaps: [], suggestion: "Keep", why: "Different data with different columns.", ask: "Should filters carry over when switching tabs?" },
  { n: 17, name: "Displaying currency", sub: "Supply · Invoice · Issuer", kind: "View", values: "Few", overlaps: [], suggestion: "Keep as a view setting", why: "Changes how amounts show, not which rows appear." },
  { n: 18, name: "Reveal card numbers", sub: "Shows full card numbers", kind: "View", values: "Few", overlaps: [], suggestion: "Keep, behind a permission", why: "Needed for support, sensitive for everyone else.", ask: "Who is allowed to reveal card numbers?" },
  { n: 19, name: "Columns and sorting", sub: "Up to 7 columns, any column sorts", kind: "View", values: "Dozens", overlaps: [], suggestion: "Keep", why: "Lets each team see what matters to them." },
  { n: 20, name: "Download", sub: "CSV or Excel, all fields or visible columns", kind: "View", values: "Few", overlaps: [], suggestion: "Keep", why: "Large customers reconcile in Excel.", ask: "Should downloads include full card numbers?" },
] as const;

export const DECISIONS = ["Keep", "Club", "Move", "Drop", "Later"] as const;
export const KINDS: readonly { kind: ControlKind; label: string; blurb: string }[] = [
  { kind: "Search", label: "Search (look up)", blurb: "Find one thing you already have in hand: a number on a receipt, an invoice or a phone call." },
  { kind: "Filter", label: "Filter (narrow)", blurb: "Cut the list down to a set: a date range, a status, a part of the company." },
  { kind: "View", label: "View (show)", blurb: "Change how results look, not which results appear." },
  { kind: "Context", label: "Context (go to)", blurb: "Change whose data you're looking at. The header search does this today." },
] as const;

export interface Combine {
  id: string;
  title: string;
  blurb: string;
  controls: number[];
  today: string[];
  suggested: string[];
  options: { key: "A" | "B" | "C"; label: string; note?: string; suggested?: boolean }[];
  /** Optional sixth pair in the prototype's own framing. */
  optional?: boolean;
  /** The one pair the rename arc is drawn on. */
  rename?: boolean;
}
export const COMBINES: readonly Combine[] = [
  {
    id: "bought",
    title: "Where it was bought",
    blurb: "Site is in search and Brand is in filters, but both answer \"where\".",
    controls: [3, 14],
    today: ["Search → Site", "Filter → Brand"],
    suggested: ["Search → Site", "Filter → Site: Brand (+ site type later)"],
    options: [
      { key: "A", label: "Group Brand under a \"Site\" section in filters", note: "Keeps search for exact sites, groups the rest.", suggested: true },
      { key: "B", label: "Drop Brand", note: "Most fleets use one brand." },
      { key: "C", label: "Leave as today" },
    ],
  },
  {
    id: "products",
    title: "Products",
    blurb: "Product is a search option, but the list is short and people often want several products at once.",
    controls: [4],
    today: ["Search → Product (one at a time)"],
    suggested: ["Filter → Product category, then product (multi-select)"],
    options: [
      { key: "A", label: "Move Product to filters as a list", note: "Frees a search option. Lets people pick \"all diesel\".", suggested: true },
      { key: "B", label: "Keep in search and add a filter too", note: "Two ways to do the same thing." },
      { key: "C", label: "Leave as today" },
    ],
  },
  {
    id: "refs",
    title: "Customer references",
    blurb: "Two dropdowns for free-text values that people usually already have in hand.",
    controls: [11],
    today: ["Filter → Customer ref 1 (list)", "Filter → Customer ref 2 (list)"],
    suggested: ["Search → Customer reference (matches ref 1 or 2)"],
    options: [
      { key: "A", label: "One search option covering both references", note: "Faster to paste a PO number. Shorter filter panel.", suggested: true },
      { key: "B", label: "Keep both dropdowns in filters", note: "Good if values are few and repeat a lot." },
      { key: "C", label: "One dropdown with a \"1 / 2\" switch" },
    ],
  },
  {
    id: "cards",
    title: "Cards",
    blurb: "Card no (search) and Card type (filter) both relate to cards, but answer different questions.",
    controls: [2, 13],
    today: ["Search → Card no", "Filter → Card type"],
    suggested: ["Keep both, or drop Card type"],
    options: [
      { key: "A", label: "Keep both", note: "Different questions: \"this card\" vs \"this kind of card\".", suggested: true },
      { key: "B", label: "Drop Card type", note: "If fleets use one card type." },
      { key: "C", label: "Show Card type only when an account has several types" },
    ],
  },
  {
    id: "header",
    title: "Header search vs hierarchy filter",
    blurb: "Both let users pick a CLE or IAG. One switches account, the other narrows the list.",
    controls: [7, 10],
    today: ["Header → go to account", "Filter → narrow by CLE / IAG"],
    suggested: ["Keep both, with clearer wording"],
    rename: true,
    options: [
      { key: "A", label: "Keep both, rename the header search \"Switch account\"", note: "Removes the guesswork about what happens.", suggested: true },
      { key: "B", label: "On this page, let the header search filter instead", note: "Breaks consistency with other pages." },
      { key: "C", label: "Leave as today" },
    ],
  },
  {
    id: "view",
    title: "View settings",
    blurb: "Currency, Reveal card numbers and Columns sit in the toolbar as three separate controls.",
    controls: [17, 18, 19],
    today: ["Toolbar → Displaying, Reveal, Columns, Download"],
    suggested: ["Toolbar → View (currency, card numbers, columns), Download"],
    optional: true,
    options: [
      { key: "A", label: "Leave as today", note: "Everything is one click away.", suggested: true },
      { key: "B", label: "Group into one \"View\" menu", note: "Tidier toolbar, one extra click." },
      { key: "C", label: "Move currency into the filter panel" },
    ],
  },
] as const;

export const SEARCH_TEST_INTRO =
  "Today the search box has 5 options. Each one should earn its place: users should know the value, it should be (nearly) unique, and it should be something they look up often.";
export const SEARCH_TEST = [
  { option: "Reference no", have: "Yes", unique: "Yes", list: "No" },
  { option: "Card no", have: "Yes", unique: "Yes", list: "No" },
  { option: "Site", have: "Yes", unique: "No", list: "No" },
  { option: "Product", have: "Yes", unique: "No", list: "Yes, move it" },
  { option: "Invoice no", have: "Yes", unique: "Yes", list: "No" },
  { option: "Driver or vehicle reg (not there today)", have: "Yes", unique: "Yes", list: "No" },
  { option: "Customer reference (if moved from filters)", have: "Yes", unique: "No", list: "No" },
] as const;

export interface Slate {
  id: "A" | "B" | "C";
  title: string;
  stamp?: string;
  /** Chips in the mock search box. */
  options: string[];
  /** Placeholder for slate C. */
  placeholder?: string;
  grouped?: string;
  notes: string[];
  flag?: string;
}
export const SLATES: readonly Slate[] = [
  {
    id: "A",
    title: "As today",
    options: ["Reference no", "Card no", "Site", "Product", "Invoice no"],
    notes: ["No change for anyone", "Product is a list that people pick from, not a number they type", "No way to search by driver or vehicle"],
  },
  {
    id: "B",
    title: "Proposed",
    stamp: "Proposed",
    options: ["Reference no", "Card no", "Invoice no", "Site", "Driver or vehicle (new)"],
    notes: [
      "Every option is a value people already have",
      "Product moves to filters, where it can be multi-select",
      "Adds driver and vehicle",
      "Needs a driver / vehicle search on the backend",
    ],
    flag: "Needs a driver or vehicle search on the backend",
  },
  {
    id: "C",
    title: "One smart box, no options",
    options: [],
    placeholder: "Search by reference, card, invoice, site or driver…",
    grouped: "Results grouped: Transactions · Cards · Sites · Drivers",
    notes: [
      "Nothing to choose first: type and see results grouped by type",
      "Needs the backend to search all types at once",
      "Short numbers can match several types, so results need grouping",
    ],
  },
] as const;
export const FILTER_SOURCE =
  "Source: All transactions prototype, November 2026.";
export const DECIDED_NOW = 0;
export const WORKSHOP_STEPS = ["Agree the four kinds", "Walk the page map", "Decide each item: Keep · Club · Move · Drop · Later", "Pick a search slate", "Export the decisions"] as const;
export const OPEN_QUESTIONS = [
  "Which three things do customers most often ask support to find?",
  "Do most fleets use one card type and one brand?",
  "What do customers put in customer reference 1 and 2?",
  "Who uses Resolution state: customers, colleagues or both?",
  "Do any customers bill weekly or quarterly?",
  "Who may reveal and download full card numbers?",
  "Should filters stay when switching between Processed and Authorisations?",
  "Do users expect the header search to filter this page?",
] as const;

/* ───────────── 06 cards ───────────── */

export const COLUMN_LIMIT = 7;
export const LIMIT_BANNER = "You’ve reached the 7-column limit. Turn one off to add another.";
export interface Col {
  id: string;
  label: string;
  required?: boolean;
  /** On in the prototype's default. */
  on?: boolean;
  /** Sample cell text where the screen shows one. */
  sample?: string;
}
export const COLUMNS_CARDS: readonly Col[] = [
  { id: "number", label: "Card number", required: true, on: true, sample: "Card ending 000017" },
  { id: "assoc", label: "Associated with", on: true, sample: "TestCard" },
  { id: "expiry", label: "Expiry date", on: true, sample: "03/30" },
  { id: "purchase", label: "Purchase options", on: true, sample: "64 - Option 63 plus vehicl…" },
  { id: "fuel", label: "Fuel options", on: true, sample: "Fuel & Charge" },
  { id: "tracking", label: "Tracking" },
  { id: "status", label: "Status", required: true, on: true, sample: "Active" },
  { id: "wallet", label: "Digital wallet card" },
  { id: "action", label: "Action", required: true, on: true, sample: "Manage" },
  { id: "reg", label: "Vehicle reg." },
  { id: "driver", label: "Driver" },
  { id: "issue", label: "Issue date" },
  { id: "last", label: "Last used" },
] as const;
export const COLUMNS_TX: readonly Col[] = [
  { id: "date", label: "Date", required: true, on: true, sample: "31 Aug 2026" },
  { id: "product", label: "Product", required: true, on: true, sample: "Card Fee" },
  { id: "card", label: "Card / Account details", on: true, sample: "Card ending 000012" },
  { id: "site", label: "Site", on: true, sample: "RAVENSCROFT" },
  { id: "status", label: "Status", on: true, sample: "Billed" },
  { id: "qty", label: "Quantity", on: true },
  { id: "amount", label: "Amount", required: true, on: true },
  { id: "invoice", label: "Invoice no" },
  { id: "driver", label: "Driver" },
  { id: "reg", label: "Vehicle reg." },
  { id: "odo", label: "Odometer" },
  { id: "unit", label: "Unit price" },
  { id: "vat", label: "VAT" },
] as const;
export const CARD_STATUSES = ["Active", "Inactive", "Blocked"] as const;
export const SAMPLE_CELL = "Sample value";
export const CAPTURE_NOTES = [
  "Columns button with a 7 badge in the toolbar, beside Reveal card numbers.",
  "A meter reading 7 of 7.",
  "A limit banner: \"You’ve reached the 7-column limit. Turn one off to add another.\"",
  "Drag handles on every row, and a Required lock on Card number, Status and Action.",
  "Unchecked rows greyed out because the limit is reached.",
  "Reset to default and Required only, at the foot of the popover.",
] as const;

/* ───────────── 07 gaps ───────────── */

export interface Gap {
  name: string;
  needed: string;
  open: string;
  nearest?: string;
}
export const GAPS: readonly Gap[] = [
  { name: "Breadcrumb", needed: "The prototypes show the path to the current page at the top, for example UK-PLUS / All transactions.", open: "Not yet in the design system. Proposed alongside Chip and Tag." },
  { name: "FilterChip", needed: "Applied filters sit as removable chips, such as Active on the cards list.", open: "Pill has no dismiss action, so the proposal is to add an onRemove prop to Pill or a new Chip atom.", nearest: "Pill" },
  { name: "ChoiceChip", needed: "The single-select chip with a check state, used for \"Search by\".", open: "Proposed: extend ButtonGroup before adding a new component.", nearest: "ButtonGroup" },
  { name: "SearchResultRow", needed: "An icon, a title, and a meta line with pipe separators, with a hover and active state.", open: "Built on ListGroupItem.", nearest: "ListGroupItem" },
  { name: "Search results panel", needed: "A PopoverCard holding the result sections (GlobalSearchPanel, an organism).", open: "A PopoverCard holding the sections above.", nearest: "PopoverCard" },
  { name: "Entity icons for CLE and IAG", needed: "Inline SVG icons in the prototype.", open: "The final set is to be chosen." },
] as const;
export const GAPS_COMPONENTS = ["AppLayout", "Sidebar", "TextInput", "Table", "Badge", "Pagination", "PopoverCard"] as const;
export const GAPS_NOTE = "The prototype hero green approximates the bpGreen.rest token (#007f00).";
export const GAPS_SCOPE = "Search and transactions prototypes only. Gaps I found and logged for the bpCore roadmap.";

/* ───────────── 08 deep dives ───────────── */

export const DEEP_DIVES = [
  {
    title: "Write the rule once, apply it to many cards",
    subtitle: "bp · OneFleet · Card controls",
    summary:
      "Per-card restrictions meant repeating the same work card by card. I designed reusable restriction profiles: create once, preview the effect, assign to one card or hundreds, with exceptions kept visible.",
    status: "Profiles, assignment and card sync shipped to the backend",
    href: "/work/restriction-profiles",
    name: "Restriction profiles",
    image: { src: "/images/work/rs-list.png", w: 2880, h: 1800, alt: "The restriction profiles list: summary counts, rule chips, hierarchy level, status and number of assigned cards for each profile." },
  },
] as const;
export const OTHER_WORK = [
  { href: "/work/bpcore", label: "bpCore", note: "the design system" },
  { href: "/work/fleet-manager", label: "OneFleet mobile app", note: "the mobile companion" },
] as const;

/* ───────────── 09 edges ───────────── */


/* ───────────── closing ───────────── */

export const CLOSING_QUOTE = { text: "Prototypes are how I ask questions early.", cite: "Working note" };
