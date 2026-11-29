/** Small sentence parser for the Find demo. Plain rules in the browser, no model call. */

export type Bhk = "1 BHK" | "2 BHK" | "3 BHK" | "4 BHK" | "5+ BHK";
export interface Parsed {
  bhkTypes: Bhk[];
  propertyType: "Apartment" | "Penthouse" | null;
  budgetMin: number | null;
  budgetMax: number | null;
  city: string | null;
  localities: string[];
}

export const CITY_LIST = [
  "mumbai", "delhi", "bangalore", "bengaluru", "hyderabad", "chennai", "pune", "ahmedabad", "kolkata",
  "surat", "jaipur", "lucknow", "noida", "gurgaon", "gurugram", "navi mumbai", "thane",
];
const BHK_REGEX: { pattern: RegExp; value: Bhk }[] = [
  { pattern: /\b5\s*\+?\s*(?:bhk|bedroom|bed)/i, value: "5+ BHK" },
  { pattern: /\bfive\s*(?:bhk|bedroom)/i, value: "5+ BHK" },
  { pattern: /\b4\s*(?:bhk|bedroom|bed)/i, value: "4 BHK" },
  { pattern: /\bfour\s*(?:bhk|bedroom)/i, value: "4 BHK" },
  { pattern: /\b3\s*(?:bhk|bedroom|bed)/i, value: "3 BHK" },
  { pattern: /\bthree\s*(?:bhk|bedroom)/i, value: "3 BHK" },
  { pattern: /\b2\s*(?:bhk|bedroom|bed)/i, value: "2 BHK" },
  { pattern: /\btwo\s*(?:bhk|bedroom)/i, value: "2 BHK" },
  { pattern: /\b1\s*(?:bhk|bedroom|bed)/i, value: "1 BHK" },
  { pattern: /\bone\s*(?:bhk|bedroom)/i, value: "1 BHK" },
];

const AMT = "([\\d.,]+\\s*(?:cr(?:ore)?s?|l(?:ac|akh|akhs)?)?)";
const BETWEEN = new RegExp(`between\\s+${AMT}\\s+and\\s+${AMT}`);
const UNDER = new RegExp(`(?:under|below|less\\s+than|up\\s+to|max(?:imum)?)\\s+${AMT}`);
const OVER = new RegExp(`(?:above|over|more\\s+than|min(?:imum)?)\\s+${AMT}`);

/** Crore, lakh, or a bare number read as lakhs. */
export function parsePrice(raw: string): number | null {
  const t = raw.replace(/,/g, "").trim();
  const crore = t.match(/^([\d.]+)\s*(?:cr(?:ore)?s?)/i);
  if (crore) return Math.round(parseFloat(crore[1]) * 1_00_00_000);
  const lakh = t.match(/^([\d.]+)\s*(?:l(?:ac|akh|akhs)?)/i);
  if (lakh) return Math.round(parseFloat(lakh[1]) * 1_00_000);
  const plain = parseFloat(t);
  if (!isNaN(plain) && plain > 0) return Math.round(plain * 1_00_000);
  return null;
}

const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

export function fastParse(query: string): Parsed {
  const q = query.toLowerCase();
  const r: Parsed = { bhkTypes: [], propertyType: null, budgetMin: null, budgetMax: null, city: null, localities: [] };

  for (const { pattern, value } of BHK_REGEX) if (pattern.test(q) && !r.bhkTypes.includes(value)) r.bhkTypes.push(value);

  if (/\bpenthouse\b/.test(q)) r.propertyType = "Penthouse";
  else if (/\bapartment\b/.test(q)) r.propertyType = "Apartment";

  const between = q.match(BETWEEN);
  if (between) {
    const unit = between[2].match(/[a-z]+$/i)?.[0] ?? "";
    const hasUnit = /[a-z]/i.test(between[1]);
    r.budgetMin = parsePrice(hasUnit ? between[1] : `${between[1]}${unit}`);
    r.budgetMax = parsePrice(between[2]);
  } else {
    const under = q.match(UNDER);
    if (under) r.budgetMax = parsePrice(under[1]);
    const over = q.match(OVER);
    if (over) r.budgetMin = parsePrice(over[1]);
  }

  for (const city of [...CITY_LIST].sort((a, b) => b.length - a.length)) {
    if (q.includes(city)) {
      r.city = title(city);
      break;
    }
  }

  if (r.city) {
    const cityRe = r.city.toLowerCase().replace(/\s+/g, "\\s+");
    const m = q.match(new RegExp(`\\bin\\s+([a-z\\s]+?),?\\s*(?:${cityRe})`));
    const loc = m?.[1]?.trim();
    r.localities = loc ? [title(loc)] : [];
  }
  return r;
}

/** Same rupee formatter as formatBudgetLabel in filter-bar.tsx. */
export function inr(n: number): string {
  if (n >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(n % 1_00_00_000 === 0 ? 0 : 1)}Cr`;
  return `₹${(n / 1_00_000).toFixed(n % 1_00_000 === 0 ? 0 : 1)}L`;
}

export interface Pill { key: string; label: string; value: string }

export function toPills(p: Parsed): Pill[] {
  const out: Pill[] = [];
  if (p.city) out.push({ key: "city", label: "City", value: p.city });
  p.localities.forEach((l) => out.push({ key: `loc-${l}`, label: "Locality", value: l }));
  p.bhkTypes.forEach((b) => out.push({ key: `bhk-${b}`, label: "BHK", value: b }));
  if (p.propertyType) out.push({ key: "type", label: "Type", value: p.propertyType });
  if (p.budgetMin !== null) out.push({ key: "min", label: "Budget from", value: inr(p.budgetMin) });
  if (p.budgetMax !== null) out.push({ key: "max", label: "Budget up to", value: inr(p.budgetMax) });
  return out;
}
