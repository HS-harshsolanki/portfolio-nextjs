"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bg-surface-dark section-px"
      style={{ paddingTop: "clamp(96px,12vw,160px)", paddingBottom: "clamp(80px,10vw,128px)" }}
    >
      <div className="content-max">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-16"
        >
          {/* Heading */}
          <motion.div variants={fadeUp}>
            <p className="text-2xs text-ink-inverse-2 uppercase tracking-[0.12em] mb-8">
              Let&rsquo;s work together
            </p>
            <h2 className="text-4xl font-extralight text-ink-inverse leading-tight mb-3">
              Let&rsquo;s make something
              <br />
              worth making.
            </h2>
            <p className="text-sm text-ink-inverse-2 font-light max-w-[400px] leading-relaxed">
              Based in Pune. Open to Design Director, Principal Designer, and
              Lead roles in London &amp; EU.
            </p>
          </motion.div>

          {/* Email — the signature moment.
              Wraps on small screens via overflow-wrap; no truncation. */}
          <motion.div variants={fadeUp}>
            <a
              href="mailto:harsh.solanki17@gmail.com"
              className={[
                "block font-extralight text-ink-inverse",
                "text-3xl sm:text-4xl md:text-5xl",
                "tracking-[-0.03em] leading-tight",
                "border-b border-ink-inverse-3 pb-8",
                "hover:text-accent transition-colors duration-200",
                "break-all sm:break-normal",
              ].join(" ")}
            >
              harsh.solanki17@gmail.com
            </a>
          </motion.div>

          {/* Secondary links */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-8 flex-wrap"
          >
            <a
              href="https://www.linkedin.com/in/harshsolanki-hs/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-inverse-2 hover:text-ink-inverse transition-colors duration-200 tracking-[-0.01em] border-b border-transparent hover:border-ink-inverse-3 pb-px min-h-[44px] flex items-center"
              aria-label="View LinkedIn profile (opens in new tab)"
            >
              LinkedIn
              <span aria-hidden="true"> ↗</span>
            </a>
            <a
              href="/HarshSolanki_Resume.pdf"
              download
              className="text-sm text-ink-inverse-2 hover:text-ink-inverse transition-colors duration-200 tracking-[-0.01em] border-b border-transparent hover:border-ink-inverse-3 pb-px min-h-[44px] flex items-center"
              aria-label="Download resume as PDF"
            >
              Download Resume
              <span aria-hidden="true"> ↗</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
