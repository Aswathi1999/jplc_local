"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export function MissionVision() {
  return (
    <section className="relative bg-[#421513] overflow-hidden">
      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,230,211,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,230,211,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Ambient orange glow — top right */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#F8921D] opacity-[0.07] blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-14 lg:mb-20"
        >
          Mission &amp; Vision
        </motion.p>

        {/* Two-panel grid with hairline divider */}
        <div className="grid lg:grid-cols-2 gap-px bg-[#F5E6D3]/[0.08]">
          {/* LEFT — Mission */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative p-10 lg:p-16 overflow-hidden bg-[#421513]"
          >
            {/* Decorative ghost letter */}
            <span
              className="absolute -bottom-8 -left-4 font-serif text-[180px] leading-none text-[#F5E6D3]/[0.04] select-none pointer-events-none"
              aria-hidden="true"
            >
              M
            </span>

            {/* Label */}
            <p className="text-[#F8921D] font-mono text-xs uppercase tracking-widest mb-8">
              Mission
            </p>

            {/* Quote */}
            <blockquote className="font-serif text-3xl lg:text-4xl text-[#F5E6D3] leading-snug">
              Deliver scalable specialty coffee ecosystems through innovation,
              engineering, and operational excellence.
            </blockquote>

            {/* Bottom accent bar */}
            <div className="absolute bottom-0 left-0 w-1/3 h-[2px] bg-[#F8921D]" />
          </motion.div>

          {/* RIGHT — Vision */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="relative p-10 lg:p-16 overflow-hidden bg-[#421513]"
          >
            {/* Decorative ghost letter */}
            <span
              className="absolute -bottom-8 -right-4 font-serif text-[180px] leading-none text-[#F5E6D3]/[0.04] select-none pointer-events-none"
              aria-hidden="true"
            >
              V
            </span>

            {/* Label */}
            <p className="text-[#F8921D] font-mono text-xs uppercase tracking-widest mb-8">
              Vision
            </p>

            {/* Quote */}
            <blockquote className="font-serif text-3xl lg:text-4xl text-[#F5E6D3] leading-snug">
              Build a globally recognized specialty coffee infrastructure
              company powered by research, technology, and enterprise coffee
              solutions.
            </blockquote>

            {/* Bottom accent bar */}
            <div className="absolute bottom-0 left-0 w-1/3 h-[2px] bg-[#F8921D]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
