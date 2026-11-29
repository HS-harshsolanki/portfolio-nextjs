"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./zoomframe.module.css";

/** Animates from the previous value to `target` (rAF, ease-out-cubic). Returns the live value and a flash flag. */
export function useTick(target: number, { duration = 600, reduced = false }: { duration?: number; reduced?: boolean } = {}) {
  const [val, setVal] = useState(target);
  const [flash, setFlash] = useState(false);
  const cur = useRef(target);
  useEffect(() => {
    if (reduced) {
      cur.current = target;
      setVal(target);
      return;
    }
    if (cur.current === target) return;
    const start = cur.current;
    const t0 = performance.now();
    let raf = 0;
    setFlash(true);
    const ft = window.setTimeout(() => setFlash(false), 600);
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      cur.current = p >= 1 ? target : start + (target - start) * e;
      setVal(cur.current);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(ft);
    };
  }, [target, duration, reduced]);
  return { value: val, flash };
}

const fmt = (n: number, dp: number) => n.toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });

/** Counting number. Animated text is aria-hidden; a visually hidden span holds the final text. */
export default function Tick({ value, dp = 0, prefix = "", suffix = "", reduced = false, className }: { value: number; dp?: number; prefix?: string; suffix?: string; reduced?: boolean; className?: string }) {
  const { value: v, flash } = useTick(value, { reduced });
  return (
    <span className={`${styles.tick} ${className ?? ""}`} data-flash={flash ? "true" : undefined}>
      <span aria-hidden="true">{`${prefix}${fmt(v, dp)}${suffix}`}</span>
      <span className={styles.vh}>{`${prefix}${fmt(value, dp)}${suffix}`}</span>
    </span>
  );
}
