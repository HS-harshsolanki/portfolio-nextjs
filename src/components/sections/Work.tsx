"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import ProjectRow from "@/components/ui/ProjectRow";
import WorkCard from "@/components/ui/WorkCard";
import { staggerContainer, fadeUp } from "@/lib/motion";

export default function Work() {
  const featured = projects.find((p) => p.id === "onefleet");
  const earlier = projects.filter((p) => p.id !== "onefleet");

  return (
    <section id="work" className="bg-surface-secondary section-px section-py">
      <div className="content-max">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-end justify-between mb-16"
        >
          <motion.div variants={fadeUp}>
            <p className="eyebrow mb-4">Selected Work</p>
            <h2 className="text-4xl font-extralight text-ink-primary tracking-[-0.02em]">
              Case Studies
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="hidden md:block text-xs text-ink-secondary tracking-[0.04em] pb-1.5"
          >
            2014–Present
          </motion.p>
        </motion.div>

        {/* Featured */}
        {featured?.image && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mb-20"
          >
            <p className="eyebrow mb-5">Featured</p>
            <WorkCard
              featured
              priority
              href={featured.pageUrl ?? "/#work"}
              title={featured.title}
              subtitle={featured.subtitle}
              summary={featured.overview[0]}
              tags={featured.tags}
              stat={featured.primaryStat}
              image={featured.image}
            />
            {featured.evidence && (
              <p className="text-xs text-ink-secondary leading-relaxed mt-4 max-w-[640px]">
                <span className="text-ink-primary font-normal">How it was measured. </span>
                {featured.evidence}
              </p>
            )}
          </motion.div>
        )}

        {/* Deep dives */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mb-20"
        >
          <motion.div variants={fadeUp} className="mb-5">
            <p className="eyebrow">Deep dives</p>
            <p className="text-sm text-ink-secondary mt-2 max-w-[560px]">
              Three pieces of the work in detail: the problem, the decisions I made and
              rejected, and what is and isn&rsquo;t proven yet.
            </p>
          </motion.div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <motion.li key={cs.slug} variants={fadeUp}>
                <WorkCard
                  href={`/work/${cs.slug}`}
                  title={cs.title}
                  subtitle={cs.subtitle}
                  summary={cs.summary}
                  tags={cs.tags}
                  status={cs.status}
                  image={cs.image}
                />
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Platform & earlier work */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.p variants={fadeUp} className="eyebrow mb-5">
            Platform &amp; earlier work
          </motion.p>
          <motion.nav
            variants={staggerContainer}
            className="border-t border-border-light"
            aria-label="Platform and earlier projects"
          >
            {earlier.map((project) => (
              <motion.div key={project.id} variants={fadeUp}>
                <ProjectRow project={project} hideNum />
              </motion.div>
            ))}
          </motion.nav>
        </motion.div>
      </div>
    </section>
  );
}
