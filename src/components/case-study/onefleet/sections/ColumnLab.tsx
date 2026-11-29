"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, Reorder, useDragControls } from "framer-motion";
import s from "../of.module.css";
import c from "./cards.module.css";
import { SampleData, Seg } from "../Desk";
import { EASE_UI, useReducedMotionSafe } from "../motion";
import { CARD_STATUSES, COLUMNS_CARDS, COLUMNS_TX, COLUMN_LIMIT, LIMIT_BANNER, SAMPLE_CELL, type Col } from "../data";

type SetId = "cards" | "tx";
interface State { order: string[]; on: string[] }

const SETS: Record<SetId, { cols: readonly Col[]; name: string }> = {
  cards: { cols: COLUMNS_CARDS, name: "Cards" },
  tx: { cols: COLUMNS_TX, name: "All transactions" },
};
const initial = (id: SetId): State => ({ order: SETS[id].cols.map((x) => x.id), on: SETS[id].cols.filter((x) => x.on).map((x) => x.id) });
// Compact cells so all 7 columns fit at 1440px; tables narrower than 80px per column scroll sideways.
const CELL_TH: React.CSSProperties = { padding: "12px 8px", whiteSpace: "normal", letterSpacing: "0.06em", fontSize: 10, overflowWrap: "anywhere", verticalAlign: "bottom" };
const CELL_TD: React.CSSProperties = { padding: "12px 8px", minWidth: 0, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis" };
const MASK = "•••• 0000";
const REQUIRED_WHY = "Required: this column cannot be turned off.";

function Grip() {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true" fill="currentColor">
      {[3, 9, 15].map((y) => [4, 10].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.5" />))}
    </svg>
  );
}
function Arrow({ up }: { up?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={up ? "M2 9l5-5 5 5" : "M2 5l5 5 5-5"} />
    </svg>
  );
}
function Lock() {
  return (
    <svg width="10" height="11" viewBox="0 0 10 11" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <rect x="1.2" y="4.8" width="7.6" height="5" rx="1" />
      <path d="M2.8 4.8V3.2a2.2 2.2 0 014.4 0v1.6" />
    </svg>
  );
}

function ChooserRow({
  col, index, total, on, required, limitHit, grabbed, onToggle, onMove, onGrab, reduced, why, limitId,
}: {
  col: Col; index: number; total: number; on: boolean; required: boolean; limitHit: boolean; grabbed: boolean;
  onToggle: () => void; onMove: (dir: -1 | 1) => void; onGrab: (v: boolean) => void; reduced: boolean; why: string; limitId: string;
}) {
  const controls = useDragControls();
  const blocked = required || (!on && limitHit);
  const descId = required ? why : !on && limitHit ? limitId : undefined;
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === " ") { e.preventDefault(); onGrab(!grabbed); }
    else if (e.key === "Escape" && grabbed) { onGrab(false); }
    else if (grabbed && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); onMove(e.key === "ArrowUp" ? -1 : 1); }
  };
  return (
    <Reorder.Item
      value={col.id}
      as="li"
      dragListener={false}
      dragControls={controls}
      layout={reduced ? undefined : "position"}
      className={`${c.row} ${grabbed ? c.rowGrab : ""}`}
      transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE_UI }}
    >
      <label className={c.lbl} data-blocked={blocked} data-dim={!required && blocked}>
        <input
          type="checkbox"
          checked={on}
          aria-disabled={blocked || undefined}
          aria-describedby={descId}
          onChange={() => onToggle()}
        />
        <span>{col.label}</span>
        {required ? (
          <span className={c.lock}><Lock />Required</span>
        ) : null}
      </label>
      <span className={c.tools}>
        <button
          type="button"
          className={`${c.ib} ${c.grip}`}
          aria-pressed={grabbed}
          aria-label={`Reorder ${col.label}, position ${index + 1} of ${total}. Space to pick up, arrow keys to move, Space to drop.`}
          onPointerDown={(e) => controls.start(e)}
          onKeyDown={onKey}
          onKeyUp={(e) => { if (e.key === " ") e.preventDefault(); }}
          onBlur={() => grabbed && onGrab(false)}
        >
          <Grip />
        </button>
        <button type="button" className={c.ib} aria-label={`Move ${col.label} up`} disabled={index === 0} onClick={() => onMove(-1)}><Arrow up /></button>
        <button type="button" className={c.ib} aria-label={`Move ${col.label} down`} disabled={index === total - 1} onClick={() => onMove(1)}><Arrow /></button>
      </span>
    </Reorder.Item>
  );
}

function cellFor(setId: SetId, col: Col, rowIdx: number): React.ReactNode {
  if (setId === "cards" && col.id === "number") return <span className={c.mask}>{MASK}</span>;
  if (setId === "cards" && col.id === "status") {
    const st = CARD_STATUSES[rowIdx % CARD_STATUSES.length];
    return <span className={`${c.badge} ${st === "Active" ? c.bActive : st === "Inactive" ? c.bInactive : c.bBlocked}`}>{st}</span>;
  }
  return col.sample ?? SAMPLE_CELL;
}

export default function ColumnLab() {
  const reduced = useReducedMotionSafe();
  const [setId, setSetId] = useState<SetId>("cards");
  const [state, setState] = useState<Record<SetId, State>>({ cards: initial("cards"), tx: initial("tx") });
  const [live, setLive] = useState("");
  const [grab, setGrab] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const uid = useId();
  useEffect(() => setReady(true), []);
  // Desktop only: two columns side by side, so the shorter table card can stay in view beside the taller chooser.
  const [isWide, setIsWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1100px)");
    const sync = () => setIsWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { cols } = SETS[setId];
  const st = state[setId];
  const byId = (id: string) => cols.find((x) => x.id === id)!;
  const patch = (fn: (p: State) => State) => setState((p) => ({ ...p, [setId]: fn(p[setId]) }));
  const n = st.on.length;
  const limitHit = n >= COLUMN_LIMIT;
  const shown = st.order.filter((id) => st.on.includes(id));
  const limitId = `${uid}-lim`;
  const whyId = `${uid}-why`;

  const toggle = (id: string) => {
    const col = byId(id);
    const isOn = st.on.includes(id);
    if (col.required) return setLive(`${col.label} is required and stays on.`);
    if (!isOn && limitHit) return setLive(LIMIT_BANNER);
    patch((p) => ({ ...p, on: isOn ? p.on.filter((x) => x !== id) : [...p.on, id] }));
    setLive(`${col.label} column ${isOn ? "removed" : "added"}, ${isOn ? n - 1 : n + 1} of ${COLUMN_LIMIT}`);
  };
  const move = (id: string, dir: -1 | 1) => {
    const i = st.order.indexOf(id);
    const j = i + dir;
    if (j < 0 || j >= st.order.length) return;
    const next = st.order.slice();
    [next[i], next[j]] = [next[j], next[i]];
    patch((p) => ({ ...p, order: next }));
    setLive(`${byId(id).label} moved to position ${j + 1} of ${next.length}`);
  };
  const reset = () => { patch(() => initial(setId)); setLive(`Reset to default, ${initial(setId).on.length} of ${COLUMN_LIMIT}`); };
  const requiredOnly = () => {
    patch((p) => ({ ...p, on: p.order.filter((id) => byId(id).required) }));
    setLive(`Required columns only, ${cols.filter((x) => x.required).length} of ${COLUMN_LIMIT}`);
  };

  const colT = reduced ? { duration: 0 } : { duration: 0.3, ease: EASE_UI };
  const rows = [0, 1, 2];

  return (
    <div>
      <div className={c.labHead}>
        <Seg
          mode="pressed"
          label="Column set"
          value={setId}
          onChange={(v) => { setSetId(v); setGrab(null); setLive(`${SETS[v].name} columns`); }}
          options={[{ value: "cards", label: "Cards" }, { value: "tx", label: "All transactions" }]}
        />
        <span className={c.labTag}><SampleData>Sample data</SampleData></span>
      </div>
      <p className={c.tip}>Turn columns on and off, drag or use the arrows to reorder, and watch the table. The column names are the prototype&rsquo;s; the cell values are sample values.</p>

      <div className={c.lab} style={{ alignItems: "start" }}>
        <div className={`${s.card} ${c.tableCard}`} style={isWide ? { position: "sticky", top: 96, alignSelf: "start" } : undefined}>
          <div className={c.scroll} role="region" aria-label={`${SETS[setId].name} sample table, scrolls sideways`} tabIndex={0}>
            <table className={c.table} style={{ tableLayout: "fixed", minWidth: shown.length * 80 }}>
              <caption className={c.sr}>{`${SETS[setId].name} table showing ${shown.length} columns (limit ${COLUMN_LIMIT}), sample values`}</caption>
              <thead>
                <tr>
                  {shown.map((id) => (
                    <motion.th
                      key={`${setId}-${id}`}
                      scope="col"
                      layout={reduced ? false : "position"}
                      initial={ready && !reduced ? { opacity: 0, x: 12 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={colT}
                      style={CELL_TH}
                    >
                      {byId(id).label}
                    </motion.th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r}>
                    {shown.map((id) => (
                      <motion.td
                        key={`${setId}-${id}`}
                        layout={reduced ? false : "position"}
                        initial={ready && !reduced ? { opacity: 0, x: 12 } : false}
                        animate={{ opacity: 1, x: 0 }}
                        transition={colT}
                        style={CELL_TD}
                        title={typeof byId(id).sample === "string" && setId !== "cards" ? byId(id).sample : undefined}
                      >
                        {cellFor(setId, byId(id), r)}
                      </motion.td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={c.tableFoot}>
            {limitHit
              ? `${n} of ${COLUMN_LIMIT} columns on. Turn one off to add another.`
              : `${n} of ${COLUMN_LIMIT} columns on. Required columns stay on; the rest are the user's choice.`}
          </p>
        </div>

        <div className={`${s.card} ${c.chooser}`}>
          <div className={c.chHead}>
            <h3 className={c.chTitle}>Columns</h3>
            <span className={c.count} aria-hidden="true">{n} of {COLUMN_LIMIT}</span>
          </div>
          <div className={c.meter} role="meter" aria-label="Columns shown" aria-valuemin={0} aria-valuemax={COLUMN_LIMIT} aria-valuenow={n} aria-valuetext={`${n} of ${COLUMN_LIMIT} columns`}>
            {Array.from({ length: COLUMN_LIMIT }, (_, i) => (
              <span key={i} className={c.seg7}>
                <motion.i
                  initial={false}
                  animate={{ scaleX: i < n ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.25, ease: EASE_UI, delay: i < n ? i * 0.04 : 0 }}
                />
              </span>
            ))}
          </div>
          <div className={c.bannerSlot}>
            <AnimatePresence initial={false}>
              {limitHit ? (
                <motion.p
                  key="b"
                  id={limitId}
                  role="status"
                  className={c.banner}
                  initial={reduced ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.15 } }}
                  transition={colT}
                >
                  {LIMIT_BANNER}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
          <span id={whyId} className={c.sr}>{REQUIRED_WHY}</span>
          {/* key per set so each set has its own list identity */}
          <Reorder.Group
            key={setId}
            as="ul"
            axis="y"
            values={st.order}
            onReorder={(o: string[]) => patch((p) => ({ ...p, order: o }))}
            className={c.list}
            aria-label={`${SETS[setId].name} columns`}
          >
            {st.order.map((id, i) => {
              const col = byId(id);
              return (
                <ChooserRow
                  key={id}
                  col={col}
                  index={i}
                  total={st.order.length}
                  on={st.on.includes(id)}
                  required={!!col.required}
                  limitHit={limitHit}
                  grabbed={grab === id}
                  onToggle={() => toggle(id)}
                  onMove={(d) => move(id, d)}
                  onGrab={(v) => { setGrab(v ? id : null); setLive(v ? `${col.label} picked up, position ${i + 1} of ${st.order.length}` : `${col.label} dropped at position ${i + 1}`); }}
                  reduced={reduced}
                  why={whyId}
                  limitId={limitId}
                />
              );
            })}
          </Reorder.Group>
          <div className={c.actions}>
            <button type="button" className={c.btn} onClick={reset}>Reset to default</button>
            <button type="button" className={c.btn} onClick={requiredOnly}>Required only</button>
          </div>
        </div>
      </div>
      <p className={c.sr} role="status" aria-live="polite">{live}</p>
    </div>
  );
}
