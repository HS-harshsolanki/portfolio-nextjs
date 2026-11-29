"use client";

import { useRef, type CSSProperties } from "react";
import s from "../of.module.css";
import z from "./zoomframe.module.css";
import type { ShotKey } from "../data";
import type { Box, Crop, Rect } from "./levelFigures";

export interface ZoomShot { key: ShotKey; src: string; alt: string; clipBottomPx?: number }

const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** Cropped monitor frame: shows the part of the screenshot that changes between levels, crossfading between stacked shots. */
export default function ZoomFrame({
  shots, activeKey, rects, bar, highlights, onOpen, openLabel,
}: {
  shots: ZoomShot[];
  activeKey: ShotKey;
  rects: Crop;
  bar?: React.ReactNode;
  highlights: Box[];
  onOpen: () => void;
  openLabel: string;
}) {
  // Highlights flash briefly only after the visitor switches level, so they point at what changed without a toggle.
  // Once they have switched, every level flashes, including a return to the starting one.
  const firstKey = useRef(activeKey);
  const switched = useRef(false);
  if (activeKey !== firstKey.current) switched.current = true;
  const show = switched.current;
  const clip = shots.find((sh) => sh.key === activeKey)?.clipBottomPx;
  const fit = (r: Rect): Rect => (clip ? { ...r, h: Math.max(40, Math.min(r.h, clip - r.y)) } : r);
  const screens: { rect: Rect; kind: "d" | "m"; first: boolean }[] = [
    { rect: fit(rects.desktop), kind: "d", first: true },
    ...rects.mobile.map((r, i) => ({ rect: fit(r), kind: "m" as const, first: i === 0 })),
  ];
  return (
    <div className={z.wrap}>
      <div className={z.tools}>
        <button type="button" className={z.btn} aria-label={openLabel} onClick={onOpen}>
          Open full screen
        </button>
      </div>
      <div className={s.mon}>
        <div className={`${s.monBar} ${z.barRow}`} aria-hidden="true">
          <i /><i /><i className={s.monDotV} />
          {bar ? <span className={s.monBarTx}>{bar}</span> : null}
        </div>
        {screens.map(({ rect, kind, first }, si) => (
          <div
            key={si}
            className={`${z.scroller} ${kind === "d" ? z.onlyD : z.onlyM}`}
            tabIndex={0}
            role="group"
            aria-label="Screenshot crop, scroll sideways on small screens"
          >
            <div className={z.screen} style={vars({ "--rx": rect.x, "--ry": rect.y, "--rw": rect.w, "--rh": rect.h })}>
              {shots.map((sh) => {
                const active = sh.key === activeKey;
                return (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={sh.key}
                    className={z.img}
                    data-active={active ? "true" : "false"}
                    src={sh.src}
                    alt={active && first ? sh.alt : ""}
                    aria-hidden={active && first ? undefined : true}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={sh.clipBottomPx ? { clipPath: `inset(0 0 ${((900 - sh.clipBottomPx) / 900) * 100}% 0)` } : undefined}
                  />
                );
              })}
              {show ? (
                <div className={z.hls} key={activeKey} aria-hidden="true">
                  {highlights.map((b, i) => (
                    <span key={i} className={z.hl} style={vars({ "--bx": b.x, "--by": b.y, "--bw": b.w, "--bh": b.h })} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ))}
        <div className={s.monStand} aria-hidden="true" />
      </div>
    </div>
  );
}
