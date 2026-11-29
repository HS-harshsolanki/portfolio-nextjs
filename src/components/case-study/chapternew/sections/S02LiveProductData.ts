/* Capability map: eight things the product does, each with a jump to its demo.
   `to` lists element ids to try in order; the first one on the page wins. */
export interface Capability {
  id: string;
  title: string;
  benefit: string;
  cta: string;
  to: readonly string[];
}

export const CAPABILITIES: readonly Capability[] = [
  { id: "map", title: "Browse on a map", benefit: "See every home where it actually is, then flip to a list.", cta: "Try it", to: ["demo-map", "browse"] },
  { id: "search", title: "Search in plain words", benefit: "Type what you want the way you would say it out loud.", cta: "Try it", to: ["demo-search", "browse"] },
  { id: "writer", title: "Post with an AI writer", benefit: "A first draft of the description in four tones, yours to edit.", cta: "Try it", to: ["demo-writer", "sell"] },
  { id: "score", title: "Quality score out of 100", benefit: "Know what to improve before a buyer ever sees the listing.", cta: "Try it", to: ["demo-quality", "sell"] },
  { id: "consent", title: "Contact only with consent", benefit: "Phone and email stay hidden until the owner says yes.", cta: "Try it", to: ["demo-consent", "consent"] },
  { id: "review", title: "Every listing reviewed before it goes live", benefit: "A person checks each one first.", cta: "Try it", to: ["demo-review", "admin", "consent"] },
  { id: "chat", title: "Safe chat", benefit: "Talk inside the app. Phone numbers are filtered out of messages.", cta: "Try it", to: ["demo-chat", "consent"] },
  { id: "verified", title: "Verified owners", benefit: "One phone number per account, confirmed by a one-time code.", cta: "See how", to: ["demo-consent", "consent"] },
];

/* Role strip: what I did, in three lines. */
export interface Role {
  k: string;
  title: string;
  text: string;
}
export const ROLES: readonly Role[] = [
  { k: "Product", title: "The idea and the rules", text: "I set the premise and decided who can see what, and when. Brokers are out, and contact is a handshake." },
  { k: "Design", title: "The look and the words", text: "Layout, type, every screen and the plain wording on each one, down to what a button promises." },
  { k: "Engineering", title: "Built with Claude", text: "End to end with Claude, under rules I wrote: it never pushes to production and never merges its own work." },
];

/* How it fits: four lanes, product-level names. */
export interface Lane {
  name: string;
  tools: string;
  job: string;
  /** Capability ids this lane powers. */
  powers: readonly string[];
  /** One plain line shown when the lane is selected. */
  caption: string;
}
export const LANES: readonly Lane[] = [
  { name: "Web", tools: "Next.js, Vercel", job: "Every screen, on phone and desktop.", powers: ["map", "search", "writer", "score", "consent", "review", "chat", "verified"], caption: "Every one of the eight is a screen first, so the web lane touches all of them." },
  { name: "Data", tools: "Supabase", job: "Accounts, listings, chat and the consent record.", powers: ["consent", "review", "chat", "verified"], caption: "Who may see what is stored here: consent, review status, chat and verified accounts." },
  { name: "AI", tools: "Claude", job: "Drafts descriptions and reads search sentences.", powers: ["search", "writer"], caption: "Claude drafts the description and reads the search sentence. Nothing else." },
  { name: "Maps", tools: "Mapbox, Google Places", job: "Browse on a map and find societies and addresses.", powers: ["map", "search"], caption: "Maps place every home and match a typed place to a real society or address." },
];
