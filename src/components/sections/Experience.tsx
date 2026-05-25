"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-surface-primary section-px section-py">
      <div className="content-max">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="eyebrow mb-3">Career</p>
            <h2 id="experience-heading" className="text-4xl font-extralight text-ink-primary">Experience</h2>
          </motion.div>

          <motion.ul
            variants={staggerContainer}
            className="border-t border-border-medium"
            role="list"
            aria-label="Work experience"
          >
            {experience.map((role) => (
              <motion.li
                key={role.id}
                variants={fadeUp}
                className="grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-2 md:gap-10 items-baseline py-5 border-b border-border-light"
              >
                {/* Period */}
                <p className="text-xs text-ink-secondary tracking-[-0.01em] md:pt-px">
                  {role.period}
                </p>

                {/* Role */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <p className="text-base font-normal text-ink-primary tracking-[-0.01em]">
                      {role.company}
                    </p>
                    {role.current && (
                      <span className="flex items-center gap-1.5 text-2xs text-ink-secondary uppercase tracking-[0.1em]">
                        <span className="w-1.5 h-1.5 rounded-full bg-status-open" aria-hidden="true" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ink-secondary tracking-[-0.01em]">
                    {role.title}
                    {role.location ? ` · ${role.location}` : ""}
                  </p>
                </div>

                {/* Impact — visible on all screens; right-aligned on desktop */}
                <p className="text-xs text-ink-secondary md:text-right md:whitespace-nowrap tracking-[-0.01em]">
                  {role.highlight}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
