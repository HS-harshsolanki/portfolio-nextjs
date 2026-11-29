import { projects } from "@/data/projects";

export interface LeadStep {
  title: string;
  body: string;
  source: string;
}

const onefleet = projects.find((p) => p.id === "onefleet");
const nice = projects.find((p) => p.id === "nice");

// Built from the approach text already written in the case studies, so the
// wording stays in one place. No new claims.
export const leadership: LeadStep[] = [
  ...(onefleet?.approachCards ?? []).map((c) => ({
    title: c.heading,
    body: c.body,
    source: "OneFleet",
  })),
  ...(nice
    ? [
        {
          title: "Decide the sequence, then defend it",
          body: nice.overview[2] ?? "",
          source: "NICE CXone",
        },
      ]
    : []),
];
