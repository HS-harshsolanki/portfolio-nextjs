"use client";

import { useEffect, useState } from "react";

interface Item {
  id: string;
  label: string;
}

// Sticky "On this page" index. Highlights the section in view; links work
// without JS, and the highlight simply doesn't update.
export default function SectionIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="hidden lg:block lg:sticky lg:self-start"
      style={{ top: "calc(var(--nav-h) + 32px)" }}
    >
      <p className="eyebrow mb-5">On this page</p>
      <ol className="space-y-3 border-l border-border-light">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={`block -ml-px pl-4 border-l text-sm leading-snug transition-colors duration-200 ${
                active === item.id
                  ? "border-ink-primary text-ink-primary"
                  : "border-transparent text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <span className="text-ink-secondary mr-2 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
