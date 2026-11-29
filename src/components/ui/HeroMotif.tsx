// Decorative motif: one continuous thread running through a stack of
// interface frames. It is the "system" idea in one line: separate screens made
// coherent by a shared thread. Server component, CSS-only animation; with
// prefers-reduced-motion the global rule collapses it straight to the drawn state.

export default function HeroMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 380"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Three interface frames */}
      <g stroke="currentColor" strokeWidth="1" className="text-border-medium">
        <rect x="24" y="28" width="212" height="132" rx="14" />
        <rect x="168" y="120" width="248" height="148" rx="14" />
        <rect x="56" y="232" width="224" height="116" rx="14" />
      </g>
      {/* Skeleton lines inside the frames */}
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-border-light">
        <path d="M44 56h96M44 76h140M44 96h72" />
        <path d="M188 148h120M188 168h176M188 188h96M188 218h150" />
        <path d="M76 260h88M76 280h148M76 300h104" />
      </g>
      {/* The thread */}
      <path
        d="M8 352 C 96 352, 112 296, 148 252 S 200 168, 232 132 S 320 56, 428 72"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-ink-primary animate-draw-line"
        style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
      />
      {/* Nodes where the thread meets each frame */}
      <g fill="currentColor" className="text-accent">
        <circle cx="148" cy="252" r="4.5" className="opacity-0 animate-fade-in-node" style={{ animationDelay: "1.1s" }} />
        <circle cx="232" cy="132" r="4.5" className="opacity-0 animate-fade-in-node" style={{ animationDelay: "1.6s" }} />
        <circle cx="428" cy="72" r="4.5" className="opacity-0 animate-fade-in-node" style={{ animationDelay: "2.3s" }} />
      </g>
    </svg>
  );
}
