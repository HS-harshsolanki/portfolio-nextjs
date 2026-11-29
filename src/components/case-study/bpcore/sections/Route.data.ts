import { SHOTS, type Shot } from "../data";

/** Local data for section 03 Route. Every label comes from the Helix and Storybook screenshots. */

export type NodeId =
  | "h-about" | "h-thinking" | "h-showcase" | "h-resources" | "h-learn" | "h-brand" | "h-system" | "h-blog" | "h-need"
  | "s-home" | "s-foundations" | "s-components" | "s-blocks" | "s-dataviz" | "s-contribute" | "s-contact";

export const HELIX_NODES: { id: NodeId; label: string }[] = [
  { id: "h-about", label: "About" },
  { id: "h-thinking", label: "Design thinking" },
  { id: "h-showcase", label: "Showcase" },
  { id: "h-resources", label: "Resources" },
  { id: "h-learn", label: "Learn" },
  { id: "h-brand", label: "Brand" },
  { id: "h-system", label: "Design system" },
  { id: "h-blog", label: "Blog" },
  { id: "h-need", label: "Need a component?" },
];

export const STORYBOOK_NODES: { id: NodeId; label: string; sub?: boolean }[] = [
  { id: "s-home", label: "Home" },
  { id: "s-contribute", label: "Contribute", sub: true },
  { id: "s-contact", label: "Contact us", sub: true },
  { id: "s-foundations", label: "Foundations" },
  { id: "s-components", label: "Components" },
  { id: "s-blocks", label: "Blocks" },
  { id: "s-dataviz", label: "Data Viz" },
];

export type NeedId = "process" | "method" | "tools" | "components" | "missing" | "start";

export interface Need {
  id: NeedId;
  label: string;
  /** Nodes that fill. */
  targets: NodeId[];
  /** Strings, drawn in order. "need" is the selected chip. */
  strings: ["need" | NodeId, NodeId][];
  source: string;
  line: string;
  words: string;
}

export const NEEDS: Need[] = [
  {
    id: "process",
    label: "A shared process",
    targets: ["h-thinking"],
    strings: [["need", "h-thinking"]],
    source: "Helix, Design thinking",
    line: "Seven stages from Initiate to Test, drawn with return loops",
    words: "Open Design thinking in the Helix navigation.",
  },
  {
    id: "method",
    label: "A method for this stage",
    targets: ["h-resources"],
    strings: [["need", "h-resources"]],
    source: "Helix, Resources",
    line: "Methods tagged by framework stage and by discipline",
    words: "Open Resources in the Helix navigation, then read the tags on each method.",
  },
  {
    id: "tools",
    label: "Tools and files",
    targets: ["h-resources"],
    strings: [["need", "h-resources"]],
    source: "Helix, Quick links",
    line: "Nine links, starting with bpCore, then The DROP, Design sync file guide, Brand Central and the writing style guide",
    words: "Open Resources on Helix and use the Quick links. They sit on the Resources screen.",
  },
  {
    id: "components",
    label: "Components and patterns",
    targets: ["s-foundations", "s-components", "s-blocks", "s-dataviz"],
    strings: [["need", "s-components"]],
    source: "bpCore Storybook",
    line: "Foundations, Components, Blocks and Data Viz",
    words: "Go to bpCore Storybook. The sidebar groups Foundations, Components, Blocks and Data Viz.",
  },
  {
    id: "missing",
    label: "A route when something is missing",
    targets: ["h-need", "s-contribute", "s-contact"],
    strings: [["need", "h-need"], ["h-need", "s-contribute"]],
    source: "Helix and Storybook",
    line: "'Need a component?' on Helix. 'Contribute' and 'Contact us' in Storybook Home",
    words: "Start at Need a component? on Helix. Storybook Home then offers Contribute and Contact us.",
  },
  {
    id: "start",
    label: "Help getting started",
    targets: ["h-learn"],
    strings: [["need", "h-learn"]],
    source: "Helix, Learn",
    line: "A 'New to bp?' entry, a glossary, an acronym list and popular bp sites",
    words: "Open Learn in the Helix navigation.",
  },
];

export interface Step {
  title: string;
  note: string;
}
export const JOURNEYS: { id: string; heading: string; steps: Step[] }[] = [
  {
    id: "helix",
    heading: "From Helix",
    steps: [
      { title: "Helix nav", note: "Design system" },
      { title: "Resources", note: "Quick links on the page" },
      { title: "Quick link 1", note: "bpCore design system, with Explore bpCore" },
      { title: "Helix bpCore page", note: "Request access, then Access pattern libraries" },
      { title: "Storybook", note: "bpCore Storybook, Home" },
    ],
  },
  {
    id: "missing",
    heading: "When something is missing",
    steps: [
      { title: "Helix", note: "Need a component?, with Contact us" },
      { title: "Storybook Home", note: "Contribute" },
      { title: "Storybook Home", note: "Contact us" },
    ],
  },
];

export interface Hop {
  title: string;
  shot: Shot;
  caption: string;
  /** object position hint is not needed: frame uses contain */
}
export const HOPS: Hop[] = [
  { title: "Helix navigation, Design system", shot: SHOTS.framework, caption: "A Helix page. The navigation bar at the top is cropped out of this screenshot." },
  { title: "Resources, quick link 1", shot: SHOTS.quickLinks, caption: "Helix Quick links. The first card is bpCore design system, with Explore bpCore." },
  { title: "Helix bpCore page", shot: SHOTS.whyBpcore, caption: "Explore bpCore design system on Helix, with Request access." },
  { title: "Pattern libraries", shot: SHOTS.offer, caption: "What you'll get from bpCore. Pattern library has Access pattern libraries. Documentation shows Coming soon." },
  { title: "Storybook Home", shot: SHOTS.welcome, caption: "bpCore Storybook Welcome page. The sidebar starts with Home, then Foundations and Components." },
];
