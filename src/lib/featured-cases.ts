// The five featured case studies, in the same order as the homepage Work section.
// Every featured case page reads its previous / next links from here, so the chain stays consistent (it loops).
export interface CaseLink {
  title: string;
  href: string;
}

export const FEATURED_CASES: CaseLink[] = [
  { title: "OneFleet: one platform, not four products", href: "/work/onefleet" },
  { title: "Restriction profiles: one rule, many cards", href: "/work/restriction-profiles" },
  { title: "OneFleet mobile app for fleet managers", href: "/work/fleet-manager" },
  { title: "Helix and bpCore: bp's design system", href: "/work/bpcore" },
  { title: "ChapterNew: a home marketplace without the broker", href: "/work/chapternew" },
];

export function featuredNav(href: string): { prev: CaseLink; next: CaseLink } {
  const n = FEATURED_CASES.length;
  const i = Math.max(0, FEATURED_CASES.findIndex((c) => c.href === href));
  return { prev: FEATURED_CASES[(i - 1 + n) % n], next: FEATURED_CASES[(i + 1) % n] };
}
