"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const solutions = [
  {
    title: "Wholesale Coffee Bean Distribution",
    description:
      "Regional and international wholesale coffee bean distribution with temperature-controlled logistics, inventory management platforms, and reliable supply continuity.",
    image:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=200&q=80&auto=format&fit=crop",
  },
  {
    title: "HoReCa Supply Solutions",
    description:
      "Full-service supply programmes for hotels, restaurants, and cafés — from green bean sourcing to finished product delivery with dedicated account management.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=200&q=80&auto=format&fit=crop",
  },
  {
    title: "Office Coffee Systems & Managed Beverage Programs",
    description:
      "Turnkey office coffee systems and managed beverage programmes for corporate campuses, co-working spaces, and multi-site enterprise environments.",
    image:
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=200&q=80&auto=format&fit=crop",
  },
  {
    title: "Corporate Coffee Infrastructure Deployment",
    description:
      "End-to-end corporate coffee infrastructure deployment — equipment provisioning, installation, technical support, and ongoing service management at scale.",
    image:
      "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=200&q=80&auto=format&fit=crop",
  },
  {
    title: "Event Coffee Activations & Mobile Solutions",
    description:
      "Mobile coffee solutions and event activations for exhibitions, corporate launches, trade shows, and premium hospitality experiences.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=200&q=80&auto=format&fit=crop",
  },
  {
    title: "Inventory Forecasting & Supply-Chain Coordination",
    description:
      "Data-driven demand planning, replenishment systems, and supply-chain coordination to minimise waste and ensure consistent product availability across all accounts.",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&q=80&auto=format&fit=crop",
  },
];

const stats = [
  { value: "6", label: "Markets" },
  { value: "500+", label: "Partners" },
  { value: "24h", label: "Delivery" },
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
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function HospitalitySection() {
  return (
    <section
      id="hospitality"
      className="bg-[#F5E6D3] relative overflow-hidden py-16 lg:py-24"
    >
      {/* Ambient glow */}
      <div className="absolute top-16 left-0 w-[480px] h-[480px] bg-[#F8921D]/7 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[360px] h-[360px] bg-[#421513]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* ── HEADER ───────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 lg:mb-16"
        >
          <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-4">
            Hospitality & Supply Chain
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight">
              End-to-end beverage
              <br />
              infrastructure
            </h2>
            <p className="text-[#6B4035] text-base leading-relaxed max-w-sm lg:text-right">
              JPLC Hospitality powers the behind-the-scenes operations that keep
              coffee programs running at scale — from procurement and logistics
              to on-site deployment and service continuity.
            </p>
          </div>
          <div className="mt-8 h-px bg-gradient-to-r from-[#F8921D]/50 via-[#421513]/15 to-transparent" />
        </motion.div>

        {/* ── MAIN GRID ────────────────────────────────────── */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* ── LEFT COLUMN ──────────────────────────────── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 relative"
          >
            {/* Vertical accent line */}
            <div className="absolute -left-5 top-0 h-2/3 w-px bg-gradient-to-b from-[#F8921D] via-[#F8921D]/30 to-transparent" />

            {/* Pulse badge */}
            <div className="inline-flex items-center gap-3 border border-[#F8921D]/35 rounded-sm px-5 py-3 mb-8 bg-white/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-[#F8921D] animate-pulse" />
              <span className="text-[#421513] text-xs tracking-widest uppercase font-medium">
                Active in 6 markets
              </span>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/45 backdrop-blur-sm border border-[#421513]/10 rounded-sm px-4 py-4 hover:bg-white/70 hover:border-[#F8921D]/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <p className="font-serif text-2xl text-[#F8921D] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[#6B4035] text-[10px] tracking-widest uppercase leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Image collage */}
            <div className="relative pb-6 pr-4">
              {/* Main image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative h-[300px] lg:h-[340px] rounded-sm overflow-hidden shadow-lg"
              >
                <Image
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85&auto=format&fit=crop"
                  alt="Coffee supply chain operations"
                  fill
                  quality={85}
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/70 via-[#421513]/15 to-transparent" />

                {/* Inner callout */}
                <div className="absolute bottom-5 left-5">
                  <p className="text-[#F8921D] text-[10px] font-mono tracking-widest uppercase mb-1">
                    Supply Network
                  </p>
                  <p className="font-serif text-[#F5E6D3] text-base leading-snug">
                    Precision logistics,
                    <br />
                    every delivery.
                  </p>
                </div>

                {/* Top-right label */}
                <div className="absolute top-4 right-4 bg-[#421513]/60 backdrop-blur-sm border border-[#F8921D]/20 rounded-sm px-3 py-1.5">
                  <p className="text-[#F5E6D3] text-[9px] font-mono tracking-widest uppercase">
                    B2B Operations
                  </p>
                </div>
              </motion.div>

              {/* Floating overlay card */}
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="absolute -bottom-2 -right-2 w-36 h-28 rounded-sm overflow-hidden shadow-xl border-[3px] border-[#F5E6D3]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=300&q=80&auto=format&fit=crop"
                  alt="HoReCa hospitality service"
                  fill
                  quality={80}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#421513]/20" />
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full border-2 border-[#F8921D]/40 bg-[#F8921D]/10" />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <button className="group flex-1 flex items-center justify-center gap-2.5 bg-[#421513] text-[#F5E6D3] text-xs font-medium tracking-widest uppercase px-6 py-4 rounded-sm hover:bg-[#F8921D] transition-colors duration-300">
                <span>Become a Partner</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button className="group flex-1 flex items-center justify-center gap-2.5 border border-[#421513]/30 text-[#421513] text-xs font-medium tracking-widest uppercase px-6 py-4 rounded-sm hover:border-[#F8921D] hover:text-[#F8921D] transition-colors duration-300">
                <span>Request a Quote</span>
              </button>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN — Solution Cards ──────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-3 flex flex-col gap-3"
          >
            {solutions.map((solution, i) => (
              <motion.div
                key={solution.title}
                variants={cardVariant}
                className="group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm overflow-hidden hover:bg-white/75 hover:border-[#F8921D]/35 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-stretch">
                  {/* Image thumbnail */}
                  <div className="relative w-[110px] flex-shrink-0 overflow-hidden">
                    <Image
                      src={solution.image}
                      alt={solution.title}
                      fill
                      quality={75}
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#421513]/35 group-hover:bg-[#421513]/10 transition-colors duration-300" />
                    {/* Vertical orange line on image edge */}
                    <div className="absolute top-0 right-0 w-[2px] h-0 bg-[#F8921D] group-hover:h-full transition-all duration-500" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 px-5 py-4 relative min-w-0">
                    {/* Animated bottom bar */}
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

                    {/* Arrow icon */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 translate-x-3 group-hover:translate-x-0 transition-all duration-300">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="#F8921D"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <span className="text-[#421513]/30 font-mono text-[10px] block mb-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[#421513] text-sm font-medium mb-1.5 leading-snug group-hover:text-[#F8921D] transition-colors duration-300 pr-6">
                      {solution.title}
                    </h3>
                    <p className="text-[#6B4035] text-xs leading-relaxed pr-7">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
