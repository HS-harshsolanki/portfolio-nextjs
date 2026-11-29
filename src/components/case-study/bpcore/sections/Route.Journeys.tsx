"use client";

import { useEffect, useRef, useState } from "react";
import s from "../bpcore.module.css";
import r from "./route.module.css";
import { cv, useMounted, useReducedMotionSafe } from "../motion";
import { JOURNEYS } from "./Route.data";

/** Two journeys compare. Steps light up 60ms apart on first view; reduced motion shows all lit. */
export default function RouteJourneys() {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const reduced = useReducedMotionSafe();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Dim only after hydration, and never under reduced motion, so SSR and no-JS are fully lit.
  const dim = mounted && !reduced && !seen;

  return (
    <div className={r.journeys} ref={ref}>
      <div className={r.jHead}>
        <h3 className={`${r.kicker} landing-label`}>Two ways in</h3>
        <span className="landing-label">Journey sketch</span>
      </div>
      <div className={r.jGrid}>
        {JOURNEYS.map((j) => (
          <div key={j.id} className={r.jCol} data-n={j.steps.length}>
            <h4 className={r.jTitle} id={`route-j-${j.id}`}>{j.heading}</h4>
            <ol className={r.steps} aria-labelledby={`route-j-${j.id}`}>
              {j.steps.map((st, i) => (
                <li key={i} className={`${s.card} ${r.step}`} data-dim={dim ? "" : undefined} style={cv({ "--i": i })}>
                  <span className={r.stepNum} aria-hidden="true">{i + 1}</span>
                  <span className={r.stepT}>{st.title}</span>
                  <span className={r.stepN}>{st.note}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
