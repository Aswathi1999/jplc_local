"use client";

import { motion, type Variants } from "framer-motion";

const nodes = [
  {
    region: "UAE / DMCC",
    role: "Global Headquarters & Free Zone Operations",
    marker: "top-[30%] left-[56%]",
  },
  {
    region: "East Africa",
    role: "Green Coffee Procurement & Sourcing",
    marker: "top-[52%] left-[57%]",
  },
  {
    region: "South America",
    role: "Arabica Origin Partnerships",
    marker: "top-[62%] left-[28%]",
  },
  {
    region: "Southeast Asia",
    role: "Robusta Procurement & Processing",
    marker: "top-[50%] left-[76%]",
  },
  {
    region: "Europe",
    role: "Distribution & Hospitality Markets",
    marker: "top-[22%] left-[48%]",
  },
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
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function GlobalSection() {
  return (
    <section
      id="global"
      className="py-16 lg:py-20 bg-[#F5E6D3] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
          <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-5">
            Global Infrastructure
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-5">
            Operations spanning four continents
          </h2>
          <p className="text-[#6B4035] text-lg leading-relaxed">
            Anchored at the DMCC Coffee Centre in Dubai, JPLC operates a global
            sourcing, roasting, and distribution network built for enterprise
            reliability.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Nodes list */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="divide-y divide-[#421513]/10"
          >
            {nodes.map((node) => (
              <motion.div
                key={node.region}
                variants={itemVariant}
                className="flex gap-5 py-7 group"
              >
                <div className="flex-shrink-0 mt-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#F8921D] group-hover:ring-4 ring-[#F8921D]/20 transition-all" />
                </div>
                <div>
                  <h3 className="text-[#421513] text-sm font-medium mb-1">
                    {node.region}
                  </h3>
                  <p className="text-[#6B4035] text-sm">{node.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* DMCC callout */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="relative bg-[#421513] rounded-sm p-10 overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-[#F8921D]/25 rounded-sm" />

              <p className="text-[#F8921D] text-xs tracking-widest uppercase font-medium mb-6">
                DMCC Coffee Centre — Dubai
              </p>

              <h3 className="font-serif text-3xl text-[#F5E6D3] mb-5 leading-snug">
                The world&apos;s most advanced free zone for coffee trade
              </h3>

              <p className="text-[#C4906A] text-sm leading-relaxed mb-8">
                The DMCC Coffee Centre supports roasting, warehousing,
                processing, packaging, training, and international coffee trade
                infrastructure within Dubai&apos;s specialty coffee ecosystem —
                serving as the operational hub for JPLC&apos;s global supply
                chain and distribution network.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#F5E6D3]/10">
                {[
                  { val: "150+", desc: "Countries of Trade Access" },
                  { val: "24/7", desc: "Roasting Operations" },
                ].map((s) => (
                  <div key={s.desc}>
                    <p className="font-serif text-3xl text-[#F5E6D3] mb-1">
                      {s.val}
                    </p>
                    <p className="text-[#9B7060] text-xs">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
