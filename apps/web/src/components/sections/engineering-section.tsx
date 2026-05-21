"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const capabilities = [
  {
    id: "01",
    title: "Espresso Machine Engineering",
    description:
      "Espresso machine engineering and product development, commercial coffee machine manufacturing, PID-controlled extraction systems, and flow-rate and pressure profiling calibration.",
    tag: "Hardware",
  },
  {
    id: "02",
    title: "Thermal & Pressure Systems",
    description:
      "Hydraulic and thermodynamic system optimisation, boiler pressure and temperature stability engineering, group head thermal management, and multi-boiler architecture development.",
    tag: "Thermodynamics",
  },
  {
    id: "03",
    title: "Grinder & Flow Engineering",
    description:
      "Integrated grinder engineering and burr geometry optimisation, flow-rate and pressure profiling calibration, and energy-efficient heating system design.",
    tag: "Mechanical",
  },
  {
    id: "04",
    title: "IoT Diagnostics & Firmware",
    description:
      "Smart telemetry and IoT-enabled machine diagnostics, firmware development and machine interface programming, and automatic cleaning and maintenance system integration.",
    tag: "Software",
  },
  {
    id: "05",
    title: "Water & Filtration Systems",
    description:
      "Water filtration, mineral balancing, and TDS optimisation — engineering precise water composition for consistent extraction quality across all machine types.",
    tag: "Chemistry",
  },
  {
    id: "06",
    title: "Prototyping & Field Services",
    description:
      "Custom café equipment fabrication and prototyping, preventive maintenance engineering programmes, technical field-service infrastructure, and spare-parts logistics and lifecycle support.",
    tag: "Operations",
  },
];

const specs = [
  { label: "Pressure Range", value: "6–12 bar" },
  { label: "Temp Precision", value: "±0.1 °C" },
  { label: "TDS Optimisation", value: "100–250 ppm" },
  { label: "Flow Rate Control", value: "1–6 ml/s" },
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
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function EngineeringSection() {
  return (
    <section id="engineering" className="bg-[#F5E6D3] relative">
      {/* ── HEADER ───────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-20 pb-8">
        <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-3">
          Coffee Machine Engineering & Technical Services
        </p>
        <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-5">
          Industrial precision,{" "}
          <span className="text-[#6B4035]">applied to every gram.</span>
        </h2>
        <p className="text-[#6B4035] text-base leading-relaxed max-w-xl mb-4">
          JPLC Engineering bridges industrial manufacturing methodology with
          specialty coffee precision — designing, testing, and deploying systems
          that operate reliably at enterprise scale.
        </p>
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-[#F8921D]" />
          <span className="text-[#F8921D] text-xs tracking-[0.25em] uppercase font-medium">
            ISO Compliant Facility
          </span>
        </div>
      </div>

      {/* ── CINEMATIC IMAGE BANNER ────────────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative h-[300px] lg:h-[420px] mx-6 lg:mx-12 rounded-sm overflow-hidden"
      >
        <Image
          src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=1920&q=85&auto=format&fit=crop"
          alt="Coffee machine engineering"
          fill
          quality={85}
          className="object-cover object-center"
        />
        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#421513]/85 via-[#421513]/40 to-[#421513]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/80 via-transparent to-[#421513]/30" />

        {/* Measurement grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#F8921D 1px, transparent 1px), linear-gradient(90deg, #F8921D 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Technical callout — left */}
        <div className="absolute left-8 lg:left-12 bottom-8 lg:bottom-12">
          <p className="text-[#F8921D] text-xs font-mono tracking-widest uppercase mb-2">
            Engineering Lab
          </p>
          <p className="font-serif text-2xl lg:text-3xl text-[#F5E6D3] leading-tight max-w-xs">
            Where thermodynamics meets specialty coffee
          </p>
        </div>

        {/* Spec badges — right */}
        <div className="absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-3">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center gap-3 bg-[#421513]/70 backdrop-blur-sm border border-[#F8921D]/25 rounded-sm px-4 py-2.5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#F8921D]" />
              <div>
                <p className="text-[#9B7060] text-[9px] tracking-widest uppercase leading-none mb-0.5">
                  {spec.label}
                </p>
                <p className="text-[#F5E6D3] text-xs font-mono font-medium">
                  {spec.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── CAPABILITY CARDS ──────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-16 lg:pb-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {capabilities.map((cap) => (
            <motion.div
              key={cap.id}
              variants={cardVariant}
              className="group relative bg-[#421513] border border-[#421513] rounded-sm p-7 hover:border-[#F8921D]/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md"
            >
              {/* Animated bottom bar */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

              {/* Corner glow */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#F8921D]/12 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Top row */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[#F8921D] text-xs font-mono">
                  {cap.id}
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase text-[#F8921D] bg-[#F8921D]/10 px-2 py-1 rounded-sm group-hover:bg-[#F8921D]/20 transition-colors">
                  {cap.tag}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#F5E6D3]/10 group-hover:bg-[#F8921D]/30 transition-colors mb-5" />

              <h3 className="text-[#F5E6D3] text-sm font-medium mb-3 leading-snug group-hover:text-[#F8921D] transition-colors duration-300">
                {cap.title}
              </h3>
              <p className="text-[#9B7060] text-xs leading-relaxed group-hover:text-[#F5E6D3] transition-colors duration-300">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
