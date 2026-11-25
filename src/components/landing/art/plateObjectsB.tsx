"use client";

import {
  Fade,
  Fill,
  G1,
  G2,
  INK,
  Ink,
  P,
  PAPER,
  Placed,
  TINT,
  W,
  arc,
  ell,
  ellClosed,
  ellPts,
  smooth,
  type Pt,
} from "./plateKit";
import { rng } from "./rough";

const FINE = "max-[519px]:hidden";
const f1 = (n: number) => Math.round(n * 10) / 10;

// ===========================================================================
// 04  HEADPHONES (open, from above)
// ===========================================================================
const BAND_OUT: Pt[] = [
  [-77, 12], [-86, -20], [-72, -58], [-40, -80], [0, -86], [40, -80], [72, -58], [86, -20], [77, 12],
];
const BAND_IN: Pt[] = [
  [-71, 12], [-80, -20], [-66, -54], [-37, -74], [0, -80], [37, -74], [66, -54], [80, -20], [71, 12],
];
const BAND_MID: Pt[] = [
  [-74, 12], [-83, -20], [-69, -56], [-38, -77], [0, -83], [38, -77], [69, -56], [83, -20], [74, 12],
];

function bandClosed(seed: number): string {
  const outer = smooth(BAND_OUT, { seed, amp: 0.3 });
  const inner = smooth([...BAND_IN].reverse(), { seed: seed + 1, amp: 0.3 }).replace(/^M/, "L");
  return `${outer}${inner}Z`;
}

function Cup({ cx, cy, rot, seed }: { cx: number; cy: number; rot: number; seed: number }) {
  const ticks: string[] = [];
  const cr = Math.cos((rot * Math.PI) / 180);
  const sr = Math.sin((rot * Math.PI) / 180);
  for (let k = 0; k < 10; k++) {
    const a = (k * 36 + 12) * (Math.PI / 180);
    const p = (s: number): Pt => {
      const x = Math.cos(a) * 20 * s;
      const y = Math.sin(a) * 27 * s;
      return [cx + x * cr - y * sr, cy + x * sr + y * cr];
    };
    const a1 = p(0.6);
    const a2 = p(0.82);
    ticks.push(`M${f1(a1[0])} ${f1(a1[1])}L${f1(a2[0])} ${f1(a2[1])}`);
  }
  return (
    <g>
      <Fill d={ellClosed(cx, cy, 28, 35, rot, seed)} />
      <Ink d={ell(cx, cy, 28, 35, { rot, seed, amp: 0.4, a0: -80 + seed * 7 })} />
      <Ink d={ell(cx, cy, 20, 27, { rot, seed: seed + 3, amp: 0.3, a0: 30 })} w={W.h} />
      <P d={ell(cx, cy, 11, 16, { rot, seed: seed + 5, amp: 0.25, a0: 100 })} c={G2} />
      <P d={ticks.join("")} c={G1} />
    </g>
  );
}

export function Headphones() {
  const band = bandClosed(3);
  const cups = ellClosed(-67, 42, 28, 35, 4, 7) + ellClosed(67, 42, 28, 35, 0, 8);
  const cable: Pt[] = [[-67, 77], [-65, 91], [-52, 99], [-38, 97], [-26, 95], [-12, 103], [2, 106]];
  return (
    <Placed x={140} y={470} rot={8} shade={{ d: band + cups, r: 140, seed: 14, pitch: 4.4, span: [0.35, 1] }}>
      {/* cable first so the cup sits over it */}
      <P d={smooth(cable, { seed: 4, amp: 0.3 })} c={G1} />
      <g transform="translate(2 106) rotate(12)">
        <Fill d="M0 -2.5H14V2.5H0Z" />
        <Ink d="M-0.4 -2.5H14.4M-0.4 2.5H14.4M0 -2.8V2.8M14 -2.8V2.8" />
        <P d="M4 -2.5V2.5M11 -2.5V2.5" c={G1} />
        <P d="M14 -1.2H17.5M14 1.2H17.5" />
      </g>

      {/* band */}
      <Fill d={band} />
      <Ink d={smooth(BAND_OUT, { seed: 3, amp: 0.3 })} />
      <Ink d={smooth(BAND_IN, { seed: 4, amp: 0.3 })} />
      <P d={smooth(BAND_MID, { seed: 5, amp: 0.2 })} c={G1} />
      <Fade>
        <P d="M-50 -73l3 -3M-46 -72l3 -3M-42 -71l3 -3" c={G1} />
      </Fade>

      <Cup cx={-67} cy={42} rot={4} seed={9} />
      <Cup cx={67} cy={42} rot={0} seed={10} />

      {/* hinge yokes: two parallel lines and a pivot */}
      <Ink d="M-79.5 9L-80 24M-72.5 9L-73 24M79.5 9L80 24M72.5 9L73 24" />
      <circle cx={-76.4} cy={25.5} r={1.8} fill={PAPER} stroke={INK} strokeWidth={W.h} vectorEffect="non-scaling-stroke" />
      <circle cx={76.4} cy={25.5} r={1.8} fill={PAPER} stroke={INK} strokeWidth={W.h} vectorEffect="non-scaling-stroke" />
    </Placed>
  );
}

// ===========================================================================
// 05  BADMINTON: racket (bleeds off the right edge) + shuttlecock
// ===========================================================================
function stringGrid(): { d: string; extra: string } {
  const R = rng(77);
  const j = () => (R() - 0.5) * 0.6;
  const rx = 62;
  const ry = 87;
  let d = "";
  for (let i = 0; i < 14; i++) {
    const x = -52 + i * 8;
    const yh = ry * Math.sqrt(1 - (x / rx) ** 2) - 0.6;
    if (i === 9) {
      d += `M${f1(x + j())} ${f1(-yh)}L${f1(x + j())} -7M${f1(x + j())} 9L${f1(x + j())} ${f1(yh)}`;
    } else {
      d += `M${f1(x + j())} ${f1(-yh)}L${f1(x + j())} ${f1(yh)}`;
    }
  }
  for (let k = 0; k < 18; k++) {
    const y = -63.75 + k * 7.5 + (k === 5 || k === 6 ? 2 : 0);
    const xh = rx * Math.sqrt(1 - (y / ry) ** 2) - 0.6;
    d += `M${f1(-xh)} ${f1(y + j())}L${f1(xh)} ${f1(y + j())}`;
  }
  return { d, extra: "" };
}

export function Racket() {
  const grid = stringGrid().d;
  const shade = `${ellClosed(0, 0, 70, 95)}M-6 150L-6.5 212L6.5 212L6 150ZM-4 118H4V152H-4Z`;
  const grip: string[] = [];
  for (let y = 158; y <= 204; y += 5) grip.push(`M-6.2 ${y}L6.2 ${y + 6}`);
  return (
    <Placed x={752} y={246} rot={24} shade={{ d: shade, r: 240, seed: 15, pitch: 4.4, span: [0.3, 1] }}>
      <Fill d={ellClosed(0, 0, 70, 95)} />
      <g className={FINE}>
        <P d={grid} c={G2} />
      </g>
      <Ink d={ell(0, 0, 70, 95, { seed: 21, amp: 0.45, a0: 70 })} />
      <P d={ell(0, 0, 66, 91, { seed: 22, amp: 0.3, a0: 140 })} c={G1} />
      {/* throat + T-joint + shaft */}
      <Fill d="M-25 86Q-14 104 -6 119H6Q14 104 25 86Z" />
      <Ink d="M-24 87Q-14 104 -5 118.5M24 87Q14 104 5 118.5" />
      <Ink d="M-9.5 118.2H9.5" />
      <Ink d="M-4 118V152M4 118V152" />
      <P d="M0 120V150" c={G1} />
      {/* handle with grip tape */}
      <Fill d="M-6.5 150L-7 211Q0 218 7 211L6.5 150Z" />
      <Ink d="M-6.5 149.5L-6.9 211Q0 217.6 6.9 211L6.5 149.5M-8 152H8" />
      <P d={grip.join("")} c={G1} />
      <Fill d="M6.4 160Q13 160.5 14.5 169L6.8 167Z" />
      <Ink d="M6.3 160Q13 160.5 14.5 169L6.8 167" w={W.h} />
    </Placed>
  );
}

export function Shuttlecock() {
  const feathers: string[] = [];
  const rim: Pt[] = [];
  const ctrl: Pt[] = [];
  const n = 16;
  for (let k = 0; k < n; k++) {
    const a = ((k * 360) / n + 5) * (Math.PI / 180);
    const am = ((k * 360) / n + 5 + 180 / n) * (Math.PI / 180);
    feathers.push(`M${f1(Math.cos(a) * 7.5)} ${f1(Math.sin(a) * 7.5)}L${f1(Math.cos(a) * 20)} ${f1(Math.sin(a) * 20)}`);
    rim.push([Math.cos(a) * 21.2, Math.sin(a) * 21.2]);
    ctrl.push([Math.cos(am) * 24.2, Math.sin(am) * 24.2]);
  }
  let scallop = `M${f1(rim[0][0])} ${f1(rim[0][1])}`;
  for (let k = 0; k < n; k++) {
    const nx = rim[(k + 1) % n];
    scallop += `Q${f1(ctrl[k][0])} ${f1(ctrl[k][1])} ${f1(nx[0])} ${f1(nx[1])}`;
  }
  return (
    <Placed x={606} y={440} shade={{ d: ellClosed(0, 0, 22, 22), r: 40, seed: 16, pitch: 3.6, span: [0.25, 1] }}>
      <Fill d={ellClosed(0, 0, 22, 22)} />
      <Ink d={scallop + "Z"} />
      <P d={ell(0, 0, 17.5, 17.5, { seed: 23, amp: 0.25, a0: 20 })} c={G2} />
      <P d={feathers.join("")} c={G1} />
      <Fill d={ellClosed(0, 0, 7, 7)} c={TINT} />
      <Ink d={ell(0, 0, 7, 7, { seed: 24, amp: 0.2, a0: 200 })} />
      <P d="M-3.4 2.6L1.8 -2.6M-1.2 4.6L4.4 -1" c={G1} />
    </Placed>
  );
}

// ===========================================================================
// 06  CRICKET: ball with seam, bat crossing the bottom edge
// ===========================================================================
const BO = -166; // bat local origin shift (bat is drawn about its centre)
const bx = (x: number) => x + BO;

function batOutline(): string {
  const pts: Pt[] = [
    [2, -11], [8, -17.5], [22, -19.5], [110, -19.8], [205, -19.5], [217, -16.5], [229, -9], [240, -6.6], [326, -6.2],
    [331, -4.2], [332.4, 0], [331, 4.2], [326, 6.2], [240, 6.6], [229, 9], [217, 16.5], [205, 19.5], [110, 19.8], [22, 19.5],
    [8, 17.5], [2, 11], [0, 0],
  ].map(([x, y]) => [bx(x), y] as Pt);
  return smooth(pts, { closed: true, seed: 31, amp: 0.25 });
}

function grainPaths(): string {
  const R = rng(91);
  let d = "";
  for (let k = 0; k < 10; k++) {
    const y0 = -15.5 + k * 3.4;
    let x = 30 + R() * 50;
    const end = 150 + R() * 52;
    const pts: Pt[] = [];
    const gapAt = 70 + R() * 70;
    let started = false;
    while (x < end) {
      pts.push([bx(x), y0 + Math.sin(x / 19 + k) * 0.9 + (R() - 0.5) * 0.6]);
      x += 22;
      if (!started && x > gapAt && pts.length > 1) {
        d += smooth(pts);
        pts.length = 0;
        x += 10;
        started = true;
      }
    }
    if (pts.length > 1) d += smooth(pts);
  }
  return d;
}

function Bat() {
  const out = batOutline();
  const wrap: string[] = [];
  for (let x = 252; x <= 300; x += 6) wrap.push(`M${f1(bx(x))} -6.3L${f1(bx(x + 2.2))} 6.3`);
  const grip: string[] = [];
  for (let x = 303; x <= 326; x += 3) grip.push(`M${f1(bx(x))} -5.6V5.6`);
  return (
    <Placed x={596} y={625} rot={-20} shade={{ d: out, r: 190, seed: 17, pitch: 4.6, span: [0.4, 1] }}>
      <Fill d={out} c={TINT} />
      <P d={grainPaths()} c={G2} />
      <Ink d={out} />
      <P d={`M${bx(12)} 16.2Q${bx(100)} 17.6 ${bx(200)} 16.4`} w={W.h} c={INK} />
      <P d={`M${bx(27)} -19Q${bx(30.5)} 0 ${bx(27)} 19`} w={W.h} c={INK} />
      {/* V splice */}
      <Ink d={`M${bx(190)} 0L${bx(241)} -6M${bx(190)} 0L${bx(241)} 6`} w={W.h} />
      {/* handle: tape wrap and rubber grip */}
      <P d={wrap.join("")} c={INK} />
      <P d={grip.join("")} c={G1} />
      <P d={`M${bx(250)} -6.4V6.4M${bx(301)} -6.4V6.4`} c={INK} w={W.c} />
      {/* ball mark and toe cap */}
      <P d={`${arc(bx(124), -6, 5.5, 190, 330, 3)}${arc(bx(129), -3, 3.4, 200, 310, 4)}`} />
      <P d={`M${bx(34)} -11L${bx(38)} -9M${bx(34)} 9L${bx(38)} 11`} c={G2} />
    </Placed>
  );
}

function Ball() {
  const seamTicks = (ry: number, dir: number): string => {
    let d = "";
    const rx = 29;
    for (let k = 0; k < 15; k++) {
      const a = 192 + k * (156 / 14);
      const p0 = ellPts(0, 0, rx, ry, { rot: 30, a0: a, sweep: 0.01, step: 1 })[0];
      const p1 = ellPts(0, 0, rx, ry + dir * 3.6, { rot: 30, a0: a + 4.5, sweep: 0.01, step: 1 })[0];
      d += `M${f1(p0[0])} ${f1(p0[1])}L${f1(p1[0])} ${f1(p1[1])}`;
    }
    return d;
  };
  const seamA = smooth(ellPts(0, 0, 29, 9.5, { rot: 30, a0: 188, sweep: 164, step: 14 }), { seed: 5, amp: 0.1 });
  const seamB = smooth(ellPts(0, 0, 29, 12.5, { rot: 30, a0: 190, sweep: 160, step: 14 }), { seed: 6, amp: 0.1 });
  const hatchArcs = [
    arc(0, 0, 27.5, 22, 34, 1),
    arc(0, 0, 27.5, 40, 52, 2),
    arc(0, 0, 27.5, 58, 70, 3),
    arc(0, 0, 27.5, 76, 86, 4),
    arc(0, 0, 24.5, 30, 42, 5),
    arc(0, 0, 24.5, 50, 62, 6),
    arc(0, 0, 24.5, 68, 78, 7),
    arc(0, 0, 21.5, 44, 56, 8),
    arc(0, 0, 21.5, 62, 72, 9),
  ].join("");
  return (
    <Placed x={704} y={546} shade={{ d: ellClosed(0, 0, 31, 31), r: 45, seed: 18, pitch: 3.8, span: [0.2, 1] }}>
      <Fill d={ellClosed(0, 0, 31, 31)} />
      <Ink d={ell(0, 0, 31, 31, { seed: 25, amp: 0.3, a0: 236, sweep: 358, step: 18 })} />
      <P d={arc(0, 0, 25, 205, 252, 2)} c={G2} />
      <Ink d={seamA} />
      <Ink d={seamB} />
      <g className={FINE}>
        <P d={seamTicks(9.5, -1) + seamTicks(12.5, 1)} c={INK} />
      </g>
      <Fade>
        <P d={hatchArcs} c={G2} />
      </Fade>
    </Placed>
  );
}

export function Cricket() {
  return (
    <>
      <Bat />
      <Ball />
    </>
  );
}

