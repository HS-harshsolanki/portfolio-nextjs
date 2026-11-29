// A stable viewport height, read once: mobile URL-bar show/hide fires height-only
// resizes mid-scroll, and re-reading would make scroll-mapped values jump.
let vh = 0;
let vw = 0;
let bound = false;

function read() {
  vh = document.documentElement.clientHeight || window.innerHeight;
  vw = window.innerWidth;
}

function bind() {
  if (bound) return;
  bound = true;
  window.addEventListener("resize", () => {
    const touch = window.matchMedia("(pointer:coarse)").matches;
    if (touch && window.innerWidth === vw) return; // height-only resize on touch
    read();
  });
}

export function stableVh(): number {
  if (typeof window === "undefined") return 800;
  if (!vh) {
    read();
    bind();
  }
  return vh;
}
