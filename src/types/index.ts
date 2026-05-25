export interface Stat {
  value: string;
  label: string;
}

export interface ApproachCard {
  heading: string;
  body: string;
}

export interface Project {
  id: string;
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
