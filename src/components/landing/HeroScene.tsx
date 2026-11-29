"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import InkCard from "@/components/landing/art/InkCard";
import { useSceneProgress } from "@/hooks/useSceneProgress";

// The hero is a tall wrapper with a sticky scene whose playhead is driven by
// scroll. Words settle first (START to WORDS_END), the eight hand-inked cards
// pull into one ruled row second (CARDS_START to END), then a hand-drawn ring
// and tick are drawn around the last word (RING_WORD).
const START = 0.08;
const END = 0.62;
const SPAN = END - START;
const WORDS_END = START + 0.6 * SPAN;
const CARDS_START = START + 0.12 * SPAN;
const settle = cubicBezier(0.33, 1, 0.68, 1);
const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

// Fallback scatter (vw / vh / degrees / scale), used only before the layout is
// measured (SSR and first paint) together with the opacity ramp.
const SCATTER = [
  { dx: -34, dy: -64, r: -14, s: 1.25 },
  { dx: 16, dy: -78, r: 9, s: 0.9 },
  { dx: -8, dy: -50, r: -6, s: 1.1 },
  { dx: 26, dy: -62, r: 13, s: 1.3 },
  { dx: -24, dy: -40, r: 8, s: 0.95 },
  { dx: 20, dy: -70, r: -11, s: 1.15 },
  { dx: -36, dy: -52, r: 15, s: 1 },
  { dx: 30, dy: -46, r: -9, s: 1.2 },
];

// Each headline word starts slightly off-axis (in em, relative to its own box,
// so it scales with any tagline) and settles into line.
// The tagline: "I make complex software simple to use." The last word is the
// RING_WORD, drawn separately (outline → ink, then ring and tick).
const WORDS = [
  { w: "I", dx: 0, dy: -0.12, r: -2.5 },
  { w: "make", dx: 0, dy: 0.14, r: 2 },
  { w: "complex", dx: 0, dy: -0.14, r: 1.5 },
  { w: "software", dx: 0, dy: 0.16, r: -1.5 },
  { w: "simple", dx: 0, dy: -0.14, r: 1.5 },
  { w: "to", dx: 0, dy: 0.14, r: -2.5 },
];
const RING_WORD = "use.";

// Card start offsets measured from the live layout (px), written once per
// resize / font load. mode 0 = not measured yet (vw/vh fallback), 1 = measured
// into free zones, 2 = no room, cards start behind the headline.
interface CardMV {
  dx: MotionValue<number>;
  dy: MotionValue<number>;
  s: MotionValue<number>;
}
interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function Word({
  text,
  dx,
  dy,
  r,
  amp,
  progress,
}: {
  text: string;
  dx: number;
  dy: number;
  r: number;
  amp: number;
  progress: MotionValue<number>;
}) {
  const x = useTransform(progress, [START, WORDS_END], [`${dx * amp}em`, "0em"], { ease: settle });
  const y = useTransform(progress, [START, WORDS_END], [`${dy * amp}em`, "0em"], { ease: settle });
  const rotate = useTransform(progress, [START, WORDS_END], [r * amp, 0], { ease: settle });
  return (
    <motion.span
      style={{ x, y, rotate, transformOrigin: "50% 60%" }}
      className="inline-block [[data-hero-active=true]_&]:will-change-transform"
    >
      {text}
    </motion.span>
  );
}

// The ring word is earned, not typed: it starts as an empty outline, each letter inks
// in one after another as the cards line up, then a hand-drawn ring and a tick
// are drawn around it (scroll-linked, so scrubbing back undoes it). The
// outline is a static back layer; only opacity of the filled front layer moves.
function TrustLetter({ ch, i, progress }: { ch: string; i: number; progress: MotionValue<number> }) {
  const a = 0.34 + i * 0.04;
  const b = a + 0.08;
  const front = useTransform(progress, [0, a, b], [0.16, 0.16, 1]);
  const back = useTransform(progress, [a, b], [1, 0]);
  const y = useTransform(progress, [a, b], ["0.14em", "0em"], { ease: settle });
  const rotate = useTransform(progress, [a, b], [i % 2 ? 8 : -8, 0], { ease: settle });
  return (
    <motion.span className="relative inline-block" style={{ y, rotate, transformOrigin: "50% 60%" }}>
      <motion.span style={{ opacity: front }} className="inline-block text-night">
        {ch}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: back, color: "transparent", WebkitTextStroke: "2.5px #252222" }}
        className="pointer-events-none absolute inset-0 inline-block"
      >
        {ch}
      </motion.span>
    </motion.span>
  );
}

function TrustWord({ progress }: { progress: MotionValue<number> }) {
  const ring = useTransform(progress, [0.64, 0.8], [0, 1]);
  const tick = useTransform(progress, [0.78, 0.9], [0, 1]);
  return (
    <span className="relative inline-block">
      {RING_WORD.split("").map((c, i) => (
        <TrustLetter key={i} ch={c} i={i} progress={progress} />
      ))}
      <svg
        viewBox="0 0 400 160"
        className="pointer-events-none absolute -left-[8%] -top-[14%] h-[130%] w-[116%] text-vermilion"
        fill="none"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M60 30 C 150 6, 300 4, 372 40 C 404 70, 372 128, 280 144 C 190 158, 60 150, 26 108 C 0 70, 40 40, 112 24"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          style={{ pathLength: ring }}
        />
      </svg>
      <svg
        viewBox="0 0 60 60"
        className="pointer-events-none absolute -right-[22%] -top-[12%] h-[36%] w-auto text-vermilion md:-right-[16%] md:-top-[34%] md:h-[46%]"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <motion.path
          d="M6 32 L22 50 L54 8"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: tick }}
        />
      </svg>
    </span>
  );
}

function Card({
  i,
  progress,
  mv,
  mode,
  reveal,
}: {
  i: number;
  progress: MotionValue<number>;
  mv: CardMV;
  mode: MotionValue<number>;
  reveal: MotionValue<number>;
}) {
  const sc = SCATTER[i];
  const k = useTransform(progress, (p) => 1 - settle(clamp01((p - CARDS_START) / (END - CARDS_START))));
  const x = useTransform([k, mv.dx, mode], ([kk, d, m]: number[]) => (m === 0 ? `${sc.dx * kk}vw` : d * kk));
  const y = useTransform([k, mv.dy, mode], ([kk, d, m]: number[]) => (m === 0 ? `${sc.dy * kk}vh` : d * kk));
  const rotate = useTransform(k, (kk) => sc.r * kk);
  const scale = useTransform([k, mv.s, mode], ([kk, s0, m]: number[]) => 1 + ((m === 0 ? sc.s : s0) - 1) * kk);
  // Opacity ramp so a card is never legibly under a word: used before measuring
  // and when there is no free zone. Measured zones fade in once on first measure.
  const ramp = useTransform(progress, [START, START + 0.5 * SPAN, END], [0, 0.18, 1]);
  const opacity = useTransform([ramp, reveal, mode], ([r, v, m]: number[]) => (m === 1 ? v : r));
  return (
    <div className={`flex-1 min-w-0 ${i > 3 ? "hidden md:block" : ""}`} data-hero-slot={i}>
      <motion.div
        style={{ x, y, rotate, scale, opacity }}
        className="[[data-hero-active=true]_&]:will-change-transform"
      >
        <InkCard
          variant={i}
          seed={11 + i * 7}
          className="w-full h-auto max-h-[24svh] text-night drop-shadow-[0_18px_22px_rgba(37,34,34,0.12)]"
        />
      </motion.div>
    </div>
  );
}

// Compute px start offsets from measured rects. Returns null when no zone fits.
function planCards(root: Rect, h1: Rect, row: Rect, labelBottom: number, slots: (Rect | null)[]) {
  const vis = slots.filter((r): r is Rect => !!r && r.w > 0);
  if (!vis.length) return null;
  const cw = vis[0].w;
  const ch = vis[0].h;
  const pad = 8;
  const zones: Rect[] = [
    { x: pad, y: labelBottom + pad, w: root.w - 2 * pad, h: h1.y - labelBottom - 2 * pad }, // top band
    { x: h1.x + h1.w + pad, y: labelBottom + pad, w: root.w - (h1.x + h1.w) - 2 * pad, h: row.y - labelBottom - 2 * pad }, // right gutter
    { x: pad, y: labelBottom + pad, w: h1.x - 2 * pad, h: row.y - labelBottom - 2 * pad }, // left gutter
    { x: pad, y: h1.y + h1.h + pad, w: root.w - 2 * pad, h: row.y - (h1.y + h1.h) - 2 * pad }, // bottom gutter
  ];
  const MIN = 0.55;
  const info = zones.map((z) => {
    const alongX = z.w >= z.h;
    const usable = z.w >= cw * MIN && z.h >= ch * MIN;
    const cap = !usable ? 0 : Math.max(1, Math.floor((alongX ? z.w : z.h) / ((alongX ? cw : ch) * MIN)));
    return { z, alongX, cap, n: 0 };
  });
  // Round-robin cards into zones respecting capacity (deterministic).
  const assign: number[] = [];
  let guard = 0;
  while (assign.length < vis.length && guard++ < 100) {
    let placed = false;
    for (let zi = 0; zi < info.length && assign.length < vis.length; zi++) {
      if (info[zi].n < info[zi].cap) {
        info[zi].n++;
        assign.push(zi);
        placed = true;
      }
    }
    if (!placed) return null;
  }
  const seen = info.map(() => 0);
  const out = new Map<Rect, { cx: number; cy: number; s: number }>();
  vis.forEach((r, idx) => {
    const zi = assign[idx];
    const { z, alongX, n } = info[zi];
    const j = seen[zi]++;
    const sw = alongX ? z.w / n : z.w;
    const sh = alongX ? z.h : z.h / n;
    const cx = alongX ? z.x + sw * (j + 0.5) : z.x + sw / 2;
    const cy = alongX ? z.y + sh / 2 : z.y + sh * (j + 0.5);
    const s = Math.max(0.45, Math.min(SCATTER[slots.indexOf(r)].s, (Math.min(sw / cw, sh / ch)) * 0.92));
    out.set(r, { cx, cy, s });
  });
  return out;
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const hoverOk = useRef(false);
  const { progress, reduced } = useSceneProgress(ref, 1);

  const hint = useTransform(progress, [0, 0.06], [1, 0]);
  // Smaller first-frame jitter on narrow screens, where wrapped words would tilt into each other.
  const [amp, setAmp] = useState(1);
  useLayoutEffect(() => {
    setAmp(window.matchMedia("(max-width: 760px)").matches ? 0.4 : 1);
  }, []);

  const mode = useMotionValue<number>(0);
  const reveal = useMotionValue(0);
  const cardMVs: CardMV[] = [
    useCardMV(), useCardMV(), useCardMV(), useCardMV(),
    useCardMV(), useCardMV(), useCardMV(), useCardMV(),
  ];

  // will-change only while the scene is playing, toggled on boundary crossings
  // (a data attribute, never per-frame state).
  const setActive = (p: number) => {
    const on = p > 0 && p < END;
    const el = ref.current;
    if (el && (el.dataset.heroActive === "true") !== on) el.dataset.heroActive = String(on);
  };
  useMotionValueEvent(progress, "change", setActive);

  // Measure once per resize / font load, never per frame.
  useLayoutEffect(() => {
    if (reduced) return;
    const scene = sceneRef.current;
    const h1 = h1Ref.current;
    const row = rowRef.current;
    const label = labelRef.current;
    if (!scene || !h1 || !row || !label) return;
    let raf = 0;
    let hasRevealed = false;

    const rel = (r: DOMRect, o: DOMRect): Rect => ({ x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });

    const measure = () => {
      const so = scene.getBoundingClientRect();
      const root = rel(so, so);
      const h1r = rel(h1.getBoundingClientRect(), so);
      const rowr = rel(row.getBoundingClientRect(), so);
      const labelBottom = rel(label.getBoundingClientRect(), so).y + label.getBoundingClientRect().height;
      const slots = Array.from({ length: 8 }, (_, i) => {
        const el = row.querySelector<HTMLElement>(`[data-hero-slot="${i}"]`);
        return el ? rel(el.getBoundingClientRect(), so) : null;
      });
      const plan = planCards(root, h1r, rowr, labelBottom, slots);
      if (plan) {
        slots.forEach((r, i) => {
          const c = r && plan.get(r);
          if (r && c) {
            cardMVs[i].dx.set(c.cx - (r.x + r.w / 2));
            cardMVs[i].dy.set(c.cy - (r.y + r.h / 2));
            cardMVs[i].s.set(c.s);
          }
        });
        mode.set(1);
        if (!hasRevealed) {
          hasRevealed = true;
          reveal.set(0);
          animate(reveal, 1, { duration: 0.4, ease: [0.23, 1, 0.32, 1] });
        }
      } else {
        // No free zone: start behind the headline, deterministic spread, opacity ramp only.
        const cx = h1r.x + h1r.w / 2;
        const cy = h1r.y + h1r.h / 2;
        slots.forEach((r, i) => {
          if (!r) return;
          const f = (i - 3.5) / 3.5;
          cardMVs[i].dx.set(cx + f * h1r.w * 0.3 - (r.x + r.w / 2));
          cardMVs[i].dy.set(cy + (i % 2 ? 1 : -1) * h1r.h * 0.12 - (r.y + r.h / 2));
          cardMVs[i].s.set(0.8);
        });
        mode.set(2);
      }
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(scene);
    ro.observe(h1);
    ro.observe(row);
    document.fonts?.ready.then(schedule).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Pointer parallax: decorative, critically damped, fine pointers only.
  useEffect(() => {
    hoverOk.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);
  const pxRaw = useMotionValue(0);
  const pxSpring = useSpring(pxRaw, { stiffness: 120, damping: 22 });
  const px = useTransform([pxSpring, progress], ([s, p]: number[]) => s * (1 - clamp01(p / START)));
  const onMove = (e: React.PointerEvent) => {
    if (reduced || !hoverOk.current) return;
    pxRaw.set((e.clientX / window.innerWidth - 0.5) * 14);
  };

  return (
    <div
      id="top"
      data-anchor="hero"
      ref={ref}
      onPointerMove={onMove}
      className={reduced ? "relative z-10 bg-cream text-night" : "relative z-10 h-[190svh] text-night md:h-[240svh]"}
    >
      <div ref={sceneRef} className={reduced ? "relative min-h-[100svh]" : "scene-pin"}>
        <div className="relative h-full min-h-[100svh] flex flex-col px-6 md:px-10 pt-24">
          <p ref={labelRef} className="landing-label text-night/70 text-center">
            Harsh Solanki · Lead Product Designer
          </p>

          <div className="flex-1 flex items-center justify-center">
            <h1
              ref={h1Ref}
              aria-label="I make complex software simple to use."
              className="relative z-10 text-center font-serif text-night text-[clamp(44px,8vw,128px)] leading-[1.02] tracking-[-0.03em] max-w-[15ch] md:max-w-[17ch]"
            >
              {WORDS.map((w) => (
                <span key={w.w}>
                  <Word text={w.w} dx={w.dx} dy={w.dy} r={w.r} amp={amp} progress={progress} />{" "}
                </span>
              ))}
              <TrustWord progress={progress} />
            </h1>
          </div>

          {/* The row the cards settle into */}
          <motion.div
            ref={rowRef}
            style={{ x: px }}
            className="relative z-0 mt-6 flex gap-2 md:gap-3 pb-6 md:pb-8 items-end"
          >
            {SCATTER.map((_, i) => (
              <Card key={i} i={i} progress={progress} mv={cardMVs[i]} mode={mode} reveal={reveal} />
            ))}
          </motion.div>

          <motion.p
            style={{ opacity: hint }}
            className="landing-label text-night/60 absolute left-1/2 -translate-x-1/2 bottom-2 md:bottom-3"
            aria-hidden="true"
          >
            Scroll ↓
          </motion.p>
        </div>
      </div>
    </div>
  );
}

function useCardMV(): CardMV {
  return { dx: useMotionValue(0), dy: useMotionValue(0), s: useMotionValue(1) };
}
