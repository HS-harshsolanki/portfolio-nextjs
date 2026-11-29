import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/case-study/CaseStudyView";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { SHOW_DRAFT_CASES } from "@/lib/drafts";

// The four original case studies keep their own static routes (/work/onefleet…);
// these are the template-driven ones.
export const dynamicParams = false;

export function generateStaticParams() {
  // Draft studies: only generated when SHOW_DRAFT_CASES=1 (see src/lib/drafts.ts).
  if (!SHOW_DRAFT_CASES) return [];
  return caseStudies.filter((c) => c.slug !== "fleet-manager" && c.slug !== "restriction-profiles").map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const s = getCaseStudy(params.slug);
  if (!s) return {};
  const title = `${s.title} — Harsh Solanki`;
  return {
    robots: { index: false, follow: false },
    title,
    description: s.summary,
    openGraph: {
      title,
      description: s.summary,
      type: "article",
      images: [{ url: s.image.src, width: s.image.width, height: s.image.height }],
    },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = SHOW_DRAFT_CASES ? getCaseStudy(params.slug) : undefined;
  if (!study) notFound();
  const i = caseStudies.findIndex((c) => c.slug === study.slug);
  return (
    <CaseStudyView
      study={study}
      prev={i > 0 ? caseStudies[i - 1] : null}
      next={i < caseStudies.length - 1 ? caseStudies[i + 1] : null}
    />
  );
}
