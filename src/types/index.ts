export interface Stat {
  value: string;
  label: string;
}

export interface ApproachCard {
  heading: string;
  body: string;
}

export interface WorkImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "cover" crops to the card; "contain" shows the whole image (e.g. phone screens). */
  fit?: "cover" | "contain";
}

export interface Project {
  id: string;
  /** Thumbnail for the work card (featured projects only). */
  image?: WorkImage;
  /** How the headline figure was measured: shown beside the metric. */
  evidence?: string;
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  tags: string[];
  primaryStat: Stat;
  stats: Stat[];
  role: string;
  teamSize: string;
  contribution: string;
  overview: string[];
  challenge: string;
  challengeBody: string;
  approachCards: ApproachCard[];
  outcome: string;
  outcomeBody: string;
  chips: string[];
  tools: string[];
  pageUrl?: string;
}

export interface ExperienceRole {
  id: string;
  company: string;
  title: string;
  location: string;
  period: string;
  highlight: string;
  current: boolean;
}

export interface EducationItem {
  id: string;
  year: string;
  institution: string;
  credential: string;
  location?: string;
}

export interface SkillGroup {
  heading: string;
  items: string[];
}

// ─── Case-study template (Phase 3) ────────────────────────────────────────────
export interface Hotspot {
  /** Position on the image, in percent of its width / height. */
  x: number;
  y: number;
  label: string;
  note: string;
}

export interface CaseStudyFigure {
  image: WorkImage;
  /** Numbered annotation pins (phone screens). */
  hotspots?: Hotspot[];
  caption: string;
  /** "device" frames portrait phone screens; "wide" shows a desktop screen; "diagram" is a plain figure. */
  kind?: "wide" | "device" | "diagram";
}

export interface CaseStudyDecision {
  title: string;
  why: string;
  options: { label: string; chosen?: boolean }[];
  cost: string;
}

export interface CaseStudyTable {
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface CaseStudySection {
  id: string;
  /** Small label shown in the sticky index (e.g. "Problem"). */
  label: string;
  /** Statement headline: says the point, not the topic. */
  headline: string;
  paragraphs?: string[];
  cards?: { heading: string; body: string }[];
  bullets?: string[];
  decisions?: CaseStudyDecision[];
  figures?: CaseStudyFigure[];
  table?: CaseStudyTable;
  /** One honest line on what supports this section. */
  evidence?: string;
  /** A real, self-contained prototype the reader can click through. */
  embed?: {
    src: string;
    title: string;
    height: number;
    note: string;
    poster: WorkImage;
  };
}

export interface CaseStudy {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  company: string;
  tags: string[];
  /** One-sentence card summary. */
  summary: string;
  /** Honest status line, shown on the card and the header. */
  status: string;
  image: WorkImage;
  meta: { label: string; value: string }[];
  tldr: string[];
  sections: CaseStudySection[];
  next?: { slug: string; title: string };
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}
