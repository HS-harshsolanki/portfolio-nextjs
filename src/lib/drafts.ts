// Older case studies (FIS, NICE CXone, Search and the other template studies) are kept in the code to be improved
// and re-featured later, but are hidden from the production site.
// To view them locally: SHOW_DRAFT_CASES=1 npm run dev   (or set it for a build).
// To re-feature one: add it to FEATURED_CASES in src/lib/featured-cases.ts and remove its draft gate.
export const SHOW_DRAFT_CASES = process.env.SHOW_DRAFT_CASES === "1";
