"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectRow from "@/components/ui/ProjectRow";
import { staggerContainer, fadeUp } from "@/lib/motion";

export default function Work() {
  return (
    <section
      id="work"
      className="bg-surface-secondary section-px section-py"
    >
      <div className="content-max">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-end justify-between mb-20"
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
            2019–Present
          </motion.p>
        </motion.div>

        {/* Project list */}
        <motion.nav
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="border-t border-border-light"
          aria-label="Selected projects"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={fadeUp}>
              <ProjectRow project={project} />
            </motion.div>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
