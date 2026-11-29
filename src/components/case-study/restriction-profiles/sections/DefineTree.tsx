"use client";

import { Fragment } from "react";
import d from "./Define.module.css";
import { InkPath } from "../Desk";
import { LEVELS, RULE_GROUPS, type Level, type RuleGroupId } from "../data";

/* Seeded wobble so server and client always agree. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;
function wob(seed: number, amp: number) {
  const r = mulberry32(seed);
  return () => (r() * 2 - 1) * amp;
}
/** Hand-drawn vertical stroke from (x, y1) to (x, y2). */
function stroke(x: number, y1: number, y2: number, seed: number) {
  const j = wob(seed, 3);
  const m = (y1 + y2) / 2;
  return `M${f(x + j())} ${y1} C${f(x + j() * 2)} ${f(y1 + (m - y1) * 0.6)} ${f(x + j() * 2)} ${f(m + (y2 - m) * 0.4)} ${f(x + j())} ${y2}`;
}
function arrow(x: number, y: number) {
  return `M${x - 8} ${y - 9} L${x} ${y} L${x + 8} ${y - 9}`;
}
function rectPath(x: number, y: number, w: number, h: number, seed: number, amp: number) {
  const j = wob(seed, amp);
  const p = [
    [x, y],
    [x + w * 0.5, y],
    [x + w, y],
    [x + w, y + h * 0.5],
    [x + w, y + h],
    [x + w * 0.5, y + h],
    [x, y + h],
    [x, y + h * 0.5],
  ];
  return p.map(([px, py], i) => `${i ? "L" : "M"}${f(px + j())} ${f(py + j())}`).join(" ") + " Z";
}

const TOPS: Record<Level, number> = { Group: 10, Account: 130, Card: 250 };
const NODE_H = 70;
const SEG1 = stroke(120, 82, 128, 11);
const SEG2 = stroke(120, 202, 248, 23);
const ARROW = arrow(120, 249);

function winningPath(source: Level): string {
  if (source === "Group") return `${SEG1} ${SEG2} ${ARROW}`;
  if (source === "Account") return `${SEG2} ${ARROW}`;
  return rectPath(14, 244, 212, 82, 41, 1.5);
}

export default function DefineTree({
  sets,
  selected,
  source,
  playKey,
}: {
  sets: Record<Level, RuleGroupId[]>;
  selected: RuleGroupId;
  source: Level | null;
  playKey: string;
}) {
  const nameOf = (id: RuleGroupId) => RULE_GROUPS.find((g) => g.id === id)!.name;
  return (
    <div className={d.treeBox}>
      <svg className={d.treeSvg} viewBox="0 0 240 330" aria-hidden="true" focusable="false">
        <InkPath d={SEG1} width={2.2} opacity={0.35} />
        <InkPath d={SEG2} width={2.2} opacity={0.35} />
        <InkPath d={ARROW} width={2.2} opacity={0.35} />
        {source && <InkPath key={playKey} d={winningPath(source)} verm width={4} dur={0.5} />}
      </svg>
      {LEVELS.map((lv) => {
        const own = sets[lv];
        return (
          <div
            key={lv}
            className={`${d.node} ${source === lv ? d.nodeSrc : ""}`}
            style={{ top: `${(TOPS[lv] / 330) * 100}%`, height: `${(NODE_H / 330) * 100}%` }}
          >
            <span className={d.nodeName}>{lv}</span>
            <span className={d.nodeSets}>
              {own.length === 0 ? (
                "No rules set"
              ) : (
                <>
                  Sets{" "}
                  {own.map((id, i) => (
                    <Fragment key={id}>
                      {i > 0 && ", "}
                      {id === selected ? <b>{nameOf(id)}</b> : nameOf(id)}
                    </Fragment>
                  ))}
                </>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
