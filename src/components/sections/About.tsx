"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function About() {
  return (
    <section id="about" className="bg-surface-primary section-px section-py">
      <div className="content-max">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeUp}>
            <p className="eyebrow mb-5">About</p>
            <h2 className="text-4xl font-extralight text-ink-primary mb-8 leading-tight max-w-[640px]">
              Design that shapes systems, not just surfaces.
            </h2>
            <div className="space-y-5 text-base text-ink-secondary font-light leading-relaxed max-w-[560px]">
              <p>
                I&rsquo;m a design leader with{" "}
                <strong className="text-ink-primary font-normal">13 years</strong>{" "}
                building and scaling enterprise products across BFSI, fintech, and SaaS.
                My work sits at the intersection of complex systems and real human
                workflows — I think most clearly when the problem is genuinely hard.
              </p>
              <p>
                I&rsquo;m most effective when design has a seat at the product table from
                the start: shaping strategy, not just delivering screens. I&rsquo;ve led
                teams, built systems, and worked across Europe and APAC at companies
                where the stakes and constraints were real.
              </p>
              <p>
                Currently leading UX for bp&rsquo;s EU Fleet platform. Previously NICE,
                FIS, Infosys, and Cognizant.
              </p>
              <p className="text-sm text-ink-secondary pt-1">
                Specialist areas: design systems architecture, compliance &amp; regulatory
                UX, enterprise platform strategy.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
