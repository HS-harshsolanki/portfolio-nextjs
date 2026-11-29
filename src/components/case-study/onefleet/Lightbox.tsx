"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import s from "./of.module.css";
import { SHOTS, SHOT_ORDER, type ShotKey } from "./data";

interface Ctx {
  /** Open the lightbox on a screenshot by Shot key. DOM order never matters. */
  open: (key: ShotKey) => void;
}
const LbCtx = createContext<Ctx | null>(null);

/** Hero phones, the sticky phone's "Open full size" and plates all call useLightbox().open(key). */
export function useLightbox(): Ctx {
  const c = useContext(LbCtx);
  if (!c) throw new Error("useLightbox outside LightboxProvider");
  return c;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [key, setKey] = useState<ShotKey | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dlg = useRef<HTMLDivElement>(null);

  const open = useCallback((k: ShotKey) => {
    opener.current = document.activeElement as HTMLElement | null;
    setKey(k);
  }, []);
  const close = useCallback(() => {
    setKey(null);
    requestAnimationFrame(() => opener.current?.focus());
  }, []);
  const step = useCallback((d: number) => {
    setKey((k) => {
      if (!k) return k;
      const i = SHOT_ORDER.indexOf(k);
      return SHOT_ORDER[(i + d + SHOT_ORDER.length) % SHOT_ORDER.length];
    });
  }, []);
  const ctx = useMemo(() => ({ open }), [open]);

  const isOpen = key !== null;
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dlg.current) {
        const f = Array.from(dlg.current.querySelectorAll<HTMLElement>("button:not([disabled])"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isOpen, close, step]);
  useEffect(() => {
    if (isOpen) dlg.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [isOpen]);

  const shot = key ? SHOTS[key] : null;
  const idx = key ? SHOT_ORDER.indexOf(key) : -1;
  return (
    <LbCtx.Provider value={ctx}>
      {children}
      {shot && key && (
        <div
          className={s.lb}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div ref={dlg} className={s.lbPanel} role="dialog" aria-modal="true" aria-label={shot.alt}>
            <div className={s.lbBar}>
              <span className="landing-label">
                {idx + 1} / {SHOT_ORDER.length} · Prototype, sample data
              </span>
              <button type="button" className={s.pill} data-autofocus onClick={close}>
                Close
              </button>
            </div>
            <div className={s.lbPlate}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={key} className={s.lbImg} src={shot.src} alt={shot.alt} />
            </div>
            {shot.caption ? <p className={s.cap}>{shot.caption}</p> : null}
            <div className={s.lbNav}>
              <button type="button" className={s.pill} onClick={() => step(-1)} aria-label="Previous image">
                ← Prev
              </button>
              <button type="button" className={s.pill} onClick={() => step(1)} aria-label="Next image">
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </LbCtx.Provider>
  );
}
