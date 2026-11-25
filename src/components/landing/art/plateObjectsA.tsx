"use client";

import { useContext, useId } from "react";
import { motion } from "framer-motion";
import {
  DrawCtx,
  EASE,
  Fade,
  Fill,
  G1,
  G2,
  INK,
  Ink,
  P,
  PAPER,
  Placed,
  Shade,
  TINT,
  Txt,
  VERM,
  W,
  arc,
  box,
  capsule,
  DEVA,
  ell,
  ellClosed,
  hatch,
  line,
  rrect,
  smooth,
  SERIF,
  type Pt,
} from "./plateKit";

// ===========================================================================
// 01  FIELD NOTEBOOK  (+ pencil + two hands, drawn after the pages)
// ===========================================================================
const NB_OUT = "M-158 -107H158V85L136 107H-158Z";

export function Notebook() {
  return (
    <Placed x={410} y={352} rot={-3} shade={{ d: NB_OUT, r: 200, seed: 11, pitch: 5, span: [0.42, 1] }}>
      <Fill d={NB_OUT} />
      {/* page thickness, three parallel lines on each outer edge */}
      <P d={line(-161.5, -103, -161.5, 104, 2, 0.5)} />
      <P d={line(-165, -99, -165, 100, 3, 0.5)} />
      <P d={line(161.5, -103, 161.5, 80, 4, 0.5)} />
      <P d={line(165, -99, 165, 76, 5, 0.5)} />
      {/* contour (corners cross) */}
      <Ink d={`M-162 -107.2Q0 -108.2 162 -107M158.2 -110L157.8 85M158 85L136 107M140 107.2Q-10 108 -162 107M-158.2 111L-157.8 -111`} />
      {/* gutter */}
      <Ink d="M0.4 -109Q-0.9 0 0.2 109" />
      <P d={line(-5, -100, -5.5, -30, 6, 0.4)} c={G2} />
      <P d={line(-5.2, -22, -5, 100, 7, 0.4)} c={G2} />
      <P d={line(5, -100, 5.4, 40, 8, 0.4)} c={G2} />
      <P d={line(5.2, 48, 5, 100, 9, 0.4)} c={G2} />
      {/* stitched binding marks */}
      {[-88, -66, -44, -22, 0, 22, 44, 66, 88].map((y, i) => (
        <P key={y} d={`M-2.6 ${y + (i % 2) * 0.6}H1.8`} w={W.h} c={G1} />
      ))}

      {/* left page: half-drawn layout in pencil */}
      <P d={box(-136, -86, -82, -46, { seed: 21, over: 2.4 })} />
      <P d={box(-136, -36, -102, -8, { seed: 22, over: 2 })} />
      <P d={line(-96, -30, -62, -30, 23, 0.3)} c={G2} />
      <P d={line(-96, -22, -76, -22, 24, 0.3)} c={G2} />
      <P d="M-136 -98H-82M-136 -101.5V-94.5M-82 -101.5V-94.5" />
      <P d="M-70 -86Q-64 -86 -64 -80V-70Q-64 -66 -60 -66Q-64 -66 -64 -62V-52Q-64 -46 -70 -46" />
      {/* right page: ruled lines, 18px pitch, stopping at ~60% */}
      {[-78, -60, -42, -24, -6, 12, 30, 48, 66, 84].map((y, i) => (
        <P key={y} d={line(14, y, 98 + ((i * 7) % 9), y + (i % 3) * 0.3, 30 + i, 0.4)} c={G2} />
      ))}

      {/* dog-ear: folded bottom-right corner */}
      <Fill d="M158 85L136 85V107Z" />
      <Ink d="M137 107.5L136 84.5L159 85" />
      <Fade>
        <P d={hatch(136, 85, 158, 107, { pitch: 3.6, seed: 31, cmax: 241 })} c={G1} />
      </Fade>

      {/* ribbon bookmark: vermilion accent 1 */}
      <Fill d="M-3 92L-3.4 140L0 133L3.2 140.4L3 92Z" />
      <path
        d="M-3 94L-3.4 140L0 133L3.2 140.4L3 94"
        fill="none"
        stroke={VERM}
        strokeWidth={W.a}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* contact shadow where the boarding pass tucks under the left edge */}
      <Fade>
        <P d={hatch(-172, -98, -159, -8, { pitch: 3.8, seed: 41 })} c={G2} />
      </Fade>
    </Placed>
  );
}

// ===========================================================================
// 01  PENCIL + HANDS  (plate coordinates; pencil tip at the leader anchor)
// ===========================================================================
export const PENCIL_TIP: Pt = [326, 292];

function Pencil({ idle, clipOnly }: { idle: boolean; clipOnly?: boolean }) {
  const id = useId().replace(/:/g, "");
  const body = (
    <>
      <Fill d="M0 0L6.5 -1.8L30 -3.5H118V3.5H30L6.5 1.8Z" />
      <Ink d="M0 0L6.5 -1.8L30 -3.7M0 0L6.5 1.8L30 3.7M30 -3.5H118.4M30 3.5H118.4M30 -3.6L30.4 3.6" />
      <P d="M34 -0.2H112" c={G1} />
      <P d="M12 -1.2L28 -2.6M12 1.2L28 2.6M16 0H27" c={G2} />
      {/* ferrule, eraser */}
      <Fill d="M118 -3.5H133V3.5H118Z" c={TINT} />
      <Ink d="M118 -3.7V3.7M133 -3.7V3.7M117.5 -3.5H133.5M117.5 3.5H133.5M122.4 -3.5V3.5M128.2 -3.5V3.5" w={W.c} />
      <Fill d="M133 -3L144 -3Q148 -3 148 0Q148 3 144 3L133 3Z" />
      <Ink d="M133 -3.1L144 -3.1Q148 -3.1 148 0Q148 3.1 144 3.1L133 3.1" />
    </>
  );
  if (clipOnly) {
    return (
      <>
        <clipPath id={`pc${id}`}>
          <rect x={58} y={-12} width={140} height={24} />
        </clipPath>
        <g clipPath={`url(#pc${id})`}>{body}</g>
      </>
    );
  }
  return (
    <>
      {body}
      {/* graphite tip: vermilion accent 1b, with the idle nudge */}
      <motion.g
        animate={idle ? { x: [0, -3, 0, 0] } : { x: 0 }}
        transition={idle ? { duration: 10, times: [0, 0.3, 0.6, 1], repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
      >
        <path
          d="M0.8 0H4.2"
          stroke={VERM}
          strokeWidth={W.a}
          strokeLinecap="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
        <motion.path
          d="M-0.5 0H-3"
          stroke={G1}
          strokeWidth={W.h}
          strokeLinecap="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
          animate={idle ? { opacity: [0, 1, 0, 0] } : { opacity: 0 }}
          transition={idle ? { duration: 10, times: [0, 0.3, 0.6, 1], repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
        />
      </motion.g>
    </>
  );
}

/** A nail arc at the tip of a capsule finger. */
function nail(a: Pt, b: Pt, w: number): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const nx = -uy;
  const ny = ux;
  const r = w / 2;
  const tip: Pt = [b[0] + ux * (r - 0.8), b[1] + uy * (r - 0.8)];
  const p1: Pt = [tip[0] - ux * 7 + nx * (r - 2.8), tip[1] - uy * 7 + ny * (r - 2.8)];
  const p2: Pt = [tip[0] - ux * 7 - nx * (r - 2.8), tip[1] - uy * 7 - ny * (r - 2.8)];
  return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}Q${tip[0].toFixed(1)} ${tip[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
}

/** Fades the far end of a forearm / sleeve (local frame x range). */
function SleeveMask({ id, x0, x1 }: { id: string; x0: number; x1: number }) {
  return (
    <defs>
      <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x1} y2={0}>
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={-60} y={-80} width={420} height={160}>
        <rect x={-60} y={-80} width={420} height={160} fill={`url(#g${id})`} />
      </mask>
    </defs>
  );
}

function useEntrance() {
  const { play, reduced, settled } = useContext(DrawCtx);
  return { play, still: reduced || settled };
}

// Right hand: tripod grip, tail toward the lower right.
const RH_BACK: Pt[] = [
  [152, -23], [136, -30], [112, -37], [88, -41], [70, -38], [60, -28], [57, -12], [61, 3], [70, 17], [84, 29], [108, 37], [132, 34], [152, 24],
];
const RH_MID: [Pt, Pt, number] = [[63, -19], [33, -17], 13];
const RH_IDX: [Pt, Pt, number] = [[70, -5], [34, -4], 13];
const RH_THB: [Pt, Pt, number] = [[98, 27], [47, 9], 15];

export function RightHand({ idle }: { idle: boolean }) {
  const mid = useId().replace(/:/g, "");
  const { play, still } = useEntrance();
  const shadeD =
    smooth(RH_BACK, { closed: true }) +
    capsule(...RH_MID) +
    capsule(...RH_IDX) +
    capsule(...RH_THB) +
    "M146 -22L190 -26L190 27L146 23Z";
  const back = smooth(RH_BACK, { closed: true, seed: 5, amp: 0.4 });
  const content = (
    <>
      {/* forearm, cuff, sleeve (the sleeve fades out; the plate edge is not near) */}
      <Fill d="M146 -22L190 -26L190 27L146 23Z" />
      <Ink d="M146 -22.5L190 -26.5M146 23.5L190 27.5" />
      <SleeveMask id={mid} x0={222} x1={280} />
      <g mask={`url(#m${mid})`}>
        <Fill d="M214 -33L300 -43L300 45L214 34Z" />
        <Ink d="M214 -33L300 -43M214 34L300 45" />
        <P d="M236 -22Q248 -14 270 -17M232 14Q246 22 268 18M250 -1Q262 3 280 0" c={G2} />
      </g>
      <Fill d={smooth([[187, -29], [200, -34], [215, -33], [217, 0], [215, 34], [200, 35], [187, 30], [185, 0]], { closed: true })} />
      <Ink d={smooth([[187, -29], [200, -34], [215, -33], [217, 0], [215, 34], [200, 35], [187, 30], [185, 0]], { closed: true, seed: 3, amp: 0.4 })} />
      <P d="M201 -33Q203.5 0 201 34" c={G1} />
      <P d="M206 -30Q208 0 206 31" c={G2} />

      {/* back of the hand */}
      <Fill d={back} />
      <Ink d={back} />
      <P d="M150 -22Q155 0 150 23" c={G1} />
      <P d="M140 -12Q112 -15 86 -27M142 7Q114 11 90 20" c={G2} />
      <P d="M62 -33Q56 -30 57 -23M64 -25Q58 -22 59 -15" c={G1} />
      {/* knuckle hatching */}
      <Fade>
        <P d="M76 -31q3 2 5 6M70 -27q3 2 4 6M83 -35q3 1 6 4M64 -19q2 2 3 6M92 -37q3 1 5 4" c={G2} />
      </Fade>

      {/* middle finger, pencil, index, thumb, pencil over the index knuckle */}
      <Fill d={capsule(...RH_MID)} />
      <Ink d={capsule(...RH_MID, 11, 0.25)} />
      <P d="M48 -24q-2 5.5 0 11" c={G1} />
      <Pencil idle={idle} />
      <Fill d={capsule(...RH_IDX)} />
      <Ink d={capsule(...RH_IDX, 12, 0.25)} />
      <P d={nail(RH_IDX[0], RH_IDX[1], RH_IDX[2])} c={G1} />
      <P d="M52 -11q-2.5 6 0 12M60 -11q-2.5 6 0 12" c={G1} />
      <Fill d={capsule(...RH_THB)} />
      <Ink d={capsule(...RH_THB, 13, 0.25)} />
      <P d={nail(RH_THB[0], RH_THB[1], RH_THB[2])} c={G1} />
      <P d="M68 14q-3 6 1 12M80 19q-3 5 0 11" c={G1} />
      <Pencil idle={idle} clipOnly />
    </>
  );
  return (
    <Placed x={PENCIL_TIP[0]} y={PENCIL_TIP[1]} rot={35} shade={{ d: shadeD, r: 250, seed: 61, pitch: 4 }}>
      {still ? (
        content
      ) : (
        <motion.g
          initial={{ x: 16, opacity: 0 }}
          animate={play ? { x: 0, opacity: 1 } : { x: 16, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease: EASE }}
        >
          {content}
        </motion.g>
      )}
    </Placed>
  );
}

// Left hand: flat on the left page, fingers slightly apart, pinning it.
const LH_PALM: Pt[] = [
  [22, -26], [40, -34], [70, -36], [100, -29], [114, -22], [115, 0], [114, 22], [100, 29], [70, 37], [40, 37], [22, 33],
];
const LH_FINGERS: [Pt, Pt, number][] = [
  [[26, -20], [-34, -31], 13],
  [[24, -4], [-44, -8], 14],
  [[24, 12], [-38, 15], 13],
  [[24, 27], [-22, 33], 11],
];
const LH_THUMB: [Pt, Pt, number] = [[64, -27], [18, -52], 15];

export function LeftHand() {
  const mid = useId().replace(/:/g, "");
  const { play, still } = useEntrance();
  const palm = smooth(LH_PALM, { closed: true, seed: 8, amp: 0.4 });
  const shadeD =
    smooth(LH_PALM, { closed: true }) +
    LH_FINGERS.map((f) => capsule(...f)).join("") +
    capsule(...LH_THUMB) +
    "M112 -22L140 -25L140 25L112 22Z";
  const content = (
    <>
      <Fill d="M112 -22L140 -25L140 26L112 23Z" />
      <Ink d="M112 -22.5L140 -25.5M112 23.5L140 26.5" />
      <SleeveMask id={mid} x0={150} x1={196} />
      <g mask={`url(#m${mid})`}>
        <Fill d="M164 -31L220 -38L220 40L164 32Z" />
        <Ink d="M164 -31L220 -38M164 32L220 40" />
        <P d="M180 -18Q190 -12 206 -14M178 14Q190 20 204 17" c={G2} />
      </g>
      <Fill d={smooth([[138, -28], [150, -32], [165, -31], [167, 0], [165, 32], [150, 33], [138, 29], [136, 0]], { closed: true })} />
      <Ink d={smooth([[138, -28], [150, -32], [165, -31], [167, 0], [165, 32], [150, 33], [138, 29], [136, 0]], { closed: true, seed: 4, amp: 0.4 })} />
      <P d="M151 -32Q153.5 0 151 33" c={G1} />

      <Fill d={smooth(LH_PALM, { closed: true })} />
      <Fill d={capsule(...LH_THUMB)} />
      <Ink d={capsule(...LH_THUMB, 15, 0.3)} />
      {LH_FINGERS.map((fg, i) => (
        <g key={i}>
          <Fill d={capsule(...fg)} />
          <Ink d={capsule(...fg, 20 + i, 0.25)} />
          <P d={nail(fg[0], fg[1], fg[2])} c={G1} />
          <P d={`M${(fg[0][0] + fg[1][0]) / 2 + 8} ${(fg[0][1] + fg[1][1]) / 2 - fg[2] / 2 + 1.5}q-2.6 ${fg[2] / 2 - 1} 0 ${fg[2] - 3}`} c={G1} />
        </g>
      ))}
      <Fill d={palm} />
      <Ink d={palm} />
      {/* repaint finger bases over the palm edge so the fingers read as joined */}
      {LH_FINGERS.map((fg, i) => (
        <Fill key={i} d={capsule([fg[0][0] + 4, fg[0][1]], [fg[0][0] - 14, fg[0][1] + (fg[1][1] - fg[0][1]) * 0.15], fg[2] - 2)} />
      ))}
      <P d="M114 -22Q118 0 114 22" c={G1} />
      <P d="M104 -12Q80 -14 52 -22M104 8Q80 12 54 20" c={G2} />
      <Fade>
        <P d="M30 -24q4 1 6 5M28 -8q4 1 6 5M28 8q4 1 6 5M28 22q4 1 6 5M44 -30q3 1 5 4" c={G2} />
      </Fade>
      <Ink d={capsule(...LH_THUMB, 13, 0.25)} />
      <P d={nail(LH_THUMB[0], LH_THUMB[1], LH_THUMB[2])} c={G1} />
      <P d="M42 -34q-3 5 1 10" c={G1} />
    </>
  );
  return (
    <Placed x={295} y={395} rot={145} shade={{ d: shadeD, r: 230, seed: 71, pitch: 4 }}>
      {still ? (
        content
      ) : (
        <motion.g
          initial={{ x: 16, opacity: 0 }}
          animate={play ? { x: 0, opacity: 1 } : { x: 16, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.95, ease: EASE }}
        >
          {content}
        </motion.g>
      )}
    </Placed>
  );
}

// ===========================================================================
// 02  DEHRADUN INDEX CARD
// ===========================================================================
const CARD_OUT = "M-78 -52H78V34L60 52H-78Z";

export function DehradunCard() {
  const clipId = useId().replace(/:/g, "");
  const rings = [
    [10, 6], [19, 12], [29, 18], [40, 25], [52, 33], [65, 42],
  ];
  return (
    <Placed x={132} y={124} rot={-3} shade={{ d: CARD_OUT, r: 100, seed: 12, pitch: 4, span: [0.35, 1] }}>
      <Fill d={CARD_OUT} />
      <Ink d={`${box(-78, -52, 78, 52, { seed: 14, over: 2.6, skip: "rb" })}M78 -55L78 34M78 34L60 52M63 52.2Q-10 52.8 -81 52`} />
      <P d={line(-70, -38, 70, -38, 15, 0.3)} c={G1} />
      {/* topographic fragment: a ridge on the right, clipped to the card */}
      <clipPath id={`tc${clipId}`}>
        <rect x={-74} y={-33} width={148} height={78} />
      </clipPath>
      <g clipPath={`url(#tc${clipId})`}>
        {rings.map(([rx, ry], i) => (
          <P key={i} d={ell(34 + i * 1.5, 8 - i * 0.6, rx, ry, { rot: -28, seed: 40 + i, amp: 0.9, step: 22, a0: -60 + i * 17 })} c={G2} />
        ))}
      </g>
      {/* three hatched slopes to the north-west */}
      <Fade>
        <P d={hatch(-66, -8, -52, 4, { pitch: 3.4, seed: 51 })} c={G2} />
        <P d={hatch(-48, 14, -34, 25, { pitch: 3.4, seed: 52 })} c={G2} />
        <P d={hatch(-30, -29, -19, -17, { pitch: 3.4, seed: 53 })} c={G2} />
      </Fade>
      {/* compass tick */}
      <P d="M-64.5 -19V-28M-64.5 -28l-2.6 3.8M-64.5 -28l2.6 3.8" c={G1} />
      <Txt x={-64.5} y={-12.5} size={6} anchor="middle" fill={G1} weight={700}>
        N
      </Txt>
      {/* soft fold crease, three hatch strokes each side */}
      <P d={line(-4, -50, -4.4, 50, 16, 0.5)} c={G2} />
      <Fade>
        <P d={hatch(-12, 12, -6, 28, { pitch: 3.6, seed: 54 })} c={G2} />
        <P d={hatch(-2, 12, 4, 28, { pitch: 3.6, seed: 55 })} c={G2} />
      </Fade>
      {/* page curl */}
      <Fill d="M78 34L60 52V34Z" />
      <Ink d="M60.4 52.4L60 33.6L78.4 34" />
      <Fade>
        <P d={hatch(60, 34, 78, 52, { pitch: 3.6, seed: 56, cmax: 111 })} c={G1} />
      </Fade>
      {/* pin, from above: the single vermilion dot */}
      <g transform="translate(34 6)">
        <Shade d={ellClosed(0, 0, 7, 7)} dx={4} dy={5} r={14} seed={57} pitch={3.2} />
        <Fill d={ellClosed(0, 0, 7, 7)} />
        <Ink d={ell(0, 0, 7, 7, { seed: 58, amp: 0.25, a0: 30 })} />
        <P d={arc(0, 0, 4.6, 205, 255)} c={G1} />
        <circle cx={0.3} cy={0.3} r={2.5} fill={VERM} />
      </g>
      <Txt x={-70} y={44} size={8} spacing={0.8} fill={G1}>
        DEHRADUN · 30.3°N
      </Txt>
    </Placed>
  );
}

// ===========================================================================
// 03  LANGUAGES: two label-maker strips
// ===========================================================================
const T1 = rrect(-95, -31, 95, -1, 3);
const T2 = rrect(-75, 2, 95, 32, 3);

export function LanguageTapes() {
  return (
    <Placed x={352} y={84} rot={1.5} shade={{ d: T1 + T2, r: 120, seed: 13, pitch: 4, span: [0.3, 1] }}>
      <Fill d={T1} c={TINT} />
      <Ink d={rrect(-95, -31, 95, -1, 3)} />
      <P d={rrect(-92, -28, 92, -4, 1.5)} c={G2} />
      <Txt x={0} y={-10.5} size={14} family={SERIF} weight={600} fill={INK} anchor="middle" spacing={0.6}>
        English
      </Txt>
      <g transform="rotate(1.4 10 17)">
        <Fill d={T2} c={TINT} />
        <Ink d={T2} />
        <P d={rrect(-72, 5, 92, 29, 1.5)} c={G2} />
        <Txt x={10} y={23} size={15} family={DEVA} weight={600} fill={INK} anchor="middle">
          हिन्दी
        </Txt>
        {/* peeling corner */}
        <path d="M-78 19L-78 35L-62 35Z" fill={PAPER} stroke="none" />
        <Ink d="M-79 19.4L-63.6 34.4" />
        <Fill d="M-77 21L-77 34L-64 34Z" c={PAPER} />
        <Ink d="M-77.6 21.4L-77.6 34.6L-63.6 34.6" w={W.h} />
        <Fade>
          <P d="M-76 33.2L-72.4 29.6M-76 28.6L-74 26.6M-71 33.4L-68 30.4" c={G1} />
        </Fade>
      </g>
    </Placed>
  );
}

