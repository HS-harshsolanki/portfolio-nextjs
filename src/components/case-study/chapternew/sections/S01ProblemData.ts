export interface Pain {
  num: string;
  /** Short label above the problem. */
  tag: string;
  /** The problem, in a buyer's words. */
  title: string;
  /** The product's one-line answer. */
  answer: string;
}

export const PAINS: Pain[] = [
  { num: "01", tag: "Broker fees", title: "One to two percent of the price goes to someone who only made an introduction.", answer: "Owner and buyer talk directly. There is no one in the middle to pay." },
  { num: "02", tag: "Ghost listings", title: "The listing you called about sold three months ago.", answer: "Sold listings stop taking requests, and every post is reviewed before it goes live." },
  { num: "03", tag: "Harvested numbers", title: "Post your number once and the calls never stop.", answer: "Contact is shared only when the owner accepts a buyer's request." },
];

/* ---------- broker-fee calculator (pure) ---------- */

/** Fixed band quoted by the product's own copy. Not researched market data. */
export const FEE_LOW = 0.01;
export const FEE_HIGH = 0.02;
export const LAKH = 100_000;
export const CRORE = 10_000_000;
export const PRICE_MIN_LAKH = 20;
export const PRICE_MAX_LAKH = 500;
export const PRICE_STEP_LAKH = 5;
export const PRICE_DEFAULT_LAKH = 80;

const trim = (n: number, d: number) => Number(n.toFixed(d)).toLocaleString("en-IN", { maximumFractionDigits: d });

/** Rupees with Indian digit grouping: 160000 -> "₹1,60,000". */
export function formatInr(rupees: number): string {
  return `₹${Math.round(rupees).toLocaleString("en-IN")}`;
}

/** Spoken form: 80 lakh -> "₹80 lakh", 12000000 -> "₹1.2 crore", 80000 -> "₹80,000". */
export function formatWords(rupees: number): string {
  if (rupees >= CRORE) return `₹${trim(rupees / CRORE, 2)} crore`;
  if (rupees >= LAKH) return `₹${trim(rupees / LAKH, 2)} lakh`;
  return formatInr(rupees);
}

export function brokerFee(priceLakh: number): { low: number; high: number; price: number } {
  const price = priceLakh * LAKH;
  return { price, low: price * FEE_LOW, high: price * FEE_HIGH };
}
