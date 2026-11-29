"use client";

import { useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "framer-motion";
import s from "../fm.module.css";
import d from "./define.module.css";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { useLightbox } from "../Lightbox";
import { useReducedMotionSafe } from "../motion";
import { DOMAINS, SORTER_CAPTION } from "../data";
import HypoMap from "./diagrams/HypoMap";
import RequirementsDial from "./diagrams/RequirementsDial";

/* Pile order: one chip from each domain in turn, so sorting visibly moves things. Tilts are fixed, never random. */
const TILTS = [-3, 2, -1.5, 3, -2, 1.5, -3.5, 2.5, -1, 3.5, -2.5, 1, -3, 2, -1.5, 3];
interface Tok {
  id: string;
  text: string;
  domain: number;
}
function pileOrder(): Tok[] {
  const out: Tok[] = [];
  const max = Math.max(...DOMAINS.map((x) => x.items.length));
  for (let r = 0; r < max; r++) DOMAINS.forEach((dm, di) => dm.items[r] && out.push({ id: `${di}-${r}`, text: dm.items[r], domain: di }));
  return out;
}
const PILE = pileOrder();

function Hypothesis() {
  const [open, setOpen] = useState<number | null>(null);
  const { open: openBox } = useLightbox();
  return (
    <div className={d.hypo}>
      <HypoMap open={open} setOpen={setOpen} onOpenOriginal={() => openBox("hypothesis")} />
    </div>
  );
}

function Sorter() {
  const [sorted, setSorted] = useState(false);
  const reduced = useReducedMotionSafe();
  const toggle = (v: boolean) => setSorted(v);
  const tokFor = (t: Tok, i: number, tidy: boolean) => (
    <motion.li
      key={t.id}
      layoutId={`tok-${t.id}`}
      className={d.tokWrap}
      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32, delay: i * 0.04 }}
    >
      <span className={d.tok} style={{ "--tilt": `${tidy ? 0 : TILTS[i % TILTS.length]}deg` } as CSSProperties}>
        {t.text}
      </span>
    </motion.li>
  );
  return (
    <div className={d.sorter}>
      <div className={d.ctrls}>
        <button type="button" className={d.btn} aria-pressed={sorted} onClick={() => toggle(true)}>
          Sort by domain
        </button>
        <button type="button" className={d.btn} disabled={!sorted} title={sorted ? undefined : "Sort first, then reset"} onClick={() => toggle(false)}>
          Reset
        </button>
        <span className={d.count} aria-hidden="true" data-sorted={sorted}>{sorted ? `Sorted: ${PILE.length} requirements in 5 domains` : `${PILE.length} requirements, unsorted`}</span>
      </div>
      <div role="status" className={d.vh}>{sorted ? "Sorted into five domains" : ""}</div>
      <LayoutGroup id="define-sorter">
        {sorted ? (
          <div className={d.domains}>
            {DOMAINS.map((dm, di) => (
              <section key={dm.name} className={d.dom} aria-labelledby={`dom-${di}`}>
                <h3 id={`dom-${di}`} className={d.domH}>
                  <span>{dm.name}</span>
                  <span className={d.domN} aria-hidden="true">{dm.items.length}</span>
                </h3>
                <ul className={d.domList}>{PILE.map((t, i) => (t.domain === di ? tokFor(t, i, true) : null))}</ul>
              </section>
            ))}
            <section className={`${d.dom} ${d.later}`} aria-labelledby="dom-later">
              <h3 id="dom-later" className={d.domH}>
                <span>Later: everything else</span>
              </h3>
              <p className={d.laterNote}>Empty in this release.</p>
            </section>
          </div>
        ) : (
          <ul className={d.pile} aria-label="Sixteen requirements, not yet sorted">
            {PILE.map((t, i) => tokFor(t, i, false))}
          </ul>
        )}
      </LayoutGroup>
      <p className={s.cap} style={{ margin: 0 }}>{SORTER_CAPTION}</p>
    </div>
  );
}

function Requirements() {
  return (
    <details className={d.more} open>
      <summary className={d.sum}>
        <span>Platform requirements</span>
        <span className={d.arrow} aria-hidden="true" />
      </summary>
      <div className={d.moreBody}>
        <RequirementsDial />
      </div>
    </details>
  );
}

export default function Define() {
  return (
    <SectionShell
      id="define"
      headline="Thirteen assumptions and five domains *kept the first release focused.*"
      prose={["Each assumption became something to test. The five must-have domains are the ones a fleet manager said or does every day."]}
      wide={
        <div className={d.block}>
          <Reveal className={d.block}>
            <Hypothesis />
          </Reveal>
          <Reveal className={d.block}>
            <Sorter />
          </Reveal>
          <Reveal className={d.block}>
            <Requirements />
          </Reveal>
        </div>
      }
    />
  );
}
