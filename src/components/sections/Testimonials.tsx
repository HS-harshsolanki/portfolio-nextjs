import { testimonials } from "@/data/testimonials";

// Renders nothing until real quotes are added to src/data/testimonials.ts.
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-surface-secondary section-px section-py"
    >
      <div className="content-max">
        <p className="eyebrow mb-4">What people say</p>
        <h2 id="testimonials-title" className="text-4xl font-extralight text-ink-primary mb-16">
          In their words.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-t border-border-medium pt-6">
              <blockquote className="text-lg text-ink-primary font-light leading-relaxed mb-5">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="text-sm text-ink-secondary">
                <span className="text-ink-primary font-normal">{t.name}</span>
                <br />
                {t.role}, {t.company}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
