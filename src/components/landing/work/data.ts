import { caseStudies } from "@/data/case-studies";
import type { WorkImage } from "@/types";

// Source of every claim in this section. `source` records where each field
// comes from, so nothing here is invented.
export type PlateKind = "shot" | "phones" | "specimen" | "web";

export interface WorkFile {
  no: string;
  slug: string;
  href: string;
  short: string;
  titleLead: string;
  titleEm: string;
  titleTail: string;
  /** TYPE chip, shown on the chooser card and the spread. */
  type: string;
  /** ONE scale / status line, shown on the chooser card and the spread. */
  scale: string;
  /** Hook line under the title. */
  hook: string;
  problem: string;
  move: string;
  /** Result sentence. */
  result: string;
  /** Shorter wording of the three beats, shown on phones only. Same facts as the full sentences. */
  problemS: string;
  moveS: string;
  resultS: string;
  /** Result stamp. Its wording restates the result sentence. */
  stamp: string;
  /** "Interactive inside:" items, taken from the real interactions on the case page (2 to 3). */
  inter: string[];
  /** CTA wording: "Explore" where the page has real interactions. */
  cta: string;
  plate: PlateKind;
  images: WorkImage[];
  caption: string;
  /** The one special band in the section (deeper paper). */
  band?: boolean;
  source: Record<string, string>;
}

const rp = caseStudies.find((c) => c.slug === "restriction-profiles");

const img = (src: string, alt: string, width: number, height: number): WorkImage => ({ src, alt, width, height });

export const FILES: WorkFile[] = [
  {
    no: "01",
    slug: "onefleet",
    href: "/work/onefleet",
    short: "OneFleet",
    titleLead: "One platform, not ",
    titleEm: "four products",
    titleTail: ".",
    type: "Enterprise platform",
    scale: "500K+ customers · ~12M transactions a month",
    hook: "bp's pan-European fleet platform, across six EU markets.",
    problem: "Four verticals shipped independently, and the platform felt like four products.",
    move: "I built bpCore first, then moved design into roadmap co-authorship alongside product managers.",
    result: "20% faster task completion and 35% faster decisions on core workflows, measured through usability benchmarks and Mixpanel.",
    problemS: "Four verticals shipped separately, so it felt like four products.",
    moveS: "I built bpCore first, then co-authored the roadmap.",
    resultS: "20% faster task completion, 35% faster decisions, measured through usability benchmarks and Mixpanel.",
    stamp: "20% faster tasks",
    inter: ["Re-rank slider on the dashboard", "Level frame tabs", "Column lab for cards"],
    cta: "Explore the case study",
    plate: "shot",
    images: [
      img(
        "/images/work/of-dash-issuer.png",
        "OneFleet Issuer dashboard: a portfolio summary, priorities for today, and a login switcher for Issuer, CLE, IAG and Account (prototype, sample data).",
        1440,
        900
      ),
    ],
    caption: "One dashboard, four audiences. Prototype screen, sample data.",
    source: {
      type: "projects.ts onefleet (fleet management platform)",
      scale: "projects.ts onefleet stats: 500K+ Customers, ~12M Txn / Month",
      hook: "projects.ts onefleet overview (six EU markets)",
      result: "projects.ts onefleet outcome: 20% faster task completion, 35% faster decisions (usability benchmarks and Mixpanel)",
    },
  },
  {
    no: "02",
    slug: "restriction-profiles",
    href: "/work/restriction-profiles",
    short: "Restriction profiles",
    titleLead: "Write the rule once, apply it to ",
    titleEm: "many cards",
    titleTail: ".",
    type: "Enterprise feature",
    scale: "Card controls in OneFleet",
    hook: "Spending restrictions that were set one card at a time.",
    problem: "A spending rule is a promise about money, set one card at a time. Sharing a rule also shares its mistakes.",
    move: "I designed profiles that cards point at: create once, preview the effect, assign, with exceptions labelled.",
    result: "Profiles, assignment and card sync shipped to the backend, so one rule now governs many cards.",
    problemS: "Rules were set one card at a time, so sharing one shares its mistakes.",
    moveS: "Profiles that cards point at: create once, preview, assign.",
    resultS: "Profiles, assignment and card sync shipped to the backend.",
    stamp: "Shipped to the backend",
    inter: ["Three-role lens", "Six-step create player", "Spot-by-spot screen tour"],
    cta: "Explore the case study",
    plate: "shot",
    images: [img("/images/work/rs-list.png", rp?.image?.alt ?? "The restriction profiles list.", 2880, 1800)],
    caption: "The profile list. Prototype screen, sample data.",
    source: {
      type: "case-studies/restriction-profiles.ts subtitle: OneFleet · Card controls",
      scale: "restriction-profiles.ts subtitle",
      result: "restriction-profiles.ts status: backend merged, portal a proof of concept, not yet user-tested",
    },
  },
  {
    no: "03",
    slug: "fleet-manager",
    href: "/work/fleet-manager",
    short: "OneFleet mobile app",
    titleLead: "A fleet manager's day, ",
    titleEm: "in their pocket",
    titleTail: ".",
    type: "Mobile app",
    scale: "Australia and New Zealand · high-fidelity design",
    hook: "OneFleet on mobile, for fleet managers of small and micro fleets.",
    problem:
      "Small fleets managed fuel spend in slow, desktop-only tools. Of three competing fuel-card apps, none combined rewards, granular spend control and simple mobile use.",
    move: "I interviewed seven fleet managers, then scoped five must-have domains for a mobile-first app.",
    result:
      "Discovery through to high-fidelity screens: seven interviews, three competitor apps reviewed and thirteen assumptions, each with a test.",
    problemS: "Small fleets managed fuel spend in slow, desktop-only tools.",
    moveS: "Seven interviews, then five must-have domains for mobile.",
    resultS: "High-fidelity screens, seven interviews, thirteen assumptions.",
    stamp: "High-fidelity screens",
    inter: ["Phones that open full size", "Challenges and Opportunities tabs", "Day player"],
    cta: "Explore the case study",
    plate: "phones",
    images: [
      img("/images/work/fm-screen-home.png", "OneFleet mobile app: the home screen.", 375, 1133),
      img("/images/work/fm-screen-filter.png", "OneFleet mobile app: the filter screen.", 750, 2362),
      img("/images/work/fm-screen-details.png", "OneFleet mobile app: the transaction details screen.", 375, 1474),
    ],
    caption: "Screens from the study, not shipped.",
    source: {
      type: "case-studies/fleet-manager.ts subtitle (OneFleet mobile app)",
      scale: "fleet-manager.ts status: High-fidelity screens, build and results not covered; tldr: not tested with users",
      result: "fleet-manager.ts tldr and status",
    },
  },
  {
    no: "04",
    slug: "bpcore",
    href: "/work/bpcore",
    short: "Helix and bpCore",
    titleLead: "How bp designs, and ",
    titleEm: "what it builds with",
    titleTail: ".",
    type: "Design system",
    scale: "bpCore across web and mobile · 32 UI libraries · 280+ projects",
    hook: "A design system case: bp's design system and the hub that teaches it.",
    problem:
      "Designers need a method and a kit of parts. Without a route between them, the method never reaches the parts.",
    move: "I led and designed Helix, bp's design hub, and lead bpCore across web and mobile.",
    result: "About 10% less platform customisation, by designing with the system rather than around it.",
    problemS: "Designers had a method and a kit of parts, with no route between.",
    moveS: "I led Helix and lead bpCore across web and mobile.",
    resultS: "About 10% less platform customisation.",
    stamp: "About 10% less customisation",
    inter: ["Seven-stage loop walk", "Kanban sort", "Compare slider"],
    cta: "Explore the case study",
    plate: "specimen",
    band: true,
    images: [
      img("/images/work/helix-design-thinking-framework.png", "Helix design thinking framework page.", 2000, 713),
      img("/images/work/bpcore-storybook-welcome.png", "bpCore Storybook welcome page.", 2000, 849),
    ],
    caption: "",
    source: {
      type: "bpcore SPEC / projects.ts bpcore (design system, web + mobile stat)",
      scale: "projects.ts bpcore stat: 2 Platforms (Web + Mobile)",
      result: "projects.ts bpcore overview and owner brief",
    },
  },
  {
    no: "05",
    slug: "chapternew",
    href: "/work/chapternew",
    short: "ChapterNew",
    titleLead: "Cutting the broker out of ",
    titleEm: "buying a home",
    titleTail: ".",
    type: "0→1 product",
    scale: "Live marketplace · designed and built end to end with AI",
    hook: "Buying a home in India starts with a broker taking 1 to 2 percent.",
    problem: "Brokers sit between owners and buyers and take 1 to 2 percent.",
    move: "I designed and built an owner-to-buyer marketplace end to end, pairing with Claude under rules I wrote.",
    result: "Live at chapternew.com with map and plain-words search, six-step posting with an AI writer, consent-based contact sharing and an admin portal.",
    problemS: "Brokers sit between owners and buyers and take 1 to 2 percent.",
    moveS: "I designed and built it end to end, pairing with Claude.",
    resultS: "Live at chapternew.com, with an admin portal.",
    stamp: "Live at chapternew.com",
    inter: ["Broker-fee calculator", "Plain-words search demo", "Consent flow you can step through"],
    cta: "Explore the case study",
    plate: "web",
    images: [
      img("/images/work/cn-home-hero.png", "ChapterNew home page on the web: an owner-to-buyer property marketplace for India.", 1440, 900),
      img("/images/work/cn-mobile-home.png", "ChapterNew home page on a phone.", 390, 844),
    ],
    caption: "",
    source: {
      type: "chapternew/data.ts: 0 to 1 product, owner-to-buyer marketplace",
      scale: "chapternew/data.ts and SPEC: live at chapternew.com, built end to end with AI",
      hook: "chapternew/data.ts problem section headline",
      result: "chapternew/data.ts: 175 of 189 changes Claude-paired; map and plain-words search, six-step posting, consent contact, admin portal",
    },
  },
];

export const N = FILES.length;

/** One-beat-at-a-time copy for the pinned stage. Each beat is 18 words or fewer. Same facts as the full sentences above. */
export const STAGE: Record<string, { beats: [string, string, string] }> = {
  onefleet: {
    beats: [
      "Four verticals shipped independently, and the platform felt like four products.",
      "I built bpCore first, then moved design into roadmap co-authorship alongside product managers.",
      "20% faster task completion and 35% faster decisions on core workflows, measured through usability benchmarks and Mixpanel.",
    ],
  },
  "restriction-profiles": {
    beats: [
      "Spending rules were set one card at a time, and sharing a rule also shared its mistakes.",
      "I designed profiles that cards point at: create once, preview the effect, assign, with exceptions labelled.",
      "Profiles, assignment and card sync shipped to the backend, so one rule now governs many cards.",
    ],
  },
  "fleet-manager": {
    beats: [
      "Small fleets used slow, desktop-only tools, and none of three competing apps combined rewards, spend control and mobile.",
      "I interviewed seven fleet managers, then scoped five must-have domains for a mobile-first app.",
      "High-fidelity screens from discovery: seven interviews, thirteen assumptions, each with a test.",
    ],
  },
  bpcore: {
    beats: [
      "Designers had a method and a kit of parts, but no route between the two.",
      "I led and designed Helix, bp's design hub, and lead bpCore across web and mobile.",
      "About 10% less platform customisation, by designing with the system rather than around it.",
    ],
  },
  chapternew: {
    beats: [
      "Brokers sit between owners and buyers and take 1 to 2 percent.",
      "I designed and built an owner-to-buyer marketplace end to end, pairing with Claude under rules I wrote.",
      "Live at chapternew.com: map and plain-words search, six-step posting with an AI writer, consent-based contact, admin portal.",
    ],
  },
};
