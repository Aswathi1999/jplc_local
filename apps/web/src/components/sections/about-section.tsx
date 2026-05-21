"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const stats = [
  { value: "12+", label: "Years of Industry Expertise" },
  { value: "6", label: "Integrated Business Verticals" },
  { value: "40+", label: "Enterprise Partnerships" },
];

export function AboutSection() {
  return (
    <section id="about" className="pt-16 pb-16 lg:pt-20 lg:pb-20 bg-[#F5E6D3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-6"
        >
          About JPLC
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#421513] leading-tight mb-8">
              More than coffee.{" "}
              <span className="text-[#6B4035]">
                A precision-built infrastructure.
              </span>
            </h2>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#F8921D]" />
              <div className="w-4 h-px bg-[#421513]/20" />
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="border-t border-[#421513]/15 pt-5"
                >
                  <p className="font-serif text-4xl text-[#F8921D] mb-1">
                    {s.value}
                  </p>
                  <p className="text-[#9B7060] text-xs leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-[#6B4035] text-base lg:text-lg leading-relaxed"
          >
            <p>
              JPLC operates at a professional scale across sourcing, roasting,
              research and development, equipment engineering, manufacturing,
              technical support, distribution, and café operations — delivering
              a fully integrated specialty coffee ecosystem.
            </p>
            <p>
              From direct-trade green coffee procurement and roast profile
              engineering to PID-controlled machine systems, beverage R&D, and
              HoReCa supply infrastructure — every vertical within JPLC is
              designed to interlock and amplify the others.
            </p>
            <p>
              This vertically integrated model enables extraction consistency,
              product innovation, engineering reliability, and supply-chain
              control — positioning JPLC as a premium global specialty coffee
              infrastructure platform.
            </p>

            <blockquote className="border-l-2 border-[#F8921D] pl-6 mt-8">
              <p className="font-serif text-xl text-[#421513] italic leading-snug">
                &ldquo;We engineer coffee infrastructure so our partners can
                focus on the experience.&rdquo;
              </p>
            </blockquote>
          </motion.div>
        </div>

        {/* Full-width cinematic image */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative mt-20 h-[380px] lg:h-[520px] rounded-sm overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=85&auto=format&fit=crop"
            alt="JPLC industrial coffee roasting operations"
            fill
            quality={85}
            className="object-cover object-center"
          />
          {/* Warm overlay to blend with beige theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/50 via-transparent to-[#421513]/20" />
          {/* Caption */}
          <div className="absolute bottom-6 left-8 flex items-center gap-3">
            <div className="w-6 h-px bg-[#F8921D]" />
            <span className="text-[#F5E6D3] text-xs tracking-[0.25em] uppercase font-medium">
              Production Operations — JPLC Roasting Facility
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
