"use client";

import { useSyncExternalStore } from "react";
import type { LevelId } from "./data";

/**
 * ONE shared level store. The ladder (01), the level board and level frames (03) and the
 * transactions "what changes by level" tabs (04) all read and write it. Module scope, so every
 * component on the page agrees. Server snapshot is always "issuer" (the prototype's default).
 */
let current: LevelId = "issuer";
const subs = new Set<() => void>();

export function getLevel(): LevelId {
  return current;
}
export function setLevel(l: LevelId): void {
  if (l === current) return;
  current = l;
  subs.forEach((f) => f());
}
function subscribe(f: () => void) {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
}
/** [level, setLevel]. Safe in SSR. */
export function useLevel(): [LevelId, (l: LevelId) => void] {
  const l = useSyncExternalStore(subscribe, getLevel, () => "issuer" as LevelId);
  return [l, setLevel];
}
