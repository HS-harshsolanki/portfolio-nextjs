import type { Metadata } from "next";
import Link from "next/link";
import { FEATURED_CASES } from "@/lib/featured-cases";

export const metadata: Metadata = {
  title: "Page not found | Harsh Solanki",
  robots: { index: false, follow: true },
};

// Same cream, ink and vermilion as the rest of the site; fills the viewport so no strip shows below it.
export default function NotFound() {
  return (
    <div className="landing flex min-h-[100svh] flex-col">
      <header className="px-6 pt-6 md:px-10">
        <Link href="/" className="landing-label inline-flex min-h-11 items-center text-night/70 hover:text-vermilion">
          Harsh Solanki
        </Link>
      </header>
      <main id="main-content" className="flex flex-1 items-center px-6 py-16 md:px-10">
        <div className="mx-auto w-full max-w-[720px]">
          <p className="landing-label mb-5 text-vermilion">404</p>
          <h1 className="text-[clamp(40px,6vw,76px)] tracking-[-0.025em] [text-wrap:balance]">
            This page could not be found.
          </h1>
          <p className="mt-6 max-w-[44ch] text-[19px] leading-relaxed text-night/75">
            The link may be out of date. Head back home, or open one of the case studies.
          </p>
          <Link
            href="/"
            className="mt-9 inline-block rounded-[10px] border-2 border-night bg-cream px-7 py-3.5 text-[19px] shadow-[5px_5px_0_#252222] transition-[transform,box-shadow] duration-150 ease-out active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#252222]"
          >
            Back to home
          </Link>
          <nav aria-label="Case studies" className="mt-14 border-t border-night/15 pt-7">
            <p className="landing-label mb-4 text-night/55">Case studies</p>
            <ul className="grid gap-1">
              {FEATURED_CASES.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="inline-flex min-h-11 items-center text-[18px] underline decoration-night/25 underline-offset-[6px] hover:text-vermilion hover:decoration-vermilion"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
    </div>
  );
}
