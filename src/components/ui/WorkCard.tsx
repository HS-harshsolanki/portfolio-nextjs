import Image from "next/image";
import Link from "next/link";
import type { WorkImage } from "@/types";

interface WorkCardProps {
  href: string;
  title: string;
  subtitle: string;
  summary?: string;
  tags: string[];
  /** Honest status line (shown when there is no headline figure). */
  status?: string;
  stat?: { value: string; label: string };
  image: WorkImage;
  featured?: boolean;
  priority?: boolean;
}

export default function WorkCard({
  href,
  title,
  subtitle,
  summary,
  tags,
  status,
  stat,
  image,
  featured = false,
  priority = false,
}: WorkCardProps) {
  const contain = image.fit === "contain";
  return (
    <Link
      href={href}
      className={`group block bg-surface-primary border border-border-light rounded-lg overflow-hidden transition-[border-color,transform] duration-300 hover:border-border-medium motion-safe:hover:-translate-y-1 ${
        featured ? "md:grid md:grid-cols-[1.35fr_1fr]" : "flex flex-col h-full"
      }`}
    >
      <div className="relative aspect-video bg-surface-secondary overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={
            featured
              ? "(min-width: 1040px) 600px, 100vw"
              : "(min-width: 1040px) 330px, (min-width: 768px) 33vw, 100vw"
          }
          className={
            contain
              ? "object-contain p-4"
              : "object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
          }
        />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <p className="eyebrow mb-3">{subtitle}</p>
        <h3
          className={`font-light text-ink-primary tracking-[-0.025em] leading-snug group-hover:text-accent transition-colors duration-200 mb-3 ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          {title}
        </h3>
        {summary && (
          <p className="text-sm text-ink-secondary leading-relaxed mb-5">{summary}</p>
        )}

        <div className="mt-auto pt-2">
          {stat ? (
            <p className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-extralight text-ink-primary tracking-[-0.03em] tabular-nums">
                {stat.value}
              </span>
              <span className="text-2xs text-ink-secondary uppercase tracking-[0.1em]">
                {stat.label}
              </span>
            </p>
          ) : status ? (
            <p className="text-2xs text-ink-secondary uppercase tracking-[0.1em] mb-4">
              {status}
            </p>
          ) : null}
          <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
            {tags.map((t) => (
              <li
                key={t}
                className="text-2xs text-ink-secondary border border-border-light rounded-full px-3 py-1"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
}
