"use client";

import { motion, type Variants } from "framer-motion";

const operations = [
  {
    id: "01",
    title: "Green Procurement",
    description:
      "Direct-trade sourcing, Q-grading, origin traceability, and green coffee supply management.",
    tag: "Sourcing",
  },
  {
    id: "02",
    title: "Roasting & Production",
    description:
      "Roast profile engineering, production roasting, batch consistency, and private label manufacturing.",
    tag: "Production",
  },
  {
    id: "03",
    title: "Research & Development",
    description:
      "Extraction science, sensory mapping, beverage innovation, and AI-assisted calibration systems.",
    tag: "R&D",
  },
  {
    id: "04",
    title: "Machine Engineering",
    description:
      "Espresso machine manufacturing, IoT diagnostics, thermal systems, and technical field services.",
    tag: "Engineering",
  },
  {
    id: "05",
    title: "Manufacturing",
    description:
      "OEM manufacturing, capsule systems, retail packaging, and brand commercialization.",
    tag: "Manufacturing",
  },
  {
    id: "06",
    title: "Distribution",
    description:
      "Regional wholesale, supply-chain coordination, inventory forecasting, and logistics management.",
    tag: "Logistics",
  },
  {
    id: "07",
    title: "Hospitality Solutions",
    description:
      "HoReCa supply, corporate beverage programs, event activations, and managed services.",
    tag: "Hospitality",
  },
  {
    id: "08",
    title: "Training & Education",
    description:
      "Barista certification, sensory training, brewing education, and professional coffee programs.",
    tag: "Training",
  },
];

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export function OperationsGrid() {
  return (
    <section className="bg-[#F5E6D3] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-4">
            Enterprise Operations
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-5">
            Eight pillars. One integrated ecosystem.
          </h2>
          <p className="text-[#6B4035] text-base leading-relaxed max-w-2xl mb-8">
            JPLC operates across the complete specialty coffee value chain —
            from origin procurement to enterprise deployment.
          </p>
          {/* Gradient divider */}
          <div className="h-px w-full bg-gradient-to-r from-[#F8921D] via-[#F8921D]/30 to-transparent" />
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {operations.map((op) => (
            <motion.div
              key={op.id}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm p-7 hover:border-[#F8921D]/50 hover:-translate-y-1 hover:shadow-md hover:bg-white/75 transition-all duration-300 overflow-hidden"
            >
              {/* Animated bottom bar */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500" />

              {/* Top row: number + tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#F8921D] font-mono text-xs">
                  {op.id}
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-sm bg-[#421513] text-[#F5E6D3] group-hover:bg-[#F8921D] group-hover:text-[#421513] transition-colors duration-300">
                  {op.tag}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#421513]/10 group-hover:bg-[#F8921D]/30 transition-colors duration-300 my-4" />

              {/* Title */}
              <h3 className="text-[#421513] text-sm font-medium mb-2 leading-snug group-hover:text-[#F8921D] transition-colors duration-300">
                {op.title}
              </h3>

              {/* Description */}
              <p className="text-[#6B4035] text-xs leading-relaxed group-hover:text-[#421513] transition-colors duration-300">
                {op.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
