"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const standards = [
  {
    code: "HACCP",
    name: "HACCP & ISO-Aligned Production Standards",
    description:
      "HACCP and ISO-aligned production standards covering biological, chemical, and physical hazard prevention across all processing stages.",
  },
  {
    code: "SCA",
    name: "Extraction Yield & Brew-Ratio Validation",
    description:
      "SCA cupping protocols, green grading standards, extraction yield validation, and brew-ratio compliance metrics across all production batches.",
  },
  {
    code: "UAE",
    name: "UAE Municipality & Food-Safety Compliance",
    description:
      "Full UAE municipality and food-safety compliance across all production, storage, and distribution operations.",
  },
  {
    code: "CERT",
    name: "Import/Export Certification Support",
    description:
      "End-to-end import/export certification support including customs documentation, origin traceability, and international regulatory compliance.",
  },
];

const metrics = [
  {
    label: "Roast Curve Analytics & Production Data Logging",
    value: "Real-time",
  },
  { label: "Moisture, Density & Water Activity Testing", value: "±0.2%" },
  { label: "Shelf-Life Validation", value: "Batch-level" },
  { label: "Packaging Integrity Analysis", value: "100%" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export function QualitySection() {
  return (
    <section id="quality" className="bg-[#F5E6D3] relative overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[#F8921D]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#421513]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #421513 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── HERO HEADER ──────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-12">
        {/* Faded watermark word */}
        <span className="absolute top-4 left-4 lg:left-8 text-[#421513]/[0.04] font-serif text-[120px] lg:text-[200px] leading-none select-none font-bold pointer-events-none whitespace-nowrap">
          QUALITY
        </span>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Heading + badges */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-4">
              Quality Assurance & Compliance
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-6">
              Standards that don&apos;t compromise.{" "}
              <span className="text-[#6B4035]">
                Systems that don&apos;t fail.
              </span>
            </h2>

            {/* Certification badge row */}
            <div className="flex flex-wrap gap-2">
              {["HACCP", "ISO 22000", "SCA", "UAE"].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] border border-[#F8921D]/40 text-[#F8921D] bg-[#F8921D]/8 px-3 py-1.5 rounded-sm font-mono tracking-widest"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Subheading / description */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-[#6B4035] text-base leading-relaxed mb-6">
              Every batch, every process, every shipment — measured against the
              world&apos;s most rigorous food-safety and specialty coffee
              standards.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-[#F8921D]" />
              <span className="text-[#421513] text-xs tracking-[0.25em] uppercase font-medium">
                ISO Compliant Facility
              </span>
            </div>
          </motion.div>
        </div>

        {/* Gradient divider */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-12 h-px bg-gradient-to-r from-[#F8921D]/50 via-[#421513]/15 to-transparent"
        />
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ── LEFT: Certifications ─────────────────────── */}
          <div>
            <p className="text-[#9B7060] text-xs font-mono tracking-widest uppercase mb-6">
              Certifications & Frameworks
            </p>
            <div className="space-y-4">
              {standards.map((s) => (
                <motion.div
                  key={s.code}
                  variants={itemVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm p-6 hover:border-[#F8921D]/50 hover:-translate-y-0.5 hover:bg-white/75 hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                  {/* Left accent sweep */}
                  <div className="absolute left-0 top-0 w-[3px] h-0 bg-[#F8921D] group-hover:h-full transition-all duration-400 rounded-r-sm" />
                  {/* Bottom bar */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

                  <div className="flex gap-5 items-start">
                    {/* Code badge */}
                    <div className="flex-shrink-0 w-14 h-14 bg-[#421513] group-hover:bg-[#F8921D] rounded-sm flex items-center justify-center transition-colors duration-300">
                      <span className="text-[#F8921D] group-hover:text-[#421513] text-[10px] font-mono tracking-wider font-bold transition-colors duration-300">
                        {s.code}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[#421513] text-sm font-medium mb-1.5 leading-snug group-hover:text-[#F8921D] transition-colors duration-300">
                        {s.name}
                      </h3>
                      <p className="text-[#6B4035] text-xs leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Metrics + Food Safety ─────────────── */}
          <div>
            <p className="text-[#9B7060] text-xs font-mono tracking-widest uppercase mb-6">
              Performance Benchmarks
            </p>

            {/* Dashboard metrics */}
            <div className="space-y-3 mb-6">
              {metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  variants={itemVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm px-6 py-5 hover:border-[#F8921D]/35 hover:bg-white/75 transition-all duration-300 overflow-hidden"
                >
                  {/* Bottom bar */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F8921D] animate-pulse flex-shrink-0" />
                      <span className="text-[#6B4035] text-sm leading-snug">
                        {metric.label}
                      </span>
                    </div>
                    <span className="font-serif text-2xl text-[#421513] flex-shrink-0 group-hover:text-[#F8921D] transition-colors duration-300">
                      {metric.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Food Safety Feature Card */}
            <motion.div
              variants={itemVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="relative rounded-sm overflow-hidden h-[200px]"
            >
              <Image
                src="/manufacturing.jpg"
                alt="Food safety operations"
                fill
                quality={85}
                className="object-cover"
              />
              {/* Dark luxury overlay */}
              <div className="absolute inset-0 bg-[#421513]/88" />
              {/* Amber glow border */}
              <div className="absolute inset-0 border border-[#F8921D]/40 rounded-sm pointer-events-none" />
              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-12 h-[2px] bg-[#F8921D]" />
              <div className="absolute bottom-0 right-0 w-[2px] h-12 bg-[#F8921D]" />
              {/* Bottom-right glow */}
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#F8921D]/12 blur-2xl pointer-events-none" />

              <div className="absolute inset-0 p-7 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F8921D] animate-pulse" />
                  <p className="text-[#F8921D] text-[10px] font-mono tracking-widest uppercase">
                    Food Safety First
                  </p>
                </div>
                <p className="text-[#F5E6D3] text-sm leading-relaxed max-w-sm">
                  Every JPLC production batch undergoes moisture testing,
                  packaging validation, and sensory QA before leaving our
                  facilities. No exceptions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
