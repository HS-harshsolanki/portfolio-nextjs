"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import s from "./of.module.css";
import { HERO, SHOTS, type ShotKey } from "./data";
import { Monitor } from "./Desk";
import { useLightbox } from "./Lightbox";
import { isFinePointer, useReducedMotionSafe } from "./motion";

const BARS: Record<string, string> = { dashIssuer: "Dashboard · Issuer", txInsights: "All transactions", cardsCols: "Cards · Columns" };
const ROT = [-4, 1.5, -1] as const;
const PARALLAX = [6, 10, 14] as const;

/**
 * Hero signature: three desktop screens overlapping like desk sheets. State is an array
 * [back, middle, front]. "Shuffle desks" sends the front sheet to the back; clicking a
 * non-front sheet brings it forward. Spring 400/30 on transform and rotate only.
 */
export default function ThreeDesks() {
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const wrap = useRef<HTMLDivElement>(null);
  // HERO.desks is [back, middle, front].
  const [order, setOrder] = useState<ShotKey[]>([...HERO.desks]);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 999px)");
    const on = () => setCompact(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced || !isFinePointer()) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 2));
        el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 2));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [reduced]);

  const front = order[2];
  const shuffle = () => setOrder((o) => [o[2], o[0], o[1]]);
  const bring = (k: ShotKey) => setOrder((o) => [...o.filter((x) => x !== k), k]);

  return (
    <div ref={wrap} className={s.desks}>
      <p className="sr-only">{HERO.desksSr}</p>
      {order.map((k, r) => {
        const isFront = r === 2;
        const pos = compact
          ? { x: r * 6, y: r * 8, rotate: 0 }
          : { x: r * 36, y: r * 26, rotate: ROT[r] };
        const par = { "--k": `${PARALLAX[r]}px` } as CSSProperties;
        return (
          <motion.div
            key={k}
            className={s.deskSheet}
            data-front={isFront ? "" : undefined}
            style={{ zIndex: r + 1, width: compact ? "calc(100% - 16px)" : "86%" }}
            initial={false}
            animate={pos}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }}
          >
            <div className={s.deskPar} style={par}>
              {isFront ? (
                <Monitor shot={k} bar={BARS[k]} noOpen eager />
              ) : (
                <button type="button" className={s.deskSheetBtn} aria-label={`Bring the ${SHOTS[k].name.toLowerCase()} desk to the front`} onClick={() => bring(k)}>
                  <Monitor shot={k} bar={BARS[k]} noOpen eager />
                </button>
              )}
            </div>
          </motion.div>
        );
      })}
      <div className={s.deskTools}>
        <button type="button" className={s.pill} onClick={shuffle}>
          Shuffle desks
        </button>
        <button type="button" className={s.pill} onClick={() => open(front)} aria-label={`Enlarge ${SHOTS[front].name.toLowerCase()}`}>
          Enlarge
        </button>
        <span className={s.deskCap}>{HERO.deskCaption}</span>
      </div>
    </div>
  );
}
