"use client";

import { motion } from "framer-motion";
import { roughLine, roughRect } from "./rough";

// Hand-inked artwork for the About "desk": the pinboard + desk backdrop, the
// faceless seated figure with a laptop, and one small icon per note (used both
// as the desk objects on desktop and as the sticker tiles on mobile).

export const INK = "#252222";
export const ACC = "#E4572E";
export const PAPER = "#F7F7EF";
export const GOLD = "#E9B73C";
const SW = 2.6;
const EASE_IN_OUT = "easeInOut" as const;

// ---------------------------------------------------------------------------
// Figure + laptop (shared by the desktop backdrop and the mobile portrait)
// ---------------------------------------------------------------------------
function Figure() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* chair back */}
      <path
        d="M 360 440 Q 360 394 470 392 Q 580 394 580 440 L 580 604 L 360 604 Z"
        fill="#3A3535"
        stroke={INK}
        strokeWidth={4}
      />
      {/* torso */}
      <path
        d="M 392 604 Q 390 446 470 426 Q 550 446 548 604 Z"
        fill={ACC}
        stroke={INK}
        strokeWidth={4}
      />
      {/* neck + collar */}
      <path d="M 452 392 H 488 V 432 Q 470 444 452 432 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M 438 432 Q 470 456 502 432" fill="none" stroke={INK} strokeWidth={3} />
      {/* arm reaching to the keys */}
      <path d="M 534 468 Q 590 492 618 502" fill="none" stroke={INK} strokeWidth={32} />
      <path d="M 534 468 Q 590 492 618 502" fill="none" stroke={ACC} strokeWidth={25} />
      <circle cx={626} cy={504} r={11} fill={PAPER} stroke={INK} strokeWidth={3} />
      {/* head from behind: all hair, no face */}
      <circle cx={470} cy={350} r={47} fill={PAPER} stroke={INK} strokeWidth={4} />
      <path
        d="M 423 350 Q 418 298 470 296 Q 524 298 517 350 Q 516 394 470 398 Q 426 394 423 350 Z"
        fill={INK}
      />
      <path d="M 446 322 Q 466 308 492 318" fill="none" stroke={PAPER} strokeWidth={2.4} opacity={0.55} />
    </g>
  );
}

function Laptop({ blink }: { blink: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={roughRect(176, 124, 21, 1.2, 8)} transform="translate(592 356)" fill={PAPER} stroke={INK} strokeWidth={SW + 0.6} />
      <path d="M 574 480 H 780 L 770 498 H 584 Z" fill={PAPER} stroke={INK} strokeWidth={SW + 0.4} />
      <path d={roughLine(670, 489, 700, 489, 4)} stroke={INK} strokeWidth={2} fill="none" />
      {/* screen: a few inked lines of text and a blinking cursor */}
      <path d={roughLine(612, 384, 690, 384, 5)} stroke={ACC} strokeWidth={4} fill="none" />
      <path d={roughLine(612, 404, 726, 404, 6)} stroke={INK} strokeWidth={3} opacity={0.7} fill="none" />
      <path d={roughLine(612, 422, 704, 422, 7)} stroke={INK} strokeWidth={3} opacity={0.7} fill="none" />
      <path d={roughLine(612, 440, 668, 440, 8)} stroke={INK} strokeWidth={3} opacity={0.7} fill="none" />
      <motion.rect
        x={676}
        y={430}
        width={9}
        height={20}
        fill={ACC}
        animate={blink ? { opacity: [1, 1, 0, 0, 1] } : { opacity: 1 }}
        transition={blink ? { duration: 1.2, repeat: Infinity, ease: "linear", times: [0, 0.5, 0.5, 0.95, 1] } : undefined}
      />
    </g>
  );
}

function Hatch({ y0, y1, x0 = 0, x1 = 1180 }: { y0: number; y1: number; x0?: number; x1?: number }) {
  const lines: string[] = [];
  for (let x = x0; x <= x1 + 40; x += 26) lines.push(`M ${x} ${y0} L ${x - 16} ${y1}`);
  return <path d={lines.join(" ")} stroke={INK} strokeWidth={1.6} opacity={0.35} fill="none" />;
}

// ---------------------------------------------------------------------------
// Desktop backdrop: pinboard + desk + figure. Purely decorative.
// viewBox 1180 x 664 (16:9). HAND-TUNED: the board rect, desk line (y 400),
// figure (x ~470) and laptop (x 574-780) are positioned by hand to match the
// LAYOUT table in AboutRoute.tsx.
// ---------------------------------------------------------------------------
export function SceneBackdrop({ blink }: { blink: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1180 664"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern id="desk-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.5" fill={INK} opacity="0.22" />
        </pattern>
      </defs>
      {/* pinboard */}
      <g strokeLinejoin="round">
        <path d={roughRect(1100, 316, 11, 2.2, 14)} transform="translate(40 14)" fill="#E7E2D0" stroke={INK} strokeWidth={5} />
        <g transform="translate(58 32)">
          <path d={roughRect(1064, 280, 12, 1.6, 8)} fill={PAPER} stroke={INK} strokeWidth={SW} />
          <path d={roughRect(1064, 280, 12, 1.6, 8)} fill="url(#desk-dots)" />
        </g>
        {/* ledge under the board */}
        <path d={roughLine(80, 338, 1100, 338, 13, 2)} stroke={INK} strokeWidth={3} opacity={0.25} fill="none" />
      </g>
      {/* desk */}
      <path d="M 0 400 H 1180 V 664 H 0 Z" fill="#EFEDDE" />
      <Hatch y0={410} y1={448} />
      <path d={roughLine(0, 400, 1180, 400, 3, 2)} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={roughLine(0, 470, 1180, 470, 9, 2)} stroke={INK} strokeWidth={1.6} opacity={0.18} fill="none" />
      <Figure />
      <Laptop blink={blink} />
    </svg>
  );
}

// Mobile portrait: a crop of the same figure + laptop on a strip of desk.
export function MobilePortrait({ blink, label }: { blink: boolean; label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="330 276 470 330"
      className="mx-auto block h-auto w-full max-w-[420px]"
    >
      <defs>
        <clipPath id="desk-m-clip">
          <rect x="330" y="276" width="470" height="330" />
        </clipPath>
      </defs>
      <g clipPath="url(#desk-m-clip)">
        <path d="M 330 400 H 800 V 606 H 330 Z" fill="#EFEDDE" />
        <Hatch y0={410} y1={448} x0={330} x1={800} />
        <path d={roughLine(330, 400, 800, 400, 3, 2)} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Figure />
        <Laptop blink={blink} />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Item icons, viewBox 0 0 100 80. `idle` adds the slow looping micro-motion.
// ---------------------------------------------------------------------------
const loop = (duration: number, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: EASE_IN_OUT,
});

export function ItemArt({ id, idle = false }: { id: string; idle?: boolean }) {
  const common = { strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 100 80"
      className="block h-auto w-full overflow-visible"
      {...common}
    >
      {id === "why-design" && (
        <g>
          <path d={roughRect(72, 70, 31, 1.2, 5)} transform="translate(14 5)" fill={PAPER} stroke={INK} strokeWidth={SW} />
          <path d="M 25 9 H 38 V 71 H 25 Z" fill={ACC} stroke={INK} strokeWidth={SW} />
          {[18, 28, 38, 48, 58].map((y) => (
            <circle key={y} cx={25} cy={y} r={2.4} fill={PAPER} stroke={INK} strokeWidth={1.6} />
          ))}
          <path d={roughLine(46, 22, 78, 22, 1, 1)} stroke={INK} strokeWidth={2.4} fill="none" />
          <path d={roughLine(46, 34, 72, 34, 2, 1)} stroke={INK} strokeWidth={2} opacity={0.6} fill="none" />
          <path d={roughLine(46, 44, 76, 44, 3, 1)} stroke={INK} strokeWidth={2} opacity={0.6} fill="none" />
          <path d="M 62 70 L 92 40 L 98 46 L 68 76 Z" fill={GOLD} stroke={INK} strokeWidth={SW} />
          <path d="M 62 70 L 64 76 L 68 76 Z" fill={INK} />
        </g>
      )}
      {id === "music" && (
        <motion.g
          animate={idle ? { y: [0, -3, 0] } : undefined}
          transition={idle ? loop(3.6) : undefined}
        >
          <path d="M 20 52 Q 18 12 50 12 Q 82 12 80 52" fill="none" stroke={INK} strokeWidth={7} />
          <path d="M 20 52 Q 18 12 50 12 Q 82 12 80 52" fill="none" stroke={PAPER} strokeWidth={2.4} opacity={0.5} />
          <rect x={9} y={42} width={20} height={30} rx={8} fill={ACC} stroke={INK} strokeWidth={SW} />
          <rect x={71} y={42} width={20} height={30} rx={8} fill={ACC} stroke={INK} strokeWidth={SW} />
          <path d="M 15 50 V 64 M 85 50 V 64" stroke={INK} strokeWidth={2} opacity={0.5} />
        </motion.g>
      )}
      {id === "badminton" && (
        <g>
          <g transform="rotate(-32 36 36)">
            <ellipse cx={36} cy={28} rx={17} ry={23} fill={PAPER} stroke={INK} strokeWidth={SW + 0.4} />
            <path
              d="M 36 6 V 50 M 26 10 V 46 M 46 10 V 46 M 20 20 H 52 M 19 30 H 53 M 22 40 H 50"
              stroke={INK}
              strokeWidth={1}
              opacity={0.55}
              fill="none"
            />
            <path d="M 36 51 V 74" stroke={INK} strokeWidth={5} />
            <path d="M 36 60 V 72" stroke={ACC} strokeWidth={3} />
          </g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={idle ? { rotate: [-7, 8, -7], y: [0, -2, 0] } : undefined}
            transition={idle ? loop(2.8, 0.4) : undefined}
          >
            <path d="M 74 52 L 66 28 M 80 52 L 80 26 M 86 52 L 94 28" stroke={INK} strokeWidth={2} fill="none" />
            <path d="M 66 28 Q 80 18 94 28 L 86 52 H 74 Z" fill={PAPER} stroke={INK} strokeWidth={SW} />
            <path d="M 70 40 H 90" stroke={INK} strokeWidth={1.4} opacity={0.5} />
            <path d="M 73 52 Q 80 66 87 52 Z" fill={ACC} stroke={INK} strokeWidth={SW} />
          </motion.g>
        </g>
      )}
      {id === "cricket" && (
        <g>
          <g transform="rotate(24 66 40)">
            <path d="M 58 6 H 74 V 52 H 58 Z" fill="#E9D7A6" stroke={INK} strokeWidth={SW} />
            <path d="M 62 52 H 70 V 72 H 62 Z" fill={INK} />
            <path d="M 62 6 V 52 M 66 6 V 52" stroke={INK} strokeWidth={1} opacity={0.4} />
          </g>
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
            animate={idle ? { x: [0, 4, 0], rotate: [0, 50, 0] } : undefined}
            transition={idle ? loop(5.2, 0.8) : undefined}
          >
            <circle cx={28} cy={56} r={15} fill={ACC} stroke={INK} strokeWidth={SW} />
            <path d="M 17 48 Q 28 56 17 66 M 39 48 Q 28 56 39 66" stroke={PAPER} strokeWidth={1.8} fill="none" />
            <path d="M 18 52 L 22 54 M 18 58 L 22 58 M 38 52 L 34 54 M 38 58 L 34 58" stroke={PAPER} strokeWidth={1.2} />
          </motion.g>
        </g>
      )}
      {id === "resume" && (
        <g>
          <path d="M 14 22 H 38 L 44 14 H 86 V 72 H 14 Z" fill="#E9D7A6" stroke={INK} strokeWidth={SW} />
          <path d="M 22 20 H 78 V 30 H 22 Z" fill={PAPER} stroke={INK} strokeWidth={1.8} transform="rotate(-1.5 50 25)" />
          <path d="M 14 34 H 86 V 72 H 14 Z" fill="#F0DFB2" stroke={INK} strokeWidth={SW} />
          <circle cx={50} cy={50} r={6} fill={ACC} stroke={INK} strokeWidth={2} />
          <path d="M 50 56 Q 56 64 62 62" stroke={INK} strokeWidth={1.6} fill="none" />
          <path d={roughLine(22, 64, 40, 64, 4, 0.6)} stroke={INK} strokeWidth={1.6} opacity={0.5} fill="none" />
        </g>
      )}
      {/* pinned-item icons (used by the mobile tiles) */}
      {id === "dehradun" && (
        <g>
          <path d="M 50 74 Q 26 46 26 32 A 24 24 0 0 1 74 32 Q 74 46 50 74 Z" fill={ACC} stroke={INK} strokeWidth={SW} />
          <circle cx={50} cy={32} r={9} fill={PAPER} stroke={INK} strokeWidth={SW} />
          <path d="M 8 74 L 26 56 L 36 66 L 48 54" stroke={INK} strokeWidth={2} fill="none" opacity={0.55} />
        </g>
      )}
      {id === "languages" && (
        <g>
          <path d="M 8 12 H 62 Q 68 12 68 18 V 40 Q 68 46 62 46 H 30 L 18 58 V 46 H 14 Q 8 46 8 40 V 18 Q 8 12 14 12 Z" fill={PAPER} stroke={INK} strokeWidth={SW} />
          <path d="M 44 34 H 88 Q 94 34 94 40 V 58 Q 94 64 88 64 H 84 V 76 L 72 64 H 44 Q 38 64 38 58 V 40 Q 38 34 44 34 Z" fill={ACC} stroke={INK} strokeWidth={SW} />
          <path d="M 18 28 H 52" stroke={INK} strokeWidth={2.4} />
          <path d="M 50 49 H 82" stroke={PAPER} strokeWidth={2.4} />
        </g>
      )}
      {id === "travel" && (
        <g>
          <path d="M 8 18 H 92 V 34 A 6 6 0 0 0 92 46 V 62 H 8 V 46 A 6 6 0 0 0 8 34 Z" fill={PAPER} stroke={INK} strokeWidth={SW} />
          <path d="M 68 18 V 62" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
          <path d="M 18 40 H 52 M 44 32 L 54 40 L 44 48" stroke={ACC} strokeWidth={3.6} fill="none" />
          <path d="M 76 26 V 54 M 80 26 V 54 M 85 26 V 54" stroke={INK} strokeWidth={2} />
        </g>
      )}
      {id === "wince" && (
        <g>
          <path d="M 18 10 H 82 V 56 L 64 72 H 18 Z" fill={ACC} stroke={INK} strokeWidth={SW} />
          <path d="M 64 72 V 56 H 82 Z" fill="#B93F1E" stroke={INK} strokeWidth={2} />
          <path d="M 28 28 Q 34 22 40 28 T 52 28 T 64 28" stroke={PAPER} strokeWidth={3} fill="none" />
          <path d="M 28 42 H 58" stroke={PAPER} strokeWidth={2.4} opacity={0.8} />
        </g>
      )}
      {id === "proud" && (
        <g>
          <path
            d="M 50 6 L 61 30 L 87 33 L 68 51 L 73 76 L 50 63 L 27 76 L 32 51 L 13 33 L 39 30 Z"
            fill={GOLD}
            stroke={INK}
            strokeWidth={SW}
          />
          <path d="M 40 32 L 50 16" stroke={PAPER} strokeWidth={2.4} opacity={0.7} />
        </g>
      )}
    </svg>
  );
}
