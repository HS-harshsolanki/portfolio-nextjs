"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import s from "./chapternew.module.css";
import type { Shot } from "./data";

interface Item {
  id: string;
  el: RefObject<HTMLElement>;
  shot: Shot;
  caption?: string;
}
interface Ctx {
  register: (item: Item) => () => void;
  open: (id: string) => void;
}
const LbCtx = createContext<Ctx | null>(null);

/** Plates call this to join the lightbox set. Returns `open(id)`. */
export function useLightbox(): Ctx {
  const c = useContext(LbCtx);
  if (!c) throw new Error("useLightbox outside LightboxProvider");
  return c;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const items = useRef<Map<string, Item>>(new Map());
  const [openId, setOpenId] = useState<string | null>(null);
  const [, bump] = useState(0);
  const opener = useRef<HTMLElement | null>(null);

  const register = useCallback((item: Item) => {
    items.current.set(item.id, item);
    return () => {
      items.current.delete(item.id);
    };
  }, []);

  /** Registered items in DOM order. */
  const ordered = useCallback(() => {
    return Array.from(items.current.values())
      .filter((i) => i.el.current)
      .sort((a, b) => {
        const A = a.el.current!;
        const B = b.el.current!;
        return A.compareDocumentPosition(B) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
      });
  }, []);

  const open = useCallback((id: string) => {
    opener.current = (items.current.get(id)?.el.current as HTMLElement) ?? null;
    setOpenId(id);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
    requestAnimationFrame(() => opener.current?.focus());
  }, []);

  const ctx = useMemo(() => ({ register, open }), [register, open]);
  const list = openId ? ordered() : [];
  const idx = openId ? list.findIndex((i) => i.id === openId) : -1;
  const cur = idx >= 0 ? list[idx] : null;

  const step = useCallback(
    (d: number) => {
      const l = ordered();
      if (!l.length || !openId) return;
      const i = l.findIndex((x) => x.id === openId);
      setOpenId(l[(i + d + l.length) % l.length].id);
    },
    [openId, ordered]
  );

  const dlg = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
    };
  }, [openId, close, step]);

  useEffect(() => {
    if (openId) dlg.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [openId === null]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => bump((n) => n + 1), [openId]);

  return (
    <LbCtx.Provider value={ctx}>
      {children}
      {cur && (
        <div
          className={s.lb}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div ref={dlg} className={s.lbPanel} role="dialog" aria-modal="true" aria-label={cur.shot.alt}>
            <div className={s.lbBar}>
              <span className="landing-label">
                {idx + 1} / {list.length}
              </span>
              <button type="button" className={s.pill} data-autofocus onClick={close}>
                Close
              </button>
            </div>
            <div className={s.lbPlate}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={cur.id} className={s.lbImg} src={cur.shot.src} alt={cur.shot.alt} />
            </div>
            {cur.caption ? <p className={s.cap}>{cur.caption}</p> : null}
            {list.length > 1 && (
              <div className={s.lbNav}>
                <button type="button" className={s.pill} onClick={() => step(-1)} aria-label="Previous image">
                  ← Prev
                </button>
                <button type="button" className={s.pill} onClick={() => step(1)} aria-label="Next image">
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </LbCtx.Provider>
  );
}
