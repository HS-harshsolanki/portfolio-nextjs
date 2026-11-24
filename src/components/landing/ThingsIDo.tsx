"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import ThemeSection from "./ThemeSection";

// Each item is scrubbed by scroll (its icon draws as the row passes through the
// viewport, like a playhead), then keeps a slow idle loop so the page feels alive.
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

function DrawPath({
  d,
  i,
  p,
  idle,
  still,
}: {
  d: string;
  i: number;
  p: MotionValue<number>;
  idle: Idle;
  still: boolean;
}) {
  const pathLength = useTransform(p, [i * 0.1, 0.55 + i * 0.1], [0, 1]);
  const hasIdle = !still && (idle.x || idle.y || idle.rotate);
  return (
    <motion.g
      animate={hasIdle ? { x: idle.x ?? 0, y: idle.y ?? 0, rotate: idle.rotate ?? 0 } : undefined}
      transition={{ duration: 2.6 + i * 0.35, repeat: Infinity, ease: "easeInOut", delay: 0.4 + i * 0.2 }}
    >
      <motion.path
        d={d}
        stroke="#252222"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ pathLength: still ? 1 : pathLength }}
      />
    </motion.g>
  );
}

function Thing({ it, still }: { it: (typeof ITEMS)[number]; still: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.5"] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const iconScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const textX = useTransform(scrollYProgress, [0.2, 1], [24, 0]);
  return (
    <motion.li
      ref={ref}
      style={still ? undefined : { opacity, y }}
      className="group flex items-start gap-6"
    >
      <motion.svg
        viewBox="0 0 34 34"
        width={76}
        height={76}
        fill="none"
        aria-hidden="true"
        style={still ? undefined : { scale: iconScale, rotate: iconRotate }}
        className="shrink-0 overflow-visible transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-110"
      >
        {it.paths.map((d, i) => (
          <DrawPath key={i} d={d} i={i} p={scrollYProgress} idle={it.idle[i] ?? {}} still={still} />
        ))}
        <motion.circle
          cx={30}
          cy={4}
          r={2}
          fill="#E4572E"
          animate={still ? undefined : { scale: [1, 1.9, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </motion.svg>
      <motion.div style={still ? undefined : { x: textX }}>
        <h3 className="mb-2 text-[clamp(22px,2.2vw,30px)]">{it.title}</h3>
        <p className="max-w-[44ch] font-sans text-[15px] leading-relaxed text-night/75">{it.body}</p>
      </motion.div>
    </motion.li>
  );
}

export default function ThingsIDo() {
  const still = !!useReducedMotion();
  return (
    <ThemeSection theme="light" id="do" label="What I do" className="px-6 py-[clamp(80px,12vw,160px)]">
      <div className="mx-auto max-w-[1100px]">
        <p className="landing-label mb-4 text-center text-night/60">What I do</p>
        <h2 className="mx-auto mb-16 max-w-[760px] text-center font-serif text-[clamp(28px,4vw,52px)] [text-wrap:balance]">
          Call me when it&rsquo;s complicated.
        </h2>
        <ul className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {ITEMS.map((it) => (
            <Thing key={it.title} it={it} still={still} />
          ))}
        </ul>
      </div>
    </ThemeSection>
  );
}
