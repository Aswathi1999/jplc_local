"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const offerings = [
  {
    id: "01",
    title: "Cafe Concept Creation",
    description:
      "Full-service café concept development — from brand identity and spatial design to beverage menu curation and operational setup.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Beverage R&D & Menu Engineering",
    description:
      "Structured beverage research and development, menu innovation, and recipe engineering aligned with brand positioning and market demand.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Packaging & Retail Product Development",
    description:
      "Barrier packaging specification, retail product design, degassing valve integration, shelf-life validation, and consumer-ready presentation.",
    image:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Capsule Coffee & RTD Beverage Solutions",
    description:
      "Nespresso-compatible and proprietary capsule systems, cold brew formulation, and RTD beverage development from concept to co-pack.",
    image:
      "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "05",
    title: "Contract Manufacturing Partnerships",
    description:
      "OEM and white-label manufacturing partnerships for roasters, food service operators, and brands requiring scalable production capacity.",
    image:
      "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "06",
    title: "International Sourcing & Supplier Management",
    description:
      "Global green coffee sourcing, supplier qualification, traceability management, and import/export coordination across origin markets.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=85&auto=format&fit=crop",
  },
  {
    id: "07",
    title: "Brand Commercialization Strategies",
    description:
      "Go-to-market strategy, retail channel development, brand positioning, and commercialization planning for specialty coffee and beverage brands.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=85&auto=format&fit=crop",
  },
];

const scaleStats = [
  { label: "Production Lines", value: "12" },
  { label: "Capsule Formats", value: "8+" },
  { label: "Export Markets", value: "30+" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const contentFade: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.2, ease: "easeOut" },
  },
};

export function ManufacturingSection() {
  return (
    <section id="manufacturing" className="bg-[#F5E6D3] overflow-hidden">
      {/* ── CINEMATIC HEADER ─────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10 bg-[#F8921D]" />
            <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase">
              Manufacturing & Brand Development
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight max-w-lg">
              Production <span className="text-[#6B4035]">infrastructure</span>{" "}
              for ambitious coffee brands.
            </h2>
            <div className="max-w-sm">
              <p className="text-[#6B4035] text-base leading-relaxed mb-5">
                Our manufacturing arm operates as an invisible backbone for
                brands that demand quality without building their own production
                facilities.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-[#F8921D]" />
                <span className="text-[#421513] text-xs tracking-[0.25em] uppercase font-medium">
                  DMCC Certified Facility
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated gradient divider */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 h-px bg-gradient-to-r from-[#F8921D]/60 via-[#421513]/20 to-transparent"
        />
      </div>

      {/* ── ALTERNATING OFFERING ROWS ─────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {offerings.map((item, i) => {
          const imgLeft = i % 2 === 0;
          return (
            <div
              key={item.id}
              className={`flex flex-col ${imgLeft ? "lg:flex-row" : "lg:flex-row-reverse"} items-stretch border-b border-[#421513]/10 last:border-b-0`}
            >
              {/* ── Image panel ── */}
              <motion.div
                variants={imgLeft ? slideLeft : slideRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="group relative lg:w-[58%] h-[260px] lg:h-[300px] overflow-hidden flex-shrink-0"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  quality={85}
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Directional gradient overlay */}
                <div
                  className={`absolute inset-0 ${
                    imgLeft
                      ? "bg-gradient-to-r from-[#421513]/20 via-transparent to-[#F5E6D3]/30"
                      : "bg-gradient-to-l from-[#421513]/20 via-transparent to-[#F5E6D3]/30"
                  }`}
                />
                {/* Bottom fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/40 via-transparent to-transparent" />

                {/* Floating label */}
                <div
                  className={`absolute bottom-4 ${imgLeft ? "right-4" : "left-4"} bg-[#421513]/65 backdrop-blur-sm border border-[#F8921D]/20 rounded-sm px-3 py-1.5`}
                >
                  <p className="text-[#F8921D] text-[9px] font-mono tracking-widest uppercase">
                    {item.id} / 07
                  </p>
                </div>
              </motion.div>

              {/* ── Content panel ── */}
              <motion.div
                variants={contentFade}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className={`relative overflow-hidden flex flex-col justify-center py-10 ${
                  imgLeft ? "lg:pl-14 lg:pr-6" : "lg:pr-14 lg:pl-6"
                } min-h-[200px]`}
              >
                {/* Large ghost number */}
                <span
                  className={`absolute bottom-0 ${imgLeft ? "right-0" : "left-0"} text-[#421513]/[0.04] font-serif text-[150px] leading-none select-none font-bold pointer-events-none`}
                >
                  {item.id}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-5 h-px bg-[#F8921D]" />
                    <span className="text-[#F8921D] text-xs font-mono tracking-widest">
                      {item.id}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl lg:text-[1.75rem] text-[#421513] leading-snug mb-4 max-w-xs">
                    {item.title}
                  </h3>
                  <p className="text-[#6B4035] text-sm leading-relaxed max-w-xs">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* ── PRODUCTION SCALE CENTERPIECE ──────────────────── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-6 lg:mx-12 mt-12 mb-16 lg:mb-24"
      >
        <div className="relative h-[380px] lg:h-[460px] rounded-sm overflow-hidden">
          <Image
            src="/manufacturing.jpg"
            alt="Coffee production facility"
            fill
            quality={85}
            className="object-cover"
          />
          {/* Layered overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#421513]/92 via-[#421513]/65 to-[#421513]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/50 via-transparent to-[#421513]/20" />

          {/* Grain texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#F8921D 1px, transparent 1px), linear-gradient(90deg, #F8921D 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />

          {/* Ambient glow */}
          <div className="absolute bottom-0 left-1/3 w-96 h-40 bg-[#F8921D]/12 blur-3xl pointer-events-none" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center px-8 lg:px-16">
            <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              {/* Oversized number */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <p className="text-[#F8921D] text-xs font-mono tracking-widest uppercase mb-4">
                  Manufacturing Capacity
                </p>
                <div className="flex items-end gap-3 mb-3">
                  <span className="font-serif text-[80px] lg:text-[110px] text-[#F5E6D3] leading-none">
                    500+
                  </span>
                  <span className="font-serif text-4xl lg:text-5xl text-[#F8921D] mb-2 lg:mb-3">
                    MT
                  </span>
                </div>
                <p className="text-[#C4906A] text-sm tracking-wide">
                  Annual roasting, packaging & production capacity
                </p>
              </motion.div>

              {/* Glassmorphism stats card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
                viewport={{ once: true }}
                className="bg-[#421513]/60 backdrop-blur-md border border-[#F8921D]/30 rounded-sm p-8 lg:min-w-[260px]"
              >
                <p className="text-[#F8921D] text-[10px] font-mono tracking-widest uppercase mb-5">
                  Key Figures
                </p>
                <div className="flex flex-col gap-5">
                  {scaleStats.map((stat, i) => (
                    <div key={stat.label}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[#C4906A] text-[10px] uppercase tracking-widest">
                          {stat.label}
                        </span>
                        <span className="font-serif text-2xl text-[#F5E6D3]">
                          {stat.value}
                        </span>
                      </div>
                      {i < scaleStats.length - 1 && (
                        <div className="h-px bg-[#F8921D]/20" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Corner accent line */}
          <div className="absolute top-0 left-0 w-16 h-[2px] bg-[#F8921D]" />
          <div className="absolute top-0 left-0 w-[2px] h-16 bg-[#F8921D]" />
        </div>
      </motion.div>
    </section>
  );
}
