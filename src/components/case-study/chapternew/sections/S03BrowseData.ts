import type { Parsed } from "./S03BrowseLogic";

/** Invented sample homes for the search demo. Not real listings. */
export interface SampleHome {
  id: string;
  bhk: number;
  type: "Apartment" | "Penthouse";
  locality: string;
  city: string;
  price: number;
  sqft: number;
  score: number;
  tone: string;
  /** Pin position on the schematic map, in percent. */
  x: number;
  y: number;
}

export const HOMES: SampleHome[] = [
  { id: "h1", bhk: 3, type: "Apartment", locality: "Baner", city: "Pune", price: 2_60_00_000, sqft: 1480, score: 91, tone: "#d9e4d0", x: 34, y: 38 },
  { id: "h2", bhk: 3, type: "Apartment", locality: "Baner", city: "Pune", price: 2_20_00_000, sqft: 1320, score: 84, tone: "#e6dccb", x: 52, y: 54 },
  { id: "h3", bhk: 2, type: "Apartment", locality: "Baner", city: "Pune", price: 1_35_00_000, sqft: 980, score: 88, tone: "#d6dfe6", x: 64, y: 30 },
  { id: "h4", bhk: 2, type: "Apartment", locality: "Kharadi", city: "Pune", price: 1_20_00_000, sqft: 1010, score: 79, tone: "#e9d7d0", x: 22, y: 64 },
  { id: "h5", bhk: 2, type: "Apartment", locality: "Wakad", city: "Pune", price: 95_00_000, sqft: 900, score: 72, tone: "#e0e2c8", x: 76, y: 66 },
  { id: "h6", bhk: 5, type: "Penthouse", locality: "Bandra", city: "Mumbai", price: 7_50_00_000, sqft: 3200, score: 93, tone: "#d8d2e4", x: 40, y: 44 },
  { id: "h7", bhk: 2, type: "Apartment", locality: "Powai", city: "Mumbai", price: 2_10_00_000, sqft: 860, score: 81, tone: "#d6e4e0", x: 62, y: 62 },
  { id: "h8", bhk: 4, type: "Apartment", locality: "Whitefield", city: "Bangalore", price: 3_60_00_000, sqft: 2250, score: 87, tone: "#e6dccb", x: 58, y: 36 },
  { id: "h9", bhk: 4, type: "Apartment", locality: "Sarjapur", city: "Bangalore", price: 2_90_00_000, sqft: 2100, score: 83, tone: "#d9e4d0", x: 30, y: 58 },
  { id: "h10", bhk: 2, type: "Apartment", locality: "HSR Layout", city: "Bangalore", price: 1_40_00_000, sqft: 1050, score: 76, tone: "#d6dfe6", x: 70, y: 56 },
  { id: "h11", bhk: 3, type: "Apartment", locality: "Gachibowli", city: "Hyderabad", price: 1_90_00_000, sqft: 1620, score: 85, tone: "#e9d7d0", x: 48, y: 48 },
];

const canon = (c: string) => (c.toLowerCase() === "bengaluru" ? "bangalore" : c.toLowerCase());

export function filterHomes(p: Parsed): SampleHome[] {
  return HOMES.filter((h) => {
    if (p.bhkTypes.length && !p.bhkTypes.some((b) => (b === "5+ BHK" ? h.bhk >= 5 : h.bhk === parseInt(b, 10)))) return false;
    if (p.propertyType && h.type !== p.propertyType) return false;
    if (p.budgetMin !== null && h.price < p.budgetMin) return false;
    if (p.budgetMax !== null && h.price > p.budgetMax) return false;
    if (p.city && canon(h.city) !== canon(p.city)) return false;
    if (p.localities.length && !p.localities.some((l) => h.locality.toLowerCase().includes(l.toLowerCase()))) return false;
    return true;
  });
}
