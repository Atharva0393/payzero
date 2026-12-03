import React from "react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

const PRINCIPLES = [
  {
    number: "01",
    label: "ENGINEERED",
    title: "Purpose-Built Design",
    description:
      "Systems are designed around the specific property, energy requirements, and long-term operational use case rather than off-the-shelf templates.",
  },
  {
    number: "02",
    label: "TRANSPARENT",
    title: "Clear Communication",
    description:
      "Transparent recommendations, clear scope definition, and straightforward guidance through every engineering phase.",
  },
  {
    number: "03",
    label: "BUILT TO LAST",
    title: "Long-Term Performance",
    description:
      "Uncompromising focus on quality components, structural integration, and sustained energy yield over decades.",
  },
];

export const ApproachSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 border-b border-[var(--border-light)] relative">
      {/* Top Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20 lg:mb-24">
        {/* Left: Large Headline */}
        <Reveal className="lg:col-span-7" distance={18}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.12]">
            Solar Energy Designed as Long-Term Infrastructure.
          </h2>
        </Reveal>

        {/* Right: Concise Positioning Paragraph */}
        <Reveal className="lg:col-span-5 lg:pt-1" delay={0.1} distance={18}>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal">
            Every property requires a tailored energy strategy. We evaluate physical architecture, energy demand patterns, and operational goals to deliver purpose-built solar systems engineered for durability.
          </p>
        </Reveal>
      </div>

      {/* Horizontal Principles Row with Thin Architectural Dividers */}
      <div className="border-t border-[var(--border-light)] pt-12 sm:pt-16">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {PRINCIPLES.map((item, index) => (
            <StaggerItem
              key={item.number}
              className={`space-y-3 ${
                index !== PRINCIPLES.length - 1
                  ? "md:border-r md:border-[var(--border-light)] md:pr-8 lg:pr-12"
                  : ""
              }`}
            >
              <h3 className="font-heading text-xl font-bold text-[var(--text-primary)] tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default ApproachSection;
