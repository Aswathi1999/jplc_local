"use client";

import { motion, type Variants } from "framer-motion";

const areas = [
  "Coffee Extraction Science & Brew Optimization",
  "Roast Curve Analysis & Thermal Profiling",
  "Espresso Extraction Yield & TDS Analytics",
  "Flavor Chemistry & Sensory Mapping",
  "New Beverage Formulation & Innovation",
  "AI-Assisted Calibration & Predictive Maintenance",
  "Water Composition & Mineral Impact Studies",
  "Capsule, Pod & RTD Coffee R&D",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function ResearchSection() {
  return (
    <section
      id="research"
      className="py-16 lg:py-20 bg-[#421513] relative overflow-hidden"
    >
      {/* Orange ambient glow */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-[#F8921D] opacity-[0.08] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-[#F8921D] opacity-[0.04] blur-[100px] pointer-events-none" />

      {/* Lab grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#F8921D 1px, transparent 1px), linear-gradient(90deg, #F8921D 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-5">
              Research & Development
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#F5E6D3] leading-tight mb-6">
              Coffee science at the{" "}
              <span className="text-[#F8921D]">molecular level</span>
            </h2>
            <p className="text-[#C4906A] text-lg leading-relaxed mb-10">
              JPLC R&D combines sensory science, mechanical engineering,
              thermodynamics, software integration, and product innovation —
              developing proprietary methodologies that improve consistency,
              efficiency, and beverage quality at enterprise scale.
            </p>

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="space-y-3"
            >
              {areas.map((area) => (
                <motion.li
                  key={area}
                  variants={itemVariant}
                  className="flex items-start gap-3 text-[#D4B090] text-sm"
                >
                  <span className="mt-[6px] flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#F8921D]" />
                  {area}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right — metrics card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="relative bg-[#F5E6D3]/6 border border-[#F5E6D3]/10 rounded-sm p-10 overflow-hidden">
              <div className="absolute top-6 right-6 w-32 h-32 rounded-full border border-[#F8921D]/15" />
              <div className="absolute top-10 right-10 w-24 h-24 rounded-full border border-[#F8921D]/20" />
              <div className="absolute top-14 right-14 w-16 h-16 rounded-full border border-[#F8921D]/25" />

              <p className="text-[#F8921D] text-xs tracking-widest uppercase mb-8 font-mono">
                Active Research Programs
              </p>

              <div className="space-y-5">
                {[
                  { label: "Extraction Consistency", pct: 94 },
                  { label: "Thermal Profile Accuracy", pct: 98 },
                  { label: "Brew Calibration Precision", pct: 91 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[#D4B090] text-xs">
                        {item.label}
                      </span>
                      <span className="text-[#F8921D] text-xs font-mono">
                        {item.pct}%
                      </span>
                    </div>
                    <div className="h-px bg-[#F5E6D3]/8">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          ease: "easeOut",
                          delay: 0.3,
                        }}
                        className="h-px bg-gradient-to-r from-[#F8921D] to-[#F5C070]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#F5E6D3]/8 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-3xl text-[#F5E6D3] mb-1">47+</p>
                  <p className="text-[#9B7060] text-xs">Active R&D Projects</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#F5E6D3] mb-1">
                    2,000+
                  </p>
                  <p className="text-[#9B7060] text-xs">
                    Brew Calibrations Logged
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
