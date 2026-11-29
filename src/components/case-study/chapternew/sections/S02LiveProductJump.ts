/** Scroll to the first element found among `ids`, then pulse an outline once (skipped under reduced motion). */
export function jumpTo(ids: readonly string[], reduced: boolean): void {
  const el = ids.map((i) => document.getElementById(i)).find((x): x is HTMLElement => !!x);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  const land = () => {
    if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    if (reduced || typeof el.animate !== "function") return;
    el.animate(
      [
        { outline: "2px solid rgba(230,53,0,0)", outlineOffset: "8px" },
        { outline: "2px solid rgba(230,53,0,0.9)", outlineOffset: "8px", offset: 0.3 },
        { outline: "2px solid rgba(230,53,0,0)", outlineOffset: "8px" },
      ],
      { duration: 600, easing: "ease-out" }
    );
  };
  if (reduced) land();
  else window.setTimeout(land, 550);
}
