"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import ThemeSection from "./ThemeSection";

// Two screens, like the reference:
//  1) a statement alone on the dark band (nothing else on screen)
//  2) a second statement held in the middle while ~24 names drift past around it.
// There are no client logos to show, so the cloud is real: employer logos
// (bp, NICE, FIS, Infosys, Cognizant; drop official SVGs in /public/logos),
// the products I designed set as small wordmarks, and the problem areas.
type Look = "logo" | "caps" | "serif" | "italic" | "slab" | "word";
interface Drifter {
  t: string;
  left: number; // % of width
  top: number; // % of the tall block
  rate: number; // px of extra travel over the scroll (sign = direction)
  o: number; // opacity
  size: number; // 1 = base
  look: Look;
  logo?: string;
  ratio?: number;
}

const DRIFT: Drifter[] = [
  // employers (logos where the file exists, wordmarks otherwise)
  { t: "bp", logo: "bp", ratio: 1, look: "logo", left: 5, top: 9, rate: -260, o: 1, size: 1.3 },
  { t: "NICE", logo: "nice", ratio: 2.6, look: "logo", left: 76, top: 14, rate: -420, o: 0.9, size: 1.2 },
  { t: "FIS", logo: "fis", ratio: 2.39, look: "logo", left: 8, top: 38, rate: -520, o: 0.8, size: 1 },
  { t: "Infosys", logo: "infosys", ratio: 2.67, look: "logo", left: 78, top: 48, rate: -300, o: 0.85, size: 1 },
  { t: "Cognizant", logo: "cognizant", ratio: 4.6, look: "logo", left: 3, top: 74, rate: -380, o: 0.8, size: 1 },
  // products I designed, as little wordmarks
  { t: "OneFleet", look: "caps", left: 33, top: 4, rate: -160, o: 0.5, size: 1.1 },
  { t: "bpCore", look: "slab", left: 60, top: 6, rate: -520, o: 0.55, size: 1 },
  { t: "CXone", look: "italic", left: 22, top: 22, rate: -240, o: 0.4, size: 1.1 },
  { t: "Fleet Manager", look: "caps", left: 80, top: 28, rate: -180, o: 0.55, size: 0.8 },
  { t: "Search", look: "serif", left: 54, top: 90, rate: -280, o: 0.45, size: 1.2 },
  { t: "Restriction profiles", look: "word", left: 26, top: 84, rate: -420, o: 0.5, size: 0.8 },
  { t: "Hierarchy", look: "serif", left: 66, top: 70, rate: -200, o: 0.4, size: 0.9 },
  // problem areas
  { t: "Payments", look: "caps", left: 16, top: 55, rate: -340, o: 0.35, size: 0.8 },
  { t: "Cards", look: "slab", left: 88, top: 80, rate: -480, o: 0.5, size: 0.9 },
  { t: "Invoicing", look: "italic", left: 40, top: 62, rate: -140, o: 0.3, size: 0.9 },
  { t: "Compliance", look: "caps", left: 70, top: 58, rate: -600, o: 0.45, size: 0.8 },
  { t: "Pricing", look: "serif", left: 14, top: 12, rate: -560, o: 0.3, size: 0.8 },
  { t: "Design systems", look: "word", left: 46, top: 18, rate: -320, o: 0.3, size: 0.8 },
  { t: "Governance", look: "italic", left: 6, top: 90, rate: -200, o: 0.4, size: 0.8 },
  { t: "Research", look: "caps", left: 88, top: 98, rate: -360, o: 0.45, size: 0.7 },
];

const BASE = 36; // px at 1440

function Wordmark({ d }: { d: Drifter }) {
  const fs = `clamp(${BASE * d.size * 0.5}px, ${2.5 * d.size}vw, ${BASE * d.size}px)`;
  const common = { fontSize: fs, lineHeight: 1 } as const;
  switch (d.look) {
    case "caps":
      return (
        <span style={{ ...common, fontFamily: "var(--font-lato), sans-serif", fontWeight: 900, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {d.t}
        </span>
      );
    case "slab":
      return (
        <span style={{ ...common, fontFamily: "var(--font-lora), serif", fontWeight: 700, letterSpacing: "-0.02em" }}>
          <span style={{ color: "#E4572E" }}>■ </span>
          {d.t}
        </span>
      );
    case "italic":
      return <span style={{ ...common, fontFamily: "var(--font-lora), serif", fontStyle: "italic" }}>{d.t}</span>;
    case "word":
      return (
        <span style={{ ...common, fontFamily: "var(--font-lato), sans-serif", fontWeight: 700 }}>
          <span style={{ borderBottom: "2px solid #E4572E", paddingBottom: 2 }}>{d.t}</span>
        </span>
      );
    default:
      return <span style={{ ...common, fontFamily: "var(--font-lora), serif" }}>{d.t}</span>;
  }
}

function Item({
  d,
  progress,
  still,
  logos,
}: {
  d: Drifter;
  progress: MotionValue<number>;
  still: boolean;
  logos: Record<string, string>;
}) {
  const y = useTransform(progress, [0, 1], still ? [0, 0] : [-d.rate * 0.5, d.rate * 0.5]);
  const src = d.logo ? logos[d.logo] : undefined;
  const small = d.size < 0.9 || d.look === "word";
  const h = `clamp(${46 * d.size * 0.6}px, ${5 * d.size}vw, ${70 * d.size}px)`;
  return (
    <motion.span
      aria-hidden="true"
      style={{ left: `${d.left}%`, top: `${d.top}%`, opacity: d.o, y }}
      className={`absolute whitespace-nowrap text-cream select-none ${small ? "hidden md:block" : ""}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          style={{ height: h, width: `calc(${h} * ${d.ratio ?? 2})`, filter: "brightness(0) invert(1)" }}
          className="block object-contain object-left"
        />
      ) : d.logo ? (
        <span style={{ fontFamily: "var(--font-lora), serif", fontSize: `clamp(${46 * d.size * 0.6}px, ${6 * d.size}vw, ${86 * d.size}px)`, lineHeight: 1, fontWeight: 600 }}>
          {d.t}
        </span>
      ) : (
        <Wordmark d={d} />
      )}
    </motion.span>
  );
}

export default function IntroBand({ logos }: { logos: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <ThemeSection theme="dark" anchor="intro" label="Introduction">
      {/* 1) alone on the dark band */}
      <div className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-[14svh]">
        <p className="mx-auto max-w-[1040px] text-center font-serif text-[clamp(26px,3.5vw,50px)] font-normal leading-[1.45] text-cream [text-wrap:pretty]">
          Hello, I&rsquo;m Harsh. For 13 years I&rsquo;ve designed enterprise products across banking,
          fintech and SaaS. I like hard problems, plain language, and systems that still make sense
          a year later.
        </p>

        {/* the two lines are the short version: two ways to get the rest */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          <p className="landing-label text-cream/55">That&rsquo;s the short version.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <a
              href="#about"
              className="group landing-label inline-flex items-center gap-2 rounded-full border-2 border-cream px-5 py-3 text-cream transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-cream [@media(hover:hover)]:hover:text-night"
            >
              Ride the route
              <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-y-[3px]">
                ↓
              </span>
            </a>
            <a
              href="/HarshSolanki_Resume.pdf"
              download
              className="group landing-label inline-flex items-center gap-2 rounded-full border-2 border-vermilion bg-vermilion px-5 py-3 text-night transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:shadow-[0_0_0_4px_rgba(228,87,46,0.28)]"
            >
              Download résumé (PDF)
              <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-y-[3px]">
                ↓
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* 2) a second statement held in the middle, names drifting all around it */}
      <div ref={ref} className={`relative overflow-hidden ${reduced ? "min-h-[120svh]" : "h-[230svh] md:h-[210svh]"}`}>
        <div aria-hidden="true" className="absolute inset-0">
          {DRIFT.map((d) => (
            <Item key={d.t} d={d} progress={scrollYProgress} still={reduced} logos={logos} />
          ))}
        </div>
        <div className={`${reduced ? "relative min-h-[100svh]" : "sticky top-0 h-svh"} z-[2] flex items-center justify-center px-6`}>
          <p className="mx-auto max-w-[920px] text-center font-serif text-[clamp(26px,3.5vw,50px)] font-normal leading-[1.45] text-cream [text-wrap:pretty]">
            From a desk in Pune I&rsquo;ve led design for banks, contact centres and fleets,
            with customers and teams across Europe and APAC.
          </p>
        </div>
      </div>

      {/* 3) the skills statement gets a screen of its own, on cream, before the train */}
    </ThemeSection>
  );
}
