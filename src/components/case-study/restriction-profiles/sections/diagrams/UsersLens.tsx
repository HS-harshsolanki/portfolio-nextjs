"use client";

import { useState } from "react";
import { InkPath, Chip, Seg } from "../../Desk";
import s from "../../rp.module.css";
import u from "../Users.module.css";
import { RULE_GROUPS, USERS } from "../../data";
import { braceD, clashD, underD } from "./UsersInk";

type RoleId = (typeof USERS.roles)[number]["id"];
const PANEL_ID = "users-lens-panel";
const TABS = USERS.roles.map((r) => ({ value: r.id as RoleId, label: r.name, controls: PANEL_ID }));
const ROW_H = 56;
const GAP = 10;
const STAGE_H = ROW_H * RULE_GROUPS.length + GAP * (RULE_GROUPS.length - 1);
/** Which sample rows carry the illustration. Index into RULE_GROUPS. */
const CLASH_ROW = 1;
const EXCEPTION_ROW = 2;

/** Text equivalent for each view, read out on change. */
const EQUIV: Record<RoleId, string> = {
  admin: "Administrator view: one profile with five rule groups, spend, product and service, location, day and time, and odometer, bracketed together as a single policy.",
  manager: "Account manager view: the same five rule groups, with a clash marked on product and service. The marker has no count.",
  support: "Support agent view: the same five rule groups on one card, each with a source tag. Location is tagged as an exception on this card, the others as from the profile. Source labels are designed, not built.",
};

export default function UsersLens() {
  const [role, setRole] = useState<RoleId>("admin");
  const r = USERS.roles.find((x) => x.id === role) ?? USERS.roles[0];
  return (
    <div className={u.lens}>
      <div className={u.lensHead}>
        <h3 className={`${u.kick} landing-label`}>One sample rule, three views</h3>
      </div>
      <Seg options={TABS} value={role} onChange={setRole} label="Role" className={u.segFull} />
      <div id={PANEL_ID} role="tabpanel" aria-label={`${r.name} view`} className={u.panel}>
        <article key={`n-${role}`} className={`${s.card} ${s.cardDk} ${u.need} ${s.swapBlock}`}>
          <h4 className={u.needName}>{r.name}</h4>
          <p className={u.needText}>{r.needs}</p>
          <p className={u.needTag}>{USERS.tag}</p>
        </article>
        <div key={`s-${role}`} className={`${u.stageWrap} ${s.swapBlock}`}>
          <div className={u.stage} style={{ minHeight: STAGE_H, paddingLeft: role === "admin" ? 30 : 0 }} aria-hidden="true">
            {role === "admin" && (
              <svg className={u.brace} width="22" height={STAGE_H} viewBox={`0 0 22 ${STAGE_H}`} preserveAspectRatio="none" focusable="false">
                <InkPath d={braceD(STAGE_H, 11)} dur={0.7} width={2.4} verm />
              </svg>
            )}
            {RULE_GROUPS.map((g, i) => {
              const clash = role === "manager" && i === CLASH_ROW;
              const exc = role === "support" && i === EXCEPTION_ROW;
              return (
                <div key={g.id} className={u.rule} data-clash={clash || undefined} data-exc={exc || undefined} style={{ minHeight: ROW_H }}>
                  <span className={u.ruleName}>{g.name}</span>
                  <span className={u.ruleDesc}>{g.desc}</span>
                  {clash && (
                    <span className={u.mark}>
                      <svg width="56" height="40" viewBox="0 0 56 40" focusable="false">
                        <InkPath d={clashD(5)} dur={0.6} width={3} verm delay={0.15} />
                      </svg>
                      <Chip tone="ghost" tilt={-2}>Clash</Chip>
                    </span>
                  )}
                  {role === "support" && (
                    <span className={u.src} data-exc={exc || undefined}>
                      {exc ? "Exception on this card" : "From profile"}
                      {exc && (
                        <svg className={u.srcLine} width="150" height="8" viewBox="0 0 150 8" focusable="false">
                          <InkPath d={underD(150, 7)} dur={0.5} width={2.2} verm delay={0.2} />
                        </svg>
                      )}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p className={u.stageCap}>
            {role === "admin" && "One profile holds up to five rule groups. Written once, the same on every card."}
            {role === "manager" && "A clash is marked on the rule before you apply the change."}
            {role === "support" && "Each rule says whether it came from a profile or an exception."}{" "}
            {role === "manager" && <Chip tone="ghost">Assign with preview: designed, not built</Chip>}
            {role === "support" && <Chip tone="ghost">Source labels: designed, not built</Chip>}
          </p>
        </div>
      </div>
      <p className={u.sr} aria-live="polite">{EQUIV[role]}</p>
    </div>
  );
}
