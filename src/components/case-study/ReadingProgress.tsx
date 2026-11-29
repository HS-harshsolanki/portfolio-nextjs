"use client";

import { useEffect, useState } from "react";

// A thin position indicator under the nav. It reports where you are; it does
// not animate on its own, so it is safe under prefers-reduced-motion.
export default function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 z-40 h-0.5"
      style={{ top: "var(--nav-h)" }}
    >
      <div
        className="h-full bg-accent origin-left"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}
