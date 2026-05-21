"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const pillars = [
  {
    id: "01",
    title: "Green Coffee Procurement",
    description:
      "Direct-trade and specialty green coffee sourcing with Q-grading, sensory evaluation, single-origin traceability, and origin management from farm to facility.",
    image:
      "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
        />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Roasting & Production Engineering",
    description:
      "Roast profile engineering, single-origin and blend formulation, production roasting with batch consistency controls, and private label OEM coffee manufacturing.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 18.657A8 8 0 016.343 7.343M12 4v1m6 2l-.707.707M20 12h-1M17 17l-.707-.707M12 19v1M7 17l.707-.707M5 12H4M7 7l.707.707"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Research & Development (R&D)",
    description:
      "Coffee extraction science, brew optimization, roast curve analysis, flavor chemistry, sensory mapping, and new beverage formulation for specialty and commercial markets.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Coffee Machine Engineering & Technical Services",
    description:
      "Espresso machine engineering, PID-controlled extraction systems, IoT diagnostics, grinder and burr geometry optimisation, and preventive maintenance infrastructure.",
    image:
      "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    id: "05",
    title: "Distribution & Logistics",
    description:
      "Wholesale coffee distribution, HoReCa supply solutions, inventory forecasting, and supply-chain coordination across regional and international markets.",
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
        />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Retail & Hospitality Operations",
    description:
      "Hotel, restaurant, and café supply, corporate coffee infrastructure deployment, office beverage programs, and event coffee activations.",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700&q=80&auto=format&fit=crop",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "07",
    title: "Brand Development & Manufacturing",
    description:
      "Café concept creation, beverage R&D, packaging and retail product development, capsule and RTD beverage solutions, and contract manufacturing partnerships.",
    image:
      "/manufacturing.jpg",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
  },
  {
    id: "08",
    title: "Coffee Training & Education",
    description:
      "Professional barista certification, brew science, sensory evaluation, roasting workshops, and hospitality coffee operations training. Full curriculum coming soon.",
    image: "/coffee_training.jpg",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardAnim: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="py-16 lg:py-20 bg-[#F5E6D3] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ── HEADER ROW ───────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 lg:mb-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-5">
              The Ecosystem
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-6">
              Eight verticals.{" "}
              <span className="text-[#6B4035]">One integrated operation.</span>
            </h2>
            <p className="text-[#6B4035] text-base leading-relaxed">
              Every vertical within JPLC is engineered to interlock — creating a
              self-reinforcing coffee infrastructure no single-function company
              can replicate.
            </p>
          </motion.div>

          {/* Featured image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative h-[260px] lg:h-[320px] rounded-sm overflow-hidden group"
          >
            {/* Gradient border effect */}
            <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-[#F8921D]/30 via-[#421513]/10 to-transparent z-10 pointer-events-none" />
            <Image
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=85&auto=format&fit=crop"
              alt="JPLC coffee ecosystem operations"
              fill
              quality={85}
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/60 via-[#421513]/20 to-transparent" />
            <div className="absolute bottom-5 left-6 flex items-center gap-3">
              <div className="w-5 h-px bg-[#F8921D]" />
              <span className="text-[#F5E6D3] text-xs tracking-[0.2em] uppercase">
                Global Operations
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── IMAGE CARDS GRID ─────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={cardAnim}
              className="group relative rounded-sm overflow-hidden cursor-default"
              style={{ minHeight: "280px" }}
            >
              {/* Gradient border wrapper */}
              <div className="absolute inset-0 rounded-sm ring-1 ring-[#421513]/12 group-hover:ring-[#F8921D]/40 transition-all duration-400 z-20 pointer-events-none" />

              {/* Background image */}
              <Image
                src={pillar.image}
                alt={pillar.title}
                fill
                quality={75}
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Base dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0800]/90 via-[#1A0800]/45 to-[#1A0800]/15 group-hover:from-[#421513]/85 group-hover:via-[#421513]/35 transition-all duration-500" />

              {/* Orange glow on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8921D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-6">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="w-9 h-9 rounded-sm bg-[#F5E6D3]/10 backdrop-blur-sm border border-[#F5E6D3]/15 flex items-center justify-center text-[#F8921D] group-hover:bg-[#F8921D]/20 group-hover:border-[#F8921D]/30 transition-all duration-300">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-[10px] text-[#F5E6D3]/40 group-hover:text-[#F8921D]/70 transition-colors">
                    {pillar.id}
                  </span>
                </div>

                {/* Bottom content */}
                <div>
                  <h3 className="text-[#F5E6D3] text-sm font-medium leading-snug mb-2 group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-[#F5E6D3]/55 text-xs leading-relaxed group-hover:text-[#F5E6D3]/75 transition-colors line-clamp-3">
                    {pillar.description}
                  </p>
                  {/* Animated bottom line */}
                  <div className="mt-4 w-0 h-px bg-[#F8921D] group-hover:w-8 transition-all duration-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
