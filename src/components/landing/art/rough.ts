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

// ─── Editor's-hand generators (About: "My bio, edited.") ─────────────────────
// All deterministic. Coordinates are plain pixels (1:1 with the overlay SVG).

/** A confident pen strike left to right, rising slightly, three wobbling quadratic segments. */
export function roughStrike(x1: number, y: number, x2: number, seed: number, rise = 1.5, wob = 1.1): string {
  const R = rng(seed);
  const j = () => (R() - 0.5) * 2 * wob;
  const pts = [0, 1 / 3, 2 / 3, 1].map((t) => ({ x: x1 + (x2 - x1) * t, y: y - rise * t }));
  let d = `M ${f(pts[0].x)} ${f(pts[0].y + j() * 0.4)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    d += ` Q ${f((a.x + b.x) / 2 + j())} ${f((a.y + b.y) / 2 + j())} ${f(b.x)} ${f(b.y + j() * 0.4)}`;
  }
  return d;
}

/**
 * A hand-drawn loop around a box (superellipse so it hugs long, thin text lines),
 * drawn clockwise from the upper left with a small overshoot that lands slightly outside the start.
 */
export function roughEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  overshoot = 0.06,
  exponent = 3
): string {
  const R = rng(seed);
  const start = -Math.PI * (0.78 + R() * 0.08);
  const sweep = Math.PI * 2 * (1 + overshoot);
  const steps = Math.max(28, Math.min(64, Math.round(20 + rx / 10)));
  const e = 2 / exponent;
  const pts: { x: number; y: number }[] = [];
  const phase = R() * 6;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const th = start + sweep * t;
    const c = Math.cos(th);
    const s = Math.sin(th);
    const grow = 1 + 0.035 * t + Math.sin(t * 9 + phase) * 0.006; // the pen drifts outward as it goes round
    pts.push({
      x: cx + rx * grow * Math.sign(c) * Math.pow(Math.abs(c), e),
      y: cy + ry * grow * Math.sign(s) * Math.pow(Math.abs(s), e),
    });
  }
  let d = `M ${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const m = { x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2 };
    d += ` Q ${f(pts[i].x)} ${f(pts[i].y)} ${f(m.x)} ${f(m.y)}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L ${f(last.x)} ${f(last.y)}`;
}

/** An insertion caret (^) with its apex at (cx, apexY), plus a short stem rising from the apex. */
export function roughCaret(
  cx: number,
  apexY: number,
  seed: number,
  w = 9,
  h = 10,
  stem = 5
): { caret: string; stem: string } {
  const R = rng(seed);
  const j = (a = 0.5) => (R() - 0.5) * 2 * a;
  const caret = `M ${f(cx - w / 2 + j())} ${f(apexY + h + j())} L ${f(cx + j(0.3))} ${f(apexY + j(0.3))} L ${f(cx + w / 2 + j())} ${f(apexY + h + j())}`;
  const stemPath = `M ${f(cx + j(0.3))} ${f(apexY)} L ${f(cx + j(0.5))} ${f(apexY - stem)}`;
  return { caret, stem: stemPath };
}

/** The little curl an editor adds at the end of a deletion stroke (the "dele" loop). */
export function roughLoop(x: number, y: number, seed: number, s = 2): string {
  const R = rng(seed);
  const j = () => (R() - 0.5) * 0.3 * s;
  return [
    `M ${f(x)} ${f(y)}`,
    `C ${f(x + s + j())} ${f(y - 0.2 * s)} ${f(x + 1.8 * s + j())} ${f(y - 1.8 * s)} ${f(x + 0.6 * s)} ${f(y - 2 * s)}`,
    `C ${f(x - 0.6 * s)} ${f(y - 2.2 * s + j())} ${f(x - 0.4 * s)} ${f(y - 0.2 * s)} ${f(x + 1.2 * s)} ${f(y + 0.1 * s)}`,
    `C ${f(x + 2.2 * s)} ${f(y + 0.2 * s)} ${f(x + 3 * s)} ${f(y - 0.1 * s)} ${f(x + 3.6 * s)} ${f(y - 0.4 * s)}`,
  ].join(" ");
}

/**
 * A margin leader: runs right from (x1,y1) along the line, turns down (or up) in the
 * gutter at `gx`, and ends at (x2,y2). Slightly bowed, soft corners. No arrowhead
 * (the caller draws the dot at the start).
 */
export function roughArrow(x1: number, y1: number, x2: number, y2: number, gx: number, seed: number): string {
  const R = rng(seed);
  const j = (a = 1) => (R() - 0.5) * 2 * a;
  const dir = y2 >= y1 ? 1 : -1;
  const dy = Math.abs(y2 - y1);
  if (dy < 4) return roughLine(x1, y1, x2, y2, seed, 1);
  const r = Math.min(7, dy / 2, Math.max(2, gx - x1));
  return [
    `M ${f(x1)} ${f(y1)}`,
    `Q ${f((x1 + gx) / 2 + j())} ${f(y1 + j())} ${f(gx - r)} ${f(y1)}`,
    `Q ${f(gx)} ${f(y1)} ${f(gx)} ${f(y1 + dir * r)}`,
    `Q ${f(gx + j(1.2))} ${f((y1 + y2) / 2)} ${f(gx)} ${f(y2 - dir * r)}`,
    `Q ${f(gx)} ${f(y2)} ${f(gx + r)} ${f(y2)}`,
    `L ${f(x2)} ${f(y2)}`,
  ].join(" ");
}
