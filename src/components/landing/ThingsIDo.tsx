"use client";

import { motion, useReducedMotion } from "framer-motion";
import ThemeSection from "./ThemeSection";

const ITEMS = [
  {
    title: "Design leadership",
    body: "Leading teams and giving design a seat at the product table, shaping strategy, not just delivering screens.",
    paths: ["M12 14a4 4 0 100-8 4 4 0 000 8z", "M4 28c1-6 5-8 8-8s7 2 8 8", "M26 12a3 3 0 100-6 3 3 0 000 6z", "M24 20c3 0 6 2 7 7"],
  },
  {
    title: "Design systems",
    body: "Token-based, governed systems that stay coherent after they ship, not only while they are being built.",
    paths: ["M4 4h11v11H4z", "M19 4h11v11H19z", "M4 19h11v11H4z", "M22 22l8 4-8 4z"],
  },
  {
    title: "Enterprise platforms",
    body: "Payments, cards, invoicing and fleet tools used every day by hundreds of thousands of customers.",
    paths: ["M17 4l13 7-13 7L4 11z", "M4 17l13 7 13-7", "M4 23l13 7 13-7"],
  },
  {
    title: "Interaction models",
    body: "One shared grammar for search, filter, selection and actions, agreed before any team designs a screen.",
    paths: ["M6 12h20", "M21 7l5 5-5 5", "M26 24H6", "M11 19l-5 5 5 5"],
  },
  {
    title: "Research in context",
    body: "Contextual inquiry across markets and in live operations, because the best findings come from watching.",
    paths: ["M14 24a10 10 0 100-20 10 10 0 000 20z", "M21 21l9 9"],
  },
  {
    title: "Regulated workflows",
    body: "Compliance and regulatory journeys where getting it right is not optional.",
    paths: ["M17 3l12 4v9c0 8-5 12-12 15C10 28 5 24 5 16V7z", "M11 17l5 5 8-9"],
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

function Icon({ paths, reduced }: { paths: string[]; reduced: boolean }) {
  return (
    <svg viewBox="0 0 34 34" width={72} height={72} fill="none" aria-hidden="true">
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="#252222"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
        />
      ))}
      <circle cx={30} cy={4} r={2} fill="#E4572E" />
    </svg>
  );
}

export default function ThingsIDo() {
  const reduced = !!useReducedMotion();
  return (
    <ThemeSection theme="light" id="do" label="What I do" className="px-6 py-[clamp(80px,12vw,160px)]">
      <div className="mx-auto max-w-[1100px]">
        <p className="landing-label mb-4 text-center text-night/60">What I do</p>
        <h2 className="mx-auto mb-16 max-w-[760px] text-center font-serif text-[clamp(28px,4vw,52px)] [text-wrap:balance]">
          Six things I&rsquo;m brought in for.
        </h2>
        <ul className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {ITEMS.map((it) => (
            <li key={it.title} className="flex items-start gap-6">
              <Icon paths={it.paths} reduced={reduced} />
              <div>
                <h3 className="mb-2 text-[clamp(22px,2.2vw,30px)]">{it.title}</h3>
                <p className="max-w-[44ch] font-sans text-[15px] leading-relaxed text-night/75">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </ThemeSection>
  );
}
