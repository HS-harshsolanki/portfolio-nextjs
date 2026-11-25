"use client";

import {
  DESK,
  Fade,
  Fill,
  G1,
  G2,
  INK,
  Ink,
  P,
  Placed,
  SERIF,
  Shade,
  TINT,
  Txt,
  W,
  box,
  capsule,
  ell,
  ellClosed,
  hatch,
  line,
  poly,
  rectD,
} from "./plateKit";

// ===========================================================================
// 07  BOARDING PASS
// ===========================================================================
const PASS_OUT =
  "M-121 -48H45A5 5 0 0 0 55 -48H121Q125 -48 125 -44V24L101 48H55A5 5 0 0 0 45 48H-121Q-125 48 -125 44V-44Q-125 -48 -121 -48Z";

export function BoardingPass() {
  const bars = [1, 2, 1, 1, 2, 1, 2, 2, 1, 1, 2, 1, 1, 2];
  const dots: number[] = [];
  for (let y = 3; y <= 41; y += 6) dots.push(y);
  return (
    <Placed x={142} y={300} rot={-5} shade={{ d: PASS_OUT, r: 150, seed: 19, pitch: 4.4, span: [0.35, 1] }}>
      <Fill d={PASS_OUT} />
      <Ink d="M-127 -48.2H-121M-127 48.2H-121" w={W.h} />
      <Ink d="M-121 -48.2H45A5 5 0 0 0 55 -48.2H121Q125.6 -48 125.4 -43.6V24.4M125 24L101 48M98 48.3H55A5 5 0 0 0 45 48.3H-121Q-125.4 48 -125.2 43.8V-43.8Q-125.4 -48 -121 -48.2" />
      {/* perforation (lower half) and the torn upper half of the stub */}
      {dots.map((y) => (
        <circle key={y} cx={50} cy={y} r={0.9} fill="none" stroke={G1} strokeWidth={W.h} vectorEffect="non-scaling-stroke" />
      ))}
      <Ink
        d={poly([[50, -43], [53.2, -37], [48.8, -31], [53, -25], [48.5, -18], [52.5, -11], [50, -5]], 7, 0.15)}
        w={W.h}
        c={INK}
      />
      {/* fold down the middle */}
      <P d={line(-4, -47, -4.6, 47, 3, 0.5)} c={G2} />
      {/* page lift, lower right */}
      <Fill d="M125 24L101 48V24Z" />
      <Ink d="M101.4 48.4L101 23.6L125.4 24" />
      <Fade>
        <P d={hatch(101, 24, 125, 48, { pitch: 3.6, seed: 5, cmax: 148 })} c={G1} />
      </Fade>
      {/* printed text, aria-hidden */}
      <Txt x={-115} y={-35} size={7} weight={700} spacing={1.3}>
        BOARDING PASS
      </Txt>
      <P d="M-40 -34H-24M-34 -34L-29 -41M-34 -34L-29 -27M-26 -34L-24 -37" />
      <Txt x={-115} y={-12} size={7} spacing={1}>
        FROM
      </Txt>
      <Txt x={-44} y={-12} size={7} spacing={1}>
        TO
      </Txt>
      <P d="M-115 -4H-64M-44 -4H5" dash="2 2" />
      <P d="M-60 -4H-49M-52 -7L-49 -4L-52 -1" />
      <Txt x={-115} y={27} size={7} spacing={1}>
        GATE 22
      </Txt>
      <Txt x={-52} y={27} size={7} spacing={1}>
        SEAT 14A
      </Txt>
      <P d="M-66 19.5L-63.4 23.5L-57 14.5" w={W.c} />
      {/* barcode */}
      {bars.map((b, i) => (
        <path
          key={i}
          d={`M${(62 + i * 3.4).toFixed(1)} 6V${62 + i * 3.4 > 98 ? 21 : 31}`}
          stroke={INK}
          strokeWidth={b === 1 ? W.h : W.c}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          fill="none"
        />
      ))}
    </Placed>
  );
}

// ===========================================================================
// 08  WINCE: a misprinted UI proof
// ===========================================================================
const PROOF_OUT = rectD(-75, -52, 75, 52);

export function Proof() {
  const clip = capsule([0, -17], [0, 17], 14);
  return (
    <Placed x={580} y={100} rot={2.5} shade={{ d: PROOF_OUT, r: 100, seed: 20, pitch: 4, span: [0.4, 1] }}>
      <Fill d={PROOF_OUT} />
      <Ink d={box(-75, -52, 75, 52, { seed: 33, over: 2.6 })} />
      {/* fold, and three lines showing through from the back */}
      <P d={line(-1, -50, -1.4, 50, 9, 0.5)} c={G2} />
      <P d={line(-62, 40, -24, 40, 10, 0.3)} c={G2} />
      <P d={line(-62, 45, -34, 45, 11, 0.3)} c={G2} />
      <P d={line(-20, 43, -6, 43, 12, 0.3)} c={G2} />
      {/* wireframe */}
      <P d={box(-42, -43, 70, -33, { seed: 34, over: 1, amp: 0.25 })} />
      <P d={box(-68, -24, -8, 26, { seed: 35, over: 1.6, amp: 0.25 })} />
      <P d={line(-62, -14, -30, -14, 13, 0.25)} c={G2} />
      <P d={line(-62, -6, -46, -6, 14, 0.25)} c={G2} />
      <P d={line(-62, 2, -38, 2, 15, 0.25)} c={G2} />
      <P d={line(6, -24, 70, -24, 16, 0.25)} c={G2} />
      <P d={line(6, -16, 54, -16, 17, 0.25)} c={G2} />
      <P d={line(6, -8, 62, -8, 18, 0.25)} c={G2} />
      <P d={box(10, 6, 62, 24, { seed: 36, over: 1.4, amp: 0.25 })} />
      <P d={line(29, 15, 49, 15, 19, 0.2)} w={W.c} />
      {/* dimension line measuring the gap */}
      <P d="M49 35H62M49 32V38M62 32V38" c={INK} />
      <Txt x={55.5} y={46} size={7} anchor="middle" fill={G1}>
        7px?
      </Txt>
      {/* the pencil loop around the offender */}
      <Ink d={ell(38, 15, 33, 15.5, { rot: -4, a0: -150, sweep: 410, step: 25, amp: 1.1, seed: 81 })} />
      {/* steel paper clip, top left */}
      <g transform="translate(-57 -38)">
        <Shade d={clip} dx={4} dy={5} r={36} seed={21} pitch={3.4} />
        <Fill d={clip} />
        <Ink d={ell(0, 0, 7, 24, { seed: 83, amp: 0.2, a0: -80, step: 22 })} />
        <P d={ell(0, 6, 3.6, 21, { seed: 84, amp: 0.2, a0: 100, step: 22 })} c={G1} />
      </g>
    </Placed>
  );
}

// ===========================================================================
// 09  PROUD: the 404 luggage tag
// ===========================================================================
const TAG_OUT = "M-34 -32H50V32H-34L-50 16V-16Z";

export function Tag() {
  return (
    <Placed x={222} y={600} rot={-6} shade={{ d: TAG_OUT, r: 80, seed: 22, pitch: 3.8, span: [0.3, 1] }}>
      {/* string with a knot, drawn first so the tag sits over it */}
      <P d="M-40 -2.5C-52 -14 -80 -10 -88 6C-94 22 -74 34 -58 26" />
      <Fill d={TAG_OUT} c={TINT} />
      <Ink d="M-37 -32.2H53M50.2 -35V35M53 32.2H-36M-33.6 32.4L-50 16.4V-16.4L-33.6 -32.4" />
      <P d="M-45 -5L-47.4 -9M-44.5 -4L-48.5 -1.6M-46 -1.6L-50 -1" c={G1} />
      {/* reinforced hole */}
      <P d={ell(-36, 0, 8, 8, { seed: 41, amp: 0.2, a0: 40 })} c={G1} />
      <Fill d={ellClosed(-36, 0, 5, 5)} c={DESK} />
      <Ink d={ell(-36, 0, 5, 5, { seed: 42, amp: 0.15, a0: 140 })} />
      {/* misregistered "404" */}
      <text
        x={11.4}
        y={9.9}
        fontSize={22}
        fontFamily={SERIF}
        fontWeight={600}
        fill="none"
        stroke={G2}
        strokeWidth={0.7}
        textAnchor="middle"
        aria-hidden="true"
      >
        404
      </text>
      <Txt x={10} y={9} size={22} family={SERIF} weight={600} fill={INK} anchor="middle" opacity={0.7}>
        404
      </Txt>
      <Txt x={10} y={20.5} size={7} anchor="middle" spacing={0.3}>
        everything checked
      </Txt>
      <P d="M-24 -4V-21H44V0M44 20V27H24" c={G2} />
      <Fade>
        <P d="M44 30l4 -4M40 30.5l7 -7M47 30l3 -3" c={G2} />
      </Fade>
    </Placed>
  );
}

// ===========================================================================
// 10  THE RECORD: manila folder with a tab
// ===========================================================================
const FOLDER_BACK = "M-115 -57H28L36 -75H98L106 -57H115V75H-115Z";
const FOLDER_FRONT = "M-115 -45H115V75H-105L-115 65Z";

export function Folder() {
  return (
    <Placed x={418} y={560} rot={1.5} shade={{ d: FOLDER_BACK, r: 150, seed: 23, pitch: 5, span: [0.45, 1] }}>
      <Fill d={FOLDER_BACK} c={TINT} />
      {/* three sheet edges peeking from the gap */}
      <P d={line(-96, -54, 6, -54, 24, 0.3)} c={G2} />
      <P d={line(-100, -50.5, -12, -50.5, 25, 0.3)} c={G2} />
      <P d={line(-92, -47.5, -30, -47.5, 26, 0.3)} c={G2} />
      <Ink d="M-118 -57H28L36 -75H98L106 -57H118M-115 -59V-45M115 -59V-45" />
      <Fill d={FOLDER_FRONT} c={TINT} />
      <Ink d="M-118.2 -45H118.2M115.2 -48V15M115.2 31V75.4M118 75H-105M-105.4 75.2L-115.2 65M-115 66V-48" />
      {/* label window on the tab */}
      <Fill d={rectD(44, -72, 92, -60)} />
      <P d={box(44, -72, 92, -60, { seed: 27, over: 1, amp: 0.2 })} c={INK} />
      <Txt x={68} y={-62.4} size={12} family={SERIF} italic anchor="middle" fill={G1}>
        Résumé
      </Txt>
      {/* fold score and a bent corner */}
      <P d={line(-112, 63, 112, 63, 28, 0.5)} c={G1} />
      <Fill d="M-115 65L-105 75V65Z" />
      <Ink d="M-115.4 65.2H-104.8V75.4" w={W.h} />
      <Fade>
        <P d="M-109 69.8L-106.4 67.2M-109.6 66.4L-108.6 65.6M-106.4 73L-105.4 72" c={G1} />
        <P d={hatch(44, -38, 84, -24, { pitch: 5, seed: 3, span: [0.1, 0.85] })} c={G2} />
      </Fade>
    </Placed>
  );
}

