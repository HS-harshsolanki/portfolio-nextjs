"use client";

import { useReducedMotion } from "framer-motion";
import ThemeSection from "./ThemeSection";
import RouteDesktop from "./about/RouteDesktop";
import RouteVertical from "./about/RouteVertical";
import { useWide } from "./about/useWide";

// ABOUT: "Pull the thread."
// The tangle from "What I do" pulls straight into a hand-inked route: the life route
// IntroBand's "Ride the route" promised. Thread (the Closing creature) rides it. Scroll,
// or grab Thread and drag it along the line; the nearest station's card opens.
// Desktop: a pinned, scroll-scrubbed scene. Mobile: a vertical route. Reduced motion: static.
export default function AboutRoute() {
  const wide = useWide();
  const reduced = !!useReducedMotion();
  return (
    <ThemeSection theme="light" id="about" label="About">
      {wide && !reduced ? <RouteDesktop /> : <RouteVertical still={reduced} />}
    </ThemeSection>
  );
}
