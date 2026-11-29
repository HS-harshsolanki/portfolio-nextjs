/**
 * Fleet Manager case study: page-level data and ALL real content.
 * Strings are copied from the source narrative; nothing here is invented.
 * Section builders import what they need from this file (do not import from ../bpcore).
 */

export const EMAIL = "harsh.solanki17@gmail.com";
export const TITLE = "OneFleet mobile app for fleet managers | Harsh Solanki";
export const DESCRIPTION =
  "I designed a mobile-first app that puts fuel transactions, balance and cards in one thumb-friendly dashboard for small and micro fleets, from discovery through to high-fidelity screens.";
export const OG_IMAGE = "/images/work/fm-card.png";

/* ───────────── sections: ONE source for rail, crumb and headers ───────────── */

export interface SectionDef {
  id: string;
  /** "00" for the hero, then "01".."10". */
  num: string;
  label: string;
}
export const SECTIONS: readonly SectionDef[] = [
  { id: "overview", num: "00", label: "Overview" },
  { id: "context", num: "01", label: "Context" },
  { id: "research", num: "02", label: "Research" },
  { id: "competitors", num: "03", label: "Competitors" },
  { id: "interviews", num: "04", label: "Interviews" },
  { id: "users", num: "05", label: "Users" },
  { id: "service", num: "06", label: "Service" },
  { id: "define", num: "07", label: "Define" },
  { id: "design", num: "08", label: "Design" },
  { id: "validation", num: "09", label: "Validation" },
  { id: "reflection", num: "10", label: "Reflection" },
] as const;

export function sectionById(id: string): SectionDef {
  return SECTIONS.find((x) => x.id === id) ?? SECTIONS[0];
}

/* ───────────── screenshots ───────────── */

export interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
  /** Short name used in labels, e.g. "Home". */
  name: string;
  /** Caption shown in the lightbox. */
  caption?: string;
}

/** Keys in lightbox order. Every opener calls open(key); DOM order never matters. */
export const SHOT_ORDER = ["home", "filter", "details", "account", "iceberg", "themes", "hypothesis", "requirements"] as const;
export type ShotKey = (typeof SHOT_ORDER)[number];
export type ScreenKey = "home" | "filter" | "details" | "account";

export const SHOTS: Record<ShotKey, Shot> = {
  home: {
    name: "Home",
    src: "/images/work/fm-screen-home.png",
    w: 375,
    h: 1133,
    alt: "Home screen: balance against a limit, quick actions to reorder a card, pay and find a site, and recent transactions.",
    caption: "Home. Balance and limit, quick actions, recent transactions.",
  },
  filter: {
    name: "Filter",
    src: "/images/work/fm-screen-filter.png",
    w: 750,
    h: 2362,
    alt: "Filter sheet over the transaction list: narrow by date with quick ranges, choose fuel or car wash, pick a driver, then apply.",
    caption: "Filter. Date with quick ranges, fuel or car wash, then driver.",
  },
  details: {
    name: "Details",
    src: "/images/work/fm-screen-details.png",
    w: 375,
    h: 1474,
    alt: "Transaction details screen showing a single transaction opened from the list.",
    caption: "Transaction details, opened from the list.",
  },
  account: {
    name: "Account",
    src: "/images/work/fm-screen-account.png",
    w: 750,
    h: 1936,
    alt: "Account screen of the OneFleet mobile app.",
    caption: "Account.",
  },
  iceberg: {
    name: "Iceberg diagram",
    src: "/images/work/fm-iceberg.png",
    w: 1300,
    h: 1226,
    alt: "Iceberg diagram of the current-state analysis: portal underutilisation is the visible symptom above the waterline, with six underlying causes below it.",
    caption: "Current-state analysis: portal underutilisation is the visible symptom of six causes below the surface.",
  },
  themes: {
    name: "Interview themes diagram",
    src: "/images/work/fm-interview-themes.png",
    w: 1300,
    h: 1287,
    alt: "Diagram summarising the seven SME interviews and the four needs they described, shown as a cycle of five moves.",
    caption: "Seven SME interviews, four themes. A cycle of five moves emerged.",
  },
  hypothesis: {
    name: "Hypothesis map",
    src: "/images/work/fm-hypothesis.png",
    w: 1300,
    h: 1172,
    alt: "Hypothesis map: thirteen assumptions about access, usability, engagement, security, integration and support, arranged around one mobile app.",
    caption: "Thirteen assumptions around one mobile app. Each one is something to test.",
  },
  requirements: {
    name: "Platform requirements diagram",
    src: "/images/work/fm-requirements.png",
    w: 1148,
    h: 1300,
    alt: "Diagram of eight platform and operational requirements for the app, including cross-device support, security, integrations and scalability.",
    caption: "Eight platform and operational requirements.",
  },
};

/**
 * phoneRoll travel, as a percentage of the image height, for a 9:19.5 screen:
 * travel = 1 - (19.5/9) / (h/w). Used by Phone.tsx as --travel.
 */
export const PHONE_TRAVEL: Record<ScreenKey, string> = {
  home: "28.3%",
  filter: "31.2%",
  details: "44.9%",
  account: "16%",
};

/* ───────────── hero ───────────── */

export const HERO = {
  h1Plain: "A fleet manager in your pocket.",
  dek: "I designed a mobile-first app that puts fuel transactions, balance and cards in one thumb-friendly dashboard for small and micro fleets, from discovery through to high-fidelity screens.",
  footnote: "Station and brand identifiers are neutralised; the UI is otherwise unaltered.",
  pill: "Prototype, sample data",
  facts: [
    { label: "Role", value: "Design Lead, discovery to high-fidelity screens" },
    { label: "Market", value: "Australia and New Zealand" },
    { label: "Research", value: "7 SME interviews, competitor review, journey mapping" },
    { label: "Status", value: "High-fidelity screens, ready for sign-off" },
  ],
  stats: [
    { n: 7, label: "SME fleet-manager interviews" },
    { n: 3, label: "competing fuel-card apps reviewed" },
    { n: 5, label: "journey phases, onboarding to troubleshooting" },
    { n: 5, label: "must-have domains scoped for day one" },
  ],
  statsChip: "What was designed",
  tldr: [
    { h: "The problem", p: "Small and micro fleets in bp's ANZ market managed fuel spend in slow desktop tools: manual errors, reporting delays and missed savings." },
    { h: "My part", p: "I led design from discovery to high-fidelity screens. I interviewed seven SME fleet managers, reviewed three competing apps, mapped the journey and scoped five must-have domains." },
    { h: "Where it stands", p: "The screens are ready for sign-off. The impact below is the target the design is built for." },
  ],
  /** Hero phone order, left to right. */
  phones: [
    { key: "account", rot: -7, dur: 9.5 },
    { key: "home", rot: 0, dur: 7.5 },
    { key: "details", rot: 0, dur: 8 },
    { key: "filter", rot: 7, dur: 9 },
  ] as { key: ScreenKey; rot: number; dur: number }[],
  phonesSr: "Four screens of the OneFleet mobile app, scrolling slowly: Account, Home with balance against a limit, a transaction's Details, and the Filter sheet.",
};

/* ───────────── 01 context ───────────── */

export const BRIEF = {
  quote: "A mobile-first app that unifies fuel transactions, reconciliations and performance metrics in a single, thumb-friendly dashboard.",
  challenge: "Small and micro fleet operators tracked up to 300,000 L of annual fuel spend in slow desktop tools, leading to manual errors, reporting delays and missed savings.",
  solution: "A mobile-first app that unifies fuel transactions, reconciliations and performance metrics in a single, thumb-friendly dashboard.",
  impact: "Target: close weekly reconciliations in minutes, surface cost-saving opportunities on the go, and give drivers and stakeholders transparent updates.",
};
export const OBJECTIVES = [
  { name: "Mobile-first efficiency", gloss: "Core jobs done comfortably on a phone" },
  { name: "Zero-touch self-service", gloss: "Fewer reasons to call support" },
  { name: "Cost-efficient operations", gloss: "A focused first release" },
  { name: "Future-ready architecture", gloss: "A foundation that can scale" },
];
export const RISKS = [
  { name: "Unvalidated assumptions", gloss: "Without user testing, workflows remain unproven and can fail in critical ways." },
  { name: "Integration complexity", gloss: "Connecting legacy platforms needs adaptable, and potentially costly, solutions." },
];

/* ───────────── 02 research ───────────── */

export const FRICTIONS = [
  { name: "Redundant workflows", line: "Manual steps, clunky navigation and desktop-only access undo any time saved." },
  { name: "Data bottlenecks", line: "Invoices, transactions and alerts are hard to find, so SMEs default to email or calls." },
  { name: "Trust shortfall", line: "No mobile app or real-time updates drives users straight to support." },
  { name: "Undifferentiated", line: "Without standout features, the portal feels like “just another login”." },
];
export const FRICTION_SOURCE =
  "Existing research with micro and small business users, the 2022 fleet-manager personas and the current portal.";
/** Waterline as a percentage of the iceberg image height. TBC: measure in browser. */
export const ICEBERG_WATERLINE = 38;

/* ───────────── 03 competitors ───────────── */

export type AppKey = "A" | "B" | "C";
export const COMPETITOR_ROWS: { cap: string; apps: AppKey[] }[] = [
  { cap: "Rewards and loyalty points", apps: ["A"] },
  { cap: "Instant price and promotion alerts", apps: ["A", "B"] },
  { cap: "Spend caps and controls per card", apps: ["B", "C"] },
  { cap: "Spend and consumption analytics", apps: ["B", "C"] },
  { cap: "Integrations with fleet platforms", apps: ["B", "C"] },
  { cap: "Price comparison, route planning, pay at pump", apps: ["B"] },
  { cap: "One consolidated tax invoice", apps: ["C"] },
  { cap: "PIN controls and instant alerts", apps: ["C"] },
];
export const COMPETITOR_INFO: { label: string; vals: [string, string, string] }[] = [
  { label: "Network reach", vals: ["Limited in some regions", "Most sites nationwide", "6,000+ stations plus partners"] },
  { label: "App-store rating", vals: ["About 4.0 stars", "About 4.6 stars", "Well regarded"] },
];
export const SHORTFALLS: { app: AppKey; text: string }[] = [
  { app: "A", text: "Regional coverage; fees on some payment types" },
  { app: "B", text: "Occasional freezes and map inaccuracies" },
  { app: "C", text: "Replacement fees; occasional high monthly charges" },
];
export const TAKEAWAY = "No single app combined rewards, granular spend control and a simple mobile experience for a small fleet.";

/* ───────────── 04 interviews ───────────── */

export const NEEDS = [
  "A dependable mobile-first tool",
  "Smooth self-service support",
  "Proactive notifications",
  "Richer real-time interactions that drive adoption and efficiency",
];
export const MOVES = [
  { name: "Introduce core features", line: "Integrate essential portal functionalities into the app." },
  { name: "Automate support", line: "Implement auto top-up and card management features." },
  { name: "Provide notifications", line: "Send proactive alerts on usage and updates." },
  { name: "Enhance experience", line: "Simplify interactions and improve communication." },
  { name: "Track usage", line: "Monitor fuel usage, expenses, and savings." },
];
export const QUESTIONS_INTRO =
  "The framework I used to align stakeholder objectives with user needs. These are questions asked; answers are not shown here.";
export const QUESTIONS = [
  "What motivated the creation of the OneFleet mobile app?",
  "How does this project tie into the company's broader digital and growth vision?",
  "What are the primary business objectives and success metrics?",
  "Who are your core user segments and what are their daily tasks?",
  "Which pain points or gaps in the current experience are most urgent?",
  "What tools and channels do users rely on today?",
  "What technical platforms and integrations are required?",
  "What accessibility or compliance standards must we meet?",
  "Who are the main project stakeholders?",
  "What dependencies or risks could impact delivery?",
];

/* ───────────── 05 users ───────────── */

export const PERSONA = {
  name: "Olivia",
  role: "Owner and manager of a delivery business · 5 to 10 vehicles · moderate comfort with technology",
  day: "She starts each morning on her phone: maintenance alerts, yesterday's fuel charges, the cheapest nearby pump. At month end, invoicing syncs with her accounting software so she can close her books in minutes, not hours.",
  workflow: [
    "Review the fuel-spend summary.",
    "Triage vehicle-health and maintenance notifications.",
    "Adjust routes on live traffic and fuel cost.",
    "Monitor transactions and approve exceptions.",
    "Generate and export invoices at month end.",
  ],
  goals: [
    "Personalised alerts, including budget limits.",
    "Smart refuelling by location and price.",
    "Fast, reliable in-app payments.",
  ],
  pains: [
    "Juggling several tools for logistics, finance and fleet data.",
    "No instant, vehicle-level fuel insight.",
    "Delayed maintenance alerts.",
    "Training staff on new tech eats limited time.",
  ],
  touchpoints: [
    { name: "Mobile app", line: "Fuel logging, alerts, route updates" },
    { name: "Web portal", line: "Bulk actions, deeper analysis" },
    { name: "Email", line: "Official communications, invoices" },
    { name: "Community", line: "Local forums, tutorial webinars" },
  ],
};

export type PhaseKey = "onboarding" | "first" | "daily" | "billing";
export const JOURNEY: {
  key: PhaseKey;
  label: string;
  /** Phone crop; null shows "No screen for this phase". */
  screen: ScreenKey | null;
  tasks: string[];
  touchpoints: string[];
  challenges: string[];
  opportunities: string[];
}[] = [
  {
    key: "onboarding",
    label: "Onboarding",
    screen: null,
    tasks: ["Install the app and explore the intro screens", "Register via the web form and verify by one-time code", "Set notification preferences, location services and biometrics"],
    touchpoints: ["Web portal", "Invite email to beta test", "App-store page", "Email or SMS code"],
    challenges: ["Unclear why registration isn't possible in the app", "Errors verifying email or phone", "Unsure the app will meet their needs", "No time to focus on onboarding"],
    opportunities: ["Explain the value in app-store screenshots", "Prompt web-portal users to download the app", "Provide support during onboarding", "Use biometrics to stay signed in securely"],
  },
  {
    key: "first",
    label: "First use",
    screen: "home",
    tasks: ["Familiarise with the interface", "Check the account balance for the first time", "Read the transaction summary", "Order a card; update payment methods"],
    touchpoints: ["Push notifications", "Email reminders for invoices", "Web portal reports", "Mobile app"],
    challenges: ["Unsure what to do once logged in", "No time to explore the full value"],
    opportunities: ["A simple, intuitive first experience", "Surface quick actions for engaging features", "Use tooltips and guidance", "Use notifications to build trust"],
  },
  {
    key: "daily",
    label: "Daily usage",
    screen: "filter",
    tasks: ["Receive alerts on the go", "Audit the transaction list and categories", "Filter to inspect one transaction", "Block or replace a lost card; set limits; assign a new card to a driver"],
    touchpoints: ["Push notifications", "Mobile email", "Mobile app", "Customer service follow-up on card actions"],
    challenges: ["Transactions aren't real-time, so value feels low", "No visibility of new-card delivery progress", "Competitor apps offer more", "No pay-at-the-pump option"],
    opportunities: ["Explain how often the list updates", "Show processing time for card actions", "Estimate card delivery time", "Add a pay-at-the-pump option"],
  },
  {
    key: "billing",
    label: "Billing",
    screen: "details",
    tasks: ["Receive a due-invoice notification", "Pay due invoices quickly", "View billing history for budgeting"],
    touchpoints: ["Push notifications", "Emails on mobile"],
    challenges: ["Payments don't seem to reflect on the balance", "Unsure payments were recorded in real time"],
    opportunities: ["Show real-time payment updates and the effect on balance"],
  },
];

/* ───────────── 06 service ───────────── */

export const BLUEPRINT_ROWS = ["Customer", "Frontstage (app)", "Backstage", "Support"] as const;
export const BLUEPRINT: { title: string; cells: [string, string, string, string]; screen: ScreenKey | null }[] = [
  {
    title: "Start the day",
    screen: "home",
    cells: ["Checks balance and limit; reads alerts", "Home: balance, quick actions", "Real-time balance and limit data; secure sign-in", "In-app help and onboarding"],
  },
  {
    title: "Review activity",
    screen: "filter",
    cells: ["Scans recent transactions; filters by driver or type", "Transaction list, filters, details", "Transaction feed and categorisation", "Support when data looks wrong"],
  },
  {
    title: "Act on exceptions",
    screen: "details",
    cells: ["Approves or queries a purchase; freezes or reorders a card", "Alerts and card controls", "Alerts engine; card-management services", "Support for lost or blocked cards"],
  },
  {
    title: "Close the month",
    screen: null,
    cells: ["Exports invoices and reconciles", "Invoice and report export", "Billing and invoicing; accounting integrations", "Support for billing queries"],
  },
];

/* ───────────── 07 define ───────────── */

export const HYPOTHESIS_GROUPS = [
  { name: "Anywhere, real-time control", line: "Live alerts empower on-the-go decisions." },
  { name: "Smooth transactions and insights", line: "In-app payments and one-tap reporting remove desktop dependence." },
  { name: "Engagement and rewards", line: "Fuel discounts and proactive notifications encourage regular use." },
  { name: "Secure, integrated ecosystem", line: "Biometric login, fraud alerts and open APIs build trust." },
  { name: "Proactive fleet and driver support", line: "Maintenance reminders, route help and emergency assistance." },
];
export const DOMAINS: { name: string; items: string[] }[] = [
  { name: "Account management", items: ["Show account balance", "Notify upcoming invoices and credit limit", "Locate the nearest sites", "Quick top-up, suspend or activate cards"] },
  { name: "Transaction visibility", items: ["Recent transactions on Home", "Organised history", "Search and filter", "Categorisation and detail"] },
  { name: "Expense monitoring", items: ["Real-time monitoring", "Digital receipts", "Expense limits and alerts"] },
  { name: "Card controls", items: ["Order new cards in the app", "Quick actions: freeze, details, PIN", "Spending limits and controls"] },
  { name: "Security", items: ["Biometric sign-in", "Fraud alerts"] },
];
export const SORTER_CAPTION = "A selection from the full prioritisation. Anything outside these five domains waits for a later release.";
export const REQUIREMENTS = [
  "Cross-device compatibility",
  "Real-time and offline data",
  "Security and compliance",
  "Open integrations",
  "Flexible workflows",
  "Scalable architecture",
  "Location-based services",
  "Built-in support and onboarding",
];

/* ───────────── 08 design ───────────── */

export interface Hotspot {
  /** Percent of the image width and height. TBC: re-measure against the images. */
  x: number;
  y: number;
  label: string;
  note: string;
}
export const HOTSPOTS: Record<"home" | "filter" | "details", Hotspot[]> = {
  home: [
    { x: 92, y: 12.7, label: "Balance against the limit", note: "The current balance sits against the account limit, so the first glance answers how much is left." },
    { x: 6, y: 24, label: "Quick actions", note: "Reorder a card, pay now and find a site, each one tap from home." },
    { x: 8, y: 34, label: "Recent transactions", note: "The latest purchases by vehicle or driver, grouped by day, so anything unusual stands out." },
  ],
  filter: [
    { x: 36, y: 15.4, label: "Date range", note: "Narrow by a start and end date picked on a calendar." },
    { x: 95.5, y: 59.2, label: "Quick ranges", note: "Today, this week, this month and this financial year are one tap away." },
    { x: 72, y: 63.6, label: "Transaction type", note: "Choose fuel, car wash, or both." },
    { x: 30, y: 75.9, label: "Driver", note: "Limit the list to one or more drivers." },
  ],
  details: [
    { x: 64.5, y: 17.5, label: "Where and when", note: "The station, the date and time, and the transaction ID." },
    { x: 52, y: 50.2, label: "Price breakdown", note: "Litres, price per litre, any amount taken off, subtotal and total." },
    { x: 40, y: 68.4, label: "How it was paid", note: "The card used for the purchase." },
    { x: 56, y: 77.4, label: "What was saved", note: "The total saving on this purchase, shown on its own." },
  ],
};
export const THREE_QUESTIONS = ["How much is left", "What can I do now", "What was bought"];
export const SCREEN_CAPTIONS: Record<ScreenKey, string> = {
  home: "Home. Balance and limit, quick actions, recent transactions.",
  filter: "Filter. Date with quick ranges, fuel or car wash, then driver.",
  details: "Transaction details, opened from the list.",
  account: "Account.",
};
/** Filter side list: band start/end as percent of image height. TBC: measure. */
export const FILTER_BANDS = [
  { name: "Date", from: 8, to: 55 },
  { name: "Type", from: 55, to: 68 },
  { name: "Driver", from: 68, to: 90 },
];
export const DECISIONS = [
  {
    title: "The home screen answers three questions",
    why: "The owner-manager starts the day on a phone and wants to know how much is left, what they can do now, and what was bought. So balance and limit come first, then quick actions, then recent transactions.",
    chosen: "Balance and limit, then quick actions, then recent transactions.",
    cost: "The web portal stays the place for bulk actions and deeper analysis.",
    screen: "home" as ScreenKey,
  },
  {
    title: "Transactions are the core",
    why: "The interviews and the hypothesis map pointed at smooth transactions and insights. Users can browse, filter by date, type and driver, and open any transaction instead of hunting through invoices or calling support.",
    chosen: "Browse and filter in the app, with filters in a sheet.",
    cost: "Filters add a layer, so a sheet keeps the list clean.",
    screen: "filter" as ScreenKey,
  },
  {
    title: "Scope by what must exist on day one",
    why: "MoSCoW prioritisation produced five must-have domains. Each traces to something a fleet manager said or does every day.",
    chosen: "Five must-have domains in the first release.",
    cost: "Anything outside the five domains waits for a later release.",
    screen: null as ScreenKey | null,
  },
];

/* ───────────── 09 validation ───────────── */

export const VALIDATION = [
  { task: "Check balance and limit", expected: "Instantly, without help", disprove: "People hunt for it", then: "Rework the home hierarchy" },
  { task: "Find one driver's transaction", expected: "Through filters", disprove: "They scroll the whole list", then: "Move search to the top" },
  { task: "Understand an alert", expected: "Know what to do next", disprove: "Call support instead", then: "Rewrite the alert and its action" },
  { task: "Reconcile the week", expected: "Faster than the web portal", disprove: "Not faster", then: "Rethink what belongs on mobile" },
];
export const CLAIMS = {
  yes: [
    "I led design from discovery to high-fidelity screens",
    "I interviewed seven SME fleet managers",
    "I reviewed three competing apps",
    "I mapped the journey",
    "I scoped five must-have domains",
  ],
};
export const DELIVERY = [
  { name: "Discover", line: "Platform and technology capability assessment." },
  { name: "Align", line: "Bring the fleet manager and driver app ecosystems together." },
  { name: "Build, test, learn", line: "Alpha release to internal stakeholders." },
  { name: "Beta", line: "Customer pilots and feedback loops." },
  { name: "Launch", line: "Phased rollout with performance tracking, then a customer-led roadmap." },
];

/* ───────────── 10 reflection ───────────── */

export const CLOSING = {
  quote: "Starting from real users, ending in a focused product.",
  cite: "What this shows",
  worked: "What worked: the hypothesis map and MoSCoW scoping kept the first release honest.",
  next: "Test the core flow (check balance, find a transaction, apply a filter) with a handful of fleet managers before committing to polish.",
  skills: ["User research", "Competitor analysis", "Journey mapping", "Service design", "Prioritisation", "Mobile UI"],
  offer: "Happy to walk through the interviews, the journey map and the prioritisation on a call.",
  footnote: "Company, customer and product names are anonymised.",
};

/* ───────────── pub/sub bus (service blueprint <-> day player) ───────────── */

type Handler = (payload: string) => void;
const bus = new Map<string, Set<Handler>>();
export function subscribe(topic: string, fn: Handler): () => void {
  if (!bus.has(topic)) bus.set(topic, new Set());
  bus.get(topic)!.add(fn);
  return () => {
    bus.get(topic)?.delete(fn);
  };
}
export function publish(topic: string, payload: string): boolean {
  const set = bus.get(topic);
  if (!set || set.size === 0) return false;
  set.forEach((fn) => fn(payload));
  return true;
}
