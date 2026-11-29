"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import b from "./S03Browse.module.css";
import { EASE_UI, useReducedMotionSafe } from "../motion";
import { Seg } from "../Desk";
import { RollNumber } from "../motionKit";
import { inr, type Pill } from "./S03BrowseLogic";
import { HOMES, type SampleHome } from "./S03BrowseData";

type View = "list" | "map";

const title = (h: SampleHome) => `${h.bhk} BHK ${h.type}`;

function Card({ h, on, onSelect }: { h: SampleHome; on?: boolean; onSelect?: (id: string) => void }) {
  return (
    <article className={`${b.card} ${on ? b.cardOn : ""}`} onMouseEnter={() => onSelect?.(h.id)} onClick={() => onSelect?.(h.id)}>
      <div className={b.thumb} style={{ background: `linear-gradient(180deg, ${h.tone} 0%, #fff 160%)` }} aria-hidden="true">
        <svg className={b.art} viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" fill="none">
          <rect x="18" y="30" width="38" height="60" fill="#fff" fillOpacity="0.7" />
          <rect x="62" y="12" width="44" height="78" fill="#fff" fillOpacity="0.9" />
          <rect x="112" y="40" width="32" height="50" fill="#fff" fillOpacity="0.6" />
          <path d="M70 24h8M86 24h8M70 38h8M86 38h8M70 52h8M86 52h8M70 66h8M86 66h8M26 44h6M42 44h6M26 58h6M42 58h6M120 54h6M132 54h6" stroke="#252222" strokeOpacity="0.28" strokeWidth="3" strokeLinecap="round" />
          <path d="M0 89.5h160" stroke="#252222" strokeOpacity="0.2" />
        </svg>
        <span className={b.score}>Quality {h.score}</span>
        <span className={b.verified}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
          Verified owner
        </span>
      </div>
      <div className={b.cardBody}>
        <p className={b.price}>{inr(h.price)}</p>
        <h4 className={b.cardT}>{title(h)}</h4>
        <p className={b.cardM}>{h.locality}, {h.city}</p>
        <p className={b.cardM}>{h.sqft.toLocaleString("en-IN")} sq ft</p>
      </div>
    </article>
  );
}

function MapView({ homes, sel, onSelect }: { homes: SampleHome[]; sel: string; onSelect: (id: string) => void }) {
  const reduced = useReducedMotionSafe();
  const cur = homes.find((h) => h.id === sel) ?? homes[0];
  return (
    <div className={b.mapWrap}>
      <div className={b.map} role="group" aria-label="Schematic map of the matching sample homes">
        <AnimatePresence initial={false}>
          {homes.map((h, i) => (
            <span key={h.id} className={b.pinPos} style={{ left: `${h.x}%`, top: `${h.y}%` }}>
              <motion.button
                type="button"
                className={b.pin}
                aria-pressed={cur.id === h.id}
                onClick={() => onSelect(h.id)}
                onMouseEnter={() => onSelect(h.id)}
                onFocus={() => onSelect(h.id)}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.22, ease: EASE_UI, delay: reduced ? 0 : Math.min(i, 4) * 0.06 }}
              >
                {inr(h.price)}
                <span className={b.sr}>, {title(h)} in {h.locality}</span>
              </motion.button>
            </span>
          ))}
        </AnimatePresence>
        <span className={b.mapNote}>Near me</span>
      </div>
      <div className={b.preview}>
        <p className={b.previewH}>Selected pin</p>
        <Card h={cur} on />
      </div>
    </div>
  );
}


/** Results for the sentence above, as list or map. Sample homes, filtered in the browser. */
export default function S03BrowseToggle({ homes, pills, hasQuery }: { homes: SampleHome[]; pills: Pill[]; hasQuery: boolean }) {
  const reduced = useReducedMotionSafe();
  const [view, setView] = useState<View>("list");
  const [sel, setSel] = useState<string>("");
  const dur = reduced ? 0 : 0.25;
  const fade = { initial: reduced ? false : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: dur, ease: EASE_UI } } as const;
  const count = homes.length;

  return (
    <div id="demo-map" className={b.results}>
      <div className={b.resHead}>
        <h3 className={b.h3}>
          {count === 0 ? "No sample homes match" : (
            <>
              <RollNumber value={count} /> of {HOMES.length} sample homes
            </>
          )}
        </h3>
        <span className={b.sr} role="status" aria-live="polite">
          {count === 0 ? "No sample homes match" : `${count} of ${HOMES.length} sample homes`}
        </span>
        <Seg<View>
          mode="pressed"
          label="Results view"
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: "List" },
            { value: "map", label: "Map" },
          ]}
        />
      </div>
      {pills.length > 0 ? (
        <div className={b.echo} aria-hidden="true">
          {pills.map((pl) => (
            <span key={pl.key} className={b.echoChip}>
              <small>{pl.label}</small> {pl.value}
            </span>
          ))}
        </div>
      ) : null}
      <div className={b.stageBox}>
        <AnimatePresence mode="wait" initial={false}>
          {count === 0 ? (
            <motion.p key="none" className={b.empty} {...fade}>
              {hasQuery ? "Nothing in this small sample fits. Try another city, size or budget." : "Type a sentence above to filter the sample homes."}
            </motion.p>
          ) : view === "list" ? (
            <motion.ul key="list" className={b.grid} {...fade}>
              <AnimatePresence mode="popLayout" initial={false}>
                {homes.map((h, i) => (
                  <motion.li
                    key={h.id}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.25,
                      ease: EASE_UI,
                      delay: reduced ? 0 : Math.min(i, 4) * 0.05,
                      layout: { duration: reduced ? 0 : 0.25, ease: EASE_UI },
                    }}
                  >
                    <Card h={h} on={sel === h.id} onSelect={setSel} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.div key="map" {...fade}>
              <MapView homes={homes} sel={sel} onSelect={setSel} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className={b.note}>Eleven invented homes across four cities. The real search runs the same way on live listings, with the map as the first view.</p>
    </div>
  );
}
