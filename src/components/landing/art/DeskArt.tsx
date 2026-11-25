"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { DrawCtx, EASE, G2, INK, P, VERM, box, type Pt } from "./plateKit";
import { Notebook, LeftHand, RightHand, DehradunCard, LanguageTapes } from "./plateObjectsA";
import { Headphones, Racket, Shuttlecock, Cricket } from "./plateObjectsB";
import { BoardingPass, Proof, Tag, Folder } from "./plateObjectsC";

// "The Desk, Plate 01": a top-down flat-lay drawn as a catalogue plate.
// All geometry lives in plate user units. Desktop viewBox is 824 x 664 (the
// brief's 1180-wide plate, trimmed to where the objects live); mobile is the
// brief's crop "24 24 776 616".

export const VB_DESKTOP = { x: 0, y: 0, w: 824, h: 664 } as const;
export const VB_MOBILE = { x: 24, y: 24, w: 776, h: 616 } as const;
type VB = { x: number; y: number; w: number; h: number };

type Rect = [number, number, number, number];

interface PlateObject {
  id: string;
  n: string;
  /** numeral position, leader anchor on the object */
  N: Pt;
  A: Pt;
  /** hit areas (first one is the focusable button) */
  hits: Rect[];
}

// HAND-TUNED: numeral positions (N), leader anchors (A) and hit rectangles.
export const PLATE_OBJECTS: PlateObject[] = [
  { id: "why-design", n: "01", N: [232, 214], A: [326, 292], hits: [[246, 238, 326, 232]] },
  { id: "dehradun", n: "02", N: [40, 206], A: [176, 140], hits: [[48, 66, 168, 116]] },
  { id: "languages", n: "03", N: [300, 160], A: [300, 86], hits: [[250, 46, 206, 80]] },
  { id: "music", n: "04", N: [32, 580], A: [76, 508], hits: [[42, 380, 198, 200]] },
  { id: "badminton", n: "05", N: [678, 158], A: [708, 236], hits: [[660, 150, 164, 312], [576, 410, 60, 60]] },
  { id: "cricket", n: "06", N: [632, 508], A: [684, 538], hits: [[560, 510, 214, 154], [430, 590, 130, 74]] },
  { id: "travel", n: "07", N: [36, 370], A: [128, 300], hits: [[8, 242, 264, 118]] },
  { id: "wince", n: "08", N: [484, 36], A: [552, 108], hits: [[498, 42, 168, 120]] },
  { id: "proud", n: "09", N: [252, 544], A: [222, 598], hits: [[158, 560, 132, 86]] },
  { id: "resume", n: "10", N: [552, 500], A: [480, 548], hits: [[298, 476, 244, 168]] },
];

// Back-to-front. The pass tucks under the notebook, the folder tab under it too.
const Z_ORDER = ["travel", "resume", "dehradun", "languages", "music", "badminton", "cricket", "wince", "proud", "why-design"];

const ART: Record<string, (p: { idle: boolean }) => ReactNode> = {
  travel: () => <BoardingPass />,
  resume: () => <Folder />,
  dehradun: () => <DehradunCard />,
  languages: () => <LanguageTapes />,
  music: () => <Headphones />,
  badminton: () => (
    <>
      <Racket />
      <Shuttlecock />
    </>
  ),
  cricket: () => <Cricket />,
  wince: () => <Proof />,
  proud: () => <Tag />,
  "why-design": () => <Notebook />,
};

// ---------------------------------------------------------------------------
// Leaders: numeral -> 14px horizontal -> 45deg diagonal -> terminal run to A.
// ---------------------------------------------------------------------------
function leaderPath(N: Pt, A: Pt): string {
  const dxAll = A[0] - N[0];
  const sx = Math.sign(dxAll) || 1;
  const sy = Math.sign(A[1] - N[1]) || 1;
  let sxp = N[0];
  let syp = N[1];
  if (Math.abs(dxAll) >= 26) sxp += sx * 11;
  else syp += sy * 9;
  const dx = Math.abs(A[0] - sxp);
  const dy = Math.abs(A[1] - syp);
  const h = Math.min(14, dx);
  const diag = Math.max(0, Math.min(dx - h, dy, 30));
  return `M${sxp} ${syp}h${sx * h}l${sx * diag} ${sy * diag}H${A[0]}V${A[1]}`;
}

const CALLOUT_BASE = 1.55;

function Leader({
  o,
  i,
  state,
  play,
  reduced,
  settled,
  u,
}: {
  o: PlateObject;
  i: number;
  state: "rest" | "hover" | "selected";
  play: boolean;
  reduced: boolean;
  settled: boolean;
  u: number;
}) {
  const d = leaderPath(o.N, o.A);
  const delay = CALLOUT_BASE + i * 0.04;
  const active = state !== "rest";
  const dotFill = state === "selected" ? VERM : state === "hover" ? INK : G2;
  return (
    <g>
      {reduced || settled ? (
        <P d={d} c={G2} />
      ) : (
        <motion.path
          d={d}
          fill="none"
          stroke={G2}
          strokeWidth={0.75 * u}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: play ? 1 : 0 }}
          transition={{ duration: 0.35, delay, ease: EASE }}
        />
      )}
      <motion.path
        d={d}
        fill="none"
        stroke={state === "selected" ? VERM : INK}
        strokeWidth={(state === "selected" ? 1.25 : 0.75) * u}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: reduced ? 1 : active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: reduced ? 0.12 : 0.22, ease: EASE }}
      />
      <motion.circle
        cx={o.A[0]}
        cy={o.A[1]}
        r={2.5}
        initial={reduced || settled ? false : { opacity: 0 }}
        animate={{ opacity: play || reduced || settled ? 1 : 0 }}
        transition={{ duration: 0.25, delay: reduced || settled ? 0 : delay + 0.2 }}
        style={{ fill: dotFill, transition: "fill 180ms cubic-bezier(0.25,0.1,0.25,1)" }}
      />
    </g>
  );
}

// ---------------------------------------------------------------------------
// One drawn object: entrance + dim + hover lift. Contours are drawn by Ink.
// ---------------------------------------------------------------------------
function Layer({
  delay,
  dimmed,
  lifted,
  children,
  play,
  reduced,
  settled,
  u,
}: {
  delay: number;
  dimmed: boolean;
  lifted: boolean;
  children: ReactNode;
  play: boolean;
  reduced: boolean;
  settled: boolean;
  u: number;
}) {
  const inner = (
    <g
      style={{
        opacity: dimmed ? 0.55 : 1,
        transform: lifted && !reduced ? "translateY(-2px)" : "translateY(0)",
        transition: reduced
          ? "opacity 120ms ease"
          : "opacity 200ms cubic-bezier(0.25,0.1,0.25,1), transform 180ms cubic-bezier(0.25,0.1,0.25,1)",
      }}
    >
      {children}
    </g>
  );
  return (
    <DrawCtx.Provider value={{ play, reduced, settled, u, delay }}>
      {reduced || settled ? (
        inner
      ) : (
        <motion.g
          initial={{ opacity: 0, y: 6 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.45, delay, ease: EASE }}
        >
          {inner}
        </motion.g>
      )}
    </DrawCtx.Provider>
  );
}

const pct = (v: number, o: number, s: number) => `${(((v - o) / s) * 100).toFixed(3)}%`;

export interface PlateProps {
  variant: "desktop" | "mobile";
  selectedId: string | null;
  hoverId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  everSelected: boolean;
  reduced: boolean;
  labels: Record<string, string>;
  ariaLabel: string;
  titleBlock: string;
  className?: string;
}

export function Plate({
  variant,
  selectedId,
  hoverId,
  onHover,
  onSelect,
  everSelected,
  reduced,
  labels,
  ariaLabel,
  titleBlock,
  className = "",
}: PlateProps) {
  const vb: VB = variant === "desktop" ? VB_DESKTOP : VB_MOBILE;
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.35 });
  const [settled, setSettled] = useState(false);
  const [u, setU] = useState(1.35);
  const play = inView || reduced;
  const done = reduced || settled;

  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setTimeout(() => setSettled(true), 2600);
    return () => window.clearTimeout(t);
  }, [inView, reduced]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setU(vb.w / w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [vb.w]);

  const emphasis = hoverId ?? selectedId;
  const dimFor = (id: string) => emphasis !== null && id !== hoverId && id !== selectedId;
  const idle = inView && !reduced && !everSelected && hoverId === null && settled;
  const byId = (id: string) => PLATE_OBJECTS.find((o) => o.id === id)!;

  const layerProps = { play, reduced, settled: done, u };

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`} role="group" aria-label={ariaLabel}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        className="block h-auto w-full"
        style={{ background: "transparent" }}
      >
        {/* frame: 1px Grey2, inset 8px, no radius, no shadow */}
        <motion.g
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <P d={box(8, 8, 816, 656, { seed: 3, over: 3, amp: 0.4 })} c={G2} />
        </motion.g>

        {Z_ORDER.map((id) => {
          const o = byId(id);
          const idx = PLATE_OBJECTS.indexOf(o);
          return (
            <Layer key={id} delay={0.3 + idx * 0.07} dimmed={dimFor(id)} lifted={hoverId === id} {...layerProps}>
              {ART[id]({ idle })}
            </Layer>
          );
        })}

        {/* two hands, last */}
        <Layer delay={1.0} dimmed={dimFor("why-design")} lifted={hoverId === "why-design"} {...layerProps}>
          <LeftHand />
          <RightHand idle={idle} />
        </Layer>

        {/* callout leaders */}
        {PLATE_OBJECTS.map((o, i) => (
          <Leader
            key={o.id}
            o={o}
            i={i}
            state={selectedId === o.id ? "selected" : hoverId === o.id ? "hover" : "rest"}
            play={play}
            reduced={reduced}
            settled={done}
            u={u}
          />
        ))}
      </svg>

      {/* numerals (HTML, so they stay crisp at any plate scale) */}
      {PLATE_OBJECTS.map((o, i) => {
        const selected = selectedId === o.id;
        return (
          <span
            key={o.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-[2] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pct(o.N[0], vb.x, vb.w), top: pct(o.N[1], vb.y, vb.h) }}
          >
            <motion.span
              className="landing-label relative block select-none whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-[0.14em]"
              style={{ color: selected ? VERM : INK, transition: "color 180ms cubic-bezier(0.25,0.1,0.25,1)" }}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: play ? 1 : 0 }}
              transition={{ duration: 0.25, delay: reduced ? 0 : CALLOUT_BASE + i * 0.04 }}
            >
              <span
                className="absolute -left-[7px] top-1/2 block h-3 w-[2px] bg-vermilion"
                style={{
                  opacity: selected ? 1 : 0,
                  transform: `translateY(-50%) scaleY(${selected ? 1 : 0.6})`,
                  transition: "opacity 180ms cubic-bezier(0.25,0.1,0.25,1), transform 180ms cubic-bezier(0.25,0.1,0.25,1)",
                }}
              />
              {o.n}
            </motion.span>
          </span>
        );
      })}

      {/* title block, desktop only */}
      {variant === "desktop" && (
        <motion.p
          aria-hidden="true"
          className="landing-label pointer-events-none absolute text-[10px] font-normal tracking-[0.14em] text-[#6E6A66]"
          style={{ left: "3.4%", bottom: "3%" }}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {titleBlock}
        </motion.p>
      )}

      {/* real buttons over each object */}
      {PLATE_OBJECTS.map((o) => {
        const selected = selectedId === o.id;
        const common = {
          onPointerEnter: (e: React.PointerEvent) => {
            if (e.pointerType === "mouse") onHover(o.id);
          },
          onPointerLeave: (e: React.PointerEvent) => {
            if (e.pointerType === "mouse") onHover(null);
          },
          onClick: () => onSelect(o.id),
        };
        return o.hits.map((r, k) => {
          const style = {
            left: pct(r[0], vb.x, vb.w),
            top: pct(r[1], vb.y, vb.h),
            width: `${((r[2] / vb.w) * 100).toFixed(3)}%`,
            height: `${((r[3] / vb.h) * 100).toFixed(3)}%`,
            minWidth: 44,
            minHeight: 44,
          };
          return k === 0 ? (
            <button
              key={`${o.id}-${k}`}
              type="button"
              data-item={o.id}
              aria-label={`${o.n}, ${labels[o.id]}`}
              aria-pressed={selected}
              className="absolute z-[3] cursor-pointer bg-transparent"
              style={style}
              {...common}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) onHover(o.id);
              }}
              onBlur={() => onHover(null)}
            />
          ) : (
            <span key={`${o.id}-${k}`} aria-hidden="true" className="absolute z-[3] cursor-pointer" style={style} {...common} />
          );
        });
      })}
    </div>
  );
}
