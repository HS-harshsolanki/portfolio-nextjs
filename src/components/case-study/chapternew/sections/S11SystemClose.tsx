"use client";

import { useRef } from "react";
import { InkPath } from "../Desk";
import g from "../chapternew.module.css";
import { SITE_URL } from "../data";
import { useInViewOnce } from "../motionKit";
import s from "./S11System.module.css";

/** Status line, the one call to action, and a closing underline that draws once. */
export default function S11SystemClose() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.6);
  return (
    <div className={s.close} ref={ref}>
      <p className={s.status}>
        Live at chapternew.com. Pre-traction by design: this is about the build, not the numbers.
      </p>
      <a className={`${g.pill} ${g.pillVerm}`} href={SITE_URL} target="_blank" rel="noopener noreferrer">
        Visit chapternew.com <span aria-hidden="true" className={s.arrow}>↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <svg className={s.underline} viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <InkPath d="M3 7 C 70 3, 140 10, 205 6 S 340 4, 397 7" dur={0.5} width={2.2} play={seen} verm />
      </svg>
    </div>
  );
}
