import type { Metadata } from "next";
import ChapterNewPage from "@/components/case-study/chapternew/ChapterNewPage";
import { DESCRIPTION, OG_IMAGE, TITLE } from "@/components/case-study/chapternew/data";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, images: [{ url: OG_IMAGE, width: 1440, height: 900 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function Page() {
  // Linked by URL only, so no shared data files are touched. ChapterNew sits after bpCore and wraps to OneFleet.
  return (
    <ChapterNewPage
      prev={{ title: "bpCore design system", href: "/work/bpcore" }}
      next={{ title: "OneFleet: leading UX for bp's fleet platform", href: "/work/onefleet" }}
    />
  );
}
