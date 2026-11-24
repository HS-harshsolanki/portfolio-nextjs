import type { CaseStudy } from "@/types";
import { search } from "./search";
import { restrictionProfiles } from "./restriction-profiles";
import { fleetManager } from "./fleet-manager";

// Order matters: it drives the "Next" link at the end of each study.
export const caseStudies: CaseStudy[] = [search, restrictionProfiles, fleetManager];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
