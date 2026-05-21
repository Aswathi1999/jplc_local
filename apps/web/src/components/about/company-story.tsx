"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

interface StoryBlock {
  number: string;
  imageUrl: string;
  imageAlt: string;
  tag: string;
  title: string;
  body: string;
  imageLeft: boolean;
}

const storyBlocks: StoryBlock[] = [
  {
    number: "01",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85&auto=format&fit=crop",
    imageAlt: "Coffee roasting precision engineering",
    tag: "Philosophy",
    title: "Built on Precision, Driven by Innovation",
    body: "JPLC was founded on a singular conviction — that specialty coffee deserved the same engineering rigour as industrial manufacturing. We built systems, not just products. Processes, not just recipes. Every extraction parameter, every roast curve, every machine component is engineered with precision.",
    imageLeft: true,
  },
  {
    number: "02",
    imageUrl:
      "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=900&q=85&auto=format&fit=crop",
    imageAlt: "Vertically integrated coffee operations",
    tag: "Operations",
    title: "A Vertically Integrated Ecosystem",
    body: "From green coffee procurement at origin to enterprise café deployments — JPLC operates across the entire specialty coffee value chain. Our vertical integration eliminates fragmentation, ensures consistency, and gives our partners a single trusted infrastructure partner.",
    imageLeft: false,
  },
  {
    number: "03",
    imageUrl:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=85&auto=format&fit=crop",
    imageAlt: "Global coffee supply chain",
    tag: "Global",
    title: "Enterprise Scale, Specialty Standards",
    body: "Operating from DMCC in Dubai, we serve regional and international markets with the same uncompromising standards. Our infrastructure scales from single-outlet café deployments to multinational corporate coffee programmes — without ever lowering the bar.",
    imageLeft: true,
  },
];

function StoryBlockItem({ block }: { block: StoryBlock }) {
  const imageVariant = block.imageLeft ? slideFromLeft : slideFromRight;
  const contentVariant = block.imageLeft ? slideFromRight : slideFromLeft;

  const imageEl = (
    <motion.div
      variants={imageVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="relative h-[320px] lg:h-auto overflow-hidden group"
    >
      <Image
        src={block.imageUrl}
        alt={block.imageAlt}
        fill
        quality={85}
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#421513]/70 via-[#421513]/10 to-transparent" />
      {/* Floating tag badge */}
      <div className="absolute bottom-5 left-5">
        <span className="inline-flex items-center px-3 py-1.5 bg-[#421513]/80 backdrop-blur-sm border border-[#F8921D]/30 text-[#F8921D] text-[10px] font-medium tracking-[0.2em] uppercase rounded-sm">
          {block.tag}
        </span>
      </div>
    </motion.div>
  );

  const contentEl = (
    <motion.div
      variants={contentVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="relative px-10 lg:px-16 py-8 lg:py-12 flex flex-col justify-center overflow-hidden"
    >
      {/* Ghost number */}
      <span
        className="absolute -top-4 right-4 font-serif text-[160px] leading-none text-[#421513]/[0.04] select-none pointer-events-none"
        aria-hidden="true"
      >
        {block.number}
      </span>

      {/* Tag pill */}
      <span className="inline-flex w-fit items-center px-3 py-1 border border-[#F8921D]/40 text-[#F8921D] text-[10px] font-medium tracking-[0.2em] uppercase rounded-full mb-6">
        {block.tag}
      </span>

      {/* Heading */}
      <motion.h3
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="font-serif text-3xl lg:text-4xl text-[#421513] leading-tight mb-6"
      >
        {block.title}
      </motion.h3>

      {/* Body */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-[#6B4035] text-base lg:text-lg leading-relaxed"
      >
        {block.body}
      </motion.p>
    </motion.div>
  );

  return (
    <div className="lg:grid lg:grid-cols-2 gap-0 items-stretch">
      {block.imageLeft ? (
        <>
          {imageEl}
          {contentEl}
        </>
      ) : (
        <>
          {contentEl}
          {imageEl}
        </>
      )}
    </div>
  );
}

export function CompanyStory() {
  return (
    <section id="story" className="bg-[#F5E6D3]">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 lg:pt-28 pb-14 lg:pb-18">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#F8921D] text-xs font-medium tracking-[0.35em] uppercase mb-5"
        >
          Our Story
        </motion.p>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#421513] leading-tight max-w-2xl"
        >
          From origin to innovation —{" "}
          <span className="text-[#6B4035]">built to last.</span>
        </motion.h2>
      </div>

      {/* Story blocks */}
      <div>
        {storyBlocks.map((block, index) => (
          <div key={block.number}>
            <StoryBlockItem block={block} />
            {index < storyBlocks.length - 1 && (
              <div className="border-t border-[#421513]/10" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
