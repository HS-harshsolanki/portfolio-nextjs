"use client";

import Link from "next/link";
import s from "./of.module.css";
import { Reveal } from "./Desk";
import { scrollToY } from "./motion";
import type { PrevLink } from "./Chrome";

/** Footer strip before <Closing/>. OneFleet is first in the projects list, so `prev` is null and `next` is the second case study. Nothing wraps. */
export default function NextCase({ next, prev }: { next: { title: string; href: string }; prev: PrevLink | null }) {
  const toTop = () => {
    scrollToY(0);
    window.setTimeout(() => document.getElementById("overview-h")?.focus({ preventScroll: true }), 650);
  };
  return (
    <section className={`${s.section} ${s.next}`} aria-label="More case studies">
      <div className={s.wrap}>
        <Reveal>
          <p className={`landing-label ${s.nextEye}`}>Next case study</p>
          <Link href={next.href} className={s.nextLink}>
            <span className={s.nextT}>{next.title}</span>
            <span className={s.nextAr} aria-hidden="true">→</span>
          </Link>
        </Reveal>
        <div className={s.nextRow}>
          <Link href="/#work" className={s.textLink}>
            Back to all work
          </Link>
          <button type="button" className={s.textLink} onClick={toTop}>
            Back to top
          </button>
          {prev && (
            <Link href={prev.href} className={`${s.textLink} ${s.textLinkSm}`}>
              Previous case study: {prev.title}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
