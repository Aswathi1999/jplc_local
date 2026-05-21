"use client";

import { motion, type Variants } from "framer-motion";

const programmes = [
  {
    title: "Barista Certification",
    level: "Foundation — Advanced",
    status: "Launching Q3 2025",
  },
  {
    title: "Brewing Techniques Masterclass",
    level: "All Levels",
    status: "Launching Q3 2025",
  },
  {
    title: "Roasting Education",
    level: "Intermediate — Expert",
    status: "Launching Q4 2025",
  },
  {
    title: "Sensory Evaluation & Cupping",
    level: "Foundation — Advanced",
    status: "Launching Q3 2025",
  },
  {
    title: "Hospitality Coffee Operations",
    level: "Professional",
    status: "Launching Q4 2025",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const rowVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function TrainingSection() {
  return (
    <section
      id="training"
      className="bg-[#F5E6D3] py-20 lg:py-28 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── TOP DIVIDER ──────────────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-[#421513]/20 via-[#421513]/10 to-transparent mb-16"
        />

        {/* ── MAIN GRID ────────────────────────────────────── */}
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">

          {/* LEFT — Heading + Description */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-5">
              Coffee Training & Education
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-6">
              The JPLC Coffee Academy
            </h2>
            <p className="text-[#6B4035] text-base leading-relaxed mb-10">
              A world-class training environment designed for professionals who
              want to deepen their craft — from first-time baristas to seasoned
              roast masters seeking advanced calibration expertise.
            </p>

            <div className="inline-flex items-center gap-3 border border-[#421513]/20 rounded-sm px-5 py-3">
              <div className="w-2 h-2 rounded-full bg-[#F8921D]" />
              <span className="text-[#421513] text-xs tracking-[0.2em] uppercase font-medium">
                Curriculum in Development
              </span>
            </div>
          </motion.div>

          {/* RIGHT — Programme List */}
          <div className="lg:col-span-3">

            {/* Column labels */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-center justify-between pb-4"
            >
              <span className="text-[#9B7060] text-[10px] font-mono tracking-[0.25em] uppercase">
                Programme
              </span>
              <span className="text-[#9B7060] text-[10px] font-mono tracking-[0.25em] uppercase">
                Status
              </span>
            </motion.div>

            <div className="h-px bg-[#421513]/15" />

            {/* Programme rows */}
            {programmes.map((prog, i) => (
              <motion.div
                key={prog.title}
                variants={rowVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.07 }}
                className="group flex items-center justify-between gap-6 py-6 border-b border-[#421513]/10 hover:border-[#F8921D]/30 transition-colors duration-300"
              >
                <div className="min-w-0">
                  <h3 className="text-[#421513] text-sm font-medium leading-snug mb-1 group-hover:text-[#F8921D] transition-colors duration-300">
                    {prog.title}
                  </h3>
                  <p className="text-[#9B7060] text-xs font-mono">
                    {prog.level}
                  </p>
                </div>

                <span className="flex-shrink-0 text-[#F8921D] text-[10px] font-mono tracking-widest uppercase bg-[#F8921D]/10 border border-[#F8921D]/20 px-3 py-1.5 rounded-sm group-hover:bg-[#F8921D]/20 transition-colors duration-300">
                  {prog.status}
                </span>
              </motion.div>
            ))}

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-[#9B7060] text-xs mt-6 leading-relaxed"
            >
              Full curriculum details and intake schedules will be announced.
              Contact us to register your interest.
            </motion.p>
          </div>

        </div>

        {/* ── BOTTOM DIVIDER ───────────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-[#421513]/20 via-[#421513]/10 to-transparent mt-16"
        />

      </div>
    </section>
  );
}
