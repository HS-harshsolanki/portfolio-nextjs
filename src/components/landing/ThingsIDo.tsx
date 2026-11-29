"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { EASE_OUT_EXPO } from "@/lib/motion";
import ThemeSection from "./ThemeSection";

// Short on scroll, long on personality. A tangled line runs through the
// headline and untangles as you pass it (scrubbed both ways). Below it, six
// cards each state a messy situation in the client's voice; hover, focus or tap
// flips the card to show what I do about it.
type Idle = { x?: number[]; y?: number[] };

const CARDS: { title: string; mess: string; fix: string; paths: string[]; idle: Idle[] }[] = [
  {
    title: "Design leadership",
    mess: "“Roadmaps are plentiful. A shared design point of view is rare.”",
    fix: "Teams that debate well, ship together and help shape the roadmap.",
    paths: ["M12 14a4 4 0 100-8 4 4 0 000 8z", "M4 28c1-6 5-8 8-8s7 2 8 8", "M26 12a3 3 0 100-6 3 3 0 000 6z", "M24 20c3 0 6 2 7 7"],
    idle: [{ y: [0, -2.5, 0] }, {}, { y: [0, -3, 0] }, {}],
  },
  {
    title: "Design systems",
    mess: "“Three teams, three versions of the same button.”",
    fix: "Tokens, rules and a contribution model that keep the system coherent long after launch.",
    paths: ["M4 4h11v11H4z", "M19 4h11v11H19z", "M4 19h11v11H4z", "M22 22l8 4-8 4z"],
    idle: [{ x: [0, 1.6, 0] }, { y: [0, -1.6, 0] }, { y: [0, 1.6, 0] }, { x: [0, 2.4, 0] }],
  },
  {
    title: "Enterprise platforms",
    mess: "“Cards, payments, invoices, fleets. All of it, at once.”",
    fix: "Routine on paper, essential to half a million customers every day. I make that experience calm.",
    paths: ["M17 4l13 7-13 7L4 11z", "M4 17l13 7 13-7", "M4 23l13 7 13-7"],
    idle: [{ y: [0, -2.4, 0] }, {}, { y: [0, 2.4, 0] }],
  },
  {
    title: "Interaction models",
    mess: "“Search works differently on every page.”",
    fix: "One grammar for search, filter and select, agreed before the first screen is designed.",
    paths: ["M6 12h20", "M21 7l5 5-5 5", "M26 24H6", "M11 19l-5 5 5 5"],
    idle: [{ x: [0, 3, 0] }, { x: [0, 3, 0] }, { x: [0, -3, 0] }, { x: [0, -3, 0] }],
  },
  {
    title: "Research in context",
    mess: "“The real workflow lives in someone’s notes.”",
    fix: "I observe people at work and map the notes, workarounds and shortcuts they rely on.",
    paths: ["M14 24a10 10 0 100-20 10 10 0 000 20z", "M21 21l9 9"],
    idle: [
      { x: [0, -2, 0, 2, 0], y: [0, 2, 0, -2, 0] },
      { x: [0, -2, 0, 2, 0], y: [0, 2, 0, -2, 0] },
    ],
  },
  {
    title: "Regulated workflows",
    mess: "“Every field has to be right.”",
    fix: "Compliance journeys where accuracy is not optional, designed so the right action is the easy one.",
    paths: ["M17 3l12 4v9c0 8-5 12-12 15C10 28 5 24 5 16V7z", "M11 17l5 5 8-9"],
    idle: [{}, { y: [0, -1.8, 0] }],
  },
];

const TANGLE =
  "M0 60 C 60 -50, 120 170, 180 30 S 300 -40, 360 90 S 480 150, 540 20 S 660 -30, 720 100 S 840 140, 900 30 S 960 70, 1000 60";
const CALM =
  "M0 60 C 60 60, 120 60, 180 60 S 300 60, 360 60 S 480 60, 540 60 S 660 60, 720 60 S 840 60, 900 60 S 960 60, 1000 60";

function Icon({ paths, idle, still }: { paths: string[]; idle: Idle[]; still: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  // idle bounce only runs while the icon is on screen
  const visible = useInView(ref, { amount: 0.1 });
  const run = visible && !still;
  return (
    <svg ref={ref} viewBox="0 0 34 34" fill="none" aria-hidden="true" className="h-[88px] w-[88px] overflow-visible">
      {paths.map((d, i) => (
        <motion.g
          key={i}
          animate={run && (idle[i]?.x || idle[i]?.y) ? { x: idle[i].x ?? 0, y: idle[i].y ?? 0 } : undefined}
          transition={{ duration: 2.6 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: 0.3 + i * 0.2 }}
        >
          <motion.path
            d={d}
            stroke="#252222"
            strokeWidth={1.3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={still ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_OUT_EXPO }}
          />
        </motion.g>
      ))}
      <circle cx={30} cy={4} r={1.8} fill="#E4572E" />
    </svg>
  );
}

function FlipCard({ c, i, still }: { c: (typeof CARDS)[number]; i: number; still: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const ptr = useRef<string>("");
  const canHover = (e: { pointerType: string }) =>
    e.pointerType === "mouse" && typeof window !== "undefined" && window.matchMedia("(hover:hover)").matches;
  return (
    <motion.li
      initial={still ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: (i % 3) * 0.08 }}
      className="[perspective:1200px]"
    >
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${c.title}. ${flipped ? c.fix : c.mess}`}
        onPointerDown={(e) => {
          ptr.current = e.pointerType;
        }}
        onClick={() => {
          // mouse already flips on hover; touch and keyboard toggle
          if (ptr.current === "mouse" && canHover({ pointerType: "mouse" })) {
            ptr.current = "";
            return;
          }
          ptr.current = "";
          setFlipped((f) => !f);
        }}
        onPointerEnter={(e) => canHover(e) && setFlipped(true)}
        onPointerLeave={(e) => canHover(e) && setFlipped(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFlipped(true)}
        onBlur={() => setFlipped(false)}
        className="block h-[300px] w-full text-left md:h-[340px]"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={still ? { duration: 0 } : { duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {/* front: the mess */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col justify-between rounded-[14px] border-2 border-night bg-cream p-7 shadow-[6px_6px_0_#252222]"
          >
            <div className="flex items-start justify-between">
              <Icon paths={c.paths} idle={c.idle} still={still} />
              <span className="landing-label text-night/45">0{i + 1}</span>
            </div>
            <div>
              <p className="font-serif text-[clamp(20px,1.9vw,26px)] italic leading-snug">{c.mess}</p>
              <p className="landing-label mt-4 text-vermilion">{c.title} <span aria-hidden="true">→</span></p>
            </div>
          </div>
          {/* back: what I do */}
          <div
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className="absolute inset-0 flex flex-col justify-between rounded-[14px] border-2 border-night bg-night p-7 text-cream shadow-[6px_6px_0_#E4572E]"
          >
            <p className="landing-label text-vermilion">What I do</p>
            <div>
              <h3 className="mb-3 font-serif text-[clamp(24px,2.3vw,32px)] leading-tight">{c.title}</h3>
              <p className="font-sans text-[15px] leading-relaxed text-cream/85">{c.fix}</p>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
}

export default function ThingsIDo() {
  const headRef = useRef<HTMLDivElement>(null);
  const prefers = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: headRef, offset: ["start 0.85", "end 0.4"] });
  // two static paths cross-faded by scroll (opacity only, no per-frame path strings)
  const tangleOp = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const calmOp = useTransform(scrollYProgress, [0.15, 1], [0, 1]);
  const caption = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);

  return (
    <ThemeSection theme="light" id="do" label="What I do" className="px-6 py-[clamp(80px,11vw,150px)]">
      <div className="mx-auto max-w-[1180px]">
        <div ref={headRef} className="relative mb-[clamp(40px,6vw,80px)] text-center">
          <p className="landing-label mb-5 text-night/55">What I do</p>
          <h2 className="relative z-10 text-[clamp(44px,8.4vw,128px)] leading-[1] tracking-[-0.03em] [text-wrap:balance]">
            Call me when it&rsquo;s{" "}
            <span className="relative inline-block">
              complicated.
              <svg
                viewBox="0 0 1000 120"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[4%] top-[96%] -z-10 h-[1.3em] w-[108%] -translate-y-1/2 text-vermilion"
                fill="none"
              >
                {prefers ? (
                  <path d={CALM} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
                ) : (
                  <>
                    <motion.path d={TANGLE} stroke="currentColor" strokeWidth={5} strokeLinecap="round" style={{ opacity: tangleOp }} />
                    <motion.path d={CALM} stroke="currentColor" strokeWidth={5} strokeLinecap="round" style={{ opacity: calmOp }} />
                  </>
                )}
              </svg>
            </span>
          </h2>
          <motion.p style={{ opacity: prefers ? 1 : caption }} className="mt-8 font-serif text-xl italic text-night/70">
            Six areas where I can help most.
          </motion.p>
        </div>

        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <FlipCard key={c.title} c={c} i={i} still={prefers} />
          ))}
        </ul>
        <p className="landing-label mt-8 text-center text-night/45">Hover or tap a card</p>
      </div>
    </ThemeSection>
  );
}
