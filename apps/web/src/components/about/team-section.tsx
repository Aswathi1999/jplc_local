"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const team = [
  {
    name: "Ahmed Al-Rashid",
    role: "Founder & CEO",
    bio: "20 years across specialty coffee, food manufacturing, and enterprise infrastructure. Pioneer of JPLC's vertically integrated coffee ecosystem model.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=480&q=85&auto=format&fit=crop&crop=faces",
  },
  {
    name: "Sara Mansouri",
    role: "Head of Coffee Operations",
    bio: "Q-grader and specialty coffee expert with deep expertise in green procurement, sensory evaluation, and production roasting standards.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=480&q=85&auto=format&fit=crop&crop=faces",
  },
  {
    name: "Dr. Khalid Ibrahim",
    role: "Director of R&D",
    bio: "PhD in Food Science. Leads JPLC's research agenda across extraction science, beverage innovation, and AI-assisted brewing systems.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=480&q=85&auto=format&fit=crop&crop=faces",
  },
  {
    name: "Lena Hoffmann",
    role: "Engineering Lead",
    bio: "Industrial engineer specialising in espresso machine systems, thermodynamic optimisation, and IoT-enabled diagnostic infrastructure.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=480&q=85&auto=format&fit=crop&crop=faces",
  },
  {
    name: "Marcus Chen",
    role: "Hospitality Operations Manager",
    bio: "15 years in HoReCa operations. Architect of JPLC's B2B supply chain and corporate beverage infrastructure programmes.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=480&q=85&auto=format&fit=crop&crop=faces",
  },
];

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export function TeamSection() {
  return (
    <section className="bg-[#F5E6D3] pt-4 pb-12 lg:pt-6 lg:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <p className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-4">
            Leadership
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-[#421513] leading-tight mb-5">
            The team behind the ecosystem.
          </h2>
          {/* Gradient divider */}
          <div className="h-px w-full bg-gradient-to-r from-[#F8921D] via-[#F8921D]/30 to-transparent" />
        </div>

        {/* Cards grid — first 3, then last 2 centered */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariant}
              className={`group relative bg-white/40 backdrop-blur-sm border border-[#421513]/10 rounded-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 hover:border-[#F8921D]/35 transition-all duration-300 ${
                /* last two — center them on the third row in lg grid */
                team.indexOf(member) >= 3 ? "lg:col-start-auto" : ""
              }`}
              style={
                team.indexOf(member) === 3
                  ? { gridColumnStart: undefined }
                  : undefined
              }
            >
              {/* Bottom bar sweep on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#F8921D] group-hover:w-full transition-all duration-500 z-10" />

              {/* Image area */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  quality={80}
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/60 to-transparent" />
                {/* Role badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="inline-block bg-[#421513]/70 backdrop-blur-sm border border-[#F8921D]/25 text-[#F8921D] text-[9px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-sm">
                    {member.role}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-5">
                <h3 className="font-serif text-[#421513] text-lg mb-0.5">
                  {member.name}
                </h3>
                <p className="text-[#F8921D] text-xs font-mono tracking-widest uppercase mb-3">
                  {member.role}
                </p>
                <div className="h-px bg-[#421513]/10 mb-3" />
                <p className="text-[#6B4035] text-xs leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
