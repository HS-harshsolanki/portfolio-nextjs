"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useInView,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";

// Hand-inked freight cars drawn for this site (own artwork). Each car is a
// different type: locomotive, container, hopper with a gravel pile, tanker,
// boxcar, gondola with crates, sign flatcar, and a crate with a thread bursting
// out. A small displacement filter gives every outline a wobble like a pen
// line; the wheels are drawn separately so they can spin with the scroll.
export type CarKind =
  | "loco"
  | "container"
  | "boxcar"
  | "hopper"
  | "tanker"
  | "gondola"
  | "sign"
  | "crate";

const INK = "#252222";
const ACC = "#E4572E";
const PAPER = "#F7F7EF";
const SW = 2.6;

function Wheel({ cx, spin }: { cx: number; spin: MotionValue<number> }) {
  return (
    <g transform={`translate(${cx} 225)`}>
      <motion.g style={{ rotate: spin }}>
        <circle r={15} fill={PAPER} stroke={INK} strokeWidth={2.4} />
        <circle r={5.5} fill={INK} />
        {[0, 60, 120].map((a) => (
          <line key={a} x1={-12} x2={12} y1={0} y2={0} transform={`rotate(${a})`} stroke={INK} strokeWidth={1.6} />
        ))}
        <circle cx={9} cy={0} r={1.8} fill={ACC} />
      </motion.g>
    </g>
  );
}

function Trucks({ xs, spin }: { xs: number[]; spin: MotionValue<number> }) {
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x - 42} 204 h84 v10 h-84 z`} fill={PAPER} stroke={INK} strokeWidth={2.2} />
          <path d={`M${x - 30} 214 v6 M${x + 30} 214 v6`} stroke={INK} strokeWidth={2} />
          <Wheel cx={x - 24} spin={spin} />
          <Wheel cx={x + 24} spin={spin} />
        </g>
      ))}
    </g>
  );
}

function Label({ text, x, y, max, size, rot = 0 }: { text: string; x: number; y: number; max: number; size: number; rot?: number }) {
  const s = Math.min(size, max / (text.length * 0.74));
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontWeight={900}
      fontSize={s}
      letterSpacing="0.06em"
      fill={INK}
      transform={`rotate(${rot} ${x} ${y})`}
      style={{ fontFamily: "var(--font-lato), sans-serif" }}
    >
      {text}
    </text>
  );
}

const stroke = { stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const };

function Loco({ label, hatch }: { label: string; hatch: string }) {
  return (
    <g>
      <path d="M30 200 V128 L58 112 H300 V80 H392 Q404 80 404 92 V200 Z" fill={PAPER} {...stroke} />
      <rect x={316} y={92} width={28} height={26} rx={4} fill="none" {...stroke} />
      <rect x={352} y={92} width={28} height={26} rx={4} fill="none" {...stroke} />
      <path d="M300 126 H404" stroke={INK} strokeWidth={2} />
      <rect x={96} y={100} width={64} height={12} fill={PAPER} {...stroke} />
      <rect x={196} y={100} width={64} height={12} fill={PAPER} {...stroke} />
      {[0, 1].map((b) => (
        <g key={b}>
          <rect x={100 + b * 100} y={150} width={60} height={28} fill="none" stroke={INK} strokeWidth={2} />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={106 + b * 100 + i * 6} x2={106 + b * 100 + i * 6} y1={154} y2={174} stroke={INK} strokeWidth={1.4} />
          ))}
        </g>
      ))}
      <path d="M30 184 H404" stroke={ACC} strokeWidth={4} />
      <rect x={30} y={190} width={374} height={10} fill={`url(#${hatch})`} />
      <circle cx={40} cy={146} r={6} fill={PAPER} {...stroke} />
      <path d="M62 108 H292 M70 108 V112 M180 108 V112 M288 108 V112" stroke={INK} strokeWidth={1.8} />
      <Label text={label} x={180} y={134} max={200} size={16} />
    </g>
  );
}

function Container({ label, hatch }: { label: string; hatch: string }) {
  return (
    <g>
      <rect x={36} y={76} width={408} height={124} rx={3} fill={PAPER} {...stroke} />
      {Array.from({ length: 43 }).map((_, i) => (
        <line key={i} x1={50 + i * 9} x2={50 + i * 9} y1={86} y2={190} stroke={INK} strokeWidth={1.1} opacity={0.5} />
      ))}
      <rect x={36} y={76} width={408} height={9} fill={PAPER} {...stroke} />
      <rect x={36} y={191} width={408} height={9} fill={`url(#${hatch})`} {...stroke} />
      {[36, 432].flatMap((x) => [76, 188].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width={12} height={12} fill={INK} />))}
      <path d="M416 90 V188 M422 90 V188" stroke={INK} strokeWidth={2} />
      <rect x={70} y={104} width={336} height={64} rx={4} fill={PAPER} opacity={0.94} />
      <Label text={label} x={238} y={136} max={310} size={30} rot={-3} />
    </g>
  );
}

function Boxcar({ label, hatch }: { label: string; hatch: string }) {
  return (
    <g>
      <path d="M26 100 Q240 72 454 100 V108 H26 Z" fill={PAPER} {...stroke} />
      <rect x={34} y={108} width={412} height={90} fill={PAPER} {...stroke} />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={36} x2={444} y1={120 + i * 12} y2={120 + i * 12} stroke={INK} strokeWidth={1} opacity={0.45} />
      ))}
      <rect x={176} y={114} width={128} height={84} fill="none" stroke={INK} strokeWidth={2.4} />
      <path d="M150 111 H330" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <circle cx={288} cy={160} r={4} fill={INK} />
      <rect x={34} y={190} width={412} height={8} fill={`url(#${hatch})`} />
      <rect x={90} y={128} width={300} height={44} rx={4} fill={PAPER} stroke={INK} strokeWidth={1.6} />
      <Label text={label} x={240} y={151} max={280} size={26} />
    </g>
  );
}

function Hopper({ label, hatch, seed }: { label: string; hatch: string; seed: number }) {
  const top = (x: number) => 66 + Math.abs(x - 240) * 0.255;
  const stones = Array.from({ length: 36 }).map((_, i) => {
    const x = 74 + ((i * 53 + seed * 17) % 330);
    const y = top(x) + 8 + ((i * 29 + seed * 11) % Math.max(8, 104 - top(x)));
    return { x, y: Math.min(y, 106), r: 3 + (i % 3) };
  });
  return (
    <g>
      <path d="M60 112 L90 96 L120 88 L150 78 L190 72 L240 66 L290 72 L330 78 L360 88 L390 96 L420 112 Z" fill={PAPER} {...stroke} />
      {stones.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.r + 1.5} ry={s.r} transform={`rotate(${(i * 37) % 90} ${s.x} ${s.y})`} fill="none" stroke={INK} strokeWidth={1.2} />
      ))}
      <path d="M26 112 H454 V124 H26 Z" fill={PAPER} {...stroke} />
      <path d="M34 124 V152 L150 196 H330 L446 152 V124" fill={PAPER} {...stroke} />
      <path d="M240 124 V196" stroke={INK} strokeWidth={2} />
      <path d="M34 152 L150 196 H330 L446 152 Z" fill={`url(#${hatch})`} opacity={0.7} />
      <rect x={134} y={196} width={46} height={8} fill={PAPER} {...stroke} />
      <rect x={300} y={196} width={46} height={8} fill={PAPER} {...stroke} />
      <Label text={label} x={240} y={138} max={380} size={20} />
    </g>
  );
}

function Tanker({ label, hatch }: { label: string; hatch: string }) {
  return (
    <g>
      <path d="M70 188 L90 200 H390 L410 188 Z" fill={`url(#${hatch})`} {...stroke} />
      <rect x={40} y={96} width={400} height={92} rx={46} fill={PAPER} {...stroke} />
      <path d="M84 110 H396" stroke={INK} strokeWidth={1.2} opacity={0.4} />
      <path d="M132 98 V186 M348 98 V186" stroke={INK} strokeWidth={1.6} opacity={0.6} />
      <rect x={214} y={82} width={52} height={14} rx={3} fill={PAPER} {...stroke} />
      <circle cx={240} cy={78} r={9} fill={PAPER} {...stroke} />
      <path d="M60 94 H420" stroke={INK} strokeWidth={1.8} />
      <path d="M412 100 V200 M428 100 V200" stroke={INK} strokeWidth={2.2} />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={412} x2={428} y1={110 + i * 9} y2={110 + i * 9} stroke={INK} strokeWidth={1.6} />
      ))}
      <Label text={label} x={236} y={144} max={270} size={26} />
    </g>
  );
}

function Gondola({ label, hatch }: { label: string; hatch: string }) {
  const crates = [
    { x: 56, w: 92, y: 92 },
    { x: 160, w: 104, y: 78 },
    { x: 276, w: 108, y: 96 },
  ];
  return (
    <g>
      {crates.map((c) => (
        <g key={c.x}>
          <rect x={c.x} y={c.y} width={c.w} height={134 - c.y} fill={PAPER} {...stroke} />
          <path d={`M${c.x} ${c.y} L${c.x + c.w} 134 M${c.x + c.w} ${c.y} L${c.x} 134`} stroke={INK} strokeWidth={1.4} opacity={0.5} />
        </g>
      ))}
      <rect x={30} y={132} width={420} height={66} fill={PAPER} {...stroke} />
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={i} x1={60 + i * 30} x2={60 + i * 30} y1={134} y2={196} stroke={INK} strokeWidth={1.2} opacity={0.5} />
      ))}
      <rect x={30} y={132} width={420} height={7} fill={PAPER} {...stroke} />
      <rect x={30} y={190} width={420} height={8} fill={`url(#${hatch})`} />
      <rect x={70} y={150} width={340} height={32} rx={3} fill={PAPER} opacity={0.95} />
      <Label text={label} x={240} y={166} max={320} size={22} />
    </g>
  );
}

function Sign({ label, hatch }: { label: string; hatch: string }) {
  return (
    <g>
      <rect x={30} y={176} width={420} height={24} fill={PAPER} {...stroke} />
      <rect x={30} y={190} width={420} height={10} fill={`url(#${hatch})`} />
      <path d="M90 176 V160 M390 176 V160 M130 176 L160 150 M350 176 L320 150" stroke={INK} strokeWidth={2.4} />
      <rect x={60} y={84} width={360} height={78} rx={6} fill={PAPER} {...stroke} />
      <rect x={68} y={92} width={344} height={62} rx={3} fill="none" stroke={INK} strokeWidth={1.4} strokeDasharray="6 5" />
      {[[70, 94], [410, 94], [70, 152], [410, 152]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} fill={ACC} />
      ))}
      <Label text={label} x={240} y={123} max={300} size={28} />
    </g>
  );
}

function Crate({ label }: { label: string }) {
  return (
    <g>
      <path d="M50 92 L84 80 L118 94 L150 82 L190 96 L226 84 L262 98 L300 86 L340 96 L380 82 L430 92 V200 H50 Z" fill={PAPER} {...stroke} />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={52} x2={428} y1={118 + i * 20} y2={118 + i * 20} stroke={INK} strokeWidth={1.2} opacity={0.5} />
      ))}
      <path d="M50 92 L430 200 M430 92 L50 200" stroke={INK} strokeWidth={1.4} opacity={0.3} />
      <path d="M230 82 l-10 -16 M268 90 l12 -14" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={84} y={118} width={312} height={52} rx={4} fill={PAPER} stroke={INK} strokeWidth={1.8} />
      <Label text={label} x={240} y={145} max={292} size={28} />
    </g>
  );
}

// "Thread": the creature in the last crate. It rises out as the train arrives
// (scroll-linked), its eye follows the cursor (spring), it sways on its own,
// and it roars when hovered or clicked. Decorative, so no keyboard handling.
function Creature({ reveal, play }: { reveal: MotionValue<number>; play: boolean }) {
  const reduced = useReducedMotion();
  const y = useTransform(reveal, [0, 1], [130, 0]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 100, damping: 10 });
  const py = useSpring(my, { stiffness: 100, damping: 10 });
  const headRef = useRef<SVGGElement>(null);
  const [roar, setRoar] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  // The eye only tracks the cursor once the creature has risen (reveal > 0.3). Pointer moves
  // are coalesced to one rAF, and the head rect is cached and only re-read after a scroll or
  // resize, never per pointer event.
  const [awake, setAwake] = useState(() => reveal.get() > 0.3);
  useMotionValueEvent(reveal, "change", (v) => {
    const on = v > 0.3;
    setAwake((cur) => (cur === on ? cur : on));
  });
  useEffect(() => {
    if (reduced || !awake || !play) return;
    let rect: DOMRect | null = null;
    let dirty = true;
    let raf = 0;
    let px0 = 0;
    let py0 = 0;
    const markDirty = () => {
      dirty = true;
    };
    const tick = () => {
      raf = 0;
      if (dirty) {
        rect = headRef.current?.getBoundingClientRect() ?? null;
        dirty = false;
      }
      if (!rect) return;
      const dx = px0 - (rect.left + rect.width / 2);
      const dy = py0 - (rect.top + rect.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      mx.set((dx / d) * k * 4.5);
      my.set((dy / d) * k * 4.5);
    };
    const onMove = (e: PointerEvent) => {
      px0 = e.clientX;
      py0 = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", markDirty, { passive: true });
    window.addEventListener("resize", markDirty);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", markDirty);
      window.removeEventListener("resize", markDirty);
      cancelAnimationFrame(raf);
    };
  }, [reduced, awake, play, mx, my]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const doRoar = () => {
    setRoar(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setRoar(false), 1100);
  };

  return (
    <motion.g style={{ y }}>
      <motion.g
        animate={reduced ? undefined : play ? { rotate: [-3, 3, -3] } : { rotate: 0 }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "296px 120px", transformBox: "view-box" }}
      >
        <path d="M296 130 C 296 76, 332 44, 314 6" fill="none" stroke={ACC} strokeWidth={20} strokeLinecap="round" />
        <path d="M296 130 C 296 76, 332 44, 314 6" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="1 14" opacity={0.7} />
        {[[298, 96], [312, 66], [322, 40]].map(([x, yy], i) => (
          <path key={i} d={`M${x + 8} ${yy} l12 -6 l-2 14 z`} fill={INK} />
        ))}
        <motion.g
          ref={headRef}
          onPointerEnter={doRoar}
          onClick={doRoar}
          animate={{ scale: roar ? 1.14 : 1, rotate: roar ? -8 : 0 }}
          transition={{ type: "spring", duration: 0.35, bounce: 0.35 }}
          style={{ cursor: "pointer", transformOrigin: "314px 0px", transformBox: "view-box" }}
        >
          <ellipse cx={304} cy={-8} rx={36} ry={25} fill={ACC} stroke={INK} strokeWidth={2.6} />
          {roar ? (
            <g>
              <path d="M270 -2 Q300 30 346 -4 Q 306 6 270 -2 Z" fill={INK} stroke={INK} strokeWidth={2} />
              {[278, 292, 306, 320, 334].map((x) => (
                <path key={x} d={`M${x} 0 l5 8 l5 -8 z`} fill={PAPER} />
              ))}
            </g>
          ) : (
            <path d="M272 2 Q 304 14 342 0" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
          )}
          <circle cx={308} cy={-18} r={11} fill={PAPER} stroke={INK} strokeWidth={2.2} />
          <motion.circle cx={308} cy={-18} r={4.6} fill={INK} style={{ x: px, y: py }} />
          <path d="M336 -26 q8 -6 10 4" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
          {roar && (
            <text x={356} y={-36} fontSize={22} fontWeight={900} fill={INK} style={{ fontFamily: "var(--font-lato), sans-serif" }}>
              RAWR!
            </text>
          )}
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

// Smoke from the locomotive's roof stacks: hand-inked puffs that grow, drift
// back and fade, on a loop. Positions are animated as attributes (no filter, no
// transform-origin tricks). Reduced motion shows two still puffs instead.
function Smoke({ x, play }: { x: number; play: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <g fill={PAPER} stroke={INK} strokeWidth={2.2} opacity={0.9}>
        <circle cx={x + 10} cy={74} r={9} />
        <circle cx={x + 30} cy={46} r={14} />
      </g>
    );
  }
  return (
    <g fill={PAPER} stroke={INK} strokeWidth={2.2}>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle
          key={i}
          initial={{ cx: x, cy: 98, r: 3, opacity: 0 }}
          animate={
            play
              ? {
                  cx: [x, x + 12, x + 34, x + 62],
                  cy: [98, 66, 30, -6],
                  r: [3, 10, 18, 26],
                  opacity: [0, 0.95, 0.7, 0],
                }
              : { cx: x, cy: 98, r: 3, opacity: 0 }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut", delay: i * 0.72 }}
        />
      ))}
    </g>
  );
}

export default function TrainCar({
  kind,
  label,
  index,
  spin,
  reveal,
}: {
  kind: CarKind;
  label: string;
  index: number;
  spin: MotionValue<number>;
  reveal?: MotionValue<number>;
}) {
  const hatch = `hatch-${index}`;
  const rough = `rough-${index}`;
  const trucks = kind === "loco" ? [110, 340] : [96, 384];
  // Cars far outside the viewport drop the displacement filter and pause their loops.
  const svgRef = useRef<SVGSVGElement>(null);
  const near = useInView(svgRef, { margin: "200px" });
  const seen = useRef(false); // keep the filter until the first observation so the first paint is inked
  if (near) seen.current = true;
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 480 260"
      className="h-auto w-[var(--car-w,min(84vw,560px))] shrink-0 overflow-visible"
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id={hatch} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={5} stroke={INK} strokeWidth={1} opacity={0.6} />
        </pattern>
        <filter id={rough} x="-2%" y="-5%" width="104%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={index + 3} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.4} />
        </filter>
      </defs>

      {/* track: rail + sleepers, continuous from car to car */}
      <path d="M-30 240 H510" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 25 }).map((_, i) => (
        <rect key={i} x={i * 20} y={243} width={12} height={5} fill={INK} opacity={0.75} />
      ))}

      {kind === "crate" && reveal && <Creature reveal={reveal} play={near} />}

      <g filter={near || !seen.current ? `url(#${rough})` : undefined}>
        <path d="M24 198 H456 v6 H24 z" fill={PAPER} {...stroke} />
        <path d="M456 192 H500" stroke={INK} strokeWidth={3} />
        <circle cx={500} cy={192} r={3} fill={INK} />
        {kind === "loco" && <Loco label={label} hatch={hatch} />}
        {kind === "container" && <Container label={label} hatch={hatch} />}
        {kind === "boxcar" && <Boxcar label={label} hatch={hatch} />}
        {kind === "hopper" && <Hopper label={label} hatch={hatch} seed={index} />}
        {kind === "tanker" && <Tanker label={label} hatch={hatch} />}
        {kind === "gondola" && <Gondola label={label} hatch={hatch} />}
        {kind === "sign" && <Sign label={label} hatch={hatch} />}
        {kind === "crate" && <Crate label={label} />}
      </g>
      {kind === "loco" && (
        <>
          <Smoke x={128} play={near} />
          <Smoke x={228} play={near} />
        </>
      )}
      <Trucks xs={trucks} spin={spin} />
    </svg>
  );
}
