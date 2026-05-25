"use client";

import { motion } from "framer-motion";
import { education } from "@/data/education";
import { fadeUp, staggerContainer } from "@/lib/motion";

// Per-index border + padding classes for 4 items in a 1-col / sm:2-col / lg:4-col grid.
// 1-col: border-b on all but last.
// sm (2-col): row 0=[0,1] row 1=[2,3]; border-r on left column (0,2); border-b on row-0 items (0,1).
// lg (4-col): border-r on all but last (0,1,2); no border-b.
const ITEM_CLASSES = [
  "border-b sm:border-r lg:border-b-0 border-border-light",           // i=0
  "border-b lg:border-b-0 lg:border-r border-border-light sm:pl-6",   // i=1
  "border-b sm:border-b-0 sm:border-r lg:border-r border-border-light lg:pl-6", // i=2
  "sm:pl-6",                                                           // i=3
] as const;

export default function Education() {
  return (
    <section id="education" className="bg-surface-primary section-px section-py">
      <div className="content-max">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="eyebrow mb-3">Credentials</p>
            <h2 className="text-4xl font-extralight text-ink-primary">
              Education &amp; Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-border-medium">
            {education.map((item, i) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className={`py-8 pr-6 ${ITEM_CLASSES[i]}`}
              >
                <p className="text-2xs text-ink-secondary uppercase tracking-[0.1em] mb-3">
                  {item.year}
                </p>
                <p className="text-sm font-medium text-ink-primary tracking-[-0.01em] mb-1 leading-snug">
                  {item.institution}
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {item.credential}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
