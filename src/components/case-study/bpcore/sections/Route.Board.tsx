"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import s from "../bpcore.module.css";
import r from "./route.module.css";
import { Pin } from "../Desk";
import { EASE_UI, cv, onLayout, useReducedMotionSafe } from "../motion";
import { HELIX_NODES, NEEDS, STORYBOOK_NODES, type Need, type NodeId } from "./Route.data";

interface Pt {
  x: number;
  y: number;
}
interface Geo {
  w: number;
  h: number;
  /** Centre of the gutter between the panels, and a clear lane just above the panels. */
  gx: number;
  ry: number;
  chips: Record<string, Pt>;
  nodes: Record<string, Pt>;
}

const isHelix = (id: string) => id.startsWith("h-");

/**
 * Orthogonal route with rounded corners. It leaves the chip downwards, runs in the clear lane above the
 * panels, drops through the gutter between them, then enters the target pill from its edge. Strings are
 * drawn behind the cards, so they only show in the open space.
 */
function stringPath(a: Pt, b: Pt, fromChip: boolean, gx: number, ry: number): string {
  const R = 10;
  const pts: Pt[] = fromChip
    ? [a, { x: a.x, y: ry }, { x: gx, y: ry }, { x: gx, y: b.y }, b]
    : [a, { x: gx, y: a.y }, { x: gx, y: b.y }, b];
  // Drop zero-length and collinear points.
  const clean = pts.filter((p, k) => k === 0 || Math.hypot(p.x - pts[k - 1].x, p.y - pts[k - 1].y) > 0.5);
  let d = `M${clean[0].x} ${clean[0].y}`;
  for (let k = 1; k < clean.length; k++) {
    const p = clean[k];
    const q = clean[k - 1];
    const n = clean[k + 1];
    if (!n) {
      d += ` L${p.x} ${p.y}`;
      continue;
    }
    const l1 = Math.hypot(p.x - q.x, p.y - q.y);
    const l2 = Math.hypot(n.x - p.x, n.y - p.y);
    const r1 = Math.min(R, l1 / 2);
    const r2 = Math.min(R, l2 / 2);
    const s1 = { x: p.x - ((p.x - q.x) / l1) * r1, y: p.y - ((p.y - q.y) / l1) * r1 };
    const s2 = { x: p.x + ((n.x - p.x) / l2) * r2, y: p.y + ((n.y - p.y) / l2) * r2 };
    d += ` L${s1.x} ${s1.y} Q${p.x} ${p.y} ${s2.x} ${s2.y}`;
  }
  return d;
}

/** Route selection board. Spec section 02 tracer. */
export default function RouteBoard() {
  const [needId, setNeedId] = useState<Need["id"]>("components");
  const need = NEEDS.find((n) => n.id === needId)!;
  const reduced = useReducedMotionSafe();

  const boardRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const nodeRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const [wide, setWide] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [geo, setGeo] = useState<Geo | null>(null);

  // Overlay only from 900px up. Below that nothing is measured.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setWide(mq.matches);
    on();
    setMounted(true);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!wide) {
      setGeo(null);
      return;
    }
    return onLayout(() => {
      const box = boardRef.current?.getBoundingClientRect();
      if (!box) return;
      const rel = (el: Element | null | undefined, side: "bottom" | "left" | "right"): Pt | null => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        if (side === "bottom") return { x: b.left - box.left + b.width / 2, y: b.bottom - box.top };
        return { x: (side === "left" ? b.left : b.right) - box.left, y: b.top - box.top + b.height / 2 };
      };
      const chips: Record<string, Pt> = {};
      const nodes: Record<string, Pt> = {};
      NEEDS.forEach((n) => {
        const p = rel(chipRefs.current[n.id], "bottom");
        if (p) chips[n.id] = p;
      });
      [...HELIX_NODES, ...STORYBOOK_NODES].forEach((n) => {
        // Helix nodes connect on their right edge, Storybook nodes on their left edge.
        const p = rel(nodeRefs.current[n.id], isHelix(n.id) ? "right" : "left");
        if (p) nodes[n.id] = p;
      });
      const pb = panelsRef.current?.getBoundingClientRect();
      const gb = gapRef.current?.getBoundingClientRect();
      if (!pb || !gb) return;
      const gx = gb.left - box.left + gb.width / 2;
      const ry = pb.top - box.top - 11;
      setGeo((g) => {
        const next = { w: box.width, h: box.height, gx, ry, chips, nodes };
        return g && JSON.stringify(g) === JSON.stringify(next) ? g : next;
      });
    });
  }, [wide]);

  const strings = useMemo(() => {
    if (!geo) return [];
    return need.strings.flatMap(([from, to], i) => {
      const a = from === "need" ? geo.chips[need.id] : geo.nodes[from];
      const b = geo.nodes[to];
      if (!a || !b) return [];
      return [{ i, a, b, d: stringPath(a, b, from === "need", geo.gx + (i - (need.strings.length - 1) / 2) * 10, geo.ry) }];
    });
  }, [geo, need]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = NEEDS.length;
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setNeedId(NEEDS[t].id);
    chipRefs.current[NEEDS[t].id]?.focus();
  };

  const on = (id: NodeId) => need.targets.includes(id);
  // On small screens show only the lit rows, so the result sits beside the chips. A toggle restores the full maps.
  const collapsed = mounted && !wide && !showAll;
  const node = (id: NodeId, label: string, sub?: boolean) => {
    const hit = on(id);
    if (collapsed && !hit) return null;
    return (
      <li
        key={`${id}-${hit ? need.id : "off"}`}
        ref={(el) => {
          nodeRefs.current[id] = el;
        }}
        className={`${r.node} ${sub ? r.sub : ""}`}
        data-on={hit ? "" : undefined}
        data-dim={hit ? undefined : ""}
      >
        {label}
        {hit && <span className={r.sr}> (where this need lives)</span>}
      </li>
    );
  };

  return (
    <div className={r.board} ref={boardRef}>
      <div className={r.kRow}>
        <p className={`${r.kicker} landing-label`} id="route-needs-l">A designer needs</p>
        <span className="landing-label">Journey sketch</span>
      </div>
      <div role="radiogroup" aria-labelledby="route-needs-l" className={r.needs}>
        {NEEDS.map((n, i) => {
          const sel = n.id === needId;
          return (
            <button
              key={n.id}
              ref={(el) => {
                chipRefs.current[n.id] = el;
              }}
              type="button"
              role="radio"
              aria-checked={sel}
              tabIndex={sel ? 0 : -1}
              className={`${s.chip} ${s.chipBtn} ${sel ? s.chipInk : ""} ${r.need}`}
              style={cv({ "--tilt": `${i % 2 ? 1.2 : -1.2}deg` })}
              onClick={() => setNeedId(n.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      <div className={r.panels} ref={panelsRef}>
        <section className={`${s.card} ${r.panel}`} aria-labelledby="route-helix-l">
          <h3 id="route-helix-l" className={`${r.panelH} landing-label`}>Helix</h3>
          <ul className={r.list}>{HELIX_NODES.map((n) => node(n.id, n.label))}</ul>
          {collapsed && !HELIX_NODES.some((n) => on(n.id)) && <p className={r.words}>Nothing lit here for this need.</p>}
        </section>
        <span className={r.gap} ref={gapRef} aria-hidden="true" />
        <section className={`${s.card} ${r.panel}`} aria-labelledby="route-sb-l">
          <h3 id="route-sb-l" className={`${r.panelH} landing-label`}>bpCore Storybook</h3>
          <ul className={r.list}>{STORYBOOK_NODES.map((n) => node(n.id, n.label, n.sub))}</ul>
          {collapsed && !STORYBOOK_NODES.some((n) => on(n.id)) && <p className={r.words}>Nothing lit here for this need.</p>}
        </section>
      </div>

      {mounted && !wide && (
        <button
          type="button"
          className={`${s.chip} ${s.chipBtn}`}
          aria-expanded={showAll}
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? "Show only lit rows" : "Show full site maps"}
        </button>
      )}

      <div className={`${s.card} ${r.readout}`} aria-live="polite">
        <p className={`${r.kicker} landing-label`}>What the screen says</p>
        <div key={need.id} className={s.swapBlock}>
          <p className={r.line}>{need.line}</p>
          <p className={r.words}>
            <span className={`${s.chip} ${r.src}`}>{need.source}</span> {need.words}
          </p>
        </div>
      </div>

      {geo && wide && (
        <div className={`${r.overlay} ${r.under}`} aria-hidden="true">
          <svg width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} className={r.svg}>
            {strings.map((p) => (
              <g key={`${need.id}-${p.i}`}>
                <motion.path
                  d={p.d}
                  fill="none"
                  stroke="#252222"
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.35}
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, ease: EASE_UI, delay: p.i * 0.45 + 0.08 }}
                />
                <motion.path
                  d={p.d}
                  fill="none"
                  stroke="#E4572E"
                  strokeWidth={3}
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, ease: EASE_UI, delay: p.i * 0.45 }}
                />
              </g>
            ))}
          </svg>
        </div>
      )}
      {geo && wide && (
        <div className={r.overlay} aria-hidden="true">
          {strings.flatMap((p) =>
            [p.a, p.b].map((pt, k) => (
              <span
                key={`${need.id}-${p.i}-${k}`}
                className={r.pinAt}
                style={cv({ left: `${pt.x}px`, top: `${pt.y}px`, "--pd": `${p.i * 0.45 + (k ? 0.5 : 0)}s` })}
              >
                <Pin style={{ left: -9, top: -9 }} />
              </span>
            ))
          )}
        </div>
      )}
    </div>
  );
}
