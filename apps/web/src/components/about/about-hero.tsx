"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { label: "Origins", value: "6+" },
  { label: "MT Capacity", value: "500+" },
  { label: "Markets", value: "30+" },
  { label: "Certified", value: "ISO" },
];

export function AboutHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1920&q=85&auto=format&fit=crop"
        alt="JPLC specialty coffee infrastructure"
        fill
        priority
        quality={85}
        className="object-cover object-center"
      />

      {/* Primary gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#421513]/95 via-[#421513]/75 to-[#421513]/50" />

      {/* Side gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#421513]/60 to-transparent" />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(248,146,29,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(248,146,29,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-32 lg:py-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#F8921D]/10 border border-[#F8921D]/25 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F8921D] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F8921D]" />
              </span>
              <span className="text-[#F8921D] text-xs font-medium tracking-[0.25em] uppercase">
                Specialty Coffee Infrastructure
              </span>
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl lg:text-7xl text-[#F5E6D3] leading-[0.95] tracking-tight mb-8"
          >
            A Modern Specialty Coffee
            <br />
            <span className="text-[#F8921D]">Infrastructure Company</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="text-[#C4906A] text-lg leading-relaxed max-w-2xl mb-12"
          >
            JPLC operates across sourcing, roasting, engineering, research,
            manufacturing, hospitality infrastructure, and coffee innovation for
            modern global markets.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#ecosystem"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#F8921D] text-white text-sm font-medium tracking-wide rounded-sm hover:bg-[#E07B10] transition-colors"
            >
              Explore Our Ecosystem
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#partnership"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#F5E6D3]/30 text-[#F5E6D3] text-sm font-medium tracking-wide rounded-sm hover:border-[#F8921D] hover:text-[#F8921D] transition-colors backdrop-blur-sm"
            >
              Partner With Us
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom stats bar */}
      <div className="absolute bottom-8 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center divide-x divide-[#F5E6D3]/10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 px-6 first:pl-0 last:pr-0"
              >
                <p className="text-[#9B7060] text-[10px] font-medium tracking-[0.2em] uppercase mb-1">
                  {stat.label}
                </p>
                <p className="font-serif text-2xl text-[#F8921D] leading-none">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator — centered dot bouncing above stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20"
      >
        <span className="text-[#F5E6D3]/30 text-[9px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-1.5 h-1.5 rounded-full bg-[#F8921D]/60"
        />
      </motion.div>
    </section>
  );
}
