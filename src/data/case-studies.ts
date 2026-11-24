import type { CaseStudy } from "@/types";

// Card-level fields live here; the detailed content (meta, tldr, sections) is
// added in the case-study template phase. Statuses are deliberately plain:
// none of these three studies has user-test results yet.
export const caseStudies: CaseStudy[] = [
  {
    slug: "search",
    num: "A",
    title: "Making search honest",
    subtitle: "bp · OneFleet · Global search",
    company: "bp",
    tags: ["Search", "Trust & access", "Interaction design"],
    summary:
      "Search returned results people could not interpret. I redesigned how it groups results, infers intent and treats private matches, and prototyped the journey end to end.",
    status: "Prototype · not yet user-tested",
    image: {
      src: "/images/work/sr-journey-grouped.png",
      alt: "The OneFleet All transactions page with the search panel open for “Fuel”, showing results grouped into top-level entities, account groups and accounts.",
      width: 2880,
      height: 1800,
      fit: "cover",
    },
    meta: [],
    tldr: [],
    sections: [],
  },
  {
    slug: "restriction-profiles",
    num: "B",
    title: "Write the rule once, apply it to many cards",
    subtitle: "bp · OneFleet · Card controls",
    company: "bp",
    tags: ["Systems design", "Bulk flows", "Risk-aware UX"],
    summary:
      "Per-card restrictions meant repeating the same work card by card. I designed reusable restriction profiles: create once, preview the effect, assign to one card or hundreds, with exceptions kept visible.",
    status: "Backend merged · portal screens a proof of concept · not yet user-tested",
    image: {
      src: "/images/work/rs-list.png",
      alt: "The restriction profiles list: summary counts, rule chips, hierarchy level, status and number of assigned cards for each profile.",
      width: 2880,
      height: 1800,
      fit: "cover",
    },
    meta: [],
    tldr: [],
    sections: [],
  },
  {
    slug: "fleet-manager",
    num: "C",
    title: "A fleet manager in your pocket",
    subtitle: "bp · Fleet Manager app · Australia & New Zealand",
    company: "bp",
    tags: ["Discovery", "Mobile UX", "Service design"],
    summary:
      "Small fleets ran on slow desktop tools. I ran discovery with seven SME fleet managers and designed a mobile-first app that brings balance, transactions and card controls into one dashboard.",
    status: "High-fidelity screens · 7 SME interviews · build and results not covered",
    image: {
      src: "/images/work/fm-screen-home.png",
      alt: "The Fleet Manager app home screen: current balance against a limit, quick actions to reorder a card, pay and find a site, and recent transactions.",
      width: 375,
      height: 1133,
      fit: "contain",
    },
    meta: [],
    tldr: [],
    sections: [],
  },
];
