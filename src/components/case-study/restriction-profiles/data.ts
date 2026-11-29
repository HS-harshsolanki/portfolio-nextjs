/**
 * Restriction profiles case study: page-level data and ALL real content.
 * Strings are copied verbatim from src/data/case-studies/restriction-profiles.ts; nothing here is invented.
 * Section builders import what they need from this file (never from ../bpcore or ../fleet-manager).
 */

export const TITLE = "Restriction profiles: one rule, many cards | Harsh Solanki";
export const DESCRIPTION =
  "Per-card restrictions meant repeating the same work card by card. I designed reusable restriction profiles: create once, preview the effect, assign to one card or hundreds, with exceptions kept visible.";
export const OG_IMAGE = "/images/work/rp-card.png";

/* ───────────── sections: ONE source for rail, crumb and headers ───────────── */

export interface SectionDef {
  id: string;
  /** "00" for the hero, then "01".."09". */
  num: string;
  label: string;
}
export const SECTIONS: readonly SectionDef[] = [
  { id: "overview", num: "00", label: "Overview" },
  { id: "problem", num: "01", label: "Problem" },
  { id: "research", num: "02", label: "Research" },
  { id: "users", num: "03", label: "Users" },
  { id: "define", num: "04", label: "Define" },
  { id: "decisions", num: "05", label: "Decisions" },
  { id: "screens", num: "06", label: "Screens" },
  { id: "assign", num: "07", label: "Assign" },
  { id: "validation", num: "08", label: "Validation" },
  { id: "reflection", num: "09", label: "Reflection" },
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

export const SHOT_ORDER = ["listHero", "listChips", "basics", "products", "spend", "sites", "days", "review"] as const;
export type ShotKey = (typeof SHOT_ORDER)[number];

export const SHOTS: Record<ShotKey, Shot> = {
  listHero: {
    name: "Profile list",
    src: "/images/work/rp-list-hero.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: the restriction profiles list with four summary tiles and a table of profiles showing rule chips, hierarchy level, status, assigned cards and actions.",
    caption: "The profile list. Rule chips, level and card count sit on each row, so you can judge a profile without opening it.",
  },
  listChips: {
    name: "Profile list, summary and rows",
    src: "/images/work/rp-list-chips.png",
    w: 1120,
    h: 659,
    alt: "Prototype screen, cropped to the content area: summary tiles above a table of restriction profiles with rule chips, level, status, assigned cards and action icons.",
    caption: "The profile list, cropped to the content area.",
  },
  basics: {
    name: "Create step 1, profile details",
    src: "/images/work/rp-create-basics.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: step 1 of 6, profile details, with a profile name field, optional description and the question of who the profile applies to.",
    caption: "Step 1 of 6, profile details.",
  },
  products: {
    name: "Create step 2, products and services",
    src: "/images/work/rp-create-products.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: step 2 of 6, products and services, asking what happens when a card breaks a rule, with reject or accept options and a first product rule for diesel set to decline.",
    caption: "Step 2 of 6, products and services. It asks what happens when a card breaks a rule.",
  },
  spend: {
    name: "Create step 3, spend limits",
    src: "/images/work/rp-create-spend.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: step 3 of 6, spend limits, with daily, weekly, monthly and annual limit fields.",
    caption: "Step 3 of 6, spend limits.",
  },
  sites: {
    name: "Create step 4, sites and locations",
    src: "/images/work/rp-create-sites.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: step 4 of 6, sites and locations, with an open Countries panel showing United Kingdom allowed, and collapsed Regions, Site types and Specific sites panels.",
    caption: "Step 4 of 6, sites and locations.",
  },
  days: {
    name: "Create step 5, days and times",
    src: "/images/work/rp-create-days.png",
    w: 1440,
    h: 900,
    alt: "Prototype screen: step 5 of 6, days and times, with Monday to Friday checked and Saturday and Sunday unchecked.",
    caption: "Step 5 of 6, days and times.",
  },
  review: {
    name: "Create step 6, check your profile",
    src: "/images/work/rp-create-review.png",
    w: 1120,
    h: 1473,
    alt: "Prototype screen: step 6 of 6, check your profile, listing basic info, products, spend limits, sites and days and times, with a Change link beside each section.",
    caption: "Step 6 of 6, check your profile. A Change link sits beside every section, and nothing is saved until you create it.",
  },
};

/* ───────────── hero ───────────── */

export const HERO = {
  h1Plain: "Write the rule once, apply it to many cards",
  dek: "Per-card restrictions meant repeating the same work card by card. I designed reusable restriction profiles: create once, preview the effect, assign to one card or hundreds, with exceptions kept visible.",
  statusPill: "Prototype, sample data. Backend services merged.",
  facts: [
    { label: "Role", value: "Design Lead, fleet portfolio" },
    { label: "Scope", value: "Audit, competitor review, service blueprint, data model, create, assign and bulk flows" },
    { label: "Format", value: "Flows and prototype" },
    { label: "Status", value: "Backend services merged; portal screens are a prototype on sample data" },
  ],
  stats: [
    { n: 5, label: "rule groups in a profile" },
    { n: 6, label: "steps in the create flow" },
    { n: 3, label: "decisions that kept shared rules safe" },
    { n: 4, label: "platforms reviewed, anonymised" },
  ],
  statsChip: "What was designed",
  tldr: [
    { h: "The problem", p: "On OneFleet, restrictions were set one card at a time on a coarse order form. A real spending policy meant repeating the same work card by card, and it was hard to see what applied to any one card." },
    { h: "My part", p: "I designed restriction profiles: a named rule set that cards point at. People create a profile, preview its effect, and assign it to one card or many, with exceptions labelled instead of hidden." },
    { h: "Where it stands", p: "The backend services for profiles, assignment and card sync are merged. The portal screens are a prototype on sample data." },
  ],
  cascade: {
    caption: "A profile at group level, then account level, then the card. The lower level wins.",
    toggleOn: "Show levels",
    toggleOff: "Hide levels",
    arrow: "lower level wins",
    layers: ["Group", "Account", "Card"],
  },
};

/* ───────────── 01 problem ───────────── */

export const PROBLEM = {
  slip: "A restriction is a promise about money",
  slipSource: "Problem statement",
  prose: [
    "A rule that is too loose allows spend nobody approved. A rule that is too tight strands a driver at the pump. Either way, the person who wrote the policy needs to trust that it is the same on every card.",
    "The old way did not give them that. Restrictions were three mandatory answers on a per-card order form, with no way to reuse a policy on the next card.",
    "The risk of fixing this is that sharing a rule also shares its mistakes. One edit can now change many cards at once, so the design had to make that safe, not just fast.",
  ],
  goals: [
    "Define a policy once, in terms people recognise",
    "See what a change will do before it applies",
    "Show where each card's rules come from",
    "Reuse the existing bulk engine instead of building a second one",
  ],
  evidence: "From an audit of the order form and the product's data model.",
  orderForm: {
    has: [
      "One choice of product bundle",
      "One choice of information required at purchase",
      "A fuel-and-charge yes or no on some offers",
    ],
    missing: ["Spend limits", "Sites", "Days and times", "A profile list"],
    audit: "I audited the per-card order form in the portal code. Restrictions came down to one choice of product bundle, one choice of information required at purchase, and a fuel-and-charge yes or no on some offers.",
    gap: "There was no field for spend limits, sites, days or times, and no profile list.",
  },
  diagram: {
    copyLabel: "Copy the rule",
    refLabel: "Reference one profile",
    editLabel: "Edit the rule",
    cost: "Cost: one edit changes many cards",
    note: "Six tokens are a drawing, not a count.",
  },
};

/* ───────────── 02 research ───────────── */

export const RESEARCH = {
  prose: [
    "I then read the public pages of four platforms, anonymised here. Capabilities come from the public pages. Where a page is silent the cell reads Not stated.",
    "Our annual customer survey named card management and spend control as problem themes, including customers being unable to change restrictions online. It does not size restrictions on their own, so I treat it as supporting evidence.",
  ],
  tableCaption: "Capabilities as publicly described by four anonymised platforms.",
  platforms: ["Platform A", "Platform B", "Platform C", "Platform D"] as const,
  rows: [
    { cap: "Product or fuel-type limits", cells: ["Yes", "Yes, some card types", "Yes", "Merchant type only"] },
    { cap: "Spend limits (per use, day, month)", cells: ["Yes", "Yes", "Yes", "Yes"] },
    { cap: "Day and time windows", cells: ["Yes", "Yes", "Yes", "Not stated"] },
    { cap: "Location, state or network", cells: ["Yes", "Yes", "Yes", "Yes"] },
    { cap: "Transaction-count limits", cells: ["Yes", "Yes", "Yes", "Not stated"] },
    { cap: "Reusable profile or group of cards", cells: ["Yes, up to 500 cards", "Not stated", "Advice only", "Yes, card groups"] },
    { cap: "Per-card setting", cells: ["Not stated", "Yes", "Yes, by vehicle", "Yes"] },
    { cap: "Bulk change across many cards", cells: ["Not stated", "Not stated", "Not stated", "Not stated"] },
    { cap: "Exception alerts", cells: ["Not stated", "Yes", "Yes", "Not stated"] },
    { cap: "Preview before a change applies", cells: ["Not stated", "Not stated", "Not stated", "Not stated"] },
    { cap: "Shows where a card's rule comes from", cells: ["Not stated", "Not stated", "Not stated", "Not stated"] },
  ] as { cap: string; cells: [string, string, string, string] }[],
  gapHeading: "The gap I took from it",
  gap: "None described how you review a change before it reaches many cards.",
  gapFull:
    "Four public pages described what a rule can limit. None described how you review a change before it reaches many cards, or where a card's rule came from. That is my synthesis across the four, not a claim any one of them made.",
  gapTag: "Synthesis across platforms",
  survey: "Customer signal",
  evidence: "Form audit, public pages of four platforms, and survey themes.",
};

export type CellKind = "yes" | "partial" | "none";
/** Typed cell state, derived from the stated text. "Not stated" is none; "Yes..." is yes; anything else is partial. */
export function cellKind(text: string): CellKind {
  if (text === "Not stated") return "none";
  if (text === "Yes" || text.startsWith("Yes,")) return "yes";
  return "partial";
}

/* ───────────── 03 users ───────────── */

export const USERS = {
  intro: "These roles come from the audit, the product's data model and the survey themes.",
  tag: "From the audit and data model",
  roles: [
    {
      id: "admin",
      name: "Fleet administrator",
      needs: "Owns the spending policy for an account or group. Sets rules rarely, but the stakes are high each time. Needs to define a policy once and know it is the same on every card.",
    },
    {
      id: "manager",
      name: "Account manager",
      needs: "Onboards cards in batches and moves them between policies as drivers and vehicles change. Needs to see what a change will do before applying it, especially clashes.",
    },
    {
      id: "support",
      name: "Support agent",
      needs: "Gets the call when a card declines. Needs to tell whether a rule comes from a shared profile or from an exception on that card.",
    },
  ] as const,
  blueprintCaption: "Service blueprint, synthesised from the system's behaviour and the flows I designed.",
  blueprintTag: "Synthesised from the audit and data model",
  stages: ["Decide a policy", "Create the profile", "Preview and assign", "Card sync", "Review and audit"] as const,
  lanes: ["Customer", "Portal", "Backstage", "Support"] as const,
  /** cells[lane][stage]. */
  cells: [
    ["Decides what a driver may buy, where, when and how much", "Names the profile and sets product, spend, site and time rules", "Reads current, new and effective rules; picks cards", "Waits for rules to reach cards", "Checks a card's rules and exceptions"],
    ["Profile list shows what exists", "Six-step create flow with a review step", "Assign flow with clashes marked; bulk entry", "Status on the card (concept)", "Rule source labels and an audit trail"],
    ["A profile belongs to one group or account", "Validation and authorisation rules", "Assignment must sit under the profile's scope; shared bulk engine", "Rules are sent to each card, including inherited cases", "Audit events recorded"],
    ["Policy guidance", "Help with rule choices", "Help with clashes", "Answers why a card declined", "Reads the source of a rule"],
  ] as string[][],
  /** Cells the source marks as concept. [lane, stage]. */
  concept: [
    [1, 3],
    [1, 4],
  ] as [number, number][],
  evidence: "Derived from the audit, the data model and the merged services.",
};

/* ───────────── 04 define ───────────── */

export const RULE_GROUPS = [
  { id: "spend", name: "Spend", desc: "Daily, weekly, monthly and annual limits" },
  { id: "product", name: "Product and service", desc: "Which categories and products a card can buy, and what happens on a break" },
  { id: "location", name: "Location", desc: "Countries, regions, site types, networks and specific sites" },
  { id: "daytime", name: "Day and time", desc: "Allowed days and a time window" },
  { id: "odometer", name: "Odometer", desc: "A rule group in the design; no screen yet" },
] as const;
export type RuleGroupId = (typeof RULE_GROUPS)[number]["id"];

export const LEVELS = ["Group", "Account", "Card"] as const;
export type Level = (typeof LEVELS)[number];

export const DEFINE = {
  prose: [
    "A profile belongs to one group or account and holds up to five rule groups: spend, product and service, location, day and time, and odometer. An assignment attaches it to a group, account or card.",
    "Rules flow down the hierarchy and a lower level takes priority. A card can add an exception, and the design labels it as one.",
  ],
  caveat: "Group-versus-account precedence is set in the design; aligning the sync code to it is the next step.",
  principlesIntro:
    "I held three principles throughout. Write once, so cards point at a policy instead of copying it. Show before you change, so the person confirming sees the effective result. No hidden differences, so an exception is labelled and countable, never a quiet edit.",
  principles: [
    { id: "write", name: "Write once", text: "Cards point at a policy instead of copying it.", status: "built" as const },
    { id: "show", name: "Show before you change", text: "The person confirming sees the effective result.", status: "designed" as const },
    { id: "hidden", name: "No hidden differences", text: "An exception is labelled and countable, never a quiet edit.", status: "designed" as const },
  ],
  scope: [
    { id: "in", heading: "In scope", body: "Profile list, six-step create flow and edit. Assign to group, account or card. Bulk assign on the shared engine. A current, new and effective preview. Source labels and an audit trail page." },
    { id: "later", heading: "Later or out of scope", body: "A real impact calculation, wiring the portal screens to the merged services, measuring outcomes, and changing the card order form." },
    { id: "constraints", heading: "Constraints", body: "A profile can only be assigned below the level it belongs to, and every new operation needs explicit authorisation. Profiles already existed on a legacy platform, so names people know had to survive." },
  ],
  /** Built vs not built, from the prototype pages and the data file only. */
  built: [
    { name: "Profile list", state: "Prototype" },
    { name: "Six-step create flow", state: "Prototype" },
    { name: "Bulk assign", state: "Not built" },
    { name: "Assign with preview", state: "Not built" },
    { name: "Rule source labels", state: "Not built" },
    { name: "Audit trail page", state: "Not built" },
  ] as { name: string; state: "Prototype" | "Not built" }[],
  evidence: "Group-versus-account precedence is set in the design; aligning the sync code to it is the next step.",
};

/* ───────────── 05 decisions ───────────── */

export const DECISIONS = [
  {
    id: "reference",
    title: "Cards reference a profile, they do not copy it",
    why: "Change the profile once and every card using it follows. There is one policy and one place to read it, with an explicit exception when a card differs.",
    options: [
      { label: "Keep the per-card bundle and make the form faster" },
      { label: "Profiles as templates, copied into each card" },
      { label: "A named profile that cards point at", chosen: true },
    ],
    cost: "One edit can change many cards, so editing needs a preview and an audit trail.",
  },
  {
    id: "preview",
    title: "Preview the effective result before applying",
    why: "Assigning replaces or merges with what is already set. I show current, new and effective rules side by side, mark clashes, then add an impact step so the person confirming sees what changes for drivers.",
    options: [
      { label: "A confirm dialog only, with undo afterwards" },
      { label: "A preview of the new rules alone" },
      { label: "Current, new and effective, clashes marked, then impact", chosen: true },
    ],
    cost: "Two extra steps, and the impact numbers need a backend calculation that is not built yet.",
  },
  {
    id: "source",
    title: "Make exceptions and inheritance visible",
    why: "Rules can come from a group, an account or the card itself. A card's page shows where each rule comes from and treats an exception as a labelled, countable thing.",
    options: [
      { label: "Show only the final result on the card" },
      { label: "Block card-level exceptions altogether" },
      { label: "Show each rule's source, allow exceptions, make them filterable", chosen: true },
    ],
    cost: "More labels, and a base-profile idea that new users have to learn.",
  },
] as const;
export const DECISIONS_EVIDENCE = "Design decisions made against the audit and the data model.";

/* ───────────── 06 screens ───────────── */

export interface Hotspot {
  n: number;
  name: string;
  /** Percent of rp-list-chips.png (1120 x 659), measured with getBoundingClientRect. */
  x: number;
  y: number;
  note: string;
}
export const HOTSPOTS: Hotspot[] = [
  { n: 1, name: "Summary tiles", x: 14.5, y: 14, note: "Total profiles, active profiles, the base profile and assigned cards, above the table." },
  { n: 2, name: "Rule chips", x: 34.8, y: 58, note: "Each profile shows its rules as chips, so you can read a policy without opening it." },
  { n: 3, name: "Level", x: 49.6, y: 56.9, note: "The hierarchy level the profile belongs to, with the group or account name beneath." },
  { n: 4, name: "Status", x: 63.6, y: 55.7, note: "Active or inactive, at a glance." },
  { n: 5, name: "Assigned cards", x: 72.8, y: 56.5, note: "How many cards use the profile." },
  { n: 6, name: "Actions", x: 89.7, y: 69.7, note: "View, edit, copy and delete. On the base profile delete is disabled: The base profile can't be deleted." },
];

export const SCREENS = {
  prose: [
    "The list and six-step create are real prototype screens. Create first asks what happens when a card breaks a rule; the alert option is only available when purchases are accepted.",
  ],
  listCaption:
    "The profile list. Notice that each row carries its rule chips, its hierarchy level and how many cards use it, so you can judge a profile without opening it.",
  productsCaption:
    "Step 2, product rules. Notice that each rule names a category, a product and its limits, and says what happens when it is broken.",
  reviewCaption:
    "Step 6, check your profile. Notice the change link on every section, and that nothing is saved until you create it.",
  steps: [
    { key: "basics" as const, name: "Profile details", line: "Name the profile, say who it applies to." },
    { key: "products" as const, name: "Products and services", line: "What happens when a card breaks a rule: reject or accept. The alert option is only available when purchases are accepted." },
    { key: "spend" as const, name: "Spend limits", line: "Daily, weekly, monthly and annual limits, all optional." },
    { key: "sites" as const, name: "Sites and locations", line: "A purchase must meet every rule you set here." },
    { key: "days" as const, name: "Days and times", line: "Cards can only be used on the days you select." },
    { key: "review" as const, name: "Check your profile", line: "Nothing is saved until you create the profile." },
  ],
  /** Review image bands, percent of rp-create-review.png (1120 x 1473). */
  reviewBands: [
    { name: "Basic info", y: 25 },
    { name: "Products", y: 37 },
    { name: "Spend limits", y: 49 },
    { name: "Sites", y: 63 },
    { name: "Days and times", y: 70.5 },
  ],
  reviewNote: "The sample profile is sparse on purpose.",
  embed: {
    src: "/prototypes/restriction-profiles/restriction-profiles.html",
    title: "Restriction profiles: list and create flow (interactive prototype, sample data)",
    note: "Click through the profile list and the six-step create flow. Nothing is saved.",
  },
  evidence: "Prototype, sample data.",
};

/* ───────────── 07 assign ───────────── */

export const ASSIGN = {
  prose: [
    "Bulk assign and assign-with-preview are drawn here as schematics. Reviewing by exception keeps a 200-card change readable, because only the cards with a clash need a person's attention.",
  ],
  stamp: "Schematic",
  previewLine: "Assign-with-preview is the current, new and effective comparison from the second decision.",
  clash: { limit: "Daily diesel limit", columns: ["Current", "New", "Effective"] as const },
  stepsIntro: "Bulk assign runs in three steps.",
  steps: [
    { name: "Select cards", line: "By account, group or a pasted list." },
    { name: "Review by exception", line: "Only the cards with a clash need attention." },
    { name: "Run and audit", line: "Run the change, then read the audit." },
  ],
  sliderLabel: "Illustration",
  evidence: "Concepts only, not built, no data.",
};

/* ───────────── 08 validation ───────────── */

export const VALIDATION = {
  prose: [
    "I defined what success looks like first, so a result cannot be bent to fit the design. The plan is five sessions.",
  ],
  caption: "Test plan.",
  columns: ["Test", "Expected", "Would disprove it", "Then I would"] as const,
  rows: [
    ["Notice the clash in the preview", "At least four of five notice it", "Fewer notice it", "Redesign the preview before anything else"],
    ["Set one rule across many cards", "Faster than card by card", "No faster", "Rethink the assign flow"],
    ["Say where a card's rules come from", "Most can say", "Most cannot", "Simplify the inheritance labels"],
    ["Confirm only after seeing impact", "Nobody skips it", "People click through", "Fold impact into the preview"],
  ] as string[][],
  ring: "4 tests across 5 sessions",
  note: "The text says five sessions and the table has four tests.",
  evidence: "Five sessions with fleet administrators.",
};

/* ───────────── 09 reflection ───────────── */

export const REFLECTION = {
  prose: [
    "What worked is the object model. Once a restriction was a named, reusable thing, the create, assign and bulk flows fell out naturally, and exceptions stayed honest.",
    "What I would do next is test the preview with five fleet administrators, confirm the impact calculation with the service owner, then connect the portal screens to the merged services.",
  ],
  // Rendered as "What comes next" in Reflection.tsx.
  limits: [
    "Connect the portal screens to the merged profile, assignment and card-sync services.",
    "Build the impact calculation behind the assign preview.",
    "Settle sync speed and group-versus-account precedence with engineering.",
    "Compare the four platforms in use, beyond what their public pages state.",
  ],
  quote: "Once a restriction was a named, reusable thing, the flows followed.",
  cite: "What I take from it",
  evidence: "As of November 2026.",
};
