"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface ViewerItem {
  src: string;
  alt: string;
  caption: string;
}

const Ctx = createContext<{ open: (src: string) => void } | null>(null);

export function useFigureViewer() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useFigureViewer must be used inside FigureViewerProvider");
  return c;
}

// Native <dialog> lightbox: focus is trapped and restored by the browser,
// Esc closes, arrow keys move between the study's screens, and "Original size"
// lets you pan a full-resolution screenshot.
export function FigureViewerProvider({
  items,
  children,
}: {
  items: ViewerItem[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [actual, setActual] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback(
    (src: string) => {
      const i = items.findIndex((x) => x.src === src);
      setActual(false);
      setIndex(i < 0 ? 0 : i);
    },
    [items]
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const go = (delta: number) =>
    setIndex((i) =>
      i === null ? i : (i + delta + items.length) % items.length
    );

  const item = index !== null ? items[index] : null;

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label="Screen viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto w-[min(96vw,1200px)] max-h-[94vh] rounded-lg bg-surface-primary p-0 text-ink-primary backdrop:bg-black/70"
      >
        {item && (
          <div className="flex flex-col max-h-[94vh]">
            <div className="flex items-start justify-between gap-6 px-6 py-4 border-b border-border-light">
              <p className="text-sm text-ink-secondary leading-snug" aria-live="polite">
                <span className="text-ink-primary font-medium tabular-nums">
                  {(index ?? 0) + 1} / {items.length}
                </span>
                {" · "}
                {item.caption}
              </p>
              <button
                type="button"
                onClick={() => setIndex(null)}
                className="text-sm text-ink-primary border border-border-medium rounded-full px-4 py-1 hover:border-ink-primary transition-colors duration-200 shrink-0"
              >
                Close
              </button>
            </div>

            <div className="overflow-auto bg-surface-secondary flex-1 min-h-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className={
                  actual
                    ? "max-w-none block mx-auto"
                    : "block mx-auto max-w-full max-h-[70vh] w-auto h-auto"
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-border-light">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={items.length < 2}
                  className="text-sm border border-border-medium rounded-full px-4 py-1 hover:border-ink-primary transition-colors duration-200 disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={items.length < 2}
                  className="text-sm border border-border-medium rounded-full px-4 py-1 hover:border-ink-primary transition-colors duration-200 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
              <button
                type="button"
                aria-pressed={actual}
                onClick={() => setActual((a) => !a)}
                className="text-sm text-ink-secondary hover:text-ink-primary underline-offset-4 hover:underline"
              >
                {actual ? "Fit to window" : "Original size"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

// A figure image that opens the viewer. Renders a real <button>.
export function ViewButton({
  src,
  label,
  className = "",
  children,
}: {
  src: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const { open } = useFigureViewer();
  return (
    <button
      type="button"
      onClick={() => open(src)}
      aria-label={`View larger: ${label}`}
      className={`cursor-zoom-in ${className}`}
    >
      {children}
    </button>
  );
}
