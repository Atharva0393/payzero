import React from "react";
import Image from "next/image";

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
      <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50] tracking-tight leading-[1.15]">
          Why Choose Payzero
        </h2>
      </div>

      {/* Four Evenly Spaced Image Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
        {TRUST_FEATURES.map((feature) => (
          <article key={feature.id} className="flex flex-col items-center text-center">
            {/* Prominent Rectangular Image */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E8D8A5]/70 bg-[#FFF0B8]/30 mb-5">
              <Image
                src={feature.image}
                alt={feature.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>

            {/* Short Card Heading */}
            <h3 className="font-heading text-xl font-bold text-[#102B50] leading-snug mb-2">
              {feature.title}
            </h3>

            {/* Concise Description */}
            <p className="text-sm text-[#536171] leading-relaxed max-w-[30ch]">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhyChoosePayzeroSection;

