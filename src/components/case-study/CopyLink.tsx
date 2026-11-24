"use client";

import { useState } from "react";

// "#" button beside a section heading that copies a link to that section.
export default function CopyLink({ id, title }: { id: string; title: string }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={`Copy link to the section: ${title}`}
        onClick={async () => {
          const url = `${window.location.origin}${window.location.pathname}#${id}`;
          try {
            await navigator.clipboard.writeText(url);
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          } catch {
            window.location.hash = id;
          }
        }}
        className="ml-3 align-middle text-sm text-ink-secondary opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-ink-primary transition-opacity duration-200"
      >
        {done ? "Copied" : "#"}
      </button>
      <span className="sr-only" role="status">
        {done ? "Link copied" : ""}
      </span>
    </>
  );
}
