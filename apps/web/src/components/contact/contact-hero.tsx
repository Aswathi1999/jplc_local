"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

export function ContactHero() {
  return (
    <section className="relative min-h-[65vh] flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=85&auto=format&fit=crop"
        alt="JPLC contact — specialty coffee professionals"
        fill
        priority
        quality={85}
        className="object-cover object-center"
      />

      {/* Overlay 1: vertical gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#421513]/90 via-[#421513]/75 to-[#421513]/90" />

      {/* Overlay 2: horizontal gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#421513]/50 to-transparent" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#F8921D 1px, transparent 1px), linear-gradient(90deg, #F8921D 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#F8921D]/[0.08] rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      {/* Top-left corner accent */}
      <div className="absolute top-0 left-0 w-16 h-[2px] bg-[#F8921D]" />
      <div className="absolute top-0 left-0 w-[2px] h-16 bg-[#F8921D]" />

      {/* Bottom-right corner accent */}
      <div className="absolute bottom-0 right-0 w-16 h-[2px] bg-[#F8921D]" />
      <div className="absolute bottom-0 right-0 w-[2px] h-16 bg-[#F8921D]" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <div className="w-8 h-px bg-[#F8921D]" />
            <span className="text-[#F8921D] text-xs font-mono tracking-[0.3em] uppercase">
              Contact JPLC
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl lg:text-7xl text-[#F5E6D3] leading-[0.92] mt-6 mb-6"
          >
            Get In Touch
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="text-[#C4906A] text-lg leading-relaxed max-w-2xl"
          >
            Whether you&apos;re exploring a partnership, registering for training,
            or enquiring about our supply and engineering services — we&apos;d love
            to hear from you.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
