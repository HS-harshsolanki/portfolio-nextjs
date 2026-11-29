"use client";

import Link from "next/link";
import { motion, useTransform } from "framer-motion";
import { backdropInk } from "./ScrollBackdrop";
import ThemeSection from "./ThemeSection";
import Thread from "./about/Thread";
import Postcard from "./Postcard";

// Text colour follows the fixed backdrop (ink to cream) so the heading is never dark-on-dark mid-fade.
// Same five cases, same order as the homepage Work section (src/lib/featured-cases.ts).
const FOOTER_CASES = [
  { href: "/work/onefleet", label: "OneFleet" },
  { href: "/work/restriction-profiles", label: "Restriction profiles" },
  { href: "/work/fleet-manager", label: "OneFleet mobile app" },
  { href: "/work/bpcore", label: "Helix and bpCore" },
  { href: "/work/chapternew", label: "ChapterNew" },
];

export default function Closing() {
  const ink = useTransform(backdropInk, [0, 1], ["#252222", "#F7F7EF"]);
  const inkSoft = useTransform(backdropInk, [0, 1], ["rgba(37,34,34,0.6)", "rgba(247,247,239,0.6)"]);
  return (
    <>
      <ThemeSection theme="light" id="contact" label="Contact" className="px-6 pt-[clamp(100px,14vw,200px)] text-center">
        <motion.p style={{ color: inkSoft }} className="landing-label mb-4">Contact</motion.p>
        <motion.h2 style={{ color: ink }} className="mx-auto mb-10 max-w-[760px] text-[clamp(30px,4.6vw,64px)] [text-wrap:balance]">
          Have something complex to design? Let&rsquo;s talk.
        </motion.h2>
        {/* Email, phone, LinkedIn and the résumé, all visible: no need to open the PDF to reach me. */}
        <Postcard />
        <div className="mt-[clamp(60px,9vw,120px)] flex justify-center">
          <div className="-mb-[2px]">
            <Thread />
          </div>
        </div>
      </ThemeSection>
      <footer className="relative z-10 bg-night px-6 py-16 text-cream">
        <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <p className="font-serif text-3xl">Harsh Solanki</p>
          <nav aria-label="This site">
            <p className="landing-label mb-4 text-cream/50">This site</p>
            <ul className="text-[15px]">
              <li><Link href="/about" className="inline-flex min-h-11 items-center hover:text-vermilion">About me</Link></li>
              <li><Link href="/#work" className="inline-flex min-h-11 items-center hover:text-vermilion">Work</Link></li>
              <li><Link href="/#lead" className="inline-flex min-h-11 items-center hover:text-vermilion">How I lead</Link></li>
              <li><Link href="/#do" className="inline-flex min-h-11 items-center hover:text-vermilion">What I do</Link></li>
            </ul>
          </nav>
          <nav aria-label="Case studies">
            <p className="landing-label mb-4 text-cream/50">Case studies</p>
            <ul className="text-[15px]">
              {FOOTER_CASES.map((c) => (
                <li key={c.href}><Link href={c.href} className="inline-flex min-h-11 items-center hover:text-vermilion">{c.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <p className="landing-label mb-4 text-cream/50">Elsewhere</p>
            <ul className="text-[15px]">
              <li><a href="https://www.linkedin.com/in/harshsolanki-hs/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-vermilion">LinkedIn</a></li>
              <li><a href="/HarshSolanki_Resume.pdf" download className="inline-flex min-h-11 items-center hover:text-vermilion">Résumé</a></li>
              <li><a href="mailto:harsh.solanki17@gmail.com" className="inline-flex min-h-11 items-center hover:text-vermilion">Email</a></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-12 max-w-[1180px] font-sans text-xs text-cream/45">
          © {new Date().getFullYear()} Harsh Solanki
        </p>
      </footer>
    </>
  );
}
