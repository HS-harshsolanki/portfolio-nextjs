import type { LevelId } from "../data";

/** Headline figure per dashboard level (ticks on switch). Mirrors the hero sentence in data.ts. */
export interface Figure { p: string; v: number; dp: number; s?: string; label: string }
export const LEVEL_FIGURES: Record<LevelId, Figure> = {
  issuer: { p: "€", v: 85.8, dp: 1, s: "k", label: "processed this month" },
  cle: { p: "£", v: 52.9, dp: 1, s: "k", label: "waiting to be invoiced" },
  iag: { p: "£", v: 8757, dp: 0, label: "next invoice so far" },
  account: { p: "£", v: 4592, dp: 0, label: "spent this month" },
};

/** Crop rect in screenshot px (1440x900). */
export interface Rect { x: number; y: number; w: number; h: number }
/** Desktop shows one crop; mobile stacks several tighter crops so text stays legible. */
export interface Crop { desktop: Rect; mobile: Rect[] }
/** A highlight box in screenshot px. `only` hides it at the other breakpoint. */
export interface Box extends Rect { label?: string; only?: "desktop" | "mobile" }

export const DASH_CROP: Crop = {
  desktop: { x: 335, y: 100, w: 1070, h: 460 },
  mobile: [
    { x: 362, y: 140, w: 440, h: 250 },
    { x: 796, y: 150, w: 290, h: 410 },
  ],
};
/** Account screenshot has a garbled breadcrumb below y 437: clip it. */
export const DASH_CLIP: Partial<Record<LevelId, number>> = { account: 437 };

const SENT: Box = { x: 370, y: 222, w: 400, h: 82 };
const COUNTS: Box = { x: 370, y: 322, w: 200, h: 52 };
export const DASH_BOXES: Record<LevelId, Box[]> = {
  issuer: [SENT, COUNTS, { x: 802, y: 198, w: 566, h: 354 }],
  cle: [SENT, COUNTS, { x: 802, y: 198, w: 566, h: 332 }],
  iag: [SENT, COUNTS, { x: 802, y: 198, w: 566, h: 332 }],
  account: [
    { x: 370, y: 222, w: 385, h: 56, },
    { x: 370, y: 297, w: 200, h: 50 },
    { x: 802, y: 198, w: 566, h: 162 },
  ],
};

export const TX_CROP: Crop = {
  desktop: { x: 350, y: 360, w: 1060, h: 365 },
  mobile: [
    { x: 430, y: 440, w: 970, h: 140 },
    { x: 355, y: 585, w: 620, h: 145 },
  ],
};
const TX_BOXES: Box[] = [
  { x: 380, y: 450, w: 1020, h: 100, },
  { x: 360, y: 589, w: 1040, h: 135 },
];
export const TX_BOXES_BY_LEVEL: Record<"issuer" | "cle" | "iag", Box[]> = { issuer: TX_BOXES, cle: TX_BOXES, iag: TX_BOXES };
