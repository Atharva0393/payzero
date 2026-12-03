import React from "react";
import Image from "next/image";
import { Reveal, StaggerGrid, StaggerItem, ClipReveal } from "@/components/motion/MotionPrimitives";

interface TrustFeature {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const TRUST_FEATURES: TrustFeature[] = [
  {
    id: "tailored-solar-solutions",
    title: "Tailored Solar Solutions",
    description:
      "Solar systems designed around your property's energy requirements and long-term goals.",
    image: "/why-payzero/tailored-solar-solutions.webp",
    alt: "Modern Indian residential home with rooftop solar panel installation",
  },
  {
    id: "end-to-end-epc",
    title: "End-to-End EPC",
    description:
      "From site survey and engineering design to procurement and installation, we coordinate the solar project process.",
    image: "/why-payzero/end-to-end-epc.webp",
    alt: "Indian solar engineering team installing rooftop solar mounting rails",
  },
  {
    id: "solutions-across-sectors",
    title: "Solutions Across Sectors",
    description:
      "Solar solutions designed for residential, commercial and industrial energy requirements.",
    image: "/why-payzero/solutions-across-sectors.webp",
    alt: "Commercial and industrial rooftop solar panel array in India",
  },
  {
    id: "project-guidance",
    title: "Project Guidance",
    description:
      "Guidance through grid connection, net metering and applicable government subsidy processes.",
    image: "/why-payzero/project-guidance.webp",
    alt: "Solar professional inspecting a completed rooftop solar installation",
  },
];

export const WhyChoosePayzeroSection: React.FC = () => {
  return (
    <section
      id="why-payzero"
      className="py-16 sm:py-24 border-t border-[var(--border-light)]"
    >
      {/* Centered Section Heading */}
      <Reveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50] tracking-tight leading-[1.15]">
          Why Choose Payzero
        </h2>
      </Reveal>

      {/* Four Evenly Spaced Image Cards */}
      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7" staggerDelay={0.08}>
        {TRUST_FEATURES.map((feature) => (
          <StaggerItem key={feature.id}>
            <article className="group flex flex-col items-center text-center">
              {/* Prominent Rectangular Image */}
              <ClipReveal className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E8D8A5]/70 bg-[#FFF0B8]/30 mb-5 shadow-xs group-hover:shadow-md transition-shadow duration-300">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </ClipReveal>

              {/* Short Card Heading */}
              <h3 className="font-heading text-xl font-bold text-[#102B50] leading-snug mb-2">
                {feature.title}
              </h3>

              {/* Concise Description */}
              <p className="text-sm text-[#536171] leading-relaxed max-w-[30ch]">
                {feature.description}
              </p>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
};

export default WhyChoosePayzeroSection;

