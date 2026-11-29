import type { Metadata } from "next";
import AboutPage from "@/components/about-page/AboutPage";

const TITLE = "About | Harsh Solanki";
const DESCRIPTION =
  "Lead Product Designer in Pune with 13 years across government, banking, contact centres and fleet. Where I’m from, how I work, life outside design.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, images: [{ url: "/og", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og"] },
};

export default function Page() {
  return <AboutPage />;
}
