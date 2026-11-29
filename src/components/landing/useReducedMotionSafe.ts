"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Hydration-safe prefers-reduced-motion. framer-motion's own hook reads the media query during the first client
 * render, so a reduced-motion visitor hydrates different markup from the server's (React #418/#423).
 * This returns false on the server and while hydrating, then the real preference right after. Components that
 * mount later (client navigation, a keyed remount) get the real preference on their first render.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}
