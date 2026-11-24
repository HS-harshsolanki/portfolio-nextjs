"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import ThemeSection from "./ThemeSection";

// "Thread": the site's own mascot. A one-eyed blob that peeks over the footer.
// Its pupil follows the cursor with a spring (decorative, so a spring is right).
function Thread() {
  const reduced = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 100, damping: 10 });
  const sy = useSpring(my, { stiffness: 100, damping: 10 });
  const px = useTransform(sx, (v) => v * 9);
  const py = useTransform(sy, (v) => v * 9);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.45);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      mx.set((dx / d) * k);
      my.set((dy / d) * k);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  return (
    <svg ref={ref} viewBox="0 0 220 150" className="h-auto w-[min(60vw,260px)] overflow-visible" aria-hidden="true">
      <path d="M10 150 C10 60 50 8 110 8 S210 60 210 150 Z" fill="#F7F7EF" stroke="#252222" strokeWidth={4} strokeLinejoin="round" />
      <path d="M210 120 c20 -4 24 -30 8 -38" fill="none" stroke="#E4572E" strokeWidth={5} strokeLinecap="round" className="origin-[210px_120px] animate-[wag_1.1s_ease-in-out_infinite] motion-reduce:animate-none" />
      <circle cx={110} cy={74} r={30} fill="#fff" stroke="#252222" strokeWidth={4} />
      <motion.circle cx={110} cy={74} r={12} fill="#252222" style={{ x: px, y: py }} />
    </svg>
  );
}

export default function Closing() {
  return (
    <>
      <ThemeSection theme="light" id="contact" label="Contact" className="px-6 pt-[clamp(100px,14vw,200px)] text-center">
        <p className="landing-label mb-4 text-night/60">Contact</p>
        <h2 className="mx-auto mb-10 max-w-[760px] text-[clamp(30px,4.6vw,64px)] [text-wrap:balance]">
          Got something complicated? Let&rsquo;s make it hold.
        </h2>
        <a
          href="mailto:harsh.solanki17@gmail.com"
          className="inline-block rounded-[10px] border-2 border-night bg-cream px-10 py-5 font-serif text-[clamp(20px,2.4vw,30px)] shadow-[6px_6px_0_#252222] transition-[transform,box-shadow] duration-150 ease-out active:translate-x-[3px] active:translate-y-[3px] active:shadow-[3px_3px_0_#252222] [@media(hover:hover)]:hover:-translate-x-[2px] [@media(hover:hover)]:hover:-translate-y-[2px] [@media(hover:hover)]:hover:shadow-[8px_8px_0_#252222]"
        >
          Let&rsquo;s work together
        </a>
        <p className="mt-6 font-sans text-sm text-night/60">Based in Pune. Open to Design Director, Principal and Lead roles in London and the EU.</p>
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
            <ul className="space-y-2 text-[15px]">
              <li><a href="#work" className="hover:text-vermilion">Work</a></li>
              <li><a href="#lead" className="hover:text-vermilion">How I lead</a></li>
              <li><a href="#do" className="hover:text-vermilion">What I do</a></li>
            </ul>
          </nav>
          <nav aria-label="Case studies">
            <p className="landing-label mb-4 text-cream/50">Case studies</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="/work/search" className="hover:text-vermilion">Search</a></li>
              <li><a href="/work/restriction-profiles" className="hover:text-vermilion">Restriction profiles</a></li>
              <li><a href="/work/fleet-manager" className="hover:text-vermilion">Fleet manager app</a></li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <p className="landing-label mb-4 text-cream/50">Elsewhere</p>
            <ul className="space-y-2 text-[15px]">
              <li><a href="https://www.linkedin.com/in/harshsolanki-hs/" target="_blank" rel="noopener noreferrer" className="hover:text-vermilion">LinkedIn</a></li>
              <li><a href="/HarshSolanki_Resume.pdf" download className="hover:text-vermilion">Résumé</a></li>
              <li><a href="mailto:harsh.solanki17@gmail.com" className="hover:text-vermilion">Email</a></li>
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
