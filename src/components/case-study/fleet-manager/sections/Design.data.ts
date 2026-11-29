import { HOTSPOTS, FILTER_BANDS, type ScreenKey } from "../data";

/**
 * Hotspot positions measured against the delivered images (percent of image width and height).
 * Notes and labels stay verbatim from data.ts (HOTSPOTS); only the coordinates are adjusted here
 * so each numbered spot sits on empty space beside its content, not on top of it.
 * Home 375x1133, Filter 750x2362, Details 375x1474.
 */
const MEASURED: Record<"home" | "filter" | "details", { x: number; y: number }[]> = {
  home: [
    { x: 92, y: 12.8 },
    { x: 94, y: 22 },
    { x: 8, y: 34.2 },
  ],
  filter: [
    { x: 36, y: 15.5 },
    { x: 95, y: 59.3 },
    { x: 72, y: 63.6 },
    { x: 30, y: 75.9 },
  ],
  details: [
    { x: 64.5, y: 17.5 },
    { x: 52, y: 50.2 },
    { x: 40, y: 68.5 },
    { x: 56, y: 77.6 },
  ],
};

export const SPOTS = {
  home: HOTSPOTS.home.map((h, i) => ({ ...h, ...MEASURED.home[i] })),
  filter: HOTSPOTS.filter.map((h, i) => ({ ...h, ...MEASURED.filter[i] })),
  details: HOTSPOTS.details.map((h, i) => ({ ...h, ...MEASURED.details[i] })),
};

export function spotsFor(screen: ScreenKey) {
  return screen === "account" ? [] : SPOTS[screen];
}

/** Filter side list: band start and end as percent of the 750x2362 image height, measured. */
export const BANDS = FILTER_BANDS.map((b, i) => ({
  name: b.name,
  from: [11, 60, 73][i],
  to: [60, 73, 92][i],
}));
