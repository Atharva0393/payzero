import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ClipReveal,
} from "@/components/motion/MotionPrimitives";

interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  image: string;
  alt: string;
  objectPosition: string;
}

const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "shrinivas-kulkarni",
    name: "Shrinivas Kulkarni",
    designation: "Director",
    image: "/about/shrinivas-kulkarni.jpg",
    alt: "Portrait of Shrinivas Kulkarni, Director at Payzero",
    objectPosition: "object-[50%_12%]",
  },
  {
    id: "narendra-amrutkar",
    name: "Narendra Amrutkar",
    designation: "Director",
    image: "/about/narendra-amrutkar.jpg",
    alt: "Portrait of Narendra Amrutkar, Director at Payzero",
    objectPosition: "object-[50%_8%]",
  },
];

export const LeadershipSection: React.FC = () => {
  return (
    <section
      id="leadership"
      className="py-16 sm:py-24 lg:py-28 border-b border-[#E8D8A5]/60 relative"
    >
      <Container size="default">
        {/* Editorial Section Header */}
        <Reveal className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-18">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B50] tracking-tight leading-[1.12]">
            Leadership
          </h2>
          <p className="font-heading italic text-xl sm:text-2xl font-semibold text-[#EAA900] tracking-tight">
            Guided by Experience. Driven by Purpose.
          </p>
          <p className="text-base sm:text-lg text-[#536171] leading-relaxed font-normal max-w-2xl mx-auto">
            Meet the leadership behind Payzero, bringing direction and commitment to our approach to solar energy solutions.
          </p>
        </Reveal>

        {/* Balanced Two-Column Editorial Portrait Composition */}
        <StaggerGrid
          className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 max-w-4xl mx-auto"
          staggerDelay={0.12}
        >
          {LEADERSHIP_PROFILES.map((leader) => (
            <StaggerItem key={leader.id}>
              <article className="group flex flex-col">
                {/* Refined Portrait Frame */}
                <ClipReveal className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden bg-white border border-[#E8D8A5]/80 shadow-xs transition-all duration-300 group-hover:border-[#FFC928] group-hover:shadow-md">
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 420px"
                    className={`object-cover ${leader.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                  />
                </ClipReveal>

                {/* Name & Designation */}
                <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 border-b border-[#E8D8A5]/70 pb-4">
                  <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#102B50] tracking-tight">
                    {leader.name}
                  </h3>
                  <span className="text-xs font-mono uppercase tracking-widest font-semibold text-[#EAA900] shrink-0">
                    {leader.designation}
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
};

export default LeadershipSection;
