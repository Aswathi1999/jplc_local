"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const pills = ["Partnership", "Training", "Hospitality Supply", "Engineering"];

export function ContactInfo() {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="h-full bg-[#421513] rounded-sm p-8 lg:p-10 flex flex-col gap-8 relative overflow-hidden"
    >
      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,230,211,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,230,211,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F8921D]/[0.08] rounded-full blur-3xl pointer-events-none" />

      {/* Section 1 — Office */}
      <div className="relative z-10">
        <p className="text-[#F8921D] text-[10px] font-mono tracking-[0.3em] uppercase mb-4">
          Our Office
        </p>
        <h3 className="font-serif text-xl text-[#F5E6D3] mb-3">
          DMCC Coffee Centre
        </h3>
        <div className="space-y-1">
          <p className="text-[#9B7060] text-sm">Dubai Multi Commodities Centre</p>
          <p className="text-[#9B7060] text-sm">Dubai, United Arab Emirates</p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#F5E6D3]/[0.08] relative z-10" />

      {/* Section 2 — Contact Channels */}
      <div className="relative z-10">
        <p className="text-[#F8921D] text-[10px] font-mono tracking-[0.3em] uppercase mb-4">
          Direct Contact
        </p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F8921D] flex-shrink-0" />
            <span className="text-[#9B7060] text-xs font-mono uppercase w-10 flex-shrink-0">
              Email
            </span>
            <span className="text-[#F5E6D3] text-sm">hello@jplc.com</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F8921D] flex-shrink-0" />
            <span className="text-[#9B7060] text-xs font-mono uppercase w-10 flex-shrink-0">
              Phone
            </span>
            <span className="text-[#F5E6D3] text-sm">+971 4 XXX XXXX</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#F5E6D3]/[0.08] relative z-10" />

      {/* Section 3 — Inquiry Types */}
      <div className="relative z-10">
        <p className="text-[#F8921D] text-[10px] font-mono tracking-[0.3em] uppercase mb-4">
          We Handle
        </p>
        <div className="flex flex-wrap gap-2">
          {pills.map((pill) => (
            <span
              key={pill}
              className="border border-[#F5E6D3]/15 text-[#9B7060] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-sm hover:border-[#F8921D]/40 hover:text-[#F8921D] transition-colors cursor-default"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
