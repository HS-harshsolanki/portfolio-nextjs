"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import ThemeSection from "./ThemeSection";

// A pinned "slot list": the six things I'm brought in for are set huge. As you
// scroll (or click a line) one lights up, its drawing is inked in large on the
// right and keeps moving, and its one-line story appears underneath.
type Idle = { x?: number[]; y?: number[]; rotate?: number[] };

const ITEMS: { title: string; body: string; paths: string[]; idle: Idle[] }[] = [
  {
    title: "Design leadership",
    body: "Teams that argue well, ship together, and sit at the table where the roadmap gets written.",
    paths: ["M12 14a4 4 0 100-8 4 4 0 000 8z", "M4 28c1-6 5-8 8-8s7 2 8 8", "M26 12a3 3 0 100-6 3 3 0 000 6z", "M24 20c3 0 6 2 7 7"],
    idle: [{ y: [0, -2.5, 0] }, {}, { y: [0, -3, 0] }, {}],
  },
  {
    title: "Design systems",
    body: "Tokens, rules and a contribution model, so the system stays tidy long after launch day.",
    paths: ["M4 4h11v11H4z", "M19 4h11v11H19z", "M4 19h11v11H4z", "M22 22l8 4-8 4z"],
    idle: [{ x: [0, 1.6, 0] }, { y: [0, -1.6, 0] }, { y: [0, 1.6, 0] }, { x: [0, 2.4, 0] }],
  },
  {
    title: "Enterprise platforms",
    body: "Cards, payments, invoices, fleets: dull on paper, daily life for half a million customers.",
    paths: ["M17 4l13 7-13 7L4 11z", "M4 17l13 7 13-7", "M4 23l13 7 13-7"],
    idle: [{ y: [0, -2.4, 0] }, {}, { y: [0, 2.4, 0] }],
  },
  {
    title: "Interaction models",
    body: "One grammar for search, filter and select, agreed before the first screen gets drawn.",
    paths: ["M6 12h20", "M21 7l5 5-5 5", "M26 24H6", "M11 19l-5 5 5 5"],
    idle: [{ x: [0, 3, 0] }, { x: [0, 3, 0] }, { x: [0, -3, 0] }, { x: [0, -3, 0] }],
  },
  {
    title: "Research in context",
    body: "I watch people work: the cheat sheets, the copy-pasting, the browser history used as navigation.",
    paths: ["M14 24a10 10 0 100-20 10 10 0 000 20z", "M21 21l9 9"],
    idle: [
      { x: [0, -2, 0, 2, 0], y: [0, 2, 0, -2, 0] },
      { x: [0, -2, 0, 2, 0], y: [0, 2, 0, -2, 0] },
    ],
  },
  {
    title: "Regulated workflows",
    body: "Compliance journeys where “close enough” isn’t a thing.",
    paths: ["M17 3l12 4v9c0 8-5 12-12 15C10 28 5 24 5 16V7z", "M11 17l5 5 8-9"],
    idle: [{}, { y: [0, -1.8, 0] }],
  },
];

const N = ITEMS.length;
const E = 0.0001;

function Line({ i, p, onPick }: { i: number; p: MotionValue<number>; onPick: (i: number) => void }) {
  const a = i / N;
  const b = (i + 1) / N;
  const opacity = useTransform(
    p,
    [Math.max(0, a - 0.03), a + E * 2 > 0 ? Math.max(a + 0.01, E) : 0.01, b - 0.01, b + 0.03],
    [i === 0 ? 1 : 0.2, 1, 1, i === N - 1 ? 1 : 0.2]
  );
  const x = useTransform(p, [Math.max(0, a - 0.03), Math.max(a + 0.01, E), b - 0.01, b + 0.03], [i === 0 ? 28 : 0, 28, 28, i === N - 1 ? 28 : 0]);
  return (
    <li>
      <button
        type="button"
        onClick={() => onPick(i)}
        className="group flex w-full items-baseline gap-4 text-left"
        aria-label={ITEMS[i].title}
      >
        <motion.span style={{ opacity }} className="landing-label w-7 shrink-0 text-vermilion">
          0{i + 1}
        </motion.span>
        <motion.span
          style={{ opacity, x }}
          className="block font-serif text-[clamp(30px,5.2vw,78px)] leading-[1.08] tracking-[-0.02em] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-vermilion"
        >
          {ITEMS[i].title}
        </motion.span>
      </button>
    </li>
  );
}

function BigPath({
  d,
  k,
  i,
  p,
  idle,
}: {
  d: string;
  k: number;
  i: number;
  p: MotionValue<number>;
  idle: Idle;
}) {
  const a = i / N;
  const pathLength = useTransform(p, [a, a + (0.55 / N) * (1 + k * 0.15)], [0, 1]);
  const has = idle.x || idle.y || idle.rotate;
  return (
    <motion.g
      animate={has ? { x: idle.x ?? 0, y: idle.y ?? 0, rotate: idle.rotate ?? 0 } : undefined}
      transition={{ duration: 2.4 + k * 0.35, repeat: Infinity, ease: "easeInOut", delay: 0.3 + k * 0.2 }}
    >
      <motion.path
        d={d}
        stroke="#252222"
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ pathLength }}
      />
    </motion.g>
  );
}

function Stage({ i, p }: { i: number; p: MotionValue<number> }) {
  const a = i / N;
  const b = (i + 1) / N;
  const it = ITEMS[i];
  const opacity = useTransform(
    p,
    [Math.max(0, a - 0.02), Math.max(a + 0.025, E), b - 0.02, b + 0.01],
    [i === 0 ? 1 : 0, 1, 1, i === N - 1 ? 1 : 0]
  );
  const y = useTransform(p, [Math.max(0, a - 0.02), Math.max(a + 0.025, E), b - 0.02, b + 0.01], [i === 0 ? 0 : 30, 0, 0, i === N - 1 ? 0 : -30]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col items-start justify-center gap-6 md:items-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none font-serif text-[clamp(160px,26vw,420px)] leading-none text-transparent opacity-[0.12]"
        style={{ WebkitTextStroke: "2px #252222" }}
      >
        0{i + 1}
      </span>
      <svg viewBox="0 0 34 34" fill="none" aria-hidden="true" className="relative w-[min(56vw,380px)] overflow-visible">
        {it.paths.map((d, k) => (
          <BigPath key={k} d={d} k={k} i={i} p={p} idle={it.idle[k] ?? {}} />
        ))}
        <motion.circle
          cx={30}
          cy={4}
          r={1.2}
          fill="#E4572E"
          animate={{ scale: [1, 2.2, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
      <p className="relative max-w-[30ch] font-sans text-[clamp(16px,1.5vw,20px)] leading-relaxed text-night/80 md:text-center">
        {it.body}
      </p>
    </motion.div>
  );
}

export default function ThingsIDo() {
  const ref = useRef<HTMLDivElement>(null);
  const prefers = useReducedMotion();
  const { progress, reduced } = useSceneProgress(ref, 1);

  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / N) * travel, behavior: prefers ? "auto" : "smooth" });
  };

  if (prefers || reduced) {
    return (
      <ThemeSection theme="light" id="do" label="What I do" className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <p className="landing-label mb-4 text-night/60">What I do</p>
          <h2 className="mb-12 text-[clamp(30px,4.4vw,60px)]">Call me when it&rsquo;s complicated.</h2>
          <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {ITEMS.map((it) => (
              <li key={it.title}>
                <h3 className="mb-2 text-[clamp(24px,2.4vw,32px)]">{it.title}</h3>
                <p className="max-w-[44ch] font-sans text-[15px] leading-relaxed text-night/75">{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="light" id="do" label="What I do">
      <div ref={ref} className="relative h-[520svh] md:h-[600svh]">
        <div className="scene-pin">
          <p className="landing-label absolute left-0 right-0 top-[11svh] text-center text-night/55">
            Call me when it&rsquo;s complicated
          </p>
          <div className="mx-auto grid h-full max-w-[1280px] grid-rows-[auto_1fr] items-center gap-4 px-6 pb-8 pt-[17svh] md:grid-cols-[1.15fr_1fr] md:grid-rows-none md:gap-10 md:px-12 md:pb-0 md:pt-[8svh]">
            <ul className="flex flex-col gap-[clamp(6px,1.4vh,18px)]">
              {ITEMS.map((_, i) => (
                <Line key={i} i={i} p={progress} onPick={pick} />
              ))}
            </ul>
            <div className="relative h-full min-h-[320px] md:min-h-0">
              {ITEMS.map((_, i) => (
                <Stage key={i} i={i} p={progress} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
