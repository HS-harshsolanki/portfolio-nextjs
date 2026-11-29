/**
 * Local verbatim data for 06 Methods. Tags are read off helix-design-methods-grid.png
 * (the screenshot wins over the spec where they differ).
 */
export const DISCIPLINES = ["User research", "Content design", "Service design", "Product design", "Design operations"] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export type MethodStage = "Empathize" | "Define" | "Ideate";

export interface Method {
  id: string;
  title: string;
  text: string;
  stage: MethodStage;
  disciplines: readonly Discipline[];
}

/** In stage order, which is the order of the "Group by stage" view. */
export const METHODS: readonly Method[] = [
  {
    id: "reframe",
    title: "Reframe the brief",
    text: "Put sustainability thinking at the core of your product with a kick-off scoping exercise to balance people, planet and business needs.",
    stage: "Empathize",
    disciplines: ["User research"],
  },
  {
    id: "alliances",
    title: "Identify alliances and oppositions",
    text: "Capture key considerations and learnings about stakeholders so you can assess their impact on your product.",
    stage: "Empathize",
    disciplines: ["User research", "Design operations"],
  },
  {
    id: "influence",
    title: "Influence for behaviour change",
    text: "Use our educational materials to identify and design interventions that nudge users towards more sustainable behaviours.",
    stage: "Define",
    disciplines: ["Content design", "Service design", "Product design"],
  },
  {
    id: "decisions",
    title: "Sustainable design decisions",
    text: "Sense check, assess and iterate design decisions, to push bp to unlock every opportunity to integrate sustainability into its products and services.",
    stage: "Ideate",
    disciplines: ["User research", "Content design", "Service design", "Product design"],
  },
];

export const FILTERS = ["all", "Empathize", "Define", "Ideate"] as const;
export type Filter = (typeof FILTERS)[number];

/** Nine quick links, in screenshot order (helix-quick-links.png), with each card's button label. */
export const QUICK_LINKS: readonly { name: string; button: string }[] = [
  { name: "bpCore design system", button: "Explore bpCore" },
  { name: "The DROP", button: "Visit DROP" },
  { name: "Design sync file guide", button: "Sync with DROP" },
  { name: "Brand Central", button: "Go to Brand Central" },
  { name: "Writing style guide", button: "View writing guide" },
  { name: "Digital accessibility", button: "Learn about accessibility" },
  { name: "Sustainable design thinking", button: "Learn about sustainable design" },
  { name: "Sustainable design stacks", button: "View sustainable design stacks" },
  { name: "Sustainable design training", button: "Start sustainable design training" },
];

/** First discipline in column order, used as the key for "Group by discipline". */
export function leadDiscipline(m: Method): Discipline {
  return DISCIPLINES.find((d) => m.disciplines.includes(d)) as Discipline;
}

export type GroupMode = "stage" | "discipline";

/** Method ids in display order for each grouping. Stable sort, so ties keep stage order. */
export const ORDER: Record<GroupMode, string[]> = {
  stage: METHODS.map((m) => m.id),
  discipline: [...METHODS]
    .map((m, i) => ({ m, i }))
    .sort((a, b) => DISCIPLINES.indexOf(leadDiscipline(a.m)) - DISCIPLINES.indexOf(leadDiscipline(b.m)) || a.i - b.i)
    .map(({ m }) => m.id),
};
