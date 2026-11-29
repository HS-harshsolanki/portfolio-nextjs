"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import s from "../of.module.css";
import t from "./transactions.module.css";
import { INSIGHT_BANDS, INSIGHT_LENS, INSIGHT_SAMPLE_NOTE, SHOTS } from "../data";
import { Footnote, SampleData } from "../Desk";
import { useLightbox } from "../Lightbox";
import { useReducedMotionSafe } from "../motion";

const PROBE_TOP = 0.25;

/** Probe line (px from scroll top) for a given scrollTop: slides from 25% of the frame down to its bottom edge, so the last band is reachable. */
function probeFor(top: number, ch: number, max: number) {
  const k = max > 0 ? top / max : 1;
  return top + ch * (PROBE_TOP + (1 - PROBE_TOP) * k);
}

/** Block A: a desk monitor holding the full-page capture in a scroll area, with a list of insight bands that follows it. */
export default function InsightScrolly() {
  const sh = SHOTS.txTall;
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const uid = useId();
  const scrRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [idx, setIdx] = useState(0);
  const [said, setSaid] = useState("");
  const first = useRef(true);

  const measure = useCallback(() => {
    const el = scrRef.current;
    if (!el) return;
    const H = el.scrollHeight;
    const ch = el.clientHeight;
    const max = Math.max(0, H - ch);
    const pct = (probeFor(el.scrollTop, ch, max) / H) * 100;
    let n = 0;
    INSIGHT_BANDS.forEach((b, i) => {
      if (pct >= b.yFrom) n = i;
    });
    setIdx(n);
  }, []);

  useEffect(() => {
    const el = scrRef.current;
    if (!el) return;
    const on = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    const img = el.querySelector("img");
    img?.addEventListener("load", on);
    on();
    return () => {
      cancelAnimationFrame(raf.current);
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      img?.removeEventListener("load", on);
    };
  }, [measure]);

  // Debounced, so scrolling does not make the screen reader chatter.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const b = INSIGHT_BANDS[idx];
    const id = window.setTimeout(() => setSaid(`${b.label}. ${b.reading}`), 500);
    return () => window.clearTimeout(id);
  }, [idx]);

  const go = (i: number) => {
    const el = scrRef.current;
    if (!el) return;
    const H = el.scrollHeight;
    const ch = el.clientHeight;
    const max = Math.max(0, H - ch);
    const target = (INSIGHT_BANDS[i].yFrom / 100) * H + 2;
    const top = Math.min(max, Math.max(0, (target - PROBE_TOP * ch) / (1 + ((1 - PROBE_TOP) * ch) / (max || 1))));
    setIdx(i);
    el.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  const band = INSIGHT_BANDS[idx];

  return (
    <div className={t.scrolly}>
      <LayoutGroup id={uid}>
        <ul className={t.list} aria-label="Parts of the all-transactions page">
          {INSIGHT_BANDS.map((b, i) => {
            const on = i === idx;
            return (
              <li key={b.id}>
                <button type="button" className={t.item} aria-current={on ? "true" : undefined} onClick={() => go(i)}>
                  {on && <motion.span layoutId="band-mark" className={t.mark} aria-hidden="true" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }} />}
                  <span className={`${t.itemNum} landing-label`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={t.itemTx}>{b.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </LayoutGroup>

      <figure className={t.frame}>
        <div className={s.mon}>
          <div className={s.monBar}>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <i aria-hidden="true" className={s.monDotV} />
            <span className={s.monBarTx}>{INSIGHT_LENS}</span>
          </div>
          <div ref={scrRef} className={t.scr} tabIndex={0} role="region" aria-label="Transactions prototype, scrollable">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading="lazy" decoding="async" draggable={false} />
          </div>
          <div className={s.monStand} aria-hidden="true" />
        </div>
        <figcaption className={s.cap}>
          Scroll the screen or pick a part of the page.{" "}
          <button type="button" className={`${s.textLink} ${s.textLinkSm}`} onClick={() => open("txTall")}>
            Open full size
          </button>
        </figcaption>
      </figure>

      <div className={t.detail}>
        <div key={band.id} className={`${s.swapBlock} ${t.detailIn}`}>
          <p className={`${t.detailK} landing-label`}>{band.label}</p>
          <p className={t.detailTx}>{band.reading}</p>
        </div>
        <div className={t.detailTags}>
          <SampleData />
        </div>
        <Footnote>{INSIGHT_SAMPLE_NOTE}</Footnote>
      </div>
      <p className={t.sr} role="status" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
