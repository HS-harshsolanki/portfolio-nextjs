/** Section 07 data: what I learned, the brand strip and what is next. */

export const LEARNINGS: { t: string; why: string; target: string; seeIt: string }[] = [
  { t: "Rules beat prompts", why: "A prompt is a request. Rules I wrote down, and a check before every commit, are what kept the work consistent across 175 paired changes.", target: "ai-build", seeIt: "See the AI build" },
  { t: "Consent is a state machine, not a checkbox", why: "A request is asked, accepted or declined, and chat only opens at one of those. Treating it as a flow made the privacy promise something I could test.", target: "consent", seeIt: "See the handshake" },
  { t: "Honest copy is a design decision", why: "The product copy says only what the product does, so every claim on the page can be checked against the screen it describes.", target: "problem", seeIt: "See the fee calculator" },
];

export const SWATCHES: { name: string; hex: string }[] = [
  { name: "Accent", hex: "#e63500" },
  { name: "Ink", hex: "#222222" },
  { name: "Surface", hex: "#f7f7f7" },
  { name: "Border", hex: "#dddddd" },
];

export const NEXT: { t: string; why: string }[] = [
  { t: "The mobile app", why: "Most people browse homes on a phone. The mobile site works today, and a dedicated app is the next step." },
  { t: "The first owners, in one city", why: "Real listings from real owners are the only honest test of the idea, so I will start in a single city." },
];
