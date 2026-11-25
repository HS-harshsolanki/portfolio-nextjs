"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import {
  cubicBezier,
  easeInOut,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type EasingFunction,
  type MotionValue,
} from "framer-motion";
import ThemeSection from "./ThemeSection";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import type { ExperienceRole } from "@/types";

// THE CV WRITES ITSELF.
// One pinned scene, one value p (0..1). A sheet of paper sits centred and the
// content is inked onto it beat by beat; at the end it slides into an envelope,
// a wax seal drops, and the envelope IS the résumé download.
//
//   0.00-0.08  blank page, header inks in
//   0.08-0.38  the route (five employers, oldest first) + year numeral scrub
//   0.38-0.76  how I work (four rules, each with a counted receipt)
//   0.76-0.88  what I learned with (stickers) + closing line
//   0.88-1.00  handover: sheet into envelope, flap closes, seal drops
//
// Below md and with prefers-reduced-motion nothing is pinned: the same content
// renders as a static stacked sheet in its final state (SheetBody with p = 1).

// ---------------------------------------------------------------------------
// All visible copy lives here. Employer lines and education come from
// src/data/experience.ts and src/data/education.ts.
// ---------------------------------------------------------------------------
interface RuleCopy {
  text: string;
  chip: string | null;
  count: { to: number; prefix: string; suffix: string } | null;
  figure: string;
  receipt: string;
}

const COPY = {
  eyebrow: "About",
  hint: "Scroll. I'll write it as we go.",
  name: "Harsh Solanki.",
  role: "Design Lead, EU Fleet, bp · Pune",
  lede: "The order is the design.",
  postmark: "PUNE",
  routeLabel: "The route",
  rulesLabel: "How I work",
  learnedLabel: "What I learned with",
  now: "now",
  rules: [
    {
      text: "Foundations before screens.",
      chip: null,
      count: { to: 60, prefix: "", suffix: "%" },
      figure: "60%",
      receipt: "less design-to-engineering handoff friction, after bpCore.",
    },
    {
      text: "Watch before you ask.",
      chip: "NICE",
      count: null,
      figure: "NICE",
      receipt:
        "Agents navigated by browser history and kept handwritten cheat sheets. That is where the interaction model came from.",
    },
    {
      text: "Put design where the roadmap is written.",
      chip: null,
      count: { to: 35, prefix: "", suffix: "%" },
      figure: "35%",
      receipt: "shorter internal decision cycles at bp.",
    },
    {
      text: "Report numbers you can defend.",
      chip: null,
      count: { to: 7, prefix: "$", suffix: "M+" },
      figure: "$7M+",
      receipt:
        "attributed revenue. Method agreed with product and commercial before it was reported.",
    },
  ] as RuleCopy[],
  eduOrder: ["nng", "rca", "bits", "uit"],
  eduShort: {
    nng: "NN/g",
    rca: "Royal College of Art",
    bits: "BITS",
    uit: "UIT",
  } as Record<string, string>,
  closing: "Open to Design Director, Principal and Lead roles in London and the EU.",
  seal: "London / EU",
  download: "Download the résumé (PDF)",
  downloadNote: "Everything above has a source. The résumé lists them.",
  readMore: "Read the full story",
  linkedin: "LinkedIn",
  email: "Email",
  railName: ["Hello", "Route", "Rules", "Learned", "Résumé"],
  railLabel: "Jump to a part of the page",
  railJump: "Scroll to",
};

const LINKS = {
  resume: "/HarshSolanki_Resume.pdf",
  about: "/about",
  linkedin: "https://www.linkedin.com/in/harshsolanki-hs/",
  email: "mailto:harsh.solanki17@gmail.com",
};

// ---------------------------------------------------------------------------
// Timeline. Every beat is a range of p.
// ---------------------------------------------------------------------------
const T = {
  sheetIn: [0, 0.07] as const,
  name: [0.02, 0.05] as const,
  roleLine: [0.04, 0.07] as const,
  rule: [0.05, 0.075] as const,
  postmark: [0.065, 0.08] as const,
  lede: [0.065, 0.08] as const,
  hintOut: [0.05, 0.1] as const,
  route: [0.08, 0.38] as const,
  rulesStart: 0.4,
  ruleStep: 0.09,
  edu: [0.765, 0.022] as const, // start, step
  closing: [0.84, 0.88] as const,
  settle: [0, 0.9] as const,
  handoverScale: [0.88, 0.92] as const,
  envRise: [0.885, 0.925] as const,
  slide: 0.955,
  flap: [0.955, 0.975] as const,
  seal: [0.972, 0.988] as const,
  live: 0.97,
};

// Rail ticks: where each beat starts, and the p a click scrolls to (beat fully legible).
const BEAT_START = [0, 0.08, 0.38, 0.76, 0.88];
const BEAT_JUMP = [0.075, 0.375, 0.76, 0.88, 1];

const linear: EasingFunction = (v) => v;
const OUT = cubicBezier(0.23, 1, 0.32, 1);
const HARD_OUT = cubicBezier(0.2, 0.9, 0.2, 1);

// Stage = fixed design canvas (px), scaled as a whole to fit the viewport height.
const STAGE_W = 720;
const STAGE_H = 900;
const SHEET_W = 640;
const SHEET_H = 780;
const SHEET_LEFT = (STAGE_W - SHEET_W) / 2;
const SHEET_TOP = 60;
const ENV_X = 70;
const ENV_Y = 430;
const ENV_W = 580;
const ENV_H = 360;

const INK = "#252222";
const PAPER_BG = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(37,34,34,0.06) 27px, rgba(37,34,34,0.06) 28px)",
};
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function useSeg(
  p: MotionValue<number>,
  a: number,
  b: number,
  ease: EasingFunction = OUT
): MotionValue<number> {
  return useTransform(p, [a, b], [0, 1], { clamp: true, ease });
}

// Left-to-right ink reveal of a single element (the text stays in the DOM).
function useInk(t: MotionValue<number>): MotionValue<string> {
  return useTransform(t, (v) => `inset(-0.3em ${((1 - v) * 100).toFixed(2)}% -0.3em -0.1em)`);
}

function Ink({
  t,
  className = "",
  children,
}: {
  t: MotionValue<number>;
  className?: string;
  children: ReactNode;
}) {
  const clipPath = useInk(t);
  return (
    <motion.span style={{ clipPath }} className={`inline-block ${className}`}>
      {children}
    </motion.span>
  );
}

function SectionLabel({ t, children }: { t: MotionValue<number>; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <Ink t={t} className="landing-label text-[10px] text-vermilion">
        {children}
      </Ink>
      <motion.span
        aria-hidden="true"
        style={{ scaleX: t, transformOrigin: "left" }}
        className="h-px flex-1 bg-night/25"
      />
    </div>
  );
}

function yearsOf(r: ExperienceRole): { label: string; start: string } {
  const ys = r.period.match(/\d{4}/g) ?? [];
  const start = ys[0] ?? "";
  const end = r.current ? COPY.now : (ys[1] ?? "").slice(2);
  return { label: `${start}–${end}`, start };
}

// Oldest first.
const ROLES = [...experience].reverse();

// ---------------------------------------------------------------------------
// Sheet content (shared by the pinned scene and the static stack)
// ---------------------------------------------------------------------------
function Postmark({ p }: { p: MotionValue<number> }) {
  const t = useSeg(p, T.postmark[0], T.postmark[1], linear);
  const opacity = useTransform(t, (v) => v * 0.85);
  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, rotate: -6 }}
      className="pointer-events-none absolute right-0 top-0 text-vermilion"
    >
      <svg viewBox="0 0 72 72" className="h-[64px] w-[64px]" fill="none" focusable="false">
        <circle cx="36" cy="36" r="33" stroke="currentColor" strokeWidth="2" />
        <circle cx="36" cy="36" r="27" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <text
          x="36"
          y="40"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontFamily: "var(--font-lato), system-ui, sans-serif",
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.14em",
          }}
        >
          {COPY.postmark}
        </text>
      </svg>
    </motion.div>
  );
}

function Header({ p }: { p: MotionValue<number> }) {
  const nameT = useSeg(p, T.name[0], T.name[1]);
  const roleT = useSeg(p, T.roleLine[0], T.roleLine[1]);
  const ruleT = useSeg(p, T.rule[0], T.rule[1]);
  const ledeT = useSeg(p, T.lede[0], T.lede[1]);
  return (
    <header className="relative">
      <h2 className="font-serif text-[30px] font-bold leading-[1.1] md:text-[36px]">
        <Ink t={nameT}>{COPY.name}</Ink>
      </h2>
      <p className="mt-1 pr-20 font-serif text-[14px] leading-snug text-night/80 md:text-[15px]">
        <Ink t={roleT}>{COPY.role}</Ink>
      </p>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: ruleT, transformOrigin: "left" }}
        className="mt-3 h-[3px] w-full bg-vermilion"
      />
      <p className="mt-2.5 font-serif text-[16px] italic text-night/90 md:text-[17px]">
        <Ink t={ledeT}>{COPY.lede}</Ink>
      </p>
      <Postmark p={p} />
    </header>
  );
}

function RouteRow({
  p,
  i,
  role,
  hot,
  onHot,
}: {
  p: MotionValue<number>;
  i: number;
  role: ExperienceRole;
  hot: string | null;
  onHot?: (id: string | null) => void;
}) {
  const s = T.route[0] + 0.005 + i * 0.053;
  const textT = useSeg(p, s, s + 0.045);
  const lineT = useSeg(p, s + 0.02, s + 0.065, linear);
  const clipPath = useInk(textT);
  const { label } = yearsOf(role);
  const isHot = hot === role.id;
  return (
    <li
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onHot?.(role.id);
      }}
      onPointerLeave={() => onHot?.(null)}
      className={`relative -mx-1.5 px-1.5 pb-[7px] pt-1 transition-colors duration-150 ${
        isHot ? "bg-vermilion/[0.08]" : ""
      } ${role.current ? "text-vermilion" : ""}`}
    >
      <motion.div
        style={{ clipPath }}
        className="grid grid-cols-[64px_1fr] items-baseline gap-x-3 md:grid-cols-[64px_78px_130px_1fr]"
      >
        <span className="landing-label whitespace-nowrap text-[10px] tracking-[0.03em] tabular-nums">{label}</span>
        <span className="font-serif text-[16px] font-bold leading-tight">{role.company}</span>
        <span className="col-start-2 text-[11.5px] leading-tight opacity-75 md:col-start-auto">{role.title}</span>
        <span className="col-start-2 font-serif text-[12px] italic leading-tight opacity-90 md:col-start-auto md:text-right">
          {role.highlight}
        </span>
      </motion.div>
      <svg
        viewBox="0 0 440 6"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute bottom-0 left-1.5 right-1.5 h-[6px] w-[calc(100%-12px)]"
        fill="none"
      >
        <motion.path
          d="M2 3 C 60 1.5, 120 4.5, 200 3 S 360 2, 438 3"
          stroke="currentColor"
          strokeOpacity={0.55}
          strokeWidth={1.25}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: lineT }}
        />
      </svg>
    </li>
  );
}

function Tick({ t }: { t: MotionValue<number> }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] shrink-0 text-vermilion"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <motion.path
        d="M3 13 L9 19 L21 4"
        stroke="currentColor"
        strokeWidth={2.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: t }}
      />
    </svg>
  );
}

function CountUp({
  t,
  to,
  prefix,
  suffix,
}: {
  t: MotionValue<number>;
  to: number;
  prefix: string;
  suffix: string;
}) {
  // A motion value as the child: framer writes the text node directly, no React renders per frame.
  const text = useTransform(t, (v) => `${prefix}${Math.round(v * to)}${suffix}`);
  return <motion.span aria-hidden="true">{text}</motion.span>;
}

function RuleItem({ p, k }: { p: MotionValue<number>; k: number }) {
  const rule = COPY.rules[k];
  const s = T.rulesStart + k * T.ruleStep;
  const textT = useSeg(p, s, s + 0.05);
  const tickT = useSeg(p, s + 0.03, s + 0.06, linear);
  const countT = useSeg(p, s + 0.045, s + 0.085);
  const sentT = useSeg(p, s + 0.06, s + 0.09);
  const numOpacity = useSeg(p, s + 0.04, s + 0.055);
  const sentY = useTransform(sentT, [0, 1], [5, 0]);
  return (
    <li>
      <div className="flex items-center gap-2">
        <Tick t={tickT} />
        <h3 className="font-serif text-[18px] font-bold leading-tight md:text-[19px]">
          <Ink t={textT}>{rule.text}</Ink>
        </h3>
      </div>
      <div className="mt-1 flex items-baseline gap-3 pl-[26px]">
        <motion.div
          style={{ opacity: numOpacity }}
          className="w-[78px] shrink-0 font-serif text-[27px] font-bold leading-none tabular-nums"
        >
          {rule.chip ? (
            <span className="landing-label inline-block -rotate-2 border-2 border-night bg-cream px-1.5 py-0.5 text-[10px]">
              {rule.chip}
            </span>
          ) : (
            <>
              <span className="sr-only">{rule.figure}</span>
              {rule.count && (
                <CountUp t={countT} to={rule.count.to} prefix={rule.count.prefix} suffix={rule.count.suffix} />
              )}
            </>
          )}
        </motion.div>
        <motion.p style={{ opacity: sentT, y: sentY }} className="flex-1 text-[12px] leading-[1.4] text-night/80">
          {rule.receipt}
        </motion.p>
      </div>
    </li>
  );
}

function Sticker({
  p,
  i,
  item,
}: {
  p: MotionValue<number>;
  i: number;
  item: (typeof education)[number];
}) {
  const s = T.edu[0] + i * T.edu[1];
  const t = useSeg(p, s, s + 0.04);
  const y = useTransform(t, [0, 1], [10, 0]);
  const rotate = [-2, 1.5, -1, 2][i % 4];
  const org = COPY.eduShort[item.id] ?? item.institution;
  return (
    <motion.li
      style={{ opacity: t, y, rotate }}
      className="border-2 border-night bg-cream px-2 py-1.5 shadow-[3px_3px_0_#252222]"
    >
      <p className="landing-label text-[9px] text-vermilion">
        {item.year} · {org}
      </p>
      <p className="mt-0.5 text-[10.5px] leading-tight text-night/80">
        {item.credential}
        {item.location ? ` (${item.location})` : ""}
      </p>
    </motion.li>
  );
}

function SheetBody({
  p,
  scene,
  hot,
  onHot,
}: {
  p: MotionValue<number>;
  scene: boolean;
  hot: string | null;
  onHot?: (id: string | null) => void;
}) {
  const routeLabelT = useSeg(p, 0.08, 0.11);
  const rulesLabelT = useSeg(p, 0.38, 0.42);
  const learnedT = useSeg(p, 0.76, 0.79);
  const closingT = useSeg(p, T.closing[0], T.closing[1]);
  // The route steps back a little once the rules start, so attention moves down the sheet.
  const routeDim = useTransform(p, [0.38, 0.46], [1, 0.72], { clamp: true });
  const edu = COPY.eduOrder
    .map((id) => education.find((e) => e.id === id))
    .filter((e): e is (typeof education)[number] => !!e);
  return (
    <div className={`relative flex flex-col gap-4 ${scene ? "h-full justify-between" : ""}`}>
      <Header p={p} />

      <motion.section style={{ opacity: routeDim }} aria-label={COPY.routeLabel}>
        <SectionLabel t={routeLabelT}>{COPY.routeLabel}</SectionLabel>
        <ol className="mt-1.5">
          {ROLES.map((r, i) => (
            <RouteRow key={r.id} p={p} i={i} role={r} hot={hot} onHot={onHot} />
          ))}
        </ol>
      </motion.section>

      <section aria-label={COPY.rulesLabel}>
        <SectionLabel t={rulesLabelT}>{COPY.rulesLabel}</SectionLabel>
        <ol className="mt-2 flex flex-col gap-2.5">
          {COPY.rules.map((r, k) => (
            <RuleItem key={r.text} p={p} k={k} />
          ))}
        </ol>
      </section>

      <section aria-label={COPY.learnedLabel}>
        <SectionLabel t={learnedT}>{COPY.learnedLabel}</SectionLabel>
        <ul className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {edu.map((e, i) => (
            <Sticker key={e.id} p={p} i={i} item={e} />
          ))}
        </ul>
        <p className="mt-3 font-serif text-[15px] italic leading-snug md:text-[16px]">
          <Ink t={closingT} className="!block">
            {COPY.closing}
          </Ink>
        </p>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Rail: scroll-spy + jump (scene only)
// ---------------------------------------------------------------------------
function Rail({ p, onJump }: { p: MotionValue<number>; onJump: (pr: number) => void }) {
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(true);
  const fill = useTransform(p, BEAT_START, [0, 0.25, 0.5, 0.75, 1], { clamp: true });
  const opacity = useTransform(p, [0.88, 0.91], [1, 0], { clamp: true });
  useMotionValueEvent(p, "change", (v) => {
    let idx = 0;
    BEAT_START.forEach((b, i) => {
      if (v >= b - 0.0001) idx = i;
    });
    setActive((a) => (a === idx ? a : idx));
    const l = v < 0.9;
    setLive((c) => (c === l ? c : l));
  });
  return (
    <motion.nav
      aria-label={COPY.railLabel}
      aria-hidden={!live}
      style={{ opacity }}
      className="absolute bottom-[96px] right-2 top-[96px] w-[58px]"
    >
      <span aria-hidden="true" className="absolute bottom-0 right-[5px] top-0 w-px bg-night/20" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: fill, transformOrigin: "top" }}
        className="absolute bottom-0 right-[4px] top-0 w-[3px] bg-vermilion"
      />
      {COPY.railName.map((name, i) => (
        <button
          key={name}
          type="button"
          tabIndex={live ? 0 : -1}
          aria-label={`${COPY.railJump} ${name}`}
          aria-current={active === i ? "step" : undefined}
          onClick={() => onJump(BEAT_JUMP[i])}
          style={{ top: `${i * 25}%` }}
          className={`group absolute right-0 flex -translate-y-1/2 items-center gap-1.5 py-1 ${FOCUS}`}
        >
          <span
            className={`landing-label rounded-sm bg-[#FFFDF8] px-1 text-[8px] tracking-[0.1em] opacity-0 transition-opacity duration-150 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${
              active === i ? "text-vermilion" : "text-night/70"
            }`}
          >
            {name}
          </span>
          <span
            className={`block h-[11px] w-[11px] rounded-full border-2 border-night transition-colors duration-150 ${
              active === i ? "bg-vermilion" : "bg-[#FFFDF8]"
            }`}
          />
        </button>
      ))}
    </motion.nav>
  );
}

// ---------------------------------------------------------------------------
// Year numeral: the scroll itself is time passing
// ---------------------------------------------------------------------------
function YearNumeral({ p, hot }: { p: MotionValue<number>; hot: ExperienceRole | null }) {
  const yr = useTransform(p, [T.route[0], T.route[1]], [2014, 2026], { clamp: true, ease: linear });
  const text = useTransform(yr, (v) => String(Math.round(v)));
  const opacity = useTransform(p, [0.07, 0.1, 0.38, 0.46], [0, 1, 1, 0], { clamp: true });
  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none absolute left-[560px] top-[200px] z-0 select-none"
    >
      <div
        className="font-serif text-[190px] font-bold leading-none tabular-nums"
        style={{ color: "transparent", WebkitTextStroke: `3px ${INK}`, opacity: 0.08 }}
      >
        {hot ? <span>{yearsOf(hot).start}</span> : <motion.span>{text}</motion.span>}
      </div>
      <p className="landing-label ml-2 mt-1 text-[11px] text-night/50">{hot ? hot.period : ""}</p>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Envelope pieces (hand-inked: thick ink strokes, flat fills, hard offset shadow)
// ---------------------------------------------------------------------------
const FLAP_H = 190;
const PAPER_TINT = "#F3EAD2";
const PAPER_DARK = "#E6D9B8";

function EnvelopeBack({
  y,
  opacity,
  openScale,
  hot,
  pressed,
}: {
  y: MotionValue<number>;
  opacity: MotionValue<number>;
  openScale: MotionValue<number>;
  hot: boolean;
  pressed: boolean;
}) {
  const shadow = pressed
    ? "shadow-[4px_4px_0_#252222]"
    : hot
      ? "shadow-[14px_14px_0_#252222]"
      : "shadow-[10px_10px_0_#252222]";
  return (
    <motion.div
      style={{ y, opacity, left: ENV_X, top: ENV_Y, width: ENV_W, height: ENV_H }}
      className="pointer-events-none absolute z-10"
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full origin-center transition-transform duration-150 ${pressed ? "scale-[.98]" : ""}`}
      >
        <div
          className={`absolute inset-0 border-2 border-night transition-shadow duration-200 ${shadow}`}
          style={{ background: PAPER_DARK }}
        />
        {/* open flap, standing up behind the sheet; scaleY runs -1 -> 0 as it closes */}
        <motion.svg
          viewBox={`0 0 ${ENV_W} ${FLAP_H}`}
          className="absolute left-0 top-0 overflow-visible"
          style={{ width: ENV_W, height: FLAP_H, scaleY: openScale, transformOrigin: "50% 0%" }}
          fill="none"
          focusable="false"
        >
          <path
            d={`M0 0 L${ENV_W} 0 L${ENV_W / 2} ${FLAP_H} Z`}
            fill={PAPER_TINT}
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}

function EnvelopeFront({
  y,
  opacity,
  closeScale,
  closeOpacity,
  seal,
  hot,
  pressed,
}: {
  y: MotionValue<number>;
  opacity: MotionValue<number>;
  closeScale: MotionValue<number>;
  closeOpacity: MotionValue<number>;
  seal: MotionValue<number>;
  hot: boolean;
  pressed: boolean;
}) {
  const sealY = useTransform(seal, [0, 1], [-24, 0]);
  const sealScale = useTransform(seal, [0, 1], [1.08, 1]);
  const mid = ENV_W / 2;
  const apex = 172;
  return (
    <motion.div
      style={{ y, opacity, left: ENV_X, top: ENV_Y, width: ENV_W, height: ENV_H }}
      className="pointer-events-none absolute z-30"
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full origin-center transition-transform duration-150 ${pressed ? "scale-[.98]" : ""}`}
      >
        <svg
          viewBox={`0 0 ${ENV_W} ${ENV_H}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          focusable="false"
        >
          <path
            d={`M0 0 L${mid} ${apex} L0 ${ENV_H} Z`}
            fill={PAPER_TINT}
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d={`M${ENV_W} 0 L${mid} ${apex} L${ENV_W} ${ENV_H} Z`}
            fill={PAPER_TINT}
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d={`M0 ${ENV_H} L${mid} ${apex} L${ENV_W} ${ENV_H} Z`}
            fill="#EDE2C4"
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <rect x={1} y={1} width={ENV_W - 2} height={ENV_H - 2} stroke={INK} strokeWidth={2} />
        </svg>

        {/* closing flap + seal; hover lifts the flap (mouse only) */}
        <motion.div
          style={{ scaleY: closeScale, opacity: closeOpacity, transformOrigin: "50% 0%" }}
          className="absolute left-0 top-0"
        >
          <div
            className={`relative origin-top transition-transform duration-200 ease-out ${
              hot && !pressed ? "[transform:perspective(700px)_rotateX(-18deg)]" : ""
            }`}
            style={{ width: ENV_W, height: FLAP_H }}
          >
            <svg
              viewBox={`0 0 ${ENV_W} ${FLAP_H}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              fill="none"
              focusable="false"
            >
              <path
                d={`M0 0 L${ENV_W} 0 L${mid} ${FLAP_H} Z`}
                fill={PAPER_TINT}
                stroke={INK}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </svg>
            <motion.div
              style={{ y: sealY, scale: sealScale, opacity: seal, left: mid - 39, top: FLAP_H - 39 }}
              className="absolute flex h-[78px] w-[78px] items-center justify-center rounded-full border-2 border-night bg-vermilion shadow-[2px_2px_0_#252222]"
            >
              <span className="absolute inset-[5px] rounded-full border border-dashed border-cream/60" />
              <span className="relative w-[52px] text-center font-serif text-[12px] font-bold leading-[1.15] text-cream [text-wrap:balance]">
                {COPY.seal}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// The pinned scene
// ---------------------------------------------------------------------------
function Stage({
  p,
  containerRef,
}: {
  p: MotionValue<number>;
  containerRef: RefObject<HTMLDivElement>;
}) {
  const [fit, setFit] = useState(1);
  const [hotId, setHotId] = useState<string | null>(null);
  const [hotEnv, setHotEnv] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const f = () => setFit(Math.min(1, window.innerHeight / STAGE_H, window.innerWidth / STAGE_W));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const jump = (pr: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + pr * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  // Sheet: rise, settle, shrink, slide into the envelope.
  const sheetY = useTransform(p, [0, T.sheetIn[1], 0.88, 0.92, T.slide], [90, 0, 0, -60, 330], {
    clamp: true,
    ease: [OUT, linear, easeInOut, easeInOut],
  });
  const sheetScale = useTransform(
    p,
    [0, T.sheetIn[1], T.handoverScale[0], T.handoverScale[1]],
    [0.97, 1, 1, 0.82],
    { clamp: true, ease: [OUT, linear, OUT] }
  );
  const sheetRotate = useTransform(p, [T.settle[0], T.settle[1]], [-1.2, 0], { clamp: true, ease: linear });
  const sheetOpacity = useTransform(p, [0, 0.06], [0, 1], { clamp: true });
  const clipBottom = useTransform(p, [0.9, 0.92], [-300, STAGE_H - (ENV_Y + ENV_H) + 2], { clamp: true });
  const clipPath = useTransform(clipBottom, (v) => `inset(-300px -400px ${v}px -400px)`);
  const willChange = useTransform(p, (v) => (v > 0.87 && v < 0.96 ? "transform" : "auto"));

  // Hint
  const hintOpacity = useTransform(p, [T.hintOut[0], T.hintOut[1]], [1, 0], { clamp: true });

  // Envelope
  const envY = useTransform(p, [T.envRise[0], T.envRise[1]], [340, 0], { clamp: true, ease: OUT });
  const envOpacity = useTransform(p, [T.envRise[0], 0.91], [0, 1], { clamp: true });
  const flapT = useSeg(p, T.flap[0], T.flap[1], easeInOut);
  const openScale = useTransform(flapT, [0, 0.5], [-1, 0], { clamp: true });
  const closeScale = useTransform(flapT, [0.5, 1], [0, 1], { clamp: true });
  const closeOpacity = useTransform(flapT, [0.5, 0.52], [0, 1], { clamp: true });
  const sealT = useSeg(p, T.seal[0], T.seal[1], HARD_OUT);
  const captionOpacity = useSeg(p, T.seal[0], T.seal[1] + 0.006);
  const captionY = useTransform(captionOpacity, [0, 1], [8, 0]);
  const pointerEvents = useTransform(p, (v) => (v > T.live ? "auto" : "none"));

  const hotRole = hotId ? (ROLES.find((r) => r.id === hotId) ?? null) : null;

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width: STAGE_W,
        height: STAGE_H,
        marginLeft: -STAGE_W / 2,
        marginTop: -STAGE_H / 2,
        transform: `scale(${fit})`,
      }}
    >
      <YearNumeral p={p} hot={hotRole} />

      {/* eyebrow + hint: the only instruction the scene needs */}
      <motion.div style={{ opacity: hintOpacity }} className="absolute left-10 top-[14px] z-40">
        <p className="landing-label text-[11px] text-vermilion">{COPY.eyebrow}</p>
        <p className="mt-0.5 font-serif text-[15px] italic text-night/70">{COPY.hint}</p>
      </motion.div>

      <EnvelopeBack y={envY} opacity={envOpacity} openScale={openScale} hot={hotEnv} pressed={pressed} />

      {/* sheet layer: clipped at the envelope's bottom edge once the handover starts */}
      <motion.div style={{ clipPath }} className="pointer-events-none absolute inset-0 z-20">
        <motion.div
          style={{
            y: sheetY,
            scale: sheetScale,
            rotate: sheetRotate,
            opacity: sheetOpacity,
            willChange,
            left: SHEET_LEFT,
            top: SHEET_TOP,
            width: SHEET_W,
            height: SHEET_H,
          }}
          className="pointer-events-auto absolute border-2 border-night bg-[#FFFDF8] shadow-[10px_10px_0_#252222]"
        >
          <div className="absolute inset-0" style={PAPER_BG} aria-hidden="true" />
          <span aria-hidden="true" className="absolute inset-y-0 left-[30px] w-px bg-vermilion/25" />
          <div className="absolute inset-0 overflow-hidden py-6 pl-11 pr-[66px]">
            <SheetBody p={p} scene hot={hotId} onHot={setHotId} />
          </div>
          <Rail p={p} onJump={jump} />
        </motion.div>
      </motion.div>

      <EnvelopeFront
        y={envY}
        opacity={envOpacity}
        closeScale={closeScale}
        closeOpacity={closeOpacity}
        seal={sealT}
        hot={hotEnv}
        pressed={pressed}
      />

      {/* the envelope is the download (the real button below the scene is the accessible one) */}
      <motion.a
        href={LINKS.resume}
        download
        aria-hidden="true"
        tabIndex={-1}
        style={{ pointerEvents, left: ENV_X, top: ENV_Y - 30, width: ENV_W, height: STAGE_H - ENV_Y + 30 }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHotEnv(true);
        }}
        onPointerLeave={() => {
          setHotEnv(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        className="absolute z-50 block cursor-pointer"
      >
        <motion.span
          style={{ opacity: captionOpacity, y: captionY }}
          className="absolute inset-x-0 bottom-3 block text-center"
        >
          <span className="block font-serif text-[18px] font-bold text-night">{COPY.download}</span>
          <span className="mt-0.5 block font-serif text-[13px] italic text-night/70">{COPY.downloadNote}</span>
        </motion.span>
      </motion.a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Static stack: mobile and reduced motion (final state, nothing animates)
// ---------------------------------------------------------------------------
function StaticSheet() {
  const p = useMotionValue(1);
  return (
    <div className="mx-auto w-full max-w-[640px] px-4 pb-4 pt-16 md:px-0 md:pt-24">
      <p className="landing-label mb-3 text-[11px] text-vermilion">{COPY.eyebrow}</p>
      <div
        className="relative border-2 border-night bg-[#FFFDF8] p-5 pl-9 shadow-[6px_6px_0_#252222] sm:p-8 sm:pl-12 md:shadow-[10px_10px_0_#252222]"
        style={PAPER_BG}
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-[22px] w-px bg-vermilion/25 sm:left-[30px]" />
        <SheetBody p={p} scene={false} hot={null} />
      </div>
      <p className="mt-8 text-center font-serif text-[14px] italic text-night/70">{COPY.downloadNote}</p>
    </div>
  );
}

function Actions() {
  const link =
    "landing-label relative text-[11px] text-night after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-night after:transition-transform after:duration-200 [@media(hover:hover)]:hover:after:scale-x-100 " +
    FOCUS;
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center gap-6 px-6 pb-20 pt-10 md:pt-14">
      <a
        href={LINKS.resume}
        download
        className="landing-label inline-flex items-center gap-2 border-2 border-night bg-vermilion px-6 py-3.5 text-[12px] text-cream shadow-[4px_4px_0_#252222] transition-[box-shadow,transform] duration-150 [@media(hover:hover)]:hover:shadow-[7px_7px_0_#252222] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#252222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
      >
        {COPY.download}
      </a>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <Link href={LINKS.about} className={link}>
          {COPY.readMore}
        </Link>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          {COPY.linkedin}
        </a>
        <a href={LINKS.email} className={link}>
          {COPY.email}
        </a>
      </div>
    </div>
  );
}

export default function AboutRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  return (
    <ThemeSection theme="light" id="about" label="About">
      {/* Desktop pinned scene. Always mounted (so the scroll target exists) but hidden when not used. */}
      <div ref={ref} className={`relative h-[460svh] ${reduced ? "hidden" : "hidden md:block"}`}>
        <div className="scene-pin">
          <Stage p={progress} containerRef={ref} />
        </div>
      </div>

      {/* Mobile and reduced motion: the same sheet, finished. */}
      <div className={reduced ? "block" : "md:hidden"}>
        <StaticSheet />
      </div>

      <Actions />
    </ThemeSection>
  );
}
