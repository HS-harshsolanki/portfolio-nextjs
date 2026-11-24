"use client";

import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// A landing section. In the normal (scrubbed) mode its background is transparent
// so the fixed ScrollBackdrop shows through. With reduced motion there is no
// scrubbing, so it paints its own solid colour instead.
export default function ThemeSection({
  id,
  anchor,
  theme,
  className = "",
  children,
  label,
}: {
  id?: string;
  anchor?: string;
  theme: "light" | "dark";
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const reduced = useReducedMotion();
  const solid = reduced ? (theme === "dark" ? "bg-night" : "bg-cream") : "";
  const text = theme === "dark" ? "text-cream" : "text-night";
  return (
    <section
      id={id}
      data-anchor={anchor}
      aria-label={label}
      className={`relative z-10 ${solid} ${text} ${className}`}
    >
      {children}
    </section>
  );
}
