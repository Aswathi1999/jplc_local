"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const BG_IMAGE = "/heo_image.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D0400]">
      {/* ── BACKGROUND IMAGE ──────────────────────────────── */}
      <Image
        src={BG_IMAGE}
        alt="Industrial coffee roasting facility"
        fill
        priority
        quality={85}
        className="object-cover object-center"
        style={{ opacity: 0.85 }}
      />

      {/* ── OVERLAY STACK ─────────────────────────────────── */}

      {/* Primary cinematic gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.25) 45%, rgba(13,4,0,0.72))",
        }}
      />

      {/* Side vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.30) 0%, transparent 28%, transparent 72%, rgba(0,0,0,0.30) 100%)",
        }}
      />

      {/* Orange heat glow — bottom centre */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-[#F8921D] opacity-[0.13] blur-[110px] pointer-events-none" />

      {/* Copper ambient — upper right */}
      <div className="absolute -top-20 right-0 w-[550px] h-[500px] rounded-full bg-[#B87333] opacity-[0.09] blur-[130px] pointer-events-none" />

      {/* Centre spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#F8921D] opacity-[0.05] blur-[160px] pointer-events-none" />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Scan lines */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.03) 3px, rgba(255,255,255,0.03) 4px)",
        }}
      />

      {/* ── CONTENT ───────────────────────────────────────── */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-[#F8921D] text-xs font-medium tracking-[0.4em] uppercase mb-8"
        >
          JPLC Holdings &mdash; Global Coffee Infrastructure
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="font-serif text-5xl md:text-7xl lg:text-[90px] text-white leading-[1.04] tracking-tight mb-8"
        >
          Engineering the Future of{" "}
          <em className="not-italic text-[#F8921D]">Specialty Coffee</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="text-white text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-14"
        >
          JPLC operates across sourcing, roasting, engineering, research,
          manufacturing, hospitality infrastructure, and technical coffee
          innovation for modern global markets.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#ecosystem"
            className="inline-flex items-center justify-center px-9 py-4 bg-[#F8921D] text-white text-sm font-medium tracking-wide rounded-sm hover:bg-[#E07B10] transition-colors"
          >
            Explore Ecosystem
          </a>
          <a
            href="#partnership"
            className="inline-flex items-center justify-center px-9 py-4 border border-white/22 text-white text-sm font-medium tracking-wide rounded-sm hover:border-[#F8921D] hover:text-[#F8921D] transition-colors backdrop-blur-sm"
          >
            Partner With Us
          </a>
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ──────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.7, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
