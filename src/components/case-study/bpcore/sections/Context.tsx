"use client";

import { useEffect, useRef, useState } from "react";
import s from "../bpcore.module.css";
import c from "./context.module.css";
import SectionShell from "../SectionShell";
import { Plate, Reveal, Tape } from "../Desk";
import { SHOTS } from "../data";
import { useMounted } from "../motion";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/** Once-only in-view flag (threshold .3). Falls back to true without IntersectionObserver. */
function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setOn(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

type Item = { t: string; note?: string };
const ROLE: Item[] = [
  { t: "Led and designed Helix" },
  { t: "Lead bpCore, across web and mobile" },
  { t: "About 10% less platform customisation" },
];

function Mark() {
  return (
    <svg className={c.mark} viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <path d="M3.5 12.5 L8.5 17.5 L18.5 4.5" />
    </svg>
  );
}

function Slip() {
  const mounted = useMounted();
  const [ref, on] = useInView<HTMLDivElement>(0.3);
  const pre = mounted && !on;
  return (
    <div className={c.slipRow}>
      <div className={c.slipWrap} ref={ref}>
        <figure className={cx(c.slip, pre && c.slipPre)} style={{ margin: 0 }}>
          <Tape className={c.slipTape} />
          <span aria-hidden="true" className={c.rule} />
          <blockquote className={c.quote}>
            <p>Follow this iterative, non-linear process to quickly test and refine ideas.</p>
            <footer className={c.cite}>
              <cite className={cx(s.chip, c.citeChip)}>
                <i aria-hidden="true" className={c.dot} />
                Helix, Design thinking
              </cite>
            </footer>
          </blockquote>
        </figure>
      </div>
      <Reveal>
        <Plate shot={SHOTS.framework} caption="Helix’s design thinking page: seven stages with return loops." />
      </Reveal>
    </div>
  );
}

function RoleList() {
  return (
    <Reveal className={c.claim}>
      <h3 className="sr-only">My role</h3>
      <div className={c.panel}>
        <ul className={c.items}>
          {ROLE.map((it) => (
            <li key={it.t}>
              <Mark />
              <span>
                {it.t}
                {it.note ? <span className={c.note}>{it.note}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Context() {
  return (
    <SectionShell
      id="context"
      headline="Two products, and *one role* across both."
      prose={["Helix is the design hub and teaches the method. bpCore is the design system and is what you build with. Helix points people to bpCore."]}
    >
      <div className={c.stack}>
        <Slip />
        <RoleList />
      </div>
    </SectionShell>
  );
}
