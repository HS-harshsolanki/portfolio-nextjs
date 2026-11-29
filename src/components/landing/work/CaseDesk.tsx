"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { cubicBezier, motion, useInView, useMotionValueEvent, useTransform } from "framer-motion";
import { EASE, EASE_OUT_EXPO, scrollToY } from "@/lib/motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { CaseArt, type Lens } from "./art/CaseArt";
import Segmented from "./Segmented";
import { CASES, LENSES, LENSES_SHORT, LENS_IDS, SECTION, type DeskCase } from "./leadLens";

// "The case desk": one inked card pair, a design-lead lens control, five cases.
// Desktop: pinned, scroll steps case by case (the visitor can take over any lens). The index is clickable.
// Tablet and mobile: normal flow, headline above art, tap a lens. Reduced motion: every beat written out.

const EASE_OUT = cubicBezier(0.33, 1, 0.68, 1);
const EASE_OUT_ARR = EASE.out as unknown as [number, number, number, number];
const S0 = 0.04; // pinned stage visible from the start; chapter 0 begins here
const W = 0.175; // chapter width in progress
const N = CASES.length;

// One scale figure per case for the index, taken from each case's own stats and scale line.
const INDEX_FIG = ["500K+ customers", "3 backend services", "13 tested assumptions", "Used on 280+ projects", "175 of 189 changes paired"];


// The shortest lens panel is the default on small screens, so the first view stays compact.
const shortestLens = (c: DeskCase): Lens => c.beats.reduce<number>((m, b, i) => (b.detail.length < c.beats[m].detail.length ? i : m), 0) as Lens;

// ─── small pieces ─────────────────────────────────────────────────────────────

// Hand-drawn vermilion underline, same path as What I do.
function Underline({ play }: { play: boolean }) {
  return (
    <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -left-[2%] top-[90%] h-[0.34em] w-[104%] text-vermilion" fill="none">
      <motion.path
        d="M0 70 C 120 52, 260 84, 400 62 S 700 80, 1000 58"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: play ? 0 : 1 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT_EXPO }}
      />
    </svg>
  );
}

function CaseHead({ c, plain, play = true }: { c: DeskCase; plain?: boolean; play?: boolean }) {
  const h = c.headline;
  const [, glue, rest] = h.post.match(/^(\S*)([\s\S]*)$/) ?? ["", "", h.post];
  return (
    <div>
      <p className="landing-label mb-3 text-night/65">
        <span className="text-vermilion">{c.no}</span> · {c.name}
      </p>
      <h3 className="text-[clamp(30px,3.4vw,48px)] font-medium leading-[1.08] tracking-[-0.025em] text-balance">
        {h.pre}
        <span className="whitespace-nowrap">
          <span className="relative inline-block italic">
            {h.em}
            {!plain && <Underline play={play} />}
          </span>
          {glue}
        </span>
        {rest}
      </h3>
    </div>
  );
}

// The three beats, always visible. The chosen beat opens into its full wording in place; the others keep
// their one-line lead, so no sentence is ever shown twice. `all` writes every beat out in full.
function BeatStack({ c, lens, all, panelId, prefix, reduced }: { c: DeskCase; lens: Lens | -1; all?: boolean; panelId?: string; prefix?: string; reduced?: boolean }) {
  return (
    <ul className="m-0 list-none p-0">
      {c.beats.map((b, i) => {
        const on = lens === i;
        const open = all || on;
        const live = on && !!panelId;
        return (
          <li
            key={b.label}
            className={`grid grid-cols-1 gap-x-4 gap-y-0.5 border-t border-night/20 py-3 transition-colors duration-200 last:border-b sm:grid-cols-[150px_1fr] ${on ? "bg-[#eceadf]" : ""}`}
          >
            <span className={`landing-label pl-2 text-[12px] ${on ? "text-night" : "text-night/70"}`}>{b.label}</span>
            {live ? (
              <motion.span
                key={`${c.id}-${i}`}
                role="tabpanel"
                id={panelId}
                aria-labelledby={`${prefix}-${i}`}
                aria-live="polite"
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT_ARR }}
                className="block border-l-2 border-vermilion pl-3 pr-2 font-sans text-[15px] leading-relaxed text-night/90 sm:ml-0"
              >
                {b.detail}
              </motion.span>
            ) : (
              <span className="block pl-2 pr-2 font-sans text-[15px] leading-relaxed text-night/80 sm:pl-0">{open ? b.detail : b.text}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Segmented lens control directly under the headline, then the beats (desktop) or the one chosen panel (tap).
function LensBlock({ c, lens, onLens, tap, reduced, onInteract, sizer }: { c: DeskCase; lens: Lens; onLens: (l: Lens) => void; tap: boolean; reduced: boolean; onInteract?: () => void; sizer?: boolean }) {
  const panelId = `work-panel-${c.id}`;
  const prefix = `work-lens-${c.id}`;
  return (
    <div className="flex flex-col gap-4" onPointerEnter={onInteract}>
      <div>
        <p className="landing-label mb-2 text-[12px] text-night/70">{tap ? "Open a beat" : "Read it as a design lead"}</p>
        {sizer ? <div className="min-h-[52px]" /> : <Segmented items={LENSES} short={LENSES_SHORT} value={lens} onChange={(i) => onLens(i as Lens)} layoutId={`work-lens-pill-${c.id}`} label="Design-lead lens" panelId={panelId} idPrefix={prefix} />}
      </div>
      <BeatStack c={c} lens={lens} panelId={sizer ? undefined : panelId} prefix={prefix} reduced={reduced} />
    </div>
  );
}

// Big Lora numerals, as in the impact band, each with its basis in small type.
function StatChips({ c, max, dim }: { c: DeskCase; max?: number; dim?: boolean }) {
  return (
    <ul className={`m-0 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 transition-opacity duration-200 ${dim ? "opacity-20" : ""}`}>
      {c.stats.slice(0, max ?? 3).map((s) => (
        <li key={s.value + s.label} className="min-w-[110px] flex-1 border-t-2 border-night pt-2">
          <span className={`block whitespace-nowrap font-serif font-medium leading-none tracking-[-0.02em] tabular-nums ${s.value.length > 5 ? "text-[clamp(28px,2.7vw,38px)]" : "text-[clamp(32px,3.2vw,44px)]"}`}>{s.value}</span>
          <span className="mt-1 block font-sans text-[14px] leading-snug text-night/90">{s.label}</span>
          <span className="mt-0.5 block font-sans text-[13px] leading-snug text-night/75">{s.source}</span>
        </li>
      ))}
    </ul>
  );
}

function Cta({ c, full }: { c: DeskCase; full?: boolean }) {
  return (
    <Link
      href={c.href}
      className={`${full ? "flex w-full justify-center" : "inline-flex"} min-h-11 items-center rounded-[10px] border-2 border-night bg-night px-7 py-3.5 font-serif text-[clamp(18px,1.5vw,21px)] text-cream shadow-[6px_6px_0_#E4572E] transition-[transform,box-shadow] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion active:translate-x-[3px] active:translate-y-[3px] active:shadow-[3px_3px_0_#E4572E] [@media(hover:hover)]:hover:-translate-x-[2px] [@media(hover:hover)]:hover:-translate-y-[2px] [@media(hover:hover)]:hover:shadow-[8px_8px_0_#E4572E]`}
    >
      Explore the case study
      <span className="sr-only">: {c.name}</span>
    </Link>
  );
}

// ─── index ────────────────────────────────────────────────────────────────────

// The five-case index: number, name, type and one scale figure. Active is inverted; arrow keys activate.
function Rail({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const focused = refs.current.findIndex((el) => el === document.activeElement);
    const cur = focused >= 0 ? focused : active;
    let n = -1;
    if (e.key === "ArrowRight") n = Math.min(N - 1, cur + 1);
    if (e.key === "ArrowLeft") n = Math.max(0, cur - 1);
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = N - 1;
    if (n < 0) return;
    e.preventDefault();
    // Focus without scrolling, or the browser's own scroll cancels the animated jump.
    refs.current[n]?.focus({ preventScroll: true });
    // scrollToY cancels itself on any keydown still bubbling to window, so start it after this event.
    window.setTimeout(() => onSelect(n), 0);
  };
  // Keep the active chip in view inside the horizontal rail (small screens) without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const el = refs.current[active];
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);
  return (
    <div ref={listRef} role="tablist" aria-label="Cases" onKeyDown={onKey} className="grid grid-cols-5 gap-1.5 py-1 md:gap-3">
      {CASES.map((c, i) => {
        const on = i === active;
        return (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={on}
            aria-label={`Case ${c.no}: ${c.name}, ${c.railType}, ${INDEX_FIG[i]}`}
            tabIndex={on ? 0 : -1}
            onClick={() => onSelect(i)}
            className={`relative isolate flex min-h-11 min-w-0 flex-col items-center justify-center rounded-[10px] border-2 px-1 py-2 text-center md:items-start md:px-3 md:text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion active:scale-[0.97] md:py-2.5 ${
              on ? "border-night text-cream" : "border-night/25 text-night [@media(hover:hover)]:hover:border-night"
            }`}
          >
            {on && <motion.span layoutId="work-index-active" transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} className="absolute inset-0 -z-10 rounded-[8px] bg-night" />}
            <span className={`landing-label text-[11px] ${on ? "text-cream" : "text-night/70"}`}>
              {c.no}
              <span className="hidden 2xl:inline"> · {c.railType}</span>
            </span>
            <span className="mt-0.5 hidden font-serif text-[clamp(15px,1.3vw,18px)] font-medium leading-tight md:block">{c.name}</span>
            <span className={`mt-1 hidden font-sans text-[13px] font-bold leading-tight md:block ${on ? "text-cream" : "text-night/85"}`}>{INDEX_FIG[i]}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── art card ─────────────────────────────────────────────────────────────────

// One affordance: the toggle reveals a thumbnail, and the thumbnail itself is the link.
function Peek({ c, inline, onOpen }: { c: DeskCase; inline?: boolean; onOpen?: (o: boolean) => void }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || pinned;
  useEffect(() => onOpen?.(open), [open, onOpen]);
  const thumb = (
    <Link
      href={c.href}
      aria-label={`Open the real screens: ${c.name}`}
      className="group relative block rounded-[6px] border-2 border-night bg-[#eceadf] p-1 shadow-[4px_4px_0_#252222] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" className="block h-auto max-h-[200px] w-auto max-w-full rounded-[3px] md:max-w-[220px]" />
      <span className="landing-label absolute bottom-2 right-2 whitespace-nowrap rounded-full border-2 border-night bg-cream px-2 py-0.5 text-[11px]">Open ↗</span>
    </Link>
  );
  return (
    <div className="relative flex w-full flex-col items-start" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <button
        type="button"
        aria-pressed={pinned}
        onClick={() => setPinned((v) => !v)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        className="landing-label inline-flex min-h-11 items-center gap-2 text-[12px] text-night/80 underline decoration-vermilion decoration-2 underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion active:scale-[0.97] [@media(hover:hover)]:hover:text-night"
      >
        Peek at the real screens
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open &&
        (inline ? (
          <div className="mb-2 w-fit max-w-full">{thumb}</div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE_OUT_ARR }} className="absolute bottom-0 right-0 z-10 w-fit max-w-[260px]">
            {thumb}
          </motion.div>
        ))}
    </div>
  );
}

function ArtPlate({ c, lens, armed, still }: { c: DeskCase; lens: Lens; armed: boolean; still: boolean }) {
  return (
    <div className="relative mx-auto aspect-[480/300] w-full max-w-[352px] md:max-w-none">
      <div className="absolute inset-0">{armed || still ? <CaseArt key={c.id} id={c.id} lens={lens} reduced={still} fill /> : null}</div>
    </div>
  );
}

function ArtMeta({ c }: { c: DeskCase }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <span className="landing-label rounded-full border-2 border-night px-3 py-1">{c.pill}</span>
      <p className="font-sans text-[13px] leading-snug text-night/75">{c.scale}</p>
    </div>
  );
}

// ─── static (reduced motion): every beat written out ─────────────────────────

function StaticCase({ c }: { c: DeskCase }) {
  return (
    <article id={`work-case-${c.id}`} aria-label={c.name} className="grid min-w-0 items-start gap-7 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex min-w-0 flex-col gap-5 rounded-[16px] border-2 border-night bg-cream p-4 shadow-[6px_6px_0_#E4572E] md:p-6">
        <CaseHead c={c} plain />
        <BeatStack c={c} lens={-1} all />
        <div>
          <Cta c={c} />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-5 rounded-[16px] border-2 border-night bg-cream p-4 shadow-[6px_6px_0_#252222] md:p-6">
        <ArtMeta c={c} />
        <ArtPlate c={c} lens={0} armed still />
        <StatChips c={c} />
        <Peek c={c} inline />
      </div>
    </article>
  );
}

// ─── flow (tablet, mobile): normal scroll, tap a lens ────────────────────────

function FlowCase({ c, lens, onLens }: { c: DeskCase; lens: Lens; onLens: (l: Lens) => void }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.article
      ref={ref}
      id={`work-case-${c.id}`}
      aria-label={c.name}
      initial={{ opacity: 0, y: 36 }}
      animate={seen ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mb-7 grid w-full min-w-0 max-w-[720px] scroll-mt-44 gap-5 rounded-[16px] border-2 border-night bg-cream p-4 shadow-[6px_6px_0_#E4572E] sm:p-6 md:max-w-none md:grid-cols-2 md:gap-x-7"
    >
      <div className="md:col-span-2">
        <CaseHead c={c} play={seen} />
      </div>
      <div className="min-w-0 md:col-start-1 md:row-start-2">
        <ArtMeta c={c} />
        <ArtPlate c={c} lens={lens} armed={seen} still={false} />
      </div>
      <div className="min-w-0 md:col-start-1 md:row-start-3">
        <StatChips c={c} max={2} />
      </div>
      <div className="min-w-0 md:col-start-2 md:row-start-2">
        <LensBlock c={c} lens={lens} onLens={onLens} tap reduced={false} />
      </div>
      <div className="flex min-w-0 md:col-start-1 md:row-start-4">
        <Peek c={c} inline />
      </div>
      <div className="min-w-0 md:col-start-2 md:row-start-3 md:self-end">
        <Cta c={c} full />
      </div>
    </motion.article>
  );
}

function Outro() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[56ch] px-6 pb-[clamp(16px,2.5vw,32px)] pt-[clamp(20px,3vw,40px)] text-center font-serif text-[clamp(17px,1.6vw,22px)] italic text-night/70"
    >
      {SECTION.proof}
    </motion.p>
  );
}

function Flow({ still }: { still: boolean }) {
  const [active, setActive] = useState(0);
  const [lenses, setLenses] = useState<Lens[]>(() => CASES.map(shortestLens));

  useEffect(() => {
    if (still) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.id.replace("work-case-", "")));
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    CASES.forEach((c) => {
      const el = document.getElementById(`work-case-${c.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [still]);

  const go = (i: number) => {
    const el = document.getElementById(`work-case-${i}`);
    if (!el) return;
    const rail = document.getElementById("work-rail");
    const off = rail ? rail.getBoundingClientRect().bottom + 12 : 130;
    scrollToY(el.getBoundingClientRect().top + window.scrollY - off);
  };

  if (still)
    return (
      <>
        <div className="mx-auto flex max-w-[1180px] flex-col gap-[clamp(32px,5vw,64px)] px-6 pb-6">
          {CASES.map((c) => (
            <StaticCase key={c.id} c={c} />
          ))}
        </div>
        <Outro />
      </>
    );

  return (
    <>
      <div className="mx-auto max-w-[1180px] px-6 pb-2">
        <div id="work-rail" className="sticky top-[56px] z-30 -mx-6 mb-5 border-b border-night/15 bg-cream/95 px-6 py-2 backdrop-blur">
          <Rail active={active} onSelect={go} />
        </div>
        {CASES.map((c) => (
          <FlowCase key={c.id} c={c} lens={lenses[c.id]} onLens={(l) => setLenses((a) => a.map((v, k) => (k === c.id ? l : v)))} />
        ))}
      </div>
      <Outro />
    </>
  );
}

// ─── pin (desktop): scroll steps case and lens ───────────────────────────────

const chapterOf = (p: number) => Math.max(0, Math.min(N - 1, Math.floor((p - S0) / W)));
const lensOf = (p: number, c: number): Lens => {
  const t = (p - (S0 + c * W)) / W;
  return t < 0.36 ? 0 : t < 0.68 ? 1 : 2;
};
// A brief crossfade at each boundary; everything between is fully opaque.
const stageOpacity = (p: number) => {
  for (let k = 1; k < N; k++) {
    const b = S0 + k * W;
    const o0 = b - 0.08 * W;
    const o1 = b - 0.03 * W;
    const i1 = b + 0.06 * W;
    if (p >= o0 && p < o1) return 1 - EASE_OUT((p - o0) / (o1 - o0));
    if (p >= o1 && p < b) return 0;
    if (p >= b && p < i1) return EASE_OUT((p - b) / (i1 - b));
  }
  return 1;
};

function Pin() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { progress } = useSceneProgress(wrapRef, 0);
  const armed = useInView(wrapRef, { once: true, margin: "0px 0px -35% 0px" });
  const [chapter, setChapter] = useState(0);
  const [scrollLens, setScrollLens] = useState<Lens>(0);
  const [pick, setPick] = useState<{ c: number; l: Lens } | null>(null);
  const opacity = useTransform(progress, stageOpacity);
  const [peekOpen, setPeekOpen] = useState(false);
  // Short laptop windows (1440x800, 1280x720): scale the desk down just enough that the
  // case tabs and the CTA both stay on screen. Never scales up.
  const fitRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ s: 1, h: 0 });
  useEffect(() => {
    const el = fitRef.current;
    if (!el) return;
    const measure = () => {
      const natural = el.offsetHeight;
      const avail = window.innerHeight - 64 - 12 - 20; // nav, bottom pad, air
      const next = natural > 0 ? Math.min(1, Math.max(0.72, avail / natural)) : 1;
      setFit((f) => (Math.abs(f.s - next) < 0.005 && f.h === natural ? f : { s: next, h: natural }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const sync = useCallback((p: number) => {
    const c = chapterOf(p);
    setChapter(c);
    setScrollLens(lensOf(p, c));
  }, []);
  useMotionValueEvent(progress, "change", sync);
  useEffect(() => sync(progress.get()), [progress, sync]);
  useEffect(() => setPick(null), [chapter]);

  const c = CASES[chapter];
  const lens: Lens = pick && pick.c === chapter ? pick.l : scrollLens;

  // Land just inside the case's opaque dwell, on its first lens, never on a crossfade seam.
  const select = (i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    // t = 0.18 of the chapter: clear of the crossfade seam, and inside "The call".
    scrollToY(top + (S0 + (i + 0.18) * W) * range);
  };

  return (
    <>
      <div ref={wrapRef} className="relative -mt-[4svh] h-[470svh]">
        <div className="scene-pin">
          <div className="mx-auto flex h-full max-w-[1180px] flex-col justify-center gap-2 px-6 pb-3 pt-[64px]">
            {/* The tabs and the desk scale together, so they stay the same width. */}
            <div
              ref={fitRef}
              className="flex flex-col gap-2"
              style={fit.s < 1 ? { transform: `scale(${fit.s})`, transformOrigin: "top center", marginBottom: -(1 - fit.s) * fit.h } : undefined}
            >
            <Rail active={chapter} onSelect={select} />
            <motion.div style={{ opacity }} className="grid grid-cols-[1.02fr_1.1fr] items-stretch gap-7">
              <div className="flex min-w-0 flex-col rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#E4572E]">
                <div className="grid">
                  {CASES.flatMap((k) =>
                    ([0, 1, 2] as Lens[]).map((l) => (
                      <div key={`${k.id}-${l}`} aria-hidden="true" className="invisible flex flex-col gap-4 [grid-area:1/1]">
                        <CaseHead c={k} plain />
                        <LensBlock c={k} lens={l} onLens={() => {}} tap={false} reduced sizer />
                      </div>
                    ))
                  )}
                  <div className="flex flex-col gap-4 [grid-area:1/1]">
                    <CaseHead key={c.id} c={c} />
                    <LensBlock c={c} lens={lens} onLens={(l) => setPick({ c: chapter, l })} tap={false} reduced={false} onInteract={() => pick?.c !== chapter && setPick({ c: chapter, l: scrollLens })} />
                  </div>
                </div>
                <div className="mt-auto pt-2">
                  <Cta c={c} />
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-3 rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#252222]">
                <div className="flex flex-1 flex-col">
                  <ArtMeta c={c} />
                  <div className="flex flex-1 items-center">
                    <ArtPlate key={c.id} c={c} lens={lens} armed={armed} still={false} />
                  </div>
                </div>
                <StatChips c={c} dim={peekOpen} />
                <div className="mt-auto">
                  <Peek key={c.id} c={c} onOpen={setPeekOpen} />
                </div>
              </div>
            </motion.div>
            </div>
          </div>
        </div>
      </div>
      <Outro />
    </>
  );
}

export default function CaseDesk() {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 720px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  if (reduced) return <Flow still />;
  if (wide) return <Pin />;
  return <Flow still={false} />;
}

export { LENS_IDS };
