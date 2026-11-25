"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import ThemeSection from "./ThemeSection";
import { experience } from "@/data/experience";

// "The route so far": an interactive career rail. One station per role (oldest
// first), a little locomotive that rides to the selected stop, a card for the
// stop, and a boarding-pass ticket whose tear-off stub downloads the résumé.

// ---------------------------------------------------------------------------
// All visible copy lives here so a copywriter can swap it in one place.
// Facts come from src/data/*.ts only.
// ---------------------------------------------------------------------------
const COPY = {
  eyebrow: "The route",
  title: "Five stops. 13 years. Still moving.",
  intro: "Select a station to see the role, then take the résumé with you.",
  hint: "Click a station",
  routeLabel: "Career stations, oldest first",
  stopWord: "Stop",
  ofWord: "of",
  currentBadge: "Now boarding",
  highlightLabel: "Along the way",
  stories: {
    cognizant: "UX Designer on Singapore Government work. A top-3 digital initiative. Public service design.",
    infosys: "Senior UX Designer. 10K+ field engineers, one client: KONE. Designing for the field.",
    fis: "Senior UX Designer on BFSI work for global banking clients. Banking, taken seriously.",
    nice: "Specialist Product Designer. 1M+ users, and 3× team capacity. Multiplying team output.",
    bp: "Design Lead, EU Fleet. $7M+ attributed revenue, 500K+ customers. Still on this line.",
  } as Record<string, string>,
  ticket: {
    heading: "Boarding pass",
    passengerLabel: "Passenger",
    passenger: "Harsh Solanki",
    classLabel: "Class",
    classValue: "Design Lead",
    fromLabel: "From",
    from: "Pune",
    toLabel: "To",
    to: "London & the EU",
    stubKicker: "Tear along the dotted line",
    download: "Download résumé (PDF)",
    stubNote: "The whole route, on one page.",
  },
  links: {
    story: "Read the full story",
    linkedin: "LinkedIn",
    email: "Email",
  },
} as const;

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
const INK = "#252222";
const PAPER = "#F7F7EF";
const ACC = "#E4572E";
const LOCO_W = 56;
const LOCO_H = 40;
const PAUSE_MS = 1200; // 0.7s travel + ~0.5s pause at each station
const BARCODE = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3, 1];

const CONTAINER: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const ITEM: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const STATIC_ITEM: Variants = { hidden: {}, visible: {} };

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: "easeIn" } },
};
const CARD_STATIC: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
  exit: { opacity: 1 },
};

const LOCO_SPRING = { type: "spring", duration: 0.7, bounce: 0.2 } as const;
const TEAR_SPRING = { type: "spring", duration: 0.5, bounce: 0.25 } as const;

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion";
const HOVER_ONLY = "[@media(hover:hover)]";

function useIsWide(): boolean {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return wide;
}

function startYear(period: string): string {
  return period.match(/\d{4}/)?.[0] ?? "";
}

// ---------------------------------------------------------------------------
// Locomotive glyph
// ---------------------------------------------------------------------------
function Locomotive({
  wheelRotate,
  puffKey,
  showPuffs,
}: {
  wheelRotate: ReturnType<typeof useTransform<number, number>>;
  puffKey: number;
  showPuffs: boolean;
}) {
  const wheels = [12, 26, 40];
  return (
    <svg
      width={LOCO_W}
      height={LOCO_H}
      viewBox={`0 0 ${LOCO_W} ${LOCO_H}`}
      fill="none"
      aria-hidden="true"
      className="overflow-visible"
    >
      {showPuffs &&
        [0, 1].map((i) => (
          <motion.circle
            key={`${puffKey}-${i}`}
            cx={41}
            cy={1}
            r={2.6 + i}
            fill={PAPER}
            stroke={INK}
            strokeWidth={1.6}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 0.85, 0], x: [0, -7 - i * 6, -13 - i * 8], y: [0, -8 - i * 3, -14 - i * 5] }}
            transition={{ duration: 0.9, delay: i * 0.18, ease: "easeOut" }}
          />
        ))}
      {/* boiler, cab, chimney, dome */}
      <rect x={14} y={12} width={34} height={16} rx={5} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <path d="M2 6h17v22H2z" fill={PAPER} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M0 6h21" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <rect x={6} y={10} width={8} height={8} rx={1} fill={ACC} stroke={INK} strokeWidth={1.8} />
      <path d="M38 12V6h7v6M36 6h11" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 12a4 4 0 018 0" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M19 22h28" stroke={ACC} strokeWidth={2.4} strokeLinecap="round" />
      {/* cow-catcher + chassis */}
      <path d="M48 26l7 5H48z" fill={PAPER} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M2 29h46" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      {wheels.map((cx) => (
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
// Ticket seam pieces
// ---------------------------------------------------------------------------
function Notch({ className, circle }: { className: string; circle: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${className}`}>
      <span className={`absolute size-6 rounded-full border-2 border-night bg-cream ${circle}`} />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function AboutRoute() {
  const reduced = !!useReducedMotion();
  const wide = useIsWide();
  const uid = useId();

  // Data is newest-first; the route reads oldest -> newest, left -> right.
  const stops = useMemo(() => [...experience].reverse(), []);
  const last = stops.length - 1;

  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }[]>([]);
  const [torn, setTorn] = useState(false);

  const routeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const snap = useRef(true);

  const inView = useInView(routeRef, { once: true, amount: 0.5 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const wheelRotate = useTransform([x, y], (v) => ((v as number[])[0] + (v as number[])[1]) * 3);
  const wheelStatic = useMotionValue(0);

  // Measure station centres so the locomotive can ride between them.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const t = track.getBoundingClientRect();
    const isWide = window.matchMedia("(min-width: 768px)").matches;
    const next = markerRefs.current.map((m) => {
      if (!m) return { x: 0, y: 0 };
      const r = m.getBoundingClientRect();
      const cx = r.left - t.left + r.width / 2;
      const cy = r.top - t.top + r.height / 2;
      return isWide ? { x: cx - LOCO_W / 2, y: 0 } : { x: 0, y: cy - LOCO_H / 2 };
    });
    snap.current = true;
    setPos(next);
  }, []);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  // Move the locomotive.
  useEffect(() => {
    const p = pos[selected];
    if (!p) return;
    if (snap.current || reduced) {
      x.set(p.x);
      y.set(p.y);
      snap.current = false;
      return;
    }
    const ax = animate(x, p.x, LOCO_SPRING);
    const ay = animate(y, p.y, LOCO_SPRING);
    return () => {
      ax.stop();
      ay.stop();
    };
  }, [pos, selected, reduced, x, y]);

  // Autoplay: teach the interaction once, then get out of the way.
  useEffect(() => {
    if (!inView || interacted) return;
    if (reduced) {
      setSelected(last);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      i += 1;
      if (i > last) return;
      setSelected(i);
      timer = setTimeout(step, PAUSE_MS);
    };
    setSelected(0);
    timer = setTimeout(step, 900);
    return () => clearTimeout(timer);
  }, [inView, interacted, reduced, last]);

  const choose = (i: number, focus = false) => {
    setInteracted(true);
    setSelected(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    let i = selected;
    if (k === "ArrowRight" || k === "ArrowDown") i = Math.min(last, selected + 1);
    else if (k === "ArrowLeft" || k === "ArrowUp") i = Math.max(0, selected - 1);
    else if (k === "Home") i = 0;
    else if (k === "End") i = last;
    else return;
    e.preventDefault();
    choose(i, true);
  };

  const role = stops[selected];
  const nextPulse = selected < last ? selected + 1 : 0;
  const container = reduced ? STATIC_ITEM : CONTAINER;
  const item = reduced ? STATIC_ITEM : ITEM;
  const cardVariants = reduced ? CARD_STATIC : CARD_VARIANTS;
  const canTear = !reduced;

  const tearTarget = !canTear || !torn ? { x: 0, y: 0, rotate: 0 } : wide ? { x: 10, y: 0, rotate: 2 } : { x: 0, y: 10, rotate: -1.5 };
  const onStubHover = (on: boolean) => {
    if (on && !window.matchMedia("(hover: hover)").matches) return;
    setTorn(on);
  };

  const linkClass = `group relative inline-flex items-center gap-2 py-1 font-serif text-lg text-night ${FOCUS}`;
  const underline = `absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-vermilion transition-transform duration-200 ease-out ${HOVER_ONLY}:group-hover:scale-x-100 group-focus-visible:scale-x-100`;

  return (
    <ThemeSection theme="light" id="about" label="About" className="px-6 py-[clamp(80px,11vw,150px)]">
      <motion.div
        className="mx-auto max-w-[1100px]"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Heading */}
        <motion.div variants={item} className="max-w-[640px]">
          <p className="landing-label text-vermilion">{COPY.eyebrow}</p>
          <h2 className="mt-3 font-serif text-[clamp(34px,5.4vw,60px)] leading-[1.05] text-night">{COPY.title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-night/75">{COPY.intro}</p>
        </motion.div>

        {/* THE ROUTE */}
        <motion.div variants={item} ref={routeRef} className="mt-12 md:mt-16">
          <div className="mb-3 flex h-6 items-center justify-end">
            <AnimatePresence>
              {!interacted && (
                <motion.p
                  key="hint"
                  className="landing-label flex items-center gap-2 text-vermilion"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.3, ease: EASE, delay: 0.4 }}
                >
                  {COPY.hint}
                  <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
                    <path d="M1 3c6 0 11 1 15 7M12 10l4 1 1-4" stroke={ACC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div
            ref={trackRef}
            role="tablist"
            aria-label={COPY.routeLabel}
            aria-orientation={wide ? "horizontal" : "vertical"}
            onKeyDown={onKeyDown}
            className="relative flex flex-col md:grid"
            style={wide ? { gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` } : undefined}
          >
            {/* desktop rail: double line + sleepers */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-[46px] hidden h-4 md:block"
              style={{ left: `${50 / stops.length}%`, right: `${50 / stops.length}%`, width: `${100 - 100 / stops.length}%` }}
              fill="none"
            >
              <defs>
                <pattern id={`${uid}-sleepers`} width="14" height="16" patternUnits="userSpaceOnUse">
                  <path d="M3 2v12" stroke={INK} strokeWidth="2" strokeLinecap="round" />
                </pattern>
              </defs>
              <rect width="100%" height="16" fill={`url(#${uid}-sleepers)`} />
              <line x1="0" x2="100%" y1="5" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" x2="100%" y1="11" y2="11" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            </svg>

            {/* mobile rail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[38px] left-[71px] top-[38px] w-[14px] md:hidden"
              style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${INK} 0 2px, transparent 2px 10px)` }}
            >
              <span className="absolute inset-y-0 left-[3px] right-[3px] border-x-2 border-night bg-cream/0" />
            </span>

            {/* locomotive */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 md:top-[11px]"
              style={{ x, y, width: LOCO_W, height: LOCO_H }}
            >
              <Locomotive wheelRotate={reduced ? wheelStatic : wheelRotate} puffKey={selected} showPuffs={!reduced && inView} />
            </motion.div>

            {stops.map((s, i) => {
              const isSel = i === selected;
              const isNow = s.current;
              const year = startYear(s.period);
              const place = [s.location].filter(Boolean).join(", ");
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${s.id}`}
                  aria-selected={isSel}
                  aria-current={isSel ? "step" : undefined}
                  aria-controls={`${uid}-panel`}
                  tabIndex={isSel ? 0 : -1}
                  onClick={() => choose(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(s.id)}
                  onPointerLeave={() => setHovered((h) => (h === s.id ? null : h))}
                  className={`group relative flex cursor-pointer items-center gap-4 rounded-md py-3 pl-16 text-left md:flex-col md:items-center md:gap-0 md:px-1 md:pb-2 md:pl-1 md:pt-[57px] md:text-center ${FOCUS}`}
                >
                  {/* stem to the rail (desktop) */}
                  <span aria-hidden="true" className="hidden h-[9px] w-[2px] bg-night md:absolute md:left-1/2 md:top-[57px] md:block md:-translate-x-1/2" />
                  <span
                    ref={(el) => {
                      markerRefs.current[i] = el;
                    }}
                    className={`relative flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-night text-[12px] font-bold transition-[background-color,box-shadow] duration-200 md:mt-[9px] ${
                      isNow ? "bg-vermilion text-night" : isSel ? "bg-night text-cream" : `bg-cream text-night ${HOVER_ONLY}:group-hover:bg-night/10`
                    } ${isSel ? "shadow-[0_0_0_3px_#F7F7EF,0_0_0_5px_#252222]" : ""}`}
                  >
                    {i + 1}
                    {!interacted && !reduced && inView && i === nextPulse && (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-[2px] rounded-full border-2 border-vermilion"
                        animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
                        transition={{ duration: 1.4, ease: "easeOut", repeat: Infinity }}
                      />
                    )}
                  </span>
                  <span className="md:mt-3">
                    <span className={`block font-serif text-[19px] leading-tight md:text-[18px] ${isSel ? "text-night" : "text-night/80"}`}>{s.company}</span>
                    <span className="landing-label mt-1 block text-night/60 md:hidden">{s.period}</span>
                    <span className="landing-label mt-1 hidden text-night/60 md:block">{year}</span>
                  </span>

                  {/* hover preview (mouse only) */}
                  <AnimatePresence>
                    {hovered === s.id && !isSel && (
                      <motion.span
                        key="tip"
                        role="presentation"
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md border-2 border-night bg-night px-2.5 py-1.5 text-center text-[12px] leading-snug text-cream md:block"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE } }}
                        exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      >
                        {s.title}
                        {place ? ` · ${place}` : ""}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Role card */}
          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${role.id}`}
            aria-live="polite"
            className="relative mt-10 min-h-[220px] md:mt-14 md:min-h-[190px]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={role.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid gap-5 border-2 border-night bg-[#FFFDF6] p-6 shadow-[6px_6px_0_#252222] md:grid-cols-[1fr_auto] md:gap-10 md:p-8"
              >
                <div>
                  <p className="landing-label flex flex-wrap items-center gap-3 text-night/60">
                    <span>
                      {COPY.stopWord} {selected + 1} {COPY.ofWord} {stops.length}
                    </span>
                    {role.current && (
                      <span className="whitespace-nowrap rounded-full border-2 border-night bg-vermilion px-3 py-1 leading-none text-night">{COPY.currentBadge}</span>
                    )}
                  </p>
                  <h3 className="mt-2 font-serif text-[clamp(28px,3.6vw,40px)] leading-tight text-night">{role.company}</h3>
                  <p className="mt-1 text-[17px] text-night">
                    {role.title}
                    {role.location ? <span className="text-night/60"> · {role.location}</span> : null}
                  </p>
                  <p className="landing-label mt-2 text-night/60">{role.period}</p>
                  <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-night/80">{COPY.stories[role.id]}</p>
                </div>
                <div className="self-start border-2 border-night bg-cream px-4 py-3 md:max-w-[240px]">
                  <p className="landing-label text-vermilion">{COPY.highlightLabel}</p>
                  <p className="mt-1 font-serif text-[19px] leading-snug text-night">{role.highlight}</p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* THE TICKET */}
        <motion.div variants={item} className="mt-20 md:mt-28">
          <div className="relative flex flex-col md:max-w-[880px] md:flex-row">
            {/* main panel */}
            <div className="relative flex-1 border-2 border-night bg-[#FFFDF6] p-6 shadow-[6px_6px_0_#252222] max-md:border-b-0 md:border-r-0 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="landing-label text-vermilion">{COPY.ticket.heading}</p>
                <svg width="64" height="18" viewBox="0 0 64 18" aria-hidden="true" className="shrink-0">
                  {BARCODE.slice(0, 14).map((w, i) => {
                    const xPos = BARCODE.slice(0, i).reduce((a, b) => a + b + 1.4, 0) * 1.1;
                    return <rect key={i} x={xPos} y={0} width={w * 0.9} height={18} fill={INK} />;
                  })}
                </svg>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
                <div>
                  <dt className="landing-label text-night/60">{COPY.ticket.passengerLabel}</dt>
                  <dd className="mt-1 font-serif text-[clamp(20px,2.4vw,26px)] leading-tight text-night">{COPY.ticket.passenger}</dd>
                </div>
                <div>
                  <dt className="landing-label text-night/60">{COPY.ticket.classLabel}</dt>
                  <dd className="mt-1 font-serif text-[clamp(20px,2.4vw,26px)] leading-tight text-night">{COPY.ticket.classValue}</dd>
                </div>
                <div>
                  <dt className="landing-label text-night/60">{COPY.ticket.fromLabel}</dt>
                  <dd className="mt-1 font-serif text-[clamp(20px,2.4vw,26px)] leading-tight text-night">{COPY.ticket.from}</dd>
                </div>
                <div>
                  <dt className="landing-label text-night/60">{COPY.ticket.toLabel}</dt>
                  <dd className="mt-1 font-serif text-[clamp(20px,2.4vw,26px)] leading-tight text-night">{COPY.ticket.to}</dd>
                </div>
              </dl>

              {/* seam: perforation + notches (stays put when the stub tears) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 border-t-2 border-dashed border-night md:inset-x-auto md:inset-y-4 md:right-0 md:border-l-2 md:border-t-0"
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-[6px] h-[6px] origin-top bg-night/15 md:inset-x-auto md:-right-[10px] md:bottom-2 md:top-2 md:h-auto md:w-[10px] md:origin-left"
                initial={false}
                animate={canTear && torn ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.4 }}
                transition={{ duration: 0.2, ease: EASE }}
              />
              <Notch className="-right-[14px] -top-[2px] h-3 w-6 max-md:hidden" circle="-top-3 left-0" />
              <Notch className="-bottom-[2px] -right-[14px] h-3 w-6 max-md:hidden" circle="bottom-[-12px] left-0" />
              <Notch className="-bottom-3 -left-[2px] h-6 w-3 md:hidden" circle="-left-3 top-0" />
              <Notch className="-bottom-3 -right-[2px] h-6 w-3 md:hidden" circle="-right-3 top-0" />
            </div>

            {/* stub: the primary action */}
            <motion.a
              href="/HarshSolanki_Resume.pdf"
              download
              onHoverStart={() => onStubHover(true)}
              onHoverEnd={() => onStubHover(false)}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setTorn(true);
              }}
              onBlur={() => setTorn(false)}
              initial={false}
              animate={tearTarget}
              whileTap={{ scale: 0.97 }}
              transition={reduced ? { duration: 0 } : TEAR_SPRING}
              style={{ transformOrigin: wide ? "0% 100%" : "0% 0%" }}
              className={`group relative z-10 flex cursor-pointer flex-row items-center justify-between gap-4 border-2 border-night bg-vermilion p-6 text-night shadow-[6px_6px_0_#252222] max-md:border-t-0 md:w-[230px] md:flex-col md:items-start md:justify-between md:border-l-0 md:p-7 ${FOCUS}`}
            >
              {/* the stub's own torn edge appears as it pulls away */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 -top-[2px] border-t-2 border-dashed border-night md:inset-x-auto md:inset-y-4 md:-left-[2px] md:border-l-2 md:border-t-0"
                initial={false}
                animate={{ opacity: canTear && torn ? 1 : 0 }}
                transition={{ duration: 0.15 }}
              />
              <span className="landing-label">{COPY.ticket.stubKicker}</span>
              <span className="font-serif text-[clamp(22px,2.6vw,28px)] leading-tight">{COPY.ticket.download}</span>
              <span className="flex items-end justify-between gap-3">
                <span className="max-w-[16ch] font-sans text-[12px] leading-snug text-night/85">{COPY.ticket.stubNote}</span>
                <motion.svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  aria-hidden="true"
                  animate={{ y: canTear && torn ? 3 : 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <path d="M11 3v13M5 11l6 6 6-6M4 20h14" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </span>
            </motion.a>
          </div>
        </motion.div>

        {/* Secondary links */}
        <motion.ul variants={item} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <li>
            <Link href="/about" className={linkClass}>
              <span className="relative">
                {COPY.links.story}
                <span aria-hidden="true" className={underline} />
              </span>
              <span aria-hidden="true" className={`transition-transform duration-200 ease-out ${HOVER_ONLY}:group-hover:translate-x-1`}>
                →
              </span>
            </Link>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/harshsolanki-hs/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              <span className="relative">
                {COPY.links.linkedin}
                <span aria-hidden="true" className={underline} />
              </span>
            </a>
          </li>
          <li>
            <a href="mailto:harsh.solanki17@gmail.com" className={linkClass}>
              <span className="relative">
                {COPY.links.email}
                <span aria-hidden="true" className={underline} />
              </span>
            </a>
          </li>
        </motion.ul>
      </motion.div>
    </ThemeSection>
  );
}
