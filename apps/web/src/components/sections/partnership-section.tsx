"use client";

import { motion, type Variants } from "framer-motion";

const partnerTypes = [
  "Coffee Brands & Roasters",
  "Hospitality Groups",
  "F&B Operators",
  "Technology Partners",
  "Investment & Ventures",
  "Institutional Buyers",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const chipVariant: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export function PartnershipSection() {
  return (
    <section
      id="partnership"
      className="py-16 lg:py-20 bg-[#F5E6D3] relative overflow-hidden"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F8921D] to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-6"
        >
          Enterprise Collaboration
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-4xl lg:text-6xl xl:text-7xl text-[#421513] leading-tight mb-8"
        >
          Build the future of coffee{" "}
          <em className="not-italic text-[#F8921D]">with us</em>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#6B4035] text-lg leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Whether you are scaling a coffee brand, deploying hospitality
          infrastructure, or seeking a manufacturing partner — JPLC is built to
          be the invisible engine behind your operation.
        </motion.p>

        {/* Partner type chips */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {partnerTypes.map((type) => (
            <motion.span
              key={type}
              variants={chipVariant}
              className="text-[#6B4035] text-xs border border-[#421513]/15 rounded-full px-4 py-2 hover:border-[#F8921D]/50 hover:text-[#F8921D] transition-colors"
            >
              {type}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="mailto:partnerships@jplc.com"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#421513] text-[#F5E6D3] text-sm font-medium tracking-wide rounded-sm hover:bg-[#5A1C1A] transition-colors"
          >
            Contact Us
          </a>
          <a
            href="mailto:partnerships@jplc.com"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 border border-[#F8921D] text-[#F8921D] text-sm font-medium tracking-wide rounded-sm hover:bg-[#F8921D] hover:text-white transition-colors"
          >
            Partnership Inquiry
          </a>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#421513]/15 to-transparent" />
    </section>
  );
}
