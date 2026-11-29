"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import { rng, roughEllipse, roughLine } from "@/components/landing/art/rough";
import { EASE_OUT_EXPO, STAG, T, useReducedMotionSafe } from "../motion";
import { useLightbox } from "../Lightbox";
import { MOVES } from "../data";
import f from "../fm.module.css";
import c from "./cycle.module.css";

const INK = "#252222";
const VERM = "#E4572E";
const CX = 200;
const CY = 200;
const N = MOVES.length;
const GLYPH_SCALE = 1.35;

const rad = (d: number) => (d * Math.PI) / 180;
const pol = (deg: number, r: number) => ({ x: CX + r * Math.cos(rad(deg)), y: CY + r * Math.sin(rad(deg)) });
const centreAngle = (k: number) => -90 + 72 * k;
const n1 = (v: number) => Number(v.toFixed(1));

/** Closed block-arrow outline for piece k, hand-jittered from a fixed seed. */
function piecePath(k: number): string {
  const R = rng(41 + k);
  const j = () => (R() - 0.5) * 1.8;
  const a = centreAngle(k);
  const pts: { x: number; y: number }[] = [];
  const add = (deg: number, r: number) => {
    const p = pol(deg, r);
    pts.push({ x: p.x + j(), y: p.y + j() });
  };
  for (let d = a - 33; d < a + 22; d += 6) add(d, 150);
  add(a + 22, 150);
  add(a + 22, 164);
  add(a + 36, 134);
  add(a + 22, 104);
  for (let d = a + 22; d > a - 33; d -= 6) add(d, 118);
  add(a - 33, 118);
  return pts.map((p, i) => `${i ? "L" : "M"} ${n1(p.x)} ${n1(p.y)}`).join(" ") + " Z";
}

/** Up to four ink strokes per glyph, centred on (x, y). */
function glyph(k: number, x: number, y: number): string[] {
  const L = (a: number, b: number, c2: number, d: number, s: number) => roughLine(x + a, y + b, x + c2, y + d, 300 + k * 20 + s, 0.7);
  const E = (a: number, b: number, rx: number, ry: number, s: number) => roughEllipse(x + a, y + b, rx, ry, 400 + k * 20 + s, 0.05, 2);
  const P = (...ds: string[]) => ds.join(" ");
  switch (k) {
    case 0: // card with a small cog
      return [
        P(L(-12, -8, 12, -8, 1), L(12, -8, 12, 8, 2), L(12, 8, -12, 8, 3), L(-12, 8, -12, -8, 4)),
        L(-12, -3, 12, -3, 5),
        E(5, 3, 2.6, 2.6, 6),
        P(L(5, -0.2, 5, 0.6, 7), L(5, 5.6, 5, 6.4, 8), L(2.2, 3, 1.6, 3, 9), L(7.8, 3, 8.4, 3, 10)),
      ];
    case 1: // robot with a wrench
      return [
        P(L(-11, -6, 5, -6, 1), L(5, -6, 5, 6, 2), L(5, 6, -11, 6, 3), L(-11, 6, -11, -6, 4)),
        P(E(-6, -1, 1.2, 1.2, 5), E(0, -1, 1.2, 1.2, 6)),
        L(-3, -6, -3, -11, 7),
        P(L(4, 13, 12, 5, 8), L(12, 5, 9, 3, 9), L(12, 5, 14, 8, 10)),
      ];
    case 2: // bell with a "!" badge
      return [
        `M ${n1(x - 9)} ${n1(y + 7)} Q ${n1(x - 9)} ${n1(y - 9)} ${n1(x)} ${n1(y - 9)} Q ${n1(x + 9)} ${n1(y - 9)} ${n1(x + 9)} ${n1(y + 7)} Z`,
        E(0, 10.5, 2.4, 1.6, 1),
        E(9, -8, 4.6, 4.6, 2),
        P(L(9, -10.8, 9, -8, 3), L(9, -6.2, 9, -6, 4)),
      ];
    case 3: // tag with an arrow and two dots
      return [
        P(L(-12, 0, -5, -8, 1), L(-5, -8, 12, -8, 2), L(12, -8, 12, 8, 3), L(12, 8, -5, 8, 4), L(-5, 8, -12, 0, 5)),
        E(-6, 0, 1.6, 1.6, 6),
        P(L(-1, 0, 8, 0, 7), L(8, 0, 5, -3, 8), L(8, 0, 5, 3, 9)),
        P(E(3, -4.6, 0.8, 0.8, 10), E(3, 4.6, 0.8, 0.8, 11)),
      ];
    default: // running figure with speed lines
      return [
        E(4, -9, 3, 3, 1),
        P(L(4, -5, 1, 3, 2), L(1, 3, -3, 11, 3), L(1, 3, 7, 8, 4), L(7, 8, 6, 12, 5), L(4, -3, 10, -1, 6), L(4, -3, -2, 0, 7)),
        P(L(-13, -3, -8, -3, 8), L(-13, 2, -9, 2, 9), L(-13, 7, -10, 7, 10)),
      ];
  }
}

const PIECES = Array.from({ length: N }, (_, k) => {
  const a = centreAngle(k);
  const ic = pol(a, 135);
  const dc = pol(a, 164);
  return {
    d: piecePath(k),
    ic,
    glyph: glyph(k, ic.x, ic.y),
    tx: n1(Math.cos(rad(a)) * 3),
    ty: n1(Math.sin(rad(a)) * 3),
    dl: `${n1(dc.x / 4)}%`,
    dt: `${n1(dc.y / 4)}%`,
  };
});

/** Shortest signed step, in pieces, from `a` to `b` (always -2..+2). */
function step(a: number, b: number): number {
  let d = (((b - a) % N) + N) % N;
  if (d > 2) d -= N;
  return d;
}

export default function CycleDiagram({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const uid = useId().replace(/:/g, "");
  const hatchId = `hatch-${uid}`;
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const live = useInView(ref);
  const drawn = reduced || seen;
  const cur = Number(value);

  /* pen dot: accumulated clockwise rotation */
  const prev = useRef(cur);
  const [rot, setRot] = useState(cur * 72);
  useEffect(() => {
    const d = step(prev.current, cur);
    prev.current = cur;
    if (d !== 0) setRot((r) => r + d * 72);
  }, [cur]);

  /* trace the loop: one lap, then stop on the starting move */
  const [playing, setPlaying] = useState(false);
  const lastAuto = useRef(value);
  const valueRef = useRef(value);
  const changeRef = useRef(onChange);
  valueRef.current = value;
  changeRef.current = onChange;

  useEffect(() => {
    if (playing && value !== lastAuto.current) setPlaying(false);
  }, [value, playing]);
  useEffect(() => {
    if (!live) setPlaying(false);
  }, [live]);
  useEffect(() => {
    if (!playing) return;
    const start = Number(valueRef.current);
    lastAuto.current = valueRef.current;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      const next = String((start + i) % N);
      lastAuto.current = next;
      changeRef.current(next);
      if (i >= N) setPlaying(false);
      else t = setTimeout(tick, 2600);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [playing]);

  const dur = reduced ? 0 : T.ui;

  return (
    <>
      <figure ref={ref} className={c.card} role="group" aria-label="A mobile app is ideal for SMEs: cycle of five moves">
        <h3 className={c.title}>A mobile app is ideal for SMEs</h3>

        <div className={c.stage}>
          <div className={c.ringWrap}>
            <svg className={c.svg} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
              <defs>
                <pattern id={hatchId} width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
                  <rect width="15" height="15" fill="#F7F7EF" />
                  <rect width="15" height="1" fill={INK} opacity="0.045" />
                </pattern>
              </defs>
              {PIECES.map((p, k) => {
                const on = k === cur;
                return (
                  <g key={k} className={c.piece} style={{ "--tx": `${p.tx}px`, "--ty": `${p.ty}px` } as CSSProperties} onClick={() => onChange(String(k))}>
                    <g className={`${c.lift} ${on ? c.on : ""}`}>
                      <motion.path
                        d={p.d}
                        fill={`url(#${hatchId})`}
                        initial={reduced ? false : { opacity: 0 }}
                        animate={{ opacity: drawn ? 1 : 0 }}
                        transition={{ duration: dur, ease: "easeOut" }}
                      />
                      <motion.path
                        d={p.d}
                        fill="none"
                        stroke={INK}
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={reduced ? false : { pathLength: 0 }}
                        animate={{ pathLength: drawn ? 1 : 0 }}
                        transition={{ duration: T.draw * 0.6, delay: k * STAG.wide * 2, ease: EASE_OUT_EXPO }}
                      />
                      <path d={p.d} className={`${c.hot} ${on && drawn ? c.on : ""}`} fill={VERM} stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                      <g
                        key={on ? "on" : "off"}
                        className={`${c.icon} ${on ? c.on : ""}`}
                        style={{ "--ox": `${n1(p.ic.x)}px`, "--oy": `${n1(p.ic.y)}px`, opacity: drawn ? 1 : 0 } as CSSProperties}
                        fill="none"
                        stroke={INK}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <g transform={`translate(${n1(p.ic.x)} ${n1(p.ic.y)}) scale(${GLYPH_SCALE}) translate(${n1(-p.ic.x)} ${n1(-p.ic.y)})`}>
                          {p.glyph.map((g, i) => (
                            <path key={i} d={g} vectorEffect="non-scaling-stroke" />
                          ))}
                        </g>
                      </g>
                    </g>
                  </g>
                );
              })}
              <g className={c.pen} style={{ transform: `rotate(${rot}deg)`, transitionDuration: reduced ? "0s" : undefined, opacity: drawn ? 1 : 0 }} pointerEvents="none">
                <circle cx={CX} cy={CY - 110} r={3.5} fill={INK} stroke="#F7F7EF" strokeWidth={2} />
              </g>
            </svg>
            {PIECES.map((p, k) => (
              <div key={k} className={`${c.disc} ${c.ringDisc} ${k === cur ? c.on : ""}`} style={{ left: p.dl, top: p.dt }} aria-hidden="true" onClick={() => onChange(String(k))}>
                {k + 1}
              </div>
            ))}
          </div>

          <div className={c.labels} aria-hidden="true">
            {MOVES.map((m, k) => (
              <div key={m.name} className={`${c.label} ${c[`l${k}`]} ${k === cur ? c.on : ""}`} onClick={() => onChange(String(k))}>
                <span className={`${c.disc} ${k === cur ? c.on : ""}`}>{k + 1}</span>
                <span className={c.txt}>
                  <span className={c.bar} />
                  <span className={c.name}>{m.name}</span>
                  <span className={c.desc}>{m.line}</span>
                </span>
              </div>
            ))}
          </div>
          <p className={c.loopNote} aria-hidden="true">
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3 Q 2 13 11 13 Q 19 13 19 5" />
              <path d="M15.5 7.5 L19 4.5 L21 8.5" />
            </svg>
            After move 5, back to move 1.
          </p>
        </div>

        <div className={c.actions}>
          <button type="button" className={c.ghostBtn} aria-haspopup="dialog" onClick={() => open("themes")}>
            View original diagram
          </button>
          {reduced ? null : (
            <button type="button" className={`${f.pill} ${c.pill13}`} aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
              Trace the loop
            </button>
          )}
        </div>

        <figcaption className={c.cap}>Seven SME interviews, four themes. A cycle of five moves emerged.</figcaption>
      </figure>
      <div className={c.sr}>
        <p>Cycle of five moves. After move 5 the cycle returns to move 1.</p>
        <ol>
          {MOVES.map((m) => (
            <li key={m.name}>
              {m.name}: {m.line}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
