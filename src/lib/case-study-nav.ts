import { projects } from "@/data/projects";
import type { Project } from "@/types";

export function getCaseStudyNav(currentPageUrl: string): {
  prev: Project | null;
  next: Project | null;
} {
  const idx = projects.findIndex((p) => p.pageUrl === currentPageUrl);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}
