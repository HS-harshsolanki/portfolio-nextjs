"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import Thread from "./Thread";
import { Cta, StationCard, TagChip } from "./Cards";
import {
  BRANCH_EU,
  BRANCH_LONDON,
  COPY,
  FALLBACK_FRACS,
  LAST_STATION,
  PULL_END,
  ROUTE_D,
  ROUTE_D2,
  STATIONS,
  STATION_PTS,
  TAGS,
  VB,
  arrowArms,
  buildTimeline,
  lerpTable,
  morphD,
} from "./routeData";

const W = VB.w;
const H = VB.h;
const INK = "#252222";
const ACC = "#E4572E";
const PAPER = "#F7F7EF";
const EASE = [0.23, 1, 0.32, 1] as const;
const N_SAMPLES = 480;
const CARD_W = 296;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pctX = (x: number) => `${(x / W) * 100}%`;
const pctY = (y: number) => `${(y / H) * 100}%`;

interface Geo {
  len: number;
  samples: { x: number; y: number }[];
  fracs: number[];
}

// peaks (odd stations) carry their card above the line, troughs below
const cardAbove = (i: number) => i % 2 === 1 || i === LAST_STATION;

function StationNode({ i, ts, frac, active, onGo }: { i: number; ts: MotionValue<number>; frac: number; active: boolean; onGo: (i: number) => void }) {
  const [x, y] = STATION_PTS[i];
  const fill = useTransform(ts, [Math.max(0, frac - 0.006), frac], [PAPER, INK]);
  const fork = i === LAST_STATION;
  return (
    <g>
      <motion.circle cx={x} cy={y} r={active ? 17 : 0} fill="none" stroke={ACC} strokeWidth={2.5} animate={{ r: active ? 17 : 0, opacity: active ? 1 : 0 }} transition={{ duration: 0.25, ease: EASE }} />
      <motion.circle cx={x} cy={y} r={fork ? 11 : 9.5} stroke={INK} strokeWidth={3.5} style={{ fill }} />
      {i === 0 && <circle cx={x} cy={y} r={3.2} fill={ACC} />}
      <foreignObject x={x - 24} y={y - 24} width={48} height={48}>
        <button type="button" aria-label={`Go to ${STATIONS[i].name}`} onClick={() => onGo(i)} className="pointer-events-auto block h-full w-full cursor-pointer rounded-full" />
      </foreignObject>
    </g>
  );
}

export default function RouteDesktop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<SVGPathElement>(null);
  const { progress } = useSceneProgress(wrapRef, 1);

  const fallback = useMemo<Geo>(() => ({ len: 1, samples: [], fracs: FALLBACK_FRACS }), []);
  const [geo, setGeo] = useState<Geo>(fallback);
  const geoRef = useRef<Geo>(fallback);
  const tl = useMemo(() => buildTimeline(geo.fracs), [geo.fracs]);
  const tlRef = useRef(tl);
  tlRef.current = tl;

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const [cardIdx, setCardIdx] = useState<number | null>(0); // station whose card is open (null while Thread is between stations)
  const cardRef = useRef<number | null>(0);
  const [moving, setMoving] = useState(false);
  const movingRef = useRef(false);
  const moveTimer = useRef<ReturnType<typeof setTimeout>>();
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(false);
  const [engaged, setEngaged] = useState(false);

  // t = position along the route (0..1). Scroll sets it; dragging sets it directly. Thread rides a light spring.
  const tv = useMotionValue(0);
  const ts = useSpring(tv, { stiffness: 240, damping: 36, mass: 0.6 });
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rot = useMotionValue(0);
  const lookX = useMotionValue(1);
  const lookY = useMotionValue(0);
  const lookW = useMotionValue(0);
  const sw = useMotionValue(1200);

  const mapP = useCallback((p: number) => lerpTable(p, tlRef.current.pIn, tlRef.current.tOut), []);
  const tToP = useCallback((t: number) => lerpTable(t, geoRef.current.fracs, tlRef.current.pMid), []);

  // measure the route once: length, samples (for projecting the pointer) and where each station sits along it
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    const samples = Array.from({ length: N_SAMPLES }, (_, i) => {
      const p = el.getPointAtLength((len * i) / (N_SAMPLES - 1));
      return { x: p.x, y: p.y };
    });
    const fracs = STATION_PTS.map(([x, y]) => {
      let best = 0;
      let bd = Infinity;
      samples.forEach((s, i) => {
        const d = (s.x - x) ** 2 + (s.y - y) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best / (N_SAMPLES - 1);
    });
    fracs[0] = Math.max(0, fracs[0]);
    fracs[fracs.length - 1] = 1;
    const g = { len, samples, fracs };
    geoRef.current = g;
    setGeo(g);
  }, []);

  const place = useCallback(
    (t: number) => {
      const el = measureRef.current;
      const g = geoRef.current;
      if (!el || g.len <= 1) return;
      const tt = clamp(t, 0, 1);
      const p = el.getPointAtLength(tt * g.len);
      const a = el.getPointAtLength(clamp(tt * g.len - 7, 0, g.len));
      const b = el.getPointAtLength(clamp(tt * g.len + 7, 0, g.len));
      const k = sw.get() / W;
      tx.set(p.x * k);
      ty.set(p.y * k);
      const vx = b.x - a.x;
      const vy = b.y - a.y;
      const n = Math.hypot(vx, vy) || 1;
      rot.set(clamp((Math.atan2(vy, vx) * 180) / Math.PI * 0.5, -16, 16));
      const dir = ts.getVelocity() < -0.01 ? -1 : 1;
      lookX.set((vx / n) * dir);
      lookY.set((vy / n) * dir);
      // nearest station owns the card
      let bi = 0;
      let bd = Infinity;
      g.fracs.forEach((fr, i) => {
        const d = Math.abs(fr - tt);
        if (d < bd) {
          bd = d;
          bi = i;
        }
      });
      if (bi !== activeRef.current) {
        activeRef.current = bi;
        setActive(bi);
      }
      const gapL = bi > 0 ? g.fracs[bi] - g.fracs[bi - 1] : Infinity;
      const gapR = bi < g.fracs.length - 1 ? g.fracs[bi + 1] - g.fracs[bi] : Infinity;
      const near = bd < Math.min(gapL, gapR) * 0.3;
      const ci = near ? bi : null;
      if (ci !== cardRef.current) {
        cardRef.current = ci;
        setCardIdx(ci);
      }
    },
    [sw, tx, ty, rot, lookX, lookY, ts]
  );

  useMotionValueEvent(ts, "change", (t) => {
    place(t);
    if (!movingRef.current) {
      movingRef.current = true;
      setMoving(true);
      animate(lookW, 1, { duration: 0.2 });
    }
    clearTimeout(moveTimer.current);
    moveTimer.current = setTimeout(() => {
      movingRef.current = false;
      setMoving(false);
      animate(lookW, 0, { duration: 0.5 });
    }, 220);
  });
  useEffect(() => () => clearTimeout(moveTimer.current), []);

  useMotionValueEvent(progress, "change", (p) => {
    if (!dragRef.current) tv.set(mapP(p));
  });

  // stage size in px (Thread moves in px so it is compositor-only), and first placement
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      sw.set(el.getBoundingClientRect().width);
      place(ts.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sw, place, ts]);

  // once measured (or timeline changes) land on the right spot without animating from zero
  useEffect(() => {
    const t = mapP(progress.get());
    tv.set(t);
    ts.jump(t);
    place(t);
  }, [geo, mapP, progress, tv, ts, place]);

  // ── scroll position helpers ──
  const scrollToP = useCallback((p: number, smooth: boolean) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * (wrap.offsetHeight - window.innerHeight), behavior: smooth ? "smooth" : ("instant" as ScrollBehavior) });
  }, []);
  const goStation = useCallback(
    (i: number) => {
      scrollToP(tlRef.current.pMid[clamp(i, 0, LAST_STATION)], true);
    },
    [scrollToP]
  );

  // ── drag Thread along the route ──
  const tFromPointer = (cx: number, cy: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    const g = geoRef.current;
    if (!r || !g.samples.length) return null;
    const vx = ((cx - r.left) / r.width) * W;
    const vy = ((cy - r.top) / r.height) * H;
    let best = 0;
    let bd = Infinity;
    for (let i = 0; i < g.samples.length; i++) {
      const s = g.samples[i];
      const d = (s.x - vx) ** 2 + ((s.y - vy) * 0.45) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best / (g.samples.length - 1);
  };
  const dragTo = (cx: number, cy: number) => {
    const t = tFromPointer(cx, cy);
    if (t === null) return;
    tv.set(t);
    scrollToP(tToP(t), false);
  };

  // ── derived visuals (all MotionValues: no per-frame React renders) ──
  const q = useTransform(progress, [0.03, PULL_END], [0, 1], { clamp: true });
  const baseD = useTransform(q, morphD);
  const baseStroke = useTransform(q, [0, 1], [ACC, "rgba(37,34,34,0.22)"]);
  const baseWidth = useTransform(q, [0, 1], [5, 2.6]);
  const inkOp = useTransform(progress, [0.11, 0.15], [0, 1]);
  const headOp = useTransform(progress, [0, 0.05], [0, 1]);
  const headY = useTransform(progress, [0, 0.05], [18, 0]);
  const introOp = useTransform(progress, [0.11, 0.16], [0, 1]);
  const nodesOp = useTransform(progress, [0.1, 0.15], [0, 1]);
  const threadOp = useTransform(progress, [0.1, 0.145], [0, 1]);
  const threadDrop = useTransform(progress, [0.1, 0.145], [-14, 0]);
  const tagsOp = useTransform(progress, [0.14, 0.2], [0, 1]);
  const branchLen = useTransform(progress, [0.915, 0.97], [0, 1], { clamp: true });
  const branchOp = useTransform(progress, [0.915, 0.925], [0, 1], { clamp: true });
  const branchLblOp = useTransform(progress, [0.95, 0.99], [0, 1], { clamp: true });
  const cardsOp = useTransform(progress, [0.13, 0.17], [0, 1]);

  const done = active === LAST_STATION;
  const showCue = !engaged && active === 0;
  const look = useMemo(() => ({ x: lookX, y: lookY, w: lookW }), [lookX, lookY, lookW]);

  const onThreadKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setEngaged(true);
      goStation(Math.min(LAST_STATION, active + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setEngaged(true);
      goStation(Math.max(0, active - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      goStation(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goStation(LAST_STATION);
    }
  };

  const shown = cardIdx ?? active;
  const above = cardAbove(shown);
  const [ax, ay] = STATION_PTS[shown];
  const cardCx = clamp(ax, CARD_W / 2 + 4, W - CARD_W / 2 - 8);
  const stemX = clamp(((ax - (cardCx - CARD_W / 2)) / CARD_W) * 100, 6, 94);

  return (
    <div ref={wrapRef} className="relative h-[640svh]">
      <div className="scene-pin">
        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col px-6">
          {/* header */}
          <motion.header style={{ opacity: headOp, y: headY }} className="flex items-end justify-between gap-10 pt-[clamp(72px,10svh,96px)]">
            <div>
              <p className="landing-label text-night/55">{COPY.eyebrow}</p>
              <h2 className="mt-2 text-[clamp(36px,4.2vw,60px)] leading-[1.02] tracking-[-0.03em]">
                {COPY.headline} <span className="font-serif text-[0.42em] italic tracking-normal text-night/55">{COPY.aside}</span>
              </h2>
            </div>
            <motion.div style={{ opacity: introOp }} className="max-w-[360px] pb-1 text-right">
              <p className="landing-label mb-2 text-night/45">{COPY.meta}</p>
              <p className="font-serif text-[17px] italic leading-snug text-night/75">{COPY.thread}</p>
              <p className="landing-label mt-3 text-vermilion" aria-live="polite">
                {engaged ? `${String(active).padStart(2, "0")} / 0${LAST_STATION} · ${STATIONS[active].name}` : COPY.hint}
              </p>
            </motion.div>
          </motion.header>

          {/* stage */}
          <div className="relative min-h-0 flex-1">
            <div
              ref={stageRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: `min(1240px, calc(100vw - 48px), calc((100svh - 230px) * ${W / H}))`, aspectRatio: `${W} / ${H}` }}
            >
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
                <path ref={measureRef} d={ROUTE_D} stroke="none" />
                <motion.path d={baseD} style={{ stroke: baseStroke, strokeWidth: baseWidth }} strokeLinecap="round" strokeLinejoin="round" />
                <motion.path d={ROUTE_D2} stroke={INK} strokeOpacity={0.45} strokeWidth={1.3} strokeLinecap="round" style={{ pathLength: ts, opacity: inkOp }} />
                <motion.path d={ROUTE_D} stroke={INK} strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: ts, opacity: inkOp }} />
                {/* the fork */}
                <motion.g style={{ opacity: branchOp }}>
                  <motion.path d={BRANCH_LONDON} stroke={INK} strokeWidth={4.2} strokeLinecap="round" style={{ pathLength: branchLen }} />
                  <motion.path d={BRANCH_EU} stroke={INK} strokeWidth={4.2} strokeLinecap="round" style={{ pathLength: branchLen }} />
                </motion.g>
                <motion.g style={{ opacity: branchLblOp }} stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d={arrowArms(1165, 322, 0.6, -0.8)} />
                  <path d={arrowArms(1165, 446, 0.6, 0.8)} />
                </motion.g>
              </svg>

              {/* station nodes */}
              <motion.svg viewBox={`0 0 ${W} ${H}`} style={{ opacity: nodesOp }} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-label="Stations on the route">
                {STATION_PTS.map((_, i) => (
                  <StationNode key={STATIONS[i].id} i={i} ts={ts} frac={geo.fracs[i]} active={active === i} onGo={(k) => { setEngaged(true); goStation(k); }} />
                ))}
              </motion.svg>

              {/* station labels (the opposite side from the card) */}
              <motion.div style={{ opacity: nodesOp }} className="pointer-events-none absolute inset-0">
                {STATIONS.slice(0, LAST_STATION).map((s, i) => {
                  const [x, y] = STATION_PTS[i];
                  const above = !cardAbove(i);
                  return (
                    <div
                      key={s.id}
                      style={{ left: pctX(x), top: pctY(above ? y - 26 : y + 26) }}
                      className={`absolute -translate-x-1/2 text-center transition-opacity duration-200 ${above ? "-translate-y-full" : ""} ${cardIdx === i || (i === LAST_STATION - 1 && cardIdx === LAST_STATION) ? "opacity-0" : "opacity-100"}`}
                    >
                      <p className="font-serif text-[15px] leading-none text-night/80">{s.name}</p>
                      <p className="landing-label mt-1 text-[9.5px] tracking-[0.12em] text-night/45">{s.years}</p>
                    </div>
                  );
                })}
                <motion.p style={{ opacity: branchLblOp, left: pctX(1165), top: pctY(300) }} className="absolute -translate-x-1/2 -translate-y-full font-serif text-[20px] italic">
                  London
                </motion.p>
                <motion.p style={{ opacity: branchLblOp, left: pctX(1165), top: pctY(462) }} className="absolute -translate-x-1/2 font-serif text-[20px] italic">
                  EU
                </motion.p>
              </motion.div>

              {/* side stops */}
              <motion.div style={{ opacity: tagsOp }}>
                {TAGS.map((t, i) => (
                  <div key={t.id} style={{ left: pctX(t.x), top: pctY(t.y) }} className="absolute z-20 -translate-x-1/2 -translate-y-1/2">
                    <TagChip t={t} seed={31 + i * 7} />
                  </div>
                ))}
              </motion.div>

              {/* the open station card */}
              <motion.div style={{ opacity: cardsOp }} className="pointer-events-none absolute inset-0 z-10">
                <AnimatePresence mode="wait" initial={false}>
                  {cardIdx !== null && (
                  <div
                    key={cardIdx}
                    style={{
                      left: pctX(cardCx),
                      width: CARD_W,
                      ...(above ? { bottom: pctY(H - (shown === LAST_STATION ? 262 : 212)) } : { top: pctY(ay + 46) }),
                    }}
                    className="absolute -translate-x-1/2"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: above ? 10 : -10 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.34, ease: EASE } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      className="relative"
                    >
                      <StationCard s={STATIONS[shown]} index={shown} />
                      <span
                        aria-hidden="true"
                        style={{ left: `${stemX}%`, height: above ? (shown === LAST_STATION ? 106 : 86) : 38 }}
                        className={`absolute w-[3px] -translate-x-1/2 rounded-full bg-night ${above ? "top-full" : "bottom-full"}`}
                      />
                    </motion.div>
                  </div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Thread */}
              <motion.div style={{ x: tx, y: ty, rotate: rot }} className="absolute left-0 top-0 z-30 h-0 w-0">
                <motion.div style={{ opacity: threadOp, y: threadDrop }} className="absolute left-0 top-0">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Thread: drag along the route, or use the arrow keys"
                    aria-valuemin={0}
                    aria-valuemax={LAST_STATION}
                    aria-valuenow={active}
                    aria-valuetext={STATIONS[active].name}
                    onKeyDown={onThreadKey}
                    onPointerDown={(e) => {
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        /* synthetic or already-released pointer: dragging still works */
                      }
                      dragRef.current = true;
                      setDragging(true);
                      setEngaged(true);
                      dragTo(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => dragRef.current && dragTo(e.clientX, e.clientY)}
                    onPointerUp={() => {
                      dragRef.current = false;
                      setDragging(false);
                      tv.set(mapP(progress.get()));
                    }}
                    onPointerCancel={() => {
                      dragRef.current = false;
                      setDragging(false);
                    }}
                    style={{ width: "clamp(72px, 7.2vw, 104px)" }}
                    className={`absolute -translate-x-1/2 -translate-y-[88%] touch-none select-none rounded-[40%] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion ${
                      dragging ? "cursor-grabbing" : "cursor-grab"
                    }`}
                  >
                    {showCue && (
                      <>
                        <motion.span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-[55%] -ml-9 -mt-9 h-[72px] w-[72px] rounded-full border-2 border-vermilion"
                          animate={{ scale: [0.7, 1.5], opacity: [0.7, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        />
                        <motion.span
                          aria-hidden="true"
                          className="landing-label pointer-events-none absolute left-[108%] top-[8%] flex items-center gap-1 whitespace-nowrap rounded-full bg-vermilion px-3 py-1 text-cream"
                          animate={{ y: [0, -3, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          {COPY.dragMe} <span aria-hidden="true">→</span>
                        </motion.span>
                      </>
                    )}
                    <div className={`transition-transform duration-150 ${dragging ? "scale-[1.06]" : ""}`}>
                      <Thread className="block h-auto w-full overflow-visible" look={look} wag={moving ? "fast" : "idle"} />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* the way to reach me, once Thread reaches the fork */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(16px,3.5svh,36px)] z-40 flex justify-center">
            <AnimatePresence initial={false}>
              {done && (
                <motion.div
                  key="cta"
                  className="pointer-events-auto"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                >
                  <Cta />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
