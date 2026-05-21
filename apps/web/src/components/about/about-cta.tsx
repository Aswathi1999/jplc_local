"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export function AboutCta() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1920&q=85&auto=format&fit=crop"
        alt="JPLC coffee partnership"
        fill
        quality={85}
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#421513]/90" />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,230,211,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,230,211,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Ambient glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#F8921D]/10 blur-3xl pointer-events-none" />

      {/* Corner accent — top left */}
      <div className="absolute top-8 left-8 pointer-events-none">
        <div className="w-8 h-px bg-[#F8921D]" />
        <div className="w-px h-8 bg-[#F8921D] mt-0" />
      </div>

      {/* Corner accent — bottom right */}
      <div className="absolute bottom-8 right-8 pointer-events-none">
        <div className="w-px h-8 bg-[#F8921D] ml-auto" />
        <div className="w-8 h-px bg-[#F8921D]" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20 text-center relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-6"
          >
            Ready to Scale?
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-serif text-5xl lg:text-6xl text-[#F5E6D3] leading-tight mb-6"
          >
            Partner With JPLC
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="text-[#9B7060] text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Join the companies and brands building their coffee infrastructure
            with JPLC — from single-outlet deployments to enterprise-scale
            programmes.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="mailto:hello@jplc.com"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#F8921D] text-white text-sm font-medium uppercase tracking-widest rounded-sm hover:bg-[#E07B10] transition-colors duration-200"
            >
              Contact Us
            </a>
            <a
              href="#partnership"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#F5E6D3]/30 text-[#F5E6D3] text-sm font-medium uppercase tracking-widest rounded-sm hover:border-[#F8921D] hover:text-[#F8921D] transition-colors duration-200"
            >
              Partnership Inquiry
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
