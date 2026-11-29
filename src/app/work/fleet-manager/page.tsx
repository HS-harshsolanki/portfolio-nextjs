import type { Metadata } from "next";
import { featuredNav } from "@/lib/featured-cases";
import FleetPage from "@/components/case-study/fleet-manager/FleetPage";
import { DESCRIPTION, OG_IMAGE, TITLE } from "@/components/case-study/fleet-manager/data";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, images: [{ url: OG_IMAGE, width: 1600, height: 900 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function Page() {
  // Prev / next follow the homepage Work order (src/lib/featured-cases.ts).
  const { prev, next } = featuredNav("/work/fleet-manager");
  return <FleetPage prev={prev} next={next} />;
}
