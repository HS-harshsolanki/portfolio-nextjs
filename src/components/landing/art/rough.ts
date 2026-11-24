// Deterministic "hand-inked" geometry: the same wobble every render (no
// Math.random, so server and client agree and nothing flickers on hydration).

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Number(n.toFixed(1));

/** A rounded rectangle whose corners and edges drift by up to `amp` px. */
export function roughRect(w: number, h: number, seed: number, amp = 1.6, r = 8): string {
  const R = rng(seed);
  const j = () => (R() - 0.5) * 2 * amp;
  const x0 = 2, y0 = 2, x1 = w - 2, y1 = h - 2;
  return [
    `M ${f(x0 + r + j())} ${f(y0 + j())}`,
    `Q ${f((x0 + x1) / 2 + j())} ${f(y0 + j() * 1.5)} ${f(x1 - r + j())} ${f(y0 + j())}`,
    `Q ${f(x1 + j())} ${f(y0 + j())} ${f(x1 + j())} ${f(y0 + r + j())}`,
    `Q ${f(x1 + j() * 1.5)} ${f((y0 + y1) / 2 + j())} ${f(x1 + j())} ${f(y1 - r + j())}`,
    `Q ${f(x1 + j())} ${f(y1 + j())} ${f(x1 - r + j())} ${f(y1 + j())}`,
    `Q ${f((x0 + x1) / 2 + j())} ${f(y1 + j() * 1.5)} ${f(x0 + r + j())} ${f(y1 + j())}`,
    `Q ${f(x0 + j())} ${f(y1 + j())} ${f(x0 + j())} ${f(y1 - r + j())}`,
    `Q ${f(x0 + j() * 1.5)} ${f((y0 + y1) / 2 + j())} ${f(x0 + j())} ${f(y0 + r + j())}`,
    `Q ${f(x0 + j())} ${f(y0 + j())} ${f(x0 + r + j())} ${f(y0 + j())} Z`,
  ].join(" ");
}

/** A slightly bowed line from (x1,y1) to (x2,y2). */
export function roughLine(x1: number, y1: number, x2: number, y2: number, seed: number, amp = 1.2): string {
  const R = rng(seed);
  const mx = (x1 + x2) / 2 + (R() - 0.5) * 2 * amp;
  const my = (y1 + y2) / 2 + (R() - 0.5) * 2 * amp;
  return `M ${f(x1)} ${f(y1)} Q ${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
}
