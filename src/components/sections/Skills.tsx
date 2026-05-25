"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Skills() {
  return (
    <section id="skills" className="bg-surface-primary section-px section-py">
      <div className="content-max">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="eyebrow mb-3">Capabilities</p>
            <h2 className="text-4xl font-extralight text-ink-primary">What I bring</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-border-medium">
            {skills.map((group, i) => (
              <motion.div
                key={group.heading}
                variants={fadeUp}
                className={[
                  "py-10",
                  i === 0 ? "md:pr-16 md:border-r border-border-light" : "md:pl-16",
                ].join(" ")}
              >
                <p className="eyebrow mb-6">{group.heading}</p>
                <ul className="space-y-0" role="list">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="py-3 border-b border-border-light text-sm text-ink-secondary tracking-[-0.005em]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
