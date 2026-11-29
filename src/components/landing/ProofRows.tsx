"use client";

import { useRef } from "react";
import { cubicBezier, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import ThemeSection from "./ThemeSection";

// Impact as a pinned, dark scene. Each headline figure takes over the screen and
// counts up as you scroll, next to a hand-drawn picture of what it means. The
// last chapter counts the four secondary figures up together. Figures are the
// ones already published on this site; none are new.
const N = 5;
// cubic ease-out, used for every scrubbed count/bar so the scene shares one curve
const EASE_OUT = cubicBezier(0.33, 1, 0.68, 1);

function useLocal(p: MotionValue<number>, i: number) {
  return useTransform(p, [i / N, (i + 1) / N], [0, 1]);
}

// Figures always show their real value: no count-up from a lower start, so a wrong
// number is never on screen or in the server HTML. The pictures carry the motion.
function Count({ to, fmt, className }: { to: number; fmt: (n: number) => string; className?: string }) {
  return <span className={className}>{fmt(to)}</span>;
}

/* ---------- little hand-drawn pictures, all scrubbed by the chapter's progress ---------- */

function DotCell({ p, idx, total }: { p: MotionValue<number>; idx: number; total: number }) {
  const start = 0.1 + (idx / total) * 0.5;
  const opacity = useTransform(p, [start, start + 0.05], [0.12, 1]);
  const col = idx % 24;
  const row = Math.floor(idx / 24);
  const hot = idx > total - 12;
  return <motion.circle cx={8 + col * 15} cy={8 + row * 15} r={3.6} fill={hot ? "#E4572E" : "#F7F7EF"} style={{ opacity }} />;
}
function DotField({ p, cls = "w-full" }: { p: MotionValue<number>; cls?: string }) {
  const total = 24 * 10;
  return (
    <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => (
        <DotCell key={i} p={p} idx={i} total={total} />
      ))}
    </svg>
  );
}

function StreamDot({ p, base, speed, y, hot }: { p: MotionValue<number>; base: number; speed: number; y: number; hot: boolean }) {
  const cx = useTransform(p, (v) => (base + v * speed * 360) % 360);
  return <motion.circle cx={cx} cy={y} r={hot ? 5 : 3.6} fill={hot ? "#E4572E" : "#F7F7EF"} />;
}
function Streams({ p, cls = "w-full" }: { p: MotionValue<number>; cls?: string }) {
  return (
    <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <line x1={0} x2={360} y1={16 + r * 30} y2={16 + r * 30} stroke="#F7F7EF" strokeOpacity={0.18} strokeWidth={1.4} />
          {[0, 1, 2, 3, 4, 5].map((d) => (
            <StreamDot key={d} p={p} base={d * 60 + r * 17} speed={1.4 + r * 0.45} y={16 + r * 30} hot={d === 2 && r % 2 === 0} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Bar({ p, i }: { p: MotionValue<number>; i: number }) {
  const scaleY = useTransform(p, [0.1 + i * 0.06, 0.28 + i * 0.06], [0, 1], { ease: EASE_OUT });
  const h = 30 + i * 15;
  return (
    <motion.rect
      x={14 + i * 42}
      y={150 - h}
      width={30}
      height={h}
      rx={3}
      fill={i === 7 ? "#E4572E" : "#F7F7EF"}
      fillOpacity={i === 7 ? 1 : 0.85}
      style={{ scaleY, originY: 1 }}
    />
  );
}
function Bars({ p, cls = "w-full" }: { p: MotionValue<number>; cls?: string }) {
  return (
    <svg viewBox="0 0 360 150" className={`${cls} overflow-visible`} aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <Bar key={i} p={p} i={i} />
      ))}
    </svg>
  );
}

function Compare({ p, to = 0.8, cls = "w-full" }: { p: MotionValue<number>; to?: number; cls?: string }) {
  const after = useTransform(p, [0.14, 0.6], [1, to], { ease: EASE_OUT });
  const draw = useTransform(p, [0, 0.1], [0, 1]);
  return (
    <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
      <text x={0} y={30} fontSize={12} fill="#F7F7EF" fillOpacity={0.6} style={{ fontFamily: "var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>
        BEFORE
      </text>
      <motion.rect x={0} y={40} width={360} height={26} rx={13} fill="#F7F7EF" fillOpacity={0.35} style={{ scaleX: draw, originX: 0 }} />
      <text x={0} y={102} fontSize={12} fill="#E4572E" style={{ fontFamily: "var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>
        AFTER
      </text>
      <motion.rect x={0} y={112} width={360} height={26} rx={13} fill="#E4572E" style={{ scaleX: after, originX: 0 }} />
    </svg>
  );
}

/* ---------- chapters ---------- */

interface Big {
  label: string;
  to: number;
  fmt: (n: number) => string;
  caption: string;
  art: (p: MotionValue<number>) => React.ReactNode;
}
const BIG: Big[] = [
  { label: "Customers", to: 500, fmt: (n) => `${n}K+`, caption: "customers on the platform my teams design for.", art: (p) => <DotField p={p} /> },
  { label: "Volume", to: 12, fmt: (n) => `~${n}M`, caption: "transactions flowing through it every month.", art: (p) => <Streams p={p} /> },
  { label: "Cost impact", to: 7, fmt: (n) => `$${n}M+`, caption: "estimated cost impact from the roadmap work I co-led (bp business estimate).", art: (p) => <Bars p={p} /> },
  { label: "Speed", to: 20, fmt: (n) => `${n}%`, caption: "faster task completion on core workflows, measured through usability benchmarks and Mixpanel.", art: (p) => <Compare p={p} /> },
];

function BigChapter({ i, p, c }: { i: number; p: MotionValue<number>; c: Big }) {
  const local = useLocal(p, i);
  // Sequenced: this chapter fades fully out before the next starts fading in,
  // so two figures are never legible on top of each other.
  const inA = i === 0 ? 0 : (i - 0.05) / N;
  const inB = i === 0 ? 0.02 / N : (i + 0.08) / N;
  const stops = [inA, inB, (i + 0.84) / N, (i + 0.95) / N];
  // the first figure is already in place when the scene arrives, so the hand-off is never empty
  const opacity = useTransform(p, stops, [i === 0 ? 1 : 0, 1, 1, 0]);
  const y = useTransform(p, stops, [i === 0 ? 0 : 40, 0, 0, -40]);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  const willChange = useTransform(opacity, (o) => (o < 0.01 ? "auto" : "transform, opacity"));
  return (
    <motion.div style={{ opacity, y, visibility, willChange }} className="pointer-events-none absolute inset-0 flex items-center px-6 md:px-14">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div>
          <p className="landing-label mb-6 text-vermilion">{c.label}</p>
          <Count
            to={c.to}
            fmt={c.fmt}
            className="block font-serif text-[clamp(88px,19vw,300px)] leading-[1] tracking-[-0.04em] text-cream"
          />
          <p className="mt-7 max-w-[34ch] font-sans text-[clamp(15px,1.4vw,19px)] leading-relaxed text-cream/75">{c.caption}</p>
        </div>
        <div className="mx-auto w-full max-w-[460px]">{c.art(local)}</div>
      </div>
    </motion.div>
  );
}

// Final chapter: every figure in one place, each with its own small picture, so
// scrolling to the end always leaves the whole data set on screen.
function UserDot({ p, i }: { p: MotionValue<number>; i: number }) {
  const o = useTransform(p, [0.05 + i * 0.02, 0.1 + i * 0.02], [0.12, 1]);
  const cx = 20 + (i % 9) * 40;
  const cy = i < 9 ? 48 : 104;
  return (
    <motion.g style={{ opacity: o }}>
      <circle cx={cx} cy={cy - 12} r={7} fill={i === 17 ? "#E4572E" : "#F7F7EF"} />
      <path d={`M${cx - 12} ${cy + 14} q12 -22 24 0`} fill={i === 17 ? "#E4572E" : "#F7F7EF"} />
    </motion.g>
  );
}

function TripleBlock({ p, i }: { p: MotionValue<number>; i: number }) {
  const scaleY = useTransform(p, [0.1 + i * 0.1, 0.4 + i * 0.1], [0, 1], { ease: EASE_OUT });
  return (
    <motion.rect
      x={160 + i * 64}
      y={50}
      width={56}
      height={50}
      rx={8}
      fill={i === 2 ? "#E4572E" : "#F7F7EF"}
      style={{ scaleY, originY: 1 }}
    />
  );
}

function Glyph({ kind, p }: { kind: "users" | "triple" | "zero" | "cut"; p: MotionValue<number> }) {
  const draw = useTransform(p, [0.05, 0.5], [0, 1]);
  const cls = "h-full w-auto max-w-full";
  if (kind === "users")
    return (
      <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <UserDot key={i} p={p} i={i} />
        ))}
      </svg>
    );
  if (kind === "triple")
    return (
      <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
        <rect x={6} y={50} width={70} height={50} rx={8} fill="#F7F7EF" fillOpacity={0.45} />
        <path d="M96 75 H140" stroke="#F7F7EF" strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" />
        <path d="M128 62 L142 75 L128 88" fill="none" stroke="#F7F7EF" strokeOpacity={0.5} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <TripleBlock key={i} p={p} i={i} />
        ))}
      </svg>
    );
  if (kind === "zero")
    return (
      <svg viewBox="0 0 360 150" className={cls} aria-hidden="true">
        <motion.circle cx={80} cy={75} r={48} fill="none" stroke="#F7F7EF" strokeWidth={5} style={{ pathLength: draw }} />
        <motion.path d="M56 76 L74 96 L108 54" fill="none" stroke="#E4572E" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: draw }} />
      </svg>
    );
  return <Compare p={p} to={0.4} cls={cls} />;
}

interface Tile {
  label: string;
  to: number;
  fmt: (n: number) => string;
  caption: string;
  art: (p: MotionValue<number>) => React.ReactNode;
}
const ART = "h-full w-auto max-w-full";
const TILES: Tile[] = [
  { label: "Customers", to: 500, fmt: (n) => `${n}K+`, caption: "on the platform", art: (p) => <DotField p={p} cls={ART} /> },
  { label: "Volume", to: 12, fmt: (n) => `~${n}M`, caption: "transactions a month", art: (p) => <Streams p={p} cls={ART} /> },
  { label: "Cost impact", to: 7, fmt: (n) => `$${n}M+`, caption: "estimated cost impact (bp)", art: (p) => <Bars p={p} cls={ART} /> },
  { label: "Speed", to: 20, fmt: (n) => `${n}%`, caption: "faster task completion (benchmarks, Mixpanel)", art: (p) => <Compare p={p} to={0.8} cls={ART} /> },
  { label: "NICE CXone", to: 1, fmt: (n) => `${n}M+`, caption: "users", art: (p) => <Glyph kind="users" p={p} /> },
  { label: "NICE", to: 3, fmt: (n) => `${n}×`, caption: "team capacity", art: (p) => <Glyph kind="triple" p={p} /> },
  { label: "FIS", to: 20, fmt: (n) => `${n}%`, caption: "less operator training time", art: (p) => <Glyph kind="cut" p={p} /> },
  { label: "bpCore", to: 10, fmt: (n) => `~${n}%`, caption: "less platform customisation", art: (p) => <Glyph kind="cut" p={p} /> },
];

function BoardTile({ t, i, p }: { t: Tile; i: number; p: MotionValue<number> }) {
  // tiles pop in one after another, then each tile's own picture plays
  const start = 0.02 + i * 0.045;
  const opacity = useTransform(p, [start, start + 0.14], [0, 1]);
  const y = useTransform(p, [start, start + 0.14], [26, 0], { ease: EASE_OUT });
  const art = useTransform(p, [start + 0.04, start + 0.5], [0, 1]);
  return (
    <motion.li
      style={{ opacity, y }}
      className="flex min-h-0 flex-col rounded-[14px] border border-cream/20 bg-cream/[0.04] p-4 md:p-5"
    >
      <p className="landing-label text-vermilion">{t.label}</p>
      <Count
        to={t.to}
        fmt={t.fmt}
        className="mt-1 block font-serif text-[clamp(34px,4.6vw,68px)] leading-none tracking-[-0.03em] text-cream"
      />
      <p className="mt-1 font-sans text-[12px] leading-snug text-cream/65 md:text-[13px]">{t.caption}</p>
      <div className="mt-3 hidden h-[72px] items-end md:flex">{t.art(art)}</div>
    </motion.li>
  );
}

function SummaryChapter({ p }: { p: MotionValue<number> }) {
  const local = useTransform(p, [(N - 1.06) / N, 1], [0, 1], { clamp: true });
  const heading = useTransform(local, [0, 0.1], [0, 1]);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center px-5 pt-[8svh] md:px-12">
      <div className="mx-auto w-full max-w-[1240px]">
        <motion.p style={{ opacity: heading }} className="landing-label mb-4 text-vermilion md:mb-5">
          The whole picture
        </motion.p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {TILES.map((t, i) => (
            <BoardTile key={t.label} t={t} i={i} p={local} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function RailDot({ p, i }: { p: MotionValue<number>; i: number }) {
  const o = useTransform(p, [(i - 0.3) / N, i / N, (i + 1) / N, (i + 1.3) / N], [0.25, 1, 1, i === N - 1 ? 1 : 0.25]);
  return <motion.span style={{ opacity: o }} className="block h-2 w-2 rounded-full bg-cream" />;
}

export default function ProofRows() {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 0.5);
  // The section paints its own solid dark, so the hand-off from the cream card is a
  // dark panel rising straight after it (no empty grey stretch). The figures fade in
  // only once that panel covers most of the viewport.
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const sceneOpacity = useTransform(arrive, [0.62, 0.86], [0, 1]);

  if (reduced) {
    return (
      <ThemeSection theme="dark" anchor="proof" label="Impact in numbers" className="px-6 py-28">
        <div className="mx-auto max-w-[1100px]">
          <p className="landing-label mb-3 text-vermilion">Impact</p>
          <h2 className="mb-12 text-[clamp(28px,4vw,52px)]">Figures I can walk you through.</h2>
          <ul className="grid gap-10 md:grid-cols-2">
            {[...BIG.map((b) => [b.fmt(b.to), b.caption]), ...TILES.slice(4).map((t) => [t.fmt(t.to), `${t.label}: ${t.caption}`])].map(([v, l]) => (
              <li key={l} className="border-t border-cream/25 pt-5">
                <span className="block font-serif text-[clamp(56px,8vw,110px)] leading-none">{v}</span>
                <span className="mt-2 block font-sans text-sm text-cream/70">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="dark" anchor="proof" label="Impact in numbers" className="pointer-events-none bg-night">
      <div ref={ref} className="relative h-[480svh] md:h-[540svh]">
        <motion.div style={{ opacity: sceneOpacity }} className="scene-pin">
          <p className="landing-label absolute left-0 right-0 top-[11svh] text-center text-cream/55">
            Impact · figures I can walk you through
          </p>
          {BIG.map((c, i) => (
            <BigChapter key={c.label} i={i} p={progress} c={c} />
          ))}
          <SummaryChapter p={progress} />
          <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:right-8 lg:flex" aria-hidden="true">
            {Array.from({ length: N }).map((_, i) => (
              <RailDot key={i} p={progress} i={i} />
            ))}
          </div>
          <p className="absolute bottom-6 left-0 right-0 px-6 text-center font-sans text-[12px] text-cream/45">
            The bp figures are explained in the case studies. The NICE and FIS figures are from earlier roles.
          </p>
        </motion.div>
      </div>
    </ThemeSection>
  );
}
