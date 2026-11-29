"use client";

import { useEffect, useId, useRef } from "react";
import s from "./parts.module.css";
import { SHOTS, type ShotKey } from "./data";
import { useLightbox } from "./Lightbox";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

function useShot(key: ShotKey, caption?: string) {
  const { register, open } = useLightbox();
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const shot = SHOTS[key];
  useEffect(() => register({ id, el: ref, shot, caption }), [register, id, shot, caption]);
  return { ref, shot, onOpen: () => open(id) };
}

/** Real desktop screenshot in a white product frame with a chapternew.com bar. Opens the lightbox. */
export function BrowserFrame({ shot: key, caption, eager, className }: { shot: ShotKey; caption?: string; eager?: boolean; className?: string }) {
  const { ref, shot, onOpen } = useShot(key, caption);
  return (
    <figure className={cx(s.frame, className)}>
      <button ref={ref} type="button" className={s.frameBtn} aria-label={`Open at full size: ${shot.alt}`} onClick={onOpen}>
        <span className={s.frameBar} aria-hidden="true">
          <i /><i /><i />
          <span className={s.frameUrl}>chapternew.com</span>
        </span>
        <span className={s.frameBody} style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt="" width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
        </span>
      </button>
      {caption ? <figcaption className={s.cap}>{caption}</figcaption> : null}
    </figure>
  );
}

/** Real 390px screenshot in a phone bezel. */
export function PhoneBezel({ shot: key, caption, eager, className }: { shot: ShotKey; caption?: string; eager?: boolean; className?: string }) {
  const { ref, shot, onOpen } = useShot(key, caption);
  return (
    <figure className={cx(s.bezel, className)}>
      <button ref={ref} type="button" className={s.bezelBtn} aria-label={`Open at full size: ${shot.alt}`} onClick={onOpen}>
        <span className={s.bezelScreen} style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt="" width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
        </span>
      </button>
      {caption ? <figcaption className={s.cap}>{caption}</figcaption> : null}
    </figure>
  );
}
