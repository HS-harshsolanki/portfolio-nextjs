import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";

export const metadata: Metadata = {
  title: "About — Harsh Solanki",
  description:
    "Thirteen years, five employers, and a steady appetite for hard problems: the longer version of Harsh Solanki's route, with résumé download.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-24">
        <div className="section-px">
          <div className="content-max pb-4 pt-10">
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
            >
              <span aria-hidden="true">←</span> Back to the route
            </Link>
            <h1 className="mt-6 max-w-[18ch] text-5xl font-extralight leading-[1.05] text-ink-primary md:text-6xl">
              The longer version of the route
            </h1>
            <p className="mt-5 max-w-[56ch] text-base font-light leading-relaxed text-ink-secondary">
              Thirteen years, five employers, and a steady appetite for hard problems. This is the detail the
              two-line intro left out.
            </p>
            <a
              href="/HarshSolanki_Resume.pdf"
              download
              className="mt-8 inline-block rounded-md border border-ink-primary px-5 py-3 text-sm text-ink-primary transition-colors duration-150 hover:bg-ink-primary hover:text-surface-primary"
            >
              Download résumé (PDF)
            </a>
          </div>
        </div>
        <About />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
