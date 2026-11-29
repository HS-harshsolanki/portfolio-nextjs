import { FILES } from "./data";
import type { CaseId } from "./art/CaseArt";

// Copy for "The case desk": five cases, each read through three design-lead lenses.
// Facts trace to the case pages; figures keep their sources adjacent.

export const LENSES = ["THE CALL", "WHO I BROUGHT ALONG", "WHAT CHANGED"] as const;
export const LENSES_SHORT = ["CALL", "TEAM", "RESULT"] as const;
export const LENS_IDS = ["call", "who", "changed"] as const;

export interface Figure {
  /** Number to count up to; omit for a text figure. */
  to?: number;
  suffix?: string;
  text?: string;
  caption: string;
}

export interface Beat {
  /** Visible label: "The call", "Who I brought along", "What changed". */
  label: string;
  /** Visible lead beat, first person, 16 words or fewer. */
  text: string;
  /** Longer wording shown by the lens toggle. */
  detail: string;
}

export interface StatChip {
  value: string;
  label: string;
  /** Basis of the figure, shown beside it. */
  source: string;
}

/** Statement headline: one phrase (`em`) carries the italic / underline accent. */
export interface Headline {
  pre: string;
  em: string;
  post: string;
}

export const SECTION = {
  eyebrow: "Selected work · Design lead",
  headline: "Five cases. Each one, a decision I owned.",
  /** Phrase of the headline to underline. */
  headlineEm: "a decision I owned",
  sub: "The call I made, who I brought along, and what changed.",
  proof: "13 years · 5 employers · 5–12 designers across UK, EU and ANZ",
} as const;

export interface DeskCase {
  id: CaseId;
  no: string;
  name: string;
  pill: string;
  railType: string;
  scale: string;
  lead: string;
  tail: string;
  call: string;
  who: string;
  changed: string;
  callS: string;
  whoS: string;
  changedS: string;
  stamp: string;
  headline: Headline;
  /** Three visible lead beats: call, who, changed. */
  beats: [Beat, Beat, Beat];
  /** 1 to 3 stat chips. */
  stats: StatChip[];
  href: string;
  image: (typeof FILES)[number]["images"][number];
}

const f = (i: number) => FILES[i];

export const CASES: DeskCase[] = [
  {
    id: 0,
    no: "01",
    name: "OneFleet",
    pill: "Enterprise platform",
    railType: "Enterprise platform",
    scale: "500K+ customers · six EU markets · 5–12 designers",
    lead: "A platform can’t be coherent before its parts are.",
    tail: "I built the parts first.",
    call: "Build bpCore before touching product screens. Screen work on a platform with no shared foundation would have added to the inconsistency.",
    who: "I manage 5 to 12 designers across UK, EU and ANZ. I moved design into roadmap co-authorship with product managers, and we set success metrics together before engineering began.",
    changed: "20% faster task completion and 35% faster decisions on core workflows (usability benchmarks and Mixpanel). $7M+ cost impact from the roadmap work I co-led (bp business estimate).",
    callS: "Build bpCore before touching product screens.",
    whoS: "I manage 5 to 12 designers across UK, EU and ANZ.",
    changedS: "20% faster task completion and 35% faster decisions on core workflows (usability benchmarks and Mixpanel).",
    stamp: "20% faster tasks · 35% faster decisions · $7M+ cost impact",
    headline: { pre: "Build ", em: "the parts first", post: ", then the platform." },
    beats: [
      { label: "The call", text: "I built bpCore before touching a single product screen.", detail: "Build bpCore before touching product screens. Screen work on a platform with no shared foundation would have added to the inconsistency." },
      { label: "Who I brought along", text: "Product managers and engineering, plus 5–12 designers across UK, EU and ANZ.", detail: "I manage 5–12 designers across UK, EU and ANZ. I moved design into roadmap co-authorship with product managers, and we set success metrics together before engineering began." },
      { label: "What changed", text: "Core workflows now finish 20% faster, with decisions made 35% faster.", detail: "20% faster task completion and 35% faster decisions on core workflows, measured through usability benchmarks and Mixpanel. $7M+ cost impact from the roadmap work I co-led (bp business estimate)." },
    ],
    stats: [
      { value: "20%", label: "faster task completion", source: "usability benchmarks and Mixpanel" },
      { value: "35%", label: "faster decisions", source: "usability benchmarks and Mixpanel" },
      { value: "$7M+", label: "cost impact", source: "bp business estimate" },
    ],
    href: f(0).href,
    image: f(0).images[0],
  },
  {
    id: 1,
    no: "02",
    name: "Restriction profiles",
    pill: "Enterprise feature",
    railType: "Enterprise feature",
    scale: "Card controls in OneFleet · with product and engineering",
    lead: "Sharing a rule shouldn’t share its mistakes.",
    tail: "So cards point at it, not copy it.",
    call: "A named profile that cards point at, instead of copied rules. People preview the effect before it applies, and exceptions are labelled and countable instead of hidden. I also reused the existing bulk engine rather than build a second one.",
    who: "I worked from an audit of the order form and the product’s data model. Group-versus-account precedence is set in the design, and I handed the sync behaviour to engineering as an explicit open item rather than leaving it implicit.",
    changed: "Profiles, assignment and card sync shipped to the backend, so one rule now governs many cards.",
    callS: "A named profile that cards point at, instead of copied rules.",
    whoS: "I worked from an audit of the order form and the product’s data model.",
    changedS: "Profiles, assignment and card sync shipped to the backend.",
    stamp: "Profiles, assignment and card sync shipped to the backend",
    headline: { pre: "Cards ", em: "point at one rule", post: ", never copy it." },
    beats: [
      { label: "The call", text: "One named profile that cards point at, instead of copied rules.", detail: "A named profile that cards point at, instead of copied rules. People preview the effect before it applies, and exceptions are labelled and countable instead of hidden. I also reused the existing bulk engine rather than build a second one." },
      { label: "Who I brought along", text: "I audited the order form and data model, then briefed engineering on sync.", detail: "I worked from an audit of the order form and the product's data model. Group-versus-account precedence is set in the design, and I handed the sync behaviour to engineering as an explicit open item rather than leaving it implicit." },
      { label: "What changed", text: "Profiles, assignment and card sync shipped to the backend.", detail: "Profiles, assignment and card sync shipped to the backend, so one rule now governs many cards." },
    ],
    stats: [{ value: "3", label: "backend services shipped: profiles, assignment, card sync", source: "OneFleet card controls" }],
    href: f(1).href,
    image: f(1).images[0],
  },
  {
    id: 2,
    no: "03",
    name: "OneFleet mobile app",
    pill: "Mobile app",
    railType: "Mobile app",
    scale: "Australia and New Zealand · small and micro fleets · discovery to high fidelity",
    lead: "A phone gets one first screen.",
    tail: "I gave it to the three questions that start the day.",
    call: "Scope by what must exist on day one. MoSCoW produced five must-have domains, each traced to something a fleet manager said or does daily. The home screen answers three questions: how much is left, what can I do now, what was bought. Bulk actions and deeper analysis stay on the web portal.",
    who: "I led design from discovery to high-fidelity screens. I interviewed seven SME fleet managers and reviewed three competing apps. I used a stakeholder-alignment framework to tie business objectives to user needs.",
    changed: "High-fidelity design ready for sign-off, drawn from seven interviews and thirteen assumptions, each with a test. The target is weekly reconciliation in minutes.",
    callS: "Scope by what must exist on day one. The home screen answers three questions: how much is left, what can I do now, what was bought.",
    whoS: "I led design from discovery to high-fidelity screens.",
    changedS: "High-fidelity design ready for sign-off, drawn from seven interviews and thirteen assumptions, each with a test.",
    stamp: "Seven interviews · thirteen assumptions, each with a test",
    headline: { pre: "", em: "Three questions", post: " earn the first screen." },
    beats: [
      { label: "The call", text: "I scoped to day one: the home screen answers three questions.", detail: "Scope by what must exist on day one. MoSCoW produced five must-have domains, each traced to something a fleet manager said or does daily. The home screen answers three questions: how much is left, what can I do now, what was bought. Bulk actions and deeper analysis stay on the web portal." },
      { label: "Who I brought along", text: "Seven SME fleet managers interviewed, three competing apps reviewed, stakeholders aligned.", detail: "I led design from discovery to high-fidelity screens. I interviewed seven SME fleet managers and reviewed three competing apps. I used a stakeholder-alignment framework to tie business objectives to user needs." },
      { label: "What changed", text: "High-fidelity design ready for sign-off, every assumption paired with a test.", detail: "High-fidelity design ready for sign-off, drawn from seven interviews and thirteen assumptions, each with a test. The target is weekly reconciliation in minutes." },
    ],
    stats: [
      { value: "13", label: "assumptions, each with a test", source: "from seven interviews" },
      { value: "7", label: "SME fleet managers interviewed", source: "OneFleet mobile app" },
      { value: "Ready", label: "for sign-off, high fidelity", source: "OneFleet mobile app" },
    ],
    href: f(2).href,
    image: f(2).images[0],
  },
  {
    id: 3,
    no: "04",
    name: "Helix and bpCore",
    pill: "Design system",
    railType: "Design system",
    scale: "bpCore across web and mobile · 32 UI libraries · 280+ projects",
    lead: "Designers had a method and a kit.",
    tail: "I built the road between them.",
    call: "Treat them as two products that point at each other. Helix teaches the method and links to bpCore, which supplies the parts. I design with the system, not around it.",
    who: "Every team that builds on bp’s design system. Helix serves bp’s designers, and bpCore has separate entries for designers and developers plus a contribution route, so teams can add to the system.",
    changed: "About 10% less platform customisation, by designing with the system rather than around it.",
    callS: "Treat them as two products that point at each other. Helix teaches the method and links to bpCore, which supplies the parts.",
    whoS: "Every team that builds on bp’s design system.",
    changedS: "About 10% less platform customisation.",
    stamp: "About 10% less platform customisation",
    headline: { pre: "I built ", em: "the road between", post: " method and kit." },
    beats: [
      { label: "The call", text: "I treated Helix and bpCore as two products pointing at each other.", detail: "Treat them as two products that point at each other. Helix teaches the method and links to bpCore, which supplies the parts. I design with the system, not around it." },
      { label: "Who I brought along", text: "Every bp team building on the system: designers, developers and contributors.", detail: "Every team that builds on bp's design system. Helix serves bp's designers, and bpCore has separate entries for designers and developers plus a contribution route, so teams can add to the system." },
      { label: "What changed", text: "About 10% less platform customisation across web and mobile.", detail: "About 10% less platform customisation, by designing with the system rather than around it." },
    ],
    stats: [{ value: "~10%", label: "less platform customisation", source: "bpCore, web and mobile" }],
    href: f(3).href,
    image: f(3).images[0],
  },
  {
    id: 4,
    no: "05",
    name: "ChapterNew",
    pill: "0 to 1 product",
    railType: "0 to 1 product",
    scale: "Live marketplace for India · founder and sole designer-builder",
    lead: "Anyone can ship fast with AI.",
    tail: "I wrote the rules it works under.",
    call: "Take out the broker. Brokers take 1 to 2 percent, and phone numbers leak the moment a listing goes up. So contact is shared only with consent, and nothing moves until someone says yes. I paired with Claude on 175 of 189 changes, under rules I wrote.",
    who: "Founder and sole designer-builder: idea, product, design and engineering. The lead skill on show is how I direct AI collaborators and set the standards they work to.",
    changed: "Live at chapternew.com with map and plain-words search, six-step posting, consent-based contact sharing and an admin portal.",
    callS: "Take out the broker. Brokers take 1 to 2 percent, and phone numbers leak the moment a listing goes up.",
    whoS: "Founder and sole designer-builder: idea, product, design and engineering.",
    changedS: "Live at chapternew.com with map and plain-words search, six-step posting, consent-based contact sharing and an admin portal.",
    stamp: "Live at chapternew.com",
    headline: { pre: "AI ships fast. ", em: "I wrote the rules", post: "." },
    beats: [
      { label: "The call", text: "I took out the broker: contact is shared only with consent.", detail: "Take out the broker. Brokers take 1 to 2 percent, and phone numbers leak the moment a listing goes up. So contact is shared only with consent, and nothing moves until someone says yes. I paired with Claude on 175 of 189 changes, under rules I wrote." },
      { label: "Who I brought along", text: "As founder, I directed Claude on 175 of 189 changes, under my rules.", detail: "Founder and sole designer-builder: idea, product, design and engineering. The lead skill on show is how I direct AI collaborators and set the standards they work to." },
      { label: "What changed", text: "Live at chapternew.com: map search, six-step posting, consent contact, admin portal.", detail: "Live at chapternew.com with map and plain-words search, six-step posting, consent-based contact sharing and an admin portal." },
    ],
    stats: [
      { value: "175/189", label: "changes paired with Claude", source: "under rules I wrote" },
      { value: "Live", label: "chapternew.com", source: "map and plain-words search" },
    ],
    href: f(4).href,
    image: f(4).images[0],
  },
];
