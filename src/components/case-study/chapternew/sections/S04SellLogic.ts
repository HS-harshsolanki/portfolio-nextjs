/** Quality score rules for the posting section. Sample inputs only; nothing here talks to a server. */
/* ───────────── quality score ───────────── */

export type DetailKey = "bhkType" | "builtUpArea" | "furnishing" | "bathrooms" | "floor" | "facing" | "ageOfProperty" | "parking";

export interface QInput {
  isPlot: boolean;
  photos: number;
  words: number;
  details: Record<DetailKey, boolean>;
  /** null means no locality benchmark. */
  benchmarkSqft: number | null;
  priceSqft: number;
  hasArea: boolean;
  hasLocality: boolean;
  hasPincode: boolean;
  hasAddress: boolean;
  verified: boolean;
}

export const STD_FIELDS: { key: DetailKey; pts: number; label: string }[] = [
  { key: "bhkType", pts: 4, label: "BHK type" },
  { key: "builtUpArea", pts: 4, label: "built-up area" },
  { key: "furnishing", pts: 4, label: "furnishing status" },
  { key: "bathrooms", pts: 3, label: "number of bathrooms" },
  { key: "floor", pts: 3, label: "floor number" },
  { key: "facing", pts: 3, label: "facing direction" },
  { key: "ageOfProperty", pts: 2, label: "age of property" },
  { key: "parking", pts: 2, label: "parking type" },
];
const PLOT_SKIP: DetailKey[] = ["bhkType", "furnishing"];

export interface QDim {
  key: "photos" | "description" | "details" | "price" | "location" | "trust";
  label: string;
  score: number;
  max: number;
  note: string;
}
export interface QAction {
  dimension: QDim["key"];
  title: string;
  gain: number;
}
export interface QResult {
  score: number;
  dims: QDim[];
  actions: QAction[];
  missing: string[];
  priceDiffPct: number | null;
}

const photoScore = (n: number) => (n >= 11 ? 25 : n >= 8 ? 22 : n >= 5 ? 18 : n >= 3 ? 12 : n >= 1 ? 6 : 0);
const wordScore = (w: number) => (w >= 100 ? 20 : w >= 60 ? 16 : w >= 30 ? 12 : w >= 1 ? 5 : 0);

export function computeQuality(i: QInput): QResult {
  const photos = photoScore(i.photos);
  const description = wordScore(i.words);

  const fields = STD_FIELDS.filter((f) => !(i.isPlot && PLOT_SKIP.includes(f.key)));
  const missingKeys = fields.filter((f) => !i.details[f.key]).map((f) => f.key);
  const earned = fields.filter((f) => i.details[f.key]).reduce((a, f) => a + f.pts, 0);
  const rawMax = fields.reduce((a, f) => a + f.pts, 0); // 25, or 17 for plots
  const details = i.isPlot ? Math.min(Math.round((earned / rawMax) * 25), 25) : Math.min(earned, 25);

  let price = 12;
  let benchmarkAvailable = false;
  let diff: number | null = null;
  if (i.benchmarkSqft && i.benchmarkSqft > 0) {
    benchmarkAvailable = true;
    if (i.hasArea) {
      const d = Math.abs((i.priceSqft - i.benchmarkSqft) / i.benchmarkSqft);
      diff = Math.round(d * 1000) / 10;
      price = d <= 0.2 ? 15 : d <= 0.4 ? 10 : d <= 0.6 ? 5 : 2;
    }
  }
  const location = (i.hasLocality ? 5 : 0) + (i.hasPincode ? 2 : 0) + (i.hasAddress ? 3 : 0);
  const trust = i.verified ? 5 : 0;
  const score = Math.min(photos + description + details + price + location + trust, 100);

  const dims: QDim[] = [
    { key: "photos", label: "Photos", score: photos, max: 25, note: `${i.photos} photo${i.photos === 1 ? "" : "s"}` },
    { key: "description", label: "Description", score: description, max: 20, note: `${i.words} words` },
    { key: "details", label: "Details", score: details, max: 25, note: i.isPlot ? `${earned} of 17, scaled to 25` : `${earned} of 25` },
    { key: "price", label: "Price signal", score: price, max: 15, note: !benchmarkAvailable ? "no benchmark, 12" : diff === null ? "no area, 12" : `${diff}% from median` },
    { key: "location", label: "Location", score: location, max: 10, note: "city and locality 5, pincode 2, address 3" },
    { key: "trust", label: "Trust", score: trust, max: 5, note: i.verified ? "verified" : "not verified" },
  ];

  /* getImprovementActions, same order of rules, sorted by gain, capped at 4 */
  const actions: QAction[] = [];
  if (photos < 25) {
    if (i.photos === 0) actions.push({ dimension: "photos", title: "Add photos to your listing", gain: 6 });
    else if (i.photos < 8) {
      const n = 8 - i.photos;
      actions.push({ dimension: "photos", title: `Add ${n} more photo${n > 1 ? "s" : ""} to reach the recommended 8`, gain: 22 - photos });
    } else {
      const n = 11 - i.photos;
      actions.push({ dimension: "photos", title: `Add ${n} more photo${n > 1 ? "s" : ""} for maximum impact`, gain: 25 - photos });
    }
  }
  if (description < 16) {
    actions.push(
      i.words === 0
        ? { dimension: "description", title: "Write a short description", gain: 5 }
        : { dimension: "description", title: "Expand your description to 60+ words", gain: 16 - description },
    );
  } else if (description < 20) {
    actions.push({ dimension: "description", title: "Expand your description to 100+ words for maximum detail", gain: 20 - description });
  }
  if (details < 20 && missingKeys.length > 0) {
    const gain = Math.min(20 - details, 25 - details);
    const labels = missingKeys.slice(0, 2).map((k) => STD_FIELDS.find((f) => f.key === k)?.label ?? k);
    actions.push({
      dimension: "details",
      title: missingKeys.length === 1 ? `Add ${labels[0]} to complete your listing` : `Fill in ${labels.join(", ")}${missingKeys.length > 2 ? ` and ${missingKeys.length - 2} more` : ""}`,
      gain,
    });
  }
  if (!i.hasAddress) actions.push({ dimension: "location", title: "Add your street address to help buyers find the property", gain: 3 });
  if (benchmarkAvailable && price < 10 && i.priceSqft && i.benchmarkSqft) actions.push({ dimension: "price", title: "Review your asking price", gain: 15 - price });
  if (trust === 0) actions.push({ dimension: "trust", title: "Verify your phone number to build buyer confidence", gain: 5 });
  actions.sort((a, b) => b.gain - a.gain);

  return { score, dims, actions: actions.slice(0, 4), missing: missingKeys, priceDiffPct: diff };
}
