/* Section 06 copy. Plain language only; counts verified against the public repo history. */
export interface Rule { id: string; title: string; body: string }

export const TALLY = { total: 189, withClaude: 175, tests: 332 };

export const RULES: Rule[] = [
  { id: "ship", title: "It never ships on its own", body: "Nothing goes to production without my say-so. Every task runs on its own branch, in its own copy of the project." },
  { id: "merge", title: "It never merges its own work", body: "The agent opens a pull request and stops. Reading the change and pressing merge stay with me." },
  { id: "gate", title: "A quality gate before every commit", body: "Lint, types, unit tests, a production build and browser tests all pass first, locally and again in CI." },
  { id: "names", title: "One home for shared names", body: "Allowed values live in a single file, so generated code reuses them instead of inventing new ones." },
];

export const NOTES = [
  "Three audit passes along the way, then a design audit of the posting flow, each followed by fixes. Most of the work was finding what was wrong and tightening it.",
  "The rhythm was two intense months, then light upkeep. The pairing held throughout: the rules did the steering.",
];

/** Try-it demo copy. Gate checks are the ones named in the quality-gate rule. */
export const GATE_CHECKS = ["Lint", "Types", "Unit tests", "Production build", "Browser tests"];

export interface Attempt { id: string; run: string; blocked: boolean; result: string }
export const ATTEMPTS: Attempt[] = [
  { id: "ship", run: "Try to ship", blocked: true, result: "Blocked: a person ships. Nothing goes to production without my say-so." },
  { id: "merge", run: "Try to merge", blocked: true, result: "Blocked: Claude never merges its own work. It opens a pull request and stops." },
  { id: "gate", run: "Run the gate", blocked: false, result: "All five passed, so the commit is allowed. Locally, then again in CI." },
  { id: "names", run: "Add a value", blocked: false, result: "Reused: the allowed value already lives in one shared place." },
];
