"use client";

import { useRef, useState } from "react";
import s from "./S06Consent.module.css";
import { Seg } from "../Desk";
import { useInViewOnce } from "../motionKit";
import S06ConsentMask from "./S06ConsentMask";
import { ACTIONS, STEPS, act, canAct, currentStep, sentence, type ActionId, type Machine, type Role } from "./S06ConsentMachine.logic";

const ROLES = [
  { value: "buyer" as const, label: "Buyer" },
  { value: "owner" as const, label: "Owner" },
];

/** First view lands on "Asked" with the Owner role, so Accept and Decline work straight away. */
const OPEN: Machine = { status: "ASKED", shared: false };

const WHY: Record<ActionId, string> = {
  ask: "Available before a request is open",
  withdraw: "Available while a request is waiting",
  accept: "Available while a request is waiting",
  decline: "Available while a request is waiting",
  share: "Available once the owner has accepted",
};

/** Hero demo: masked contact, a buyer/owner role switcher and the actions each side may take. */
export default function S06ConsentMachine() {
  const [m, setM] = useState<Machine>(OPEN);
  const [role, setRole] = useState<Role>("owner");
  const [tick, setTick] = useState(0);
  const [touched, setTouched] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(wrap, 0.5);
  const cur = currentStep(m);

  const run = (id: ActionId) => {
    if (!canAct(m, id)) return;
    setTouched(true);
    setM((x) => act(x, id));
    setTick((t) => t + 1);
  };
  const reset = () => {
    setTouched(true);
    setM(OPEN);
    setRole("owner");
    setTick((t) => t + 1);
  };

  return (
    <div className={s.consent} ref={wrap}>
      <S06ConsentMask shared={m.shared} tick={tick} />

      <ol className={s.steps} aria-label="Where the request stands">
        {STEPS.map((st) => (
          <li key={st.id} data-on={cur === st.id || undefined} aria-current={cur === st.id ? "step" : undefined}>
            {st.label}
          </li>
        ))}
      </ol>
      <p className={s.sentence} role="status" aria-live="polite">{sentence(m)}</p>

      <div className={s.controls}>
        <Seg options={ROLES} value={role} onChange={setRole} label="Acting as" mode="pressed" />
        <div className={s.acts}>
          {ACTIONS[role].map((a) => {
            const ok = canAct(m, a.id);
            return (
              <button
                key={a.id}
                type="button"
                className={s.act}
                aria-disabled={!ok || undefined}
                title={ok ? undefined : WHY[a.id]}
                data-coach={seen && !touched && a.id === "accept" && ok ? "" : undefined}
                onClick={() => run(a.id)}
              >
                {a.label}
              </button>
            );
          })}
          <button type="button" className={s.ghostBtn} onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}
