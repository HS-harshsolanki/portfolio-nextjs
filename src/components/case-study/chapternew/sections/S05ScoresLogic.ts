/** Buyer match score: 100 points from the filters a buyer has set. Rules, no model. */

export interface Listing {
  bhkType: string;
  price: number;
  city: string;
  locality: string;
  furnishing: string;
  propertyType: string;
}
export interface Prefs {
  bhkType: string;
  furnishing: string;
  minPrice: number | null;
  maxPrice: number | null;
  city: string;
  locality: string;
  propertyType: string;
}
export interface MatchRow {
  label: string;
  earned: number;
  weight: number;
  note: string;
}
export interface MatchResult {
  score: number | undefined;
  rows: MatchRow[];
}

const fuzzy = (a: string, b: string) => a === b || a.includes(b) || b.includes(a);

export function computeMatch(l: Listing, p: Prefs): MatchResult {
  const rows: MatchRow[] = [];
  const add = (label: string, earned: number, weight: number, note: string) => rows.push({ label, earned, weight, note });

  if (p.bhkType) add("BHK", l.bhkType === p.bhkType ? 30 : 0, 30, l.bhkType === p.bhkType ? "exact match" : "different BHK");

  if (p.minPrice != null || p.maxPrice != null) {
    const min = p.minPrice ?? 0;
    const max = p.maxPrice ?? Infinity;
    let e = 0;
    let note = "outside the budget";
    if (l.price >= min && l.price <= max) {
      if (!isFinite(max)) {
        e = 25;
        note = "no upper limit";
      } else {
        const range = max - min;
        const pos = range > 0 ? (l.price - min) / range : 0;
        e = pos <= 0.33 ? 25 : pos <= 0.66 ? 18 : 12;
        note = `${Math.round(pos * 100)}% of the way up the range`;
      }
    }
    add("Price position", e, 25, note);
  }

  const city = p.city.trim().toLowerCase();
  const loc = p.locality.trim().toLowerCase();
  const lc = l.city.toLowerCase();
  const ll = l.locality.toLowerCase();
  if (city) {
    const ok = fuzzy(lc, city);
    add("City", ok ? 15 : 0, 15, ok ? "city matches" : "different city");
    if (loc) {
      const lok = fuzzy(ll, loc);
      // Locality weight is counted whether or not the city matched; it can still earn 5.
      add("Locality", lok ? 5 : 0, 5, lok ? "locality matches" : "different locality");
    }
  } else if (loc) {
    const lok = fuzzy(ll, loc);
    const partial = !lok && (lc.includes(loc) || loc.includes(lc));
    add("Locality", lok ? 20 : partial ? 10 : 0, 20, lok ? "locality matches" : partial ? "locality text found in city" : "different locality");
  }

  if (p.furnishing) {
    const full = l.furnishing === p.furnishing;
    const partial = !full && l.furnishing === "SEMI_FURNISHED" && (p.furnishing === "FURNISHED" || p.furnishing === "UNFURNISHED");
    add("Furnishing", full ? 15 : partial ? 8 : 0, 15, full ? "exact match" : partial ? "semi-furnished, partial credit" : "different furnishing");
  }
  if (p.propertyType) add("Property type", l.propertyType === p.propertyType ? 10 : 0, 10, l.propertyType === p.propertyType ? "match" : "different type");

  const total = rows.reduce((a, r) => a + r.weight, 0);
  if (total === 0) return { score: undefined, rows };
  return { score: Math.round((rows.reduce((a, r) => a + r.earned, 0) / total) * 100), rows };
}

export type Band = "emerald" | "blue" | "amber" | "gray";
export const matchBand = (s: number): Band => (s >= 80 ? "emerald" : s >= 60 ? "blue" : s >= 40 ? "amber" : "gray");
export const BAND_NAME: Record<Band, string> = { emerald: "strong match", blue: "good match", amber: "partial match", gray: "weak match" };

export const SAMPLE_LISTING: Listing = { bhkType: "TWO_BHK", price: 9_000_000, city: "Pune", locality: "Baner", furnishing: "SEMI_FURNISHED", propertyType: "APARTMENT" };
export const EXAMPLE_PREFS: Prefs = { bhkType: "TWO_BHK", furnishing: "FURNISHED", minPrice: 8_000_000, maxPrice: 12_000_000, city: "Pune", locality: "Baner", propertyType: "" };
export const EMPTY_PREFS: Prefs = { bhkType: "", furnishing: "", minPrice: null, maxPrice: null, city: "", locality: "", propertyType: "" };
