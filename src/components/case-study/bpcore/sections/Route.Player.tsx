"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import s from "../bpcore.module.css";
import r from "./route.module.css";
import { Plate } from "../Desk";
import { useReducedMotionSafe } from "../motion";
import { HOPS } from "./Route.data";

const N = HOPS.length;
const ADVANCE_MS = 2200;
const SWAP_MS = 150;

/** Flow player. Never autoplays; Play advances every 2200ms and any manual action stops it. */
export default function RoutePlayer() {
  const reduced = useReducedMotionSafe();
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false); // hover or focus-within
  const rootRef = useRef<HTMLDivElement>(null);
  const hov = useRef(false);
  const foc = useRef(false);

  // Preload every screenshot.
  useEffect(() => {
    HOPS.forEach((h) => {
      const img = new Image();
      img.src = h.shot.src;
    });
  }, []);

  // Crossfade: fade out, swap the image after 150ms, fade in.
  useEffect(() => {
    if (idx === shown) return;
    if (reduced) {
      setShown(idx);
      return;
    }
    setFading(true);
    const t = window.setTimeout(() => {
      setShown(idx);
      setFading(false);
    }, SWAP_MS);
    return () => window.clearTimeout(t);
  }, [idx, shown, reduced]);

  // Auto-advance only after Play, and not while hovered or focused.
  useEffect(() => {
    if (!playing || held || reduced) return;
    const t = window.setTimeout(() => {
      if (idx >= N - 1) setPlaying(false);
      else setIdx(idx + 1);
    }, ADVANCE_MS);
    return () => window.clearTimeout(t);
  }, [playing, held, reduced, idx]);

  const sync = () => setHeld(hov.current || foc.current);
  const manual = useCallback((to: number) => {
    setPlaying(false);
    setIdx((to + N) % N);
  }, []);
  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (idx >= N - 1) setIdx(0);
    setPlaying(true);
  };

  const hop = HOPS[shown];
  return (
    <div
      className={r.player}
      ref={rootRef}
      onMouseEnter={() => {
        hov.current = true;
        sync();
      }}
      onMouseLeave={() => {
        hov.current = false;
        sync();
      }}
      onFocus={() => {
        foc.current = true;
        sync();
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) {
          foc.current = false;
          sync();
        }
      }}
    >
      <div className={r.pHead}>
        <h3 className={`${r.kicker} landing-label`}>The path in, step by step</h3>
        <span className={r.count} aria-hidden="true">
          {String(idx + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
      </div>

      <div className={`${r.stage} ${fading ? r.stageOut : ""}`}>
        <Plate shot={hop.shot} caption={hop.caption} />
      </div>

      <div className={r.controls}>
        {!reduced && (
          <button type="button" className={`${s.pill} ${playing ? "" : s.pillVerm}`} onClick={togglePlay} aria-label={playing ? "Pause the walk-through" : idx >= N - 1 ? "Replay the walk-through" : "Play the walk-through"}>
            {playing ? "Pause" : idx >= N - 1 ? "Replay" : "Play"}
          </button>
        )}
        <button type="button" className={s.pill} onClick={() => manual(idx - 1)} aria-label="Previous step">
          Prev
        </button>
        <button type="button" className={s.pill} onClick={() => manual(idx + 1)} aria-label="Next step">
          Next
        </button>
        <div className={r.dots}>
          {HOPS.map((h, i) => (
            <button
              key={h.title}
              type="button"
              className={r.dotBtn}
              aria-label={`Step ${i + 1} of ${N}: ${h.title}`}
              aria-current={i === idx ? "step" : undefined}
              onClick={() => manual(i)}
            >
              <span className={r.dotCore}>{String(i + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>

      <p className={r.sr} role="status" aria-live="polite">
        Step {idx + 1} of {N}, {HOPS[idx].title}
      </p>
    </div>
  );
}
