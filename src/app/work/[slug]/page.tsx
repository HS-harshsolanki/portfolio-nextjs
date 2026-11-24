import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/case-study/CaseStudyView";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

// The four original case studies keep their own static routes (/work/onefleet…);
// these are the template-driven ones.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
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
  const study = getCaseStudy(params.slug);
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
