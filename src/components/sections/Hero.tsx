// Server Component — hero animations use CSS keyframes, no client JS needed
import HeroMotif from "@/components/ui/HeroMotif";

const STATS = [
  { value: "13+",   label: "Years in product design" },
  { value: "500K+", label: "Customers served" },
  { value: "$7M+",  label: "Est. cost impact (bp)" },
  { value: "12M+",  label: "Transactions per month" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="min-h-[100svh] flex flex-col justify-between section-px"
      style={{ paddingTop: "var(--nav-h)" }}
    >
      {/* Main content — pushed to bottom of viewport */}
      <div className="flex-1 flex flex-col justify-end pb-16 md:pb-20">

        <p className="eyebrow mb-8 opacity-0 animate-fade-up-d0">
          Harsh Solanki · Design Lead
        </p>

        {/* The line and the motif — the centrepiece */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-center mb-12">
          <h1 className="text-5xl font-extralight text-ink-primary opacity-0 animate-fade-up-d0">
            Design that holds at organisational scale.
          </h1>
          <HeroMotif className="block w-full max-w-[360px] md:max-w-[340px] md:ml-auto h-auto text-ink-primary opacity-0 animate-fade-in-d0" />
        </div>

        {/* Statement + CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start opacity-0 animate-fade-up-d1">
          <p className="text-base md:text-lg text-ink-secondary font-light max-w-[480px] leading-relaxed">
            13 years leading design across enterprise fleet management,
            payments and compliance platforms. Currently leading UX for
            bp&rsquo;s EU Fleet platform.
          </p>

          <div className="flex flex-col items-start md:items-end gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-primary border-b-[1.5px] border-ink-primary pb-px hover:text-accent hover:border-accent transition-colors duration-200 tracking-[-0.01em]"
            >
              View Selected Work
              <svg
                className="w-3 h-3"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <line x1="6" y1="1" x2="6" y2="11" />
                <polyline points="10,7 6,11 2,7" />
              </svg>
            </a>
            <a
              href="/HarshSolanki_Resume.pdf"
              download
              className="text-sm text-ink-secondary hover:text-ink-primary border-b border-border-light pb-px transition-colors duration-200 tracking-[-0.01em]"
              aria-label="Download resume as PDF"
            >
              Download Resume ↓
            </a>
          </div>
        </div>

        {/* Availability + location */}
        <p className="flex flex-wrap items-center gap-2 mt-8 md:mt-10 opacity-0 animate-fade-up-d2">
          <span
            className="w-2 h-2 rounded-full bg-status-open flex-shrink-0"
            aria-hidden="true"
          />
          <span className="text-2xs text-ink-secondary uppercase tracking-[0.1em]">
            Open to Principal &amp; Design Leadership Roles
          </span>
          <span className="hidden sm:inline text-ink-tertiary text-2xs" aria-hidden="true">·</span>
          <span className="text-2xs text-ink-secondary uppercase tracking-[0.1em]">
            Pune, India
          </span>
        </p>

      </div>

      {/* Stats bar — quantified proof at the base */}
      <dl className="border-t border-border-light py-5 opacity-0 animate-fade-up-d3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-2xs text-ink-secondary uppercase tracking-[0.1em]">{label}</dt>
              <dd className="text-2xl font-extralight text-ink-primary tracking-[-0.03em] leading-none mb-1">
                {value}
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}
