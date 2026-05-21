"use client";

import { motion, type Variants } from "framer-motion";

const infraCards = [
  {
    id: "01",
    title: "International Sourcing",
    description:
      "Direct-trade relationships across Ethiopia, Colombia, Brazil, Yemen, and Southeast Asian origins.",
  },
  {
    id: "02",
    title: "Coffee Logistics",
    description:
      "Temperature-controlled warehousing, customs clearance, and last-mile distribution across the MENA region.",
  },
  {
    id: "03",
    title: "Infrastructure Operations",
    description:
      "End-to-end operational management from green coffee receipt to finished product dispatch.",
  },
  {
    id: "04",
    title: "Global Ecosystem",
    description:
      "Partnerships with international roasters, distributors, and hospitality groups across 30+ markets.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function GlobalInfrastructure() {
  return (
    <section className="bg-[#F5E6D3] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#F8921D]/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16 relative z-10">
        {/* Header */}
        <div className="mb-12">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-4"
          >
            Global Infrastructure
          </motion.p>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-5 max-w-2xl"
          >
            Operating at the heart of the global coffee trade.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[#6B4035] text-base leading-relaxed max-w-md mb-8"
          >
            From DMCC Dubai to international origin markets — JPLC infrastructure
            connects sourcing, production, and distribution across the global
            specialty coffee ecosystem.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="h-px w-full bg-gradient-to-r from-[#F8921D]/50 via-[#421513]/15 to-transparent"
          />
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left col */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured DMCC card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white/45 backdrop-blur-sm border border-[#421513]/12 rounded-sm p-8 hover:bg-white/70 hover:border-[#F8921D]/35 transition-all duration-300"
            >
              <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-3">
                DMCC Coffee Centre
              </p>
              <h3 className="font-serif text-2xl text-[#421513] mb-4 leading-snug">
                Dubai Multi Commodities Centre
              </h3>
              <p className="text-[#6B4035] text-sm leading-relaxed mb-8">
                JPLC operates from the DMCC Coffee Centre — the world&apos;s
                largest coffee free zone, supporting roasting, warehousing,
                processing, packaging, and international coffee trade
                infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Free Zone", "DMCC Certified", "International Trade"].map(
                  (label) => (
                    <div key={label} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F8921D] flex-shrink-0" />
                      <span className="text-[#6B4035] text-[10px] tracking-widest uppercase font-mono">
                        {label}
                      </span>
                    </div>
                  )
                )}
              </div>
            </motion.div>

            {/* Active markets stat */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="border-t border-[#421513]/15 pt-6"
            >
              <p className="text-[#9B7060] text-xs tracking-[0.25em] uppercase font-mono mb-2">
                Active Markets
              </p>
              <p className="font-serif text-5xl text-[#F8921D] leading-none">
                30+
              </p>
            </motion.div>
          </div>

          {/* Right col */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infraCards.map((card) => (
              <motion.div
                key={card.id}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm p-6 hover:border-[#F8921D]/50 hover:bg-white/75 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

                <span className="block text-[#F8921D] font-mono text-xs mb-4">
                  {card.id}
                </span>
                <h4 className="text-[#421513] text-sm font-medium mb-3 leading-snug group-hover:text-[#F8921D] transition-colors duration-300">
                  {card.title}
                </h4>
                <p className="text-[#6B4035] text-xs leading-relaxed group-hover:text-[#421513] transition-colors duration-300">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
