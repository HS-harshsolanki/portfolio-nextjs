"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type Variants } from "framer-motion";
import ThemeSection from "./ThemeSection";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import type { ExperienceRole } from "@/types";

// A passport beside a vertical route. Selecting a station on the route expands
// its story, drives the locomotive to it and stamps that employer on the
// passport. Below: a boarding-pass CTA whose stub downloads the résumé.
//
// Structure (so motion can be tuned later):
//   AboutRoute            state + autoplay + keyboard
//   ├─ Passport           cover, data page, stamp page
//   │   ├─ Cover, Monogram, StampPage > StampSlot > Stamp
//   ├─ Route              hint row, rail, Locomotive, Station rows
//   └─ TicketBar          intro + links + tear-off stub

// ---------------------------------------------------------------------------
// All visible copy lives here. Facts come from src/data/*.ts and
// src/components/sections/About.tsx; marked PLACEHOLDER lines are for the copywriter.
// ---------------------------------------------------------------------------
const COPY = {
  eyebrow: "About",
  title: "Five stops. 13 years. Still moving.",
  intro: "Pick a station on the route. Each one stamps the passport.",
  passport: {
    cover: "Passport",
    coverRole: "Design Lead · Fleet Platform",
    approved: "Approved",
    monogramLabel: "Monogram of Harsh Solanki",
    labels: {
      name: "Name",
      role: "Role",
      basedIn: "Based in",
      experience: "Experience",
      education: "Education",
      specialities: "Specialities",
      currently: "Currently",
      openTo: "Open to",
    },
    name: "Harsh Solanki",
    role: "Design Lead, EU Fleet, bp",
    experience: "13 years. Enterprise, BFSI, fintech, SaaS.",
    specialities: "Design systems, compliance UX, enterprise platform strategy",
    openTo: "Design Director, Principal, Lead roles in London and the EU",
    bio: "I lead design where the stakes are real: payments, invoicing, compliance. I like hard problems and I want design in the room before the screens exist. I set success metrics with product, then build the system that keeps teams consistent.",
    askLabel: "Ask me about",
    ask: ["Building bpCore", "Design before screens", "Compliance without friction", "Tripling team capacity"],
    stampsLabel: "Visas & stamps",
    stampsCount: "stamped",
    slotEmpty: "Not yet stamped",
    slotStamped: "Stamped",
    mrz: "HARSH<SOLANKI<<DESIGN<LEAD<<<<",
  },
  route: {
    label: "Career stations, oldest first",
    hintFirst: "Tap an employer to stamp.",
    hintMid: "Nearly there. A couple of stops left.",
    celebrate: "Passport full. Every stop checked. Now, shall we talk?",
    reset: "Reset stamps",
    announce: "Stamped:",
    stopWord: "Stop",
    ofWord: "of",
    currentBadge: "Now boarding",
    highlightLabel: "Along the way",
    stories: {
      cognizant: "Government UX in Singapore. A top-3 Singapore digital initiative. Where it started.",
      infosys: "Designed for 10K+ field engineers on the KONE account. Design for the field.",
      fis: "Redesigned loan origination for global banks. Zero compliance errors after launch.",
      nice: "Defined one interaction model before screens. Team capacity tripled with no new hires.",
      bp: "Leads UX for OneFleet: 500K+ customers, about 12M transactions a month, six EU markets.",
    } as Record<string, string>,
  },
  ticket: {
    kicker: "Boarding pass",
    intro: "The route is mapped. Ticket's one click away.",
    stubKicker: "Tear along the dotted line",
    download: "Download my résumé",
    stubNote: "PDF, straight from the source.",
    story: "Read the full story",
    linkedin: "LinkedIn",
    email: "Email",
  },
} as const;

// ---------------------------------------------------------------------------
// Tokens, motion values, layout constants
// ---------------------------------------------------------------------------
const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
const INK = "#252222";
const PAPER = "#F7F7EF";
const ACC = "#E4572E";

const AUTOPLAY_START_MS = 700;
const AUTOPLAY_STEP_MS = 1100;

const LOCO_W = 42; // glyph drawn at 56x40, scaled 0.75
const LOCO_H = 30;
const LOCO_BOX = 42; // rotated footprint is a square
const LOCO_GAP = 18; // nose stops this far above the marker's centre
const TRACK_PAD = 56; // room above station 1 for the locomotive
const MARKER_CY = 34; // marker centre inside a row button

const STAMP_TILT = [-8, 5, -4, 7, -6];

const LOCO_SPRING = { type: "spring", duration: 0.7, bounce: 0.2 } as const;
const STAMP_SPRING = { type: "spring", duration: 0.4, bounce: 0.3 } as const;
const TEAR_SPRING = { type: "spring", duration: 0.5, bounce: 0.25 } as const;

const CONTAINER: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const ITEM: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const STATIC: Variants = { hidden: {}, visible: {} };

const SLOT_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE, delay: 0.3 + i * 0.06 } }),
};

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion";
const LINK = `group relative inline-flex items-center gap-2 py-1 font-serif text-[17px] text-night ${FOCUS}`;
const LINK_UNDERLINE =
  "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-vermilion transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:scale-x-100 group-focus-visible:scale-x-100";

// ---------------------------------------------------------------------------
// Data helpers
// ---------------------------------------------------------------------------
function yearsOf(period: string): string {
  const years = period.match(/\d{4}/g) ?? [];
  const start = years[0] ? `’${years[0].slice(2)}` : "";
  const end = /present/i.test(period) ? "Now" : years[1] ? `’${years[1].slice(2)}` : start;
  return `${start}–${end}`;
}

const masters = education.find((e) => e.id === "bits") ?? education[0];
const EDUCATION_VALUE = masters ? `${masters.credential}, ${masters.institution}` : "";
const NOW = experience.find((r) => r.current) ?? experience[0];
const CURRENTLY_VALUE = `${NOW.title} at ${NOW.company}`;
const BASED_IN = NOW.location;

// ---------------------------------------------------------------------------
// Locomotive glyph (hand-inked, drawn side-on, rotated to ride the vertical rail)
// ---------------------------------------------------------------------------
function Locomotive({ wheelRotate }: { wheelRotate: ReturnType<typeof useTransform<number, number>> }) {
  return (
    <svg width={LOCO_W} height={LOCO_H} viewBox="0 0 56 40" fill="none" aria-hidden="true" className="absolute overflow-visible" style={{ left: (LOCO_BOX - LOCO_W) / 2, top: (LOCO_BOX - LOCO_H) / 2, transform: "rotate(90deg)" }}>
      <rect x={14} y={12} width={34} height={16} rx={5} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <path d="M2 6h17v22H2z" fill={PAPER} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M0 6h21" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <rect x={6} y={10} width={8} height={8} rx={1} fill={ACC} stroke={INK} strokeWidth={1.8} />
      <path d="M38 12V6h7v6M36 6h11" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 12a4 4 0 018 0" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M19 22h28" stroke={ACC} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M48 26l7 5H48z" fill={PAPER} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M2 29h46" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      {[12, 26, 40].map((cx) => (
        <g key={cx} transform={`translate(${cx} 33)`}>
          <circle r={6} fill={PAPER} stroke={INK} strokeWidth={2} />
          <motion.g style={{ rotate: wheelRotate }}>
            <line x1={-4} x2={4} y1={0} y2={0} stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
            <circle cx={3} cy={0} r={1.3} fill={ACC} />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Passport
// ---------------------------------------------------------------------------
function Monogram({ reduced }: { reduced: boolean }) {
  const draw = reduced ? { initial: false as const } : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1, ease: EASE, delay: 0.4 } };
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={COPY.passport.monogramLabel} className="size-[84px] shrink-0 sm:size-[96px]" fill="none">
      {/* stamped outer ring */}
      <circle cx={50} cy={50} r={47} stroke={INK} strokeWidth={1.4} strokeDasharray="2 3.2" />
      <circle cx={50} cy={50} r={43.5} stroke={INK} strokeWidth={2.4} />
      {/* hand-inked inner circle, slightly off true */}
      <motion.path d="M50 14c20 0 36 15 36 36S70 87 49 86C29 85 14 70 14.5 50S31 13.5 50 14z" stroke={ACC} strokeWidth={2.2} strokeLinecap="round" {...draw} />
      <text x={50} y={61} textAnchor="middle" className="font-serif" fontSize={34} fontStyle="italic" fill={INK}>
        HS
      </text>
    </svg>
  );
}

function Stamp({ role, index, ghost = false, reduced }: { role: ExperienceRole; index: number; ghost?: boolean; reduced: boolean }) {
  const colour = role.current ? ACC : INK;
  const initial = ghost ? { opacity: 0 } : reduced ? false : { opacity: 0, scale: 1.25 };
  return (
    <motion.svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      style={{ rotate: STAMP_TILT[index % STAMP_TILT.length], color: colour }}
      initial={initial}
      animate={{ opacity: ghost ? 0.22 : 1, scale: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={ghost || reduced ? { duration: 0.15 } : STAMP_SPRING}
    >
      <circle cx={50} cy={50} r={46} stroke="currentColor" strokeWidth={3} />
      <circle cx={50} cy={50} r={40} stroke="currentColor" strokeWidth={1.2} />
      <path d="M30 31h40" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeDasharray="1 4" />
      <text x={50} y={53} textAnchor="middle" className="font-serif" fontSize={role.company.length > 7 ? 15 : 19} fontWeight={700} fill="currentColor">
        {role.company}
      </text>
      <text x={50} y={71} textAnchor="middle" className="font-sans" fontSize={13} fontWeight={700} fill="currentColor">
        {yearsOf(role.period)}
      </text>
    </motion.svg>
  );
}

function StampSlot({ role, index, stamped, ghost, reduced }: { role: ExperienceRole; index: number; stamped: boolean; ghost: boolean; reduced: boolean }) {
  return (
    <motion.li custom={index} variants={reduced ? STATIC : SLOT_VARIANTS} className="relative mx-auto aspect-square w-full max-w-[104px]">
      <span className="sr-only">
        {role.company}: {stamped ? COPY.passport.slotStamped : COPY.passport.slotEmpty}
      </span>
      <span aria-hidden="true" className={`absolute inset-[5%] flex items-center justify-center rounded-full border-2 border-dashed font-serif text-[18px] transition-colors duration-200 ${stamped ? "border-night/10 text-transparent" : "border-night/30 text-night/25"}`}>
        {index + 1}
      </span>
      <AnimatePresence>{stamped && <Stamp key="stamp" role={role} index={index} reduced={reduced} />}</AnimatePresence>
      <AnimatePresence>{!stamped && ghost && <Stamp key="ghost" role={role} index={index} ghost reduced={reduced} />}</AnimatePresence>
    </motion.li>
  );
}

function Cover({ complete, reduced }: { complete: boolean; reduced: boolean }) {
  return (
    <motion.div
      className="relative flex items-center justify-between gap-4 rounded-t-[14px] border-b-2 border-night bg-night px-5 py-4 text-cream"
      animate={complete && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div>
        <p className="font-serif text-[22px] uppercase leading-none tracking-[0.2em]">{COPY.passport.cover}</p>
        <p className="landing-label mt-2 text-cream/70">{COPY.passport.coverRole}</p>
      </div>
      <AnimatePresence>
        {complete && (
          <motion.span
            key="approved"
            className="landing-label flex -rotate-6 items-center gap-1.5 rounded-md border-2 border-vermilion px-2.5 py-1 text-vermilion"
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduced ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.25 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <motion.path d="M2 7.5l3.2 3L12 3.5" stroke={ACC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, ease: EASE, delay: 0.15 }} />
            </svg>
            {COPY.passport.approved}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Field({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : undefined}>
      <dt className="landing-label text-night/60">{label}</dt>
      <dd className="mt-1 font-serif text-[16px] leading-snug text-night">{value}</dd>
    </div>
  );
}

function Passport({ stops, stamped, ghost, count, complete, reduced }: { stops: ExperienceRole[]; stamped: boolean[]; ghost: number | null; count: number; complete: boolean; reduced: boolean }) {
  const P = COPY.passport;
  return (
    <div className="rounded-2xl border-2 border-night bg-[#FFFDF6] shadow-[6px_6px_0_#252222]">
      <Cover complete={complete} reduced={reduced} />

      {/* data page */}
      <div className="px-5 pt-5">
        <div className="flex items-center gap-4">
          <Monogram reduced={reduced} />
          <dl className="grid min-w-0 flex-1 gap-3">
            <Field label={P.labels.name} value={P.name} />
            <Field label={P.labels.role} value={P.role} />
          </dl>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
          <Field label={P.labels.basedIn} value={BASED_IN} />
          <Field label={P.labels.experience} value={P.experience} />
          <Field label={P.labels.education} value={EDUCATION_VALUE} wide />
          <Field label={P.labels.specialities} value={P.specialities} wide />
          <Field label={P.labels.currently} value={CURRENTLY_VALUE} />
          <Field label={P.labels.openTo} value={P.openTo} />
        </dl>
        <p className="mt-5 text-[15px] leading-relaxed text-night/80">{P.bio}</p>
        <div className="mt-5">
          <p className="landing-label text-night/60">{P.askLabel}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {P.ask.map((a) => (
              <li key={a} className="rounded-full border-2 border-night bg-cream px-3 py-1 text-[13px] leading-tight text-night">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* stamp page */}
      <div className="mt-5 border-t-2 border-dashed border-night/40 px-5 pb-4 pt-4">
        <div className="flex items-center justify-between">
          <p className="landing-label text-night/60">{P.stampsLabel}</p>
          <p className="landing-label text-night/60" aria-hidden="true">
            {count}/{stops.length} {P.stampsCount}
          </p>
        </div>
        <motion.ul className="mt-3 grid grid-cols-3 gap-2" variants={CONTAINER} initial={reduced ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          {stops.map((s, i) => (
            <StampSlot key={s.id} role={s} index={i} stamped={stamped[i]} ghost={ghost === i} reduced={reduced} />
          ))}
        </motion.ul>
        <p aria-hidden="true" className="mt-4 overflow-hidden whitespace-nowrap font-mono text-[12px] leading-none tracking-[0.12em] text-night/45">
          {P.mrz}
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Route
// ---------------------------------------------------------------------------
function Station({
  role, index, total, selected, isStamped, uid, setRef, onSelect, onHover,
}: {
  role: ExperienceRole; index: number; total: number; selected: boolean; isStamped: boolean; uid: string;
  setRef: (el: HTMLButtonElement | null) => void; onSelect: () => void; onHover: (on: boolean) => void;
}) {
  const R = COPY.route;
  const first = index === 0;
  const last = index === total - 1;
  const markerTone = role.current ? "bg-vermilion text-night" : selected ? "bg-night text-cream" : isStamped ? "bg-night/15 text-night" : "bg-cream text-night";
  return (
    <div className="relative">
      {/* rail segment: double line + sleepers, stretches with the row */}
      <span aria-hidden="true" className="pointer-events-none absolute left-[33px] w-[22px]" style={{ top: first ? MARKER_CY : 0, bottom: last ? "auto" : 0, height: last ? MARKER_CY : undefined, backgroundImage: `repeating-linear-gradient(to bottom, ${INK} 0 2px, transparent 2px 12px)` }}>
        <span className="absolute inset-y-0 left-[3px] right-[3px] border-x-2 border-night bg-cream" />
      </span>

      <button
        ref={setRef}
        type="button"
        id={`${uid}-st-${role.id}`}
        aria-expanded={selected}
        aria-controls={`${uid}-pn-${role.id}`}
        data-index={index}
        tabIndex={selected ? 0 : -1}
        onClick={onSelect}
        onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
        onPointerLeave={() => onHover(false)}
        className={`group relative block w-full cursor-pointer rounded-md py-5 pl-[88px] pr-3 text-left ${FOCUS}`}
      >
        <span
          aria-hidden="true"
          className={`absolute left-[30px] top-5 z-[1] flex size-7 items-center justify-center rounded-full border-2 border-night text-[12px] font-bold transition-[transform,background-color] duration-200 ease-out ${markerTone} ${selected ? "shadow-[0_0_0_3px_#F7F7EF,0_0_0_5px_#252222]" : "[@media(hover:hover)]:group-hover:translate-x-[3px]"}`}
        >
          {index + 1}
        </span>
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className={`font-serif text-[22px] leading-tight ${selected ? "text-night" : "text-night/85"}`}>{role.company}</span>
          <span className="landing-label text-night/60">{role.period}</span>
        </span>
        <span className="mt-1 block text-[15px] leading-snug text-night/75">{role.title}</span>
      </button>

      {/* expandable story */}
      <div
        id={`${uid}-pn-${role.id}`}
        role="region"
        aria-labelledby={`${uid}-st-${role.id}`}
        aria-hidden={!selected}
        className={`grid transition-[grid-template-rows] duration-[350ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={`pb-6 pl-[88px] pr-3 transition-opacity duration-300 motion-reduce:transition-none ${selected ? "opacity-100 delay-100" : "opacity-0"}`}>
            <p className="max-w-[52ch] text-[16px] leading-relaxed text-night/80">{R.stories[role.id]}</p>
            <div className="mt-4 border-2 border-night bg-[#FFFDF6] px-4 py-3">
              <p className="landing-label text-vermilion">{R.highlightLabel}</p>
              <p className="mt-1 font-serif text-[19px] leading-snug text-night">{role.highlight}</p>
            </div>
            <p className="landing-label mt-4 flex flex-wrap items-center gap-2 text-night/60">
              <span>{R.stopWord} {index + 1} {R.ofWord} {total}</span>
              {role.location && <span className="rounded-full border-2 border-night/40 px-2.5 py-0.5">{role.location}</span>}
              {role.current && <span className="rounded-full border-2 border-night bg-vermilion px-2.5 py-0.5 text-night">{R.currentBadge}</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HintRow({ count, total, onReset }: { count: number; total: number; onReset: () => void }) {
  const R = COPY.route;
  const complete = count === total;
  const kind = complete ? "done" : count >= 3 ? "mid" : "first";
  const text = complete ? R.celebrate : count >= 3 ? R.hintMid : R.hintFirst;
  return (
    <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={kind}
          className={`landing-label ${complete ? "text-night" : "text-vermilion"}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
        >
          {text}
        </motion.p>
      </AnimatePresence>
      {complete && (
        <button type="button" onClick={onReset} className={`landing-label text-night/70 underline decoration-night/30 underline-offset-4 transition-colors duration-200 [@media(hover:hover)]:hover:text-vermilion ${FOCUS}`}>
          {R.reset}
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Ticket / CTA bar
// ---------------------------------------------------------------------------
function Notch({ className, circle }: { className: string; circle: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${className}`}>
      <span className={`absolute size-6 rounded-full border-2 border-night bg-cream ${circle}`} />
    </span>
  );
}

function TicketBar({ reduced }: { reduced: boolean }) {
  const T = COPY.ticket;
  const [torn, setTorn] = useState(false);
  const canTear = !reduced;
  const target = canTear && torn ? { x: 8, y: 0, rotate: 2 } : { x: 0, y: 0, rotate: 0 };
  const onHover = (on: boolean) => {
    if (on && !window.matchMedia("(hover: hover)").matches) return;
    setTorn(on);
  };
  return (
    <div className="relative flex flex-col md:flex-row">
      <div className="relative flex flex-1 flex-col justify-center gap-4 border-2 border-night bg-[#FFFDF6] p-6 shadow-[6px_6px_0_#252222] max-md:border-b-0 md:border-r-0 md:p-8">
        <div>
          <p className="landing-label text-vermilion">{T.kicker}</p>
          <p className="mt-2 font-serif text-[clamp(20px,2.4vw,26px)] leading-snug text-night">{T.intro}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-1">
          <li>
            <Link href="/about" className={LINK}>
              <span className="relative">{T.story}<span aria-hidden="true" className={LINK_UNDERLINE} /></span>
              <span aria-hidden="true" className="transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-1">→</span>
            </Link>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/harshsolanki-hs/" target="_blank" rel="noopener noreferrer" className={LINK}>
              <span className="relative">{T.linkedin}<span aria-hidden="true" className={LINK_UNDERLINE} /></span>
            </a>
          </li>
          <li>
            <a href="mailto:harsh.solanki17@gmail.com" className={LINK}>
              <span className="relative">{T.email}<span aria-hidden="true" className={LINK_UNDERLINE} /></span>
            </a>
          </li>
        </ul>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-0 border-t-2 border-dashed border-night md:inset-x-auto md:inset-y-4 md:right-0 md:border-l-2 md:border-t-0" />
        <Notch className="-right-[14px] -top-[2px] h-3 w-6 max-md:hidden" circle="-top-3 left-0" />
        <Notch className="-bottom-[2px] -right-[14px] h-3 w-6 max-md:hidden" circle="bottom-[-12px] left-0" />
        <Notch className="-bottom-3 -left-[2px] h-6 w-3 md:hidden" circle="-left-3 top-0" />
        <Notch className="-bottom-3 -right-[2px] h-6 w-3 md:hidden" circle="-right-3 top-0" />
      </div>

      <motion.a
        href="/HarshSolanki_Resume.pdf"
        download
        onHoverStart={() => onHover(true)}
        onHoverEnd={() => onHover(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setTorn(true)}
        onBlur={() => setTorn(false)}
        initial={false}
        animate={target}
        whileTap={{ scale: 0.97 }}
        transition={reduced ? { duration: 0 } : TEAR_SPRING}
        style={{ transformOrigin: "0% 100%" }}
        className={`group relative z-10 flex flex-row items-center justify-between gap-4 border-2 border-night bg-vermilion p-6 text-night shadow-[6px_6px_0_#252222] max-md:border-t-0 md:w-[260px] md:flex-col md:items-start md:border-l-0 md:p-7 ${FOCUS}`}
      >
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-x-4 -top-[2px] border-t-2 border-dashed border-night md:inset-x-auto md:inset-y-4 md:-left-[2px] md:border-l-2 md:border-t-0" initial={false} animate={{ opacity: canTear && torn ? 1 : 0 }} transition={{ duration: 0.15 }} />
        <span className="landing-label">{T.stubKicker}</span>
        <span className="font-serif text-[clamp(22px,2.6vw,28px)] leading-tight">{T.download}</span>
        <span className="flex items-end justify-between gap-3 md:w-full">
          <span className="max-w-[16ch] font-sans text-[12px] leading-snug text-night/85">{T.stubNote}</span>
          <motion.svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" animate={{ y: canTear && torn ? 3 : 0 }} transition={{ duration: 0.2, ease: EASE }}>
            <path d="M11 3v13M5 11l6 6 6-6M4 20h14" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </span>
      </motion.a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------
export default function AboutRoute() {
  const reduced = !!useReducedMotion();
  const uid = useId();

  // Data is newest-first; the route reads oldest -> newest, top -> bottom.
  const stops = useMemo(() => [...experience].reverse(), []);
  const total = stops.length;
  const last = total - 1;

  const [selected, setSelected] = useState(0);
  const [stamped, setStamped] = useState<boolean[]>(() => stops.map(() => false));
  const [hovered, setHovered] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [locoTop, setLocoTop] = useState<number[]>([]);

  const stampedRef = useRef<boolean[]>(stamped);
  const routeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const snap = useRef(true);

  const inView = useInView(routeRef, { once: true, amount: 0.4 });
  const count = stamped.filter(Boolean).length;
  const complete = count === total;

  const y = useMotionValue(0);
  const wheelRotate = useTransform(y, (v) => v * 3);

  // Stamp once per employer; repeat selections do nothing.
  const stamp = useCallback(
    (i: number) => {
      if (stampedRef.current[i]) return;
      const next = stampedRef.current.map((v, k) => v || k === i);
      stampedRef.current = next;
      setStamped(next);
      setAnnounce(`${COPY.route.announce} ${stops[i].company}`);
    },
    [stops],
  );

  const resetStamps = () => {
    const next = stops.map(() => false);
    stampedRef.current = next;
    setStamped(next);
    setAnnounce("");
  };

  const select = useCallback(
    (i: number) => {
      setSelected(i);
      stamp(i);
    },
    [stamp],
  );

  // Where the locomotive's box top should sit for each station (final layout:
  // everything above is collapsed, so only the button heights matter).
  const measure = useCallback(() => {
    let acc = TRACK_PAD;
    const next = btnRefs.current.map((b) => {
      const top = acc + MARKER_CY - LOCO_GAP - LOCO_BOX;
      acc += b?.offsetHeight ?? 0;
      return top;
    });
    setLocoTop((prev) => (prev.length === next.length && prev.every((v, k) => v === next[k]) ? prev : next));
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    btnRefs.current.forEach((b) => b && ro.observe(b));
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const target = locoTop[selected];
    if (target === undefined) return;
    if (snap.current || reduced) {
      y.set(target);
      snap.current = false;
      return;
    }
    const a = animate(y, target, LOCO_SPRING);
    return () => a.stop();
  }, [locoTop, selected, reduced, y]);

  // Autoplay once on first view to teach the interaction; any input cancels it.
  useEffect(() => {
    if (!inView || interacted || reduced) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      select(i);
      i += 1;
      if (i < total) timer = setTimeout(step, AUTOPLAY_STEP_MS);
    };
    timer = setTimeout(step, AUTOPLAY_START_MS);
    return () => clearTimeout(timer);
  }, [inView, interacted, reduced, select, total]);

  // Reduced motion: no autoplay, just land on the current role.
  useEffect(() => {
    if (inView && reduced) select(last);
  }, [inView, reduced, select, last]);

  const choose = (i: number, focus = false) => {
    setInteracted(true);
    select(i);
    if (focus) btnRefs.current[i]?.focus();
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const from = Number((e.target as HTMLElement).closest("button")?.dataset.index ?? selected);
    let i = from;
    if (e.key === "ArrowDown") i = Math.min(last, from + 1);
    else if (e.key === "ArrowUp") i = Math.max(0, from - 1);
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = last;
    else return;
    e.preventDefault();
    choose(i, true);
  };

  const container = reduced ? STATIC : CONTAINER;
  const item = reduced ? STATIC : ITEM;

  return (
    <ThemeSection theme="light" id="about" label="About" className="px-6 py-[clamp(80px,11vw,150px)]">
      <motion.div className="mx-auto max-w-[1180px]" variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
        <motion.header variants={item} className="max-w-[640px]">
          <p className="landing-label text-vermilion">{COPY.eyebrow}</p>
          <h2 className="mt-3 font-serif text-[clamp(34px,5.4vw,60px)] leading-[1.05] text-night">{COPY.title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-night/75">{COPY.intro}</p>
        </motion.header>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <motion.div variants={item} className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Passport stops={stops} stamped={stamped} ghost={hovered} count={count} complete={complete} reduced={reduced} />
            </div>
          </motion.div>

          <motion.div variants={item} ref={routeRef} className="lg:col-span-7">
            <HintRow count={count} total={total} onReset={resetStamps} />
            <div ref={trackRef} role="group" aria-label={COPY.route.label} onKeyDown={onKeyDown} className="relative" style={{ paddingTop: TRACK_PAD }}>
              <motion.div aria-hidden="true" className="pointer-events-none absolute top-0 z-10" style={{ y, left: 44 - LOCO_BOX / 2, width: LOCO_BOX, height: LOCO_BOX }}>
                <Locomotive wheelRotate={wheelRotate} />
              </motion.div>
              {stops.map((s, i) => (
                <Station
                  key={s.id}
                  role={s}
                  index={i}
                  total={total}
                  selected={i === selected}
                  isStamped={stamped[i]}
                  uid={uid}
                  setRef={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  onSelect={() => choose(i)}
                  onHover={(on) => setHovered((h) => (on ? i : h === i ? null : h))}
                />
              ))}
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              {announce}
            </p>
          </motion.div>
        </div>

        <motion.div variants={item} className="mt-16 lg:mt-24">
          <TicketBar reduced={reduced} />
        </motion.div>
      </motion.div>
    </ThemeSection>
  );
}
