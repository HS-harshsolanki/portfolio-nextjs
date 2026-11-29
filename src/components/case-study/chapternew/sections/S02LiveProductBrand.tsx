import s from "./S02LiveProduct.module.css";

const SWATCHES = [
  { hex: "#e63500", name: "accent" },
  { hex: "#222222", name: "primary" },
  { hex: "#f7f7f7", name: "muted" },
  { hex: "#dddddd", name: "border" },
  { hex: "#717171", name: "muted text" },
  { hex: "#c13515", name: "destructive" },
];

/** Brand strip. Moves to section 07 (System): copy this file there. Not rendered by section 01. */
export default function S02LiveProductBrand() {
  return (
    <div className={s.brand}>
      <div>
        <ul className={s.sw} aria-label="Brand colours">
          {SWATCHES.map((c) => (
            <li key={c.hex}>
              <i style={{ background: c.hex }} aria-hidden="true" />
              <span>{c.hex}</span>
              <span style={{ color: "var(--cn-muted)" }}>{c.name}</span>
            </li>
          ))}
        </ul>
        <div className={s.rad} aria-label="Corner radii 8, 12, 16 and 24 pixels">
          {[8, 12, 16, 24].map((r) => (
            <i key={r} style={{ borderRadius: r }} aria-hidden="true" />
          ))}
        </div>
      </div>
      <div>
        <p className={s.brandTxt}>
          <b>Find your next place in life.</b> One accent colour, soft corners, a single typeface.
        </p>
      </div>
    </div>
  );
}
