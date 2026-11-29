"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import Link from "next/link";
import ThemeSection from "./ThemeSection";

// Two screens:
//  1) a statement alone on the dark band (nothing else on screen)
//  2) a second statement pinned in the middle of the viewport, framed by the five
//     employers (bp, NICE, FIS, Infosys, Cognizant) in a calm top row and bottom row.
// How the clear zone is guaranteed: the logo layer is pinned (sticky) together with the
// statement, so everything is placed in VIEWPORT coordinates. Logos only ever sit in the top
// ~8-17% and bottom ~8-17% bands, the statement lives in the centre, and the parallax travel is
// a few px (<= 22), so no logo can reach the statement at any scroll position or width
// (390-1920). Every logo is one colour (cream) at one opacity; a logo image is used when
// /public/logos/<key>.svg exists, otherwise a single shared serif wordmark. Parallax is slow and
// all in one direction. The layer fades in as the block pins and is fully transparent before the
// block's last ~15%, so nothing is visible when the next section begins. Reduced motion: static.
interface Employer {
  key: string;
  name: string;
  ratio: number; // logo width / height
  h: number; // optical height in px at 1440 wide (tuned so the five read as equal weight)
  left: number; // % of width (centre of the logo)
  band: "top" | "bottom";
  drift: number; // px of travel each way over the scroll (slow, same direction for all)
  ml: number; // % of width on phones (3 on top, 2 below)
  hm: number; // optical height in px on phones (larger than the fluid desktop size)
}

const EMPLOYERS: Employer[] = [
  { key: "bp", name: "bp", ratio: 1, h: 46, left: 12, ml: 18, hm: 44, band: "top", drift: 10 },
  { key: "infosys", name: "Infosys", ratio: 2.67, h: 30, left: 50, ml: 50, hm: 32, band: "top", drift: 16 },
  { key: "nice", name: "NICE", ratio: 2.6, h: 30, left: 88, ml: 82, hm: 32, band: "top", drift: 12 },
  { key: "fis", name: "FIS", ratio: 2.39, h: 32, left: 20, ml: 29, hm: 34, band: "bottom", drift: 14 },
  { key: "cognizant", name: "Cognizant", ratio: 4.6, h: 22, left: 76, ml: 69, hm: 23, band: "bottom", drift: 18 },
];

// Local easing so this file compiles independently of src/lib/motion.ts.
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const OPACITY = 0.95;
const px = (h: number, k: number) => `clamp(${(h * 0.8 * k).toFixed(1)}px, ${((h * k) / 14.4).toFixed(3)}vw, ${(h * k).toFixed(1)}px)`;

function Item({
  d,
  progress,
  still,
  logos,
}: {
  d: Employer;
  progress: MotionValue<number>;
  still: boolean;
  logos: Record<string, string>;
}) {
  const y = useTransform(progress, [0.34, 1], still ? [0, 0] : [-d.drift, d.drift]);
  const src = logos[d.key];
  const vars = {
    "--l": `${d.left}%`,
    "--ml": `${d.ml}%`,
    "--hm": `${d.hm}px`,
    "--hd": px(d.h, 1),
    "--fd": px(d.h, 0.8),
    "--fm": `${Math.round(d.hm * 0.8)}px`,
    "--r": d.ratio,
  } as React.CSSProperties;
  return (
    <div
      className="absolute -translate-x-1/2 left-[var(--ml)] md:left-[var(--l)]"
      style={{ ...vars, ...(d.band === "top" ? { top: "9%" } : { bottom: "9%" }) }}
    >
      <motion.span style={{ y, opacity: OPACITY }} className="block whitespace-nowrap text-cream select-none">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            style={{ filter: "brightness(0) invert(1)" }}
            className="block h-[var(--hm)] w-[calc(var(--hm)*var(--r))] object-contain md:h-[var(--hd)] md:w-[calc(var(--hd)*var(--r))]"
          />
        ) : (
          <span
            style={{ fontFamily: "var(--font-lora), serif", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1 }}
            className="block [font-size:var(--fm)] md:[font-size:var(--fd)]"
          >
            {d.name}
          </span>
        )}
      </motion.span>
    </div>
  );
}

export default function IntroBand({ logos }: { logos: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const layerOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.88, 1], reduced ? [1, 1, 1, 1] : [0, 1, 1, 0]);

  return (
    <ThemeSection theme="dark" anchor="intro" label="Introduction">
      {/* 1) alone on the dark band */}
      <div className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-[14svh]">
        <p className="mx-auto max-w-[1040px] text-center font-serif text-[clamp(26px,3.5vw,50px)] font-normal leading-[1.45] text-cream [text-wrap:pretty]">
          For 13 years I&rsquo;ve designed enterprise products across banking, fintech and SaaS, focused on hard problems, plain language and systems that still make sense a year later.
        </p>

        {/* the two lines are the short version: two ways to get the rest */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          <p className="landing-label text-cream/55">That&rsquo;s the short version.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <Link
              href="/about"
              className="group landing-label inline-flex items-center gap-2 rounded-full border-2 border-cream px-5 py-3 text-cream transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-cream [@media(hover:hover)]:hover:text-night"
            >
              More about me
              <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-[3px]">
                →
              </span>
            </Link>
            <a
              href="/HarshSolanki_Resume.pdf"
              download
              className="group landing-label relative inline-flex items-center gap-2 rounded-full border-2 border-vermilion bg-vermilion px-5 py-3 text-night transition-transform duration-150 ease-out active:scale-[0.97] before:pointer-events-none before:absolute before:-inset-1.5 before:rounded-full before:border-4 before:border-vermilion/30 before:opacity-0 before:transition-opacity before:duration-150 before:ease-out [@media(hover:hover)]:hover:before:opacity-100"
            >
              Download résumé (PDF)
              <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-y-[3px]">
                ↓
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* 2) a second statement pinned in the middle, the employers framing it top and bottom */}
      <div ref={ref} className={`relative overflow-clip ${reduced ? "min-h-[120svh]" : "h-[112svh] md:h-[118svh]"}`}>
        <div className={`${reduced ? "relative min-h-[100svh]" : "sticky top-0 h-svh"} flex items-center justify-center px-6`}>
          <motion.div aria-hidden="true" style={{ opacity: layerOpacity }} className="pointer-events-none absolute inset-0">
            {EMPLOYERS.map((d) => (
              <Item key={d.key} d={d} progress={scrollYProgress} still={reduced} logos={logos} />
            ))}
          </motion.div>
          <p className="relative z-[2] mx-auto max-w-[920px] text-center font-serif text-[clamp(26px,3.5vw,50px)] font-normal leading-[1.45] text-cream [text-wrap:pretty]">
            Based in Pune, I&rsquo;ve led design for banks, contact centres and fleets, working with customers and teams across Europe and APAC.
          </p>
        </div>
      </div>

      {/* 3) the skills statement gets a screen of its own, on cream, before the train */}
    </ThemeSection>
  );
}
