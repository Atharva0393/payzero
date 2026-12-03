import React from "react";
import { Target, Mountain } from "lucide-react";
import Container from "@/components/ui/Container";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export const MissionVisionSection: React.FC = () => {
  return (
    <section
      id="mission-vision"
      className="py-16 sm:py-24 lg:py-28 border-b border-[#E8D8A5]/60 relative"
    >
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Compact Section Introduction */}
          <Reveal className="lg:col-span-3 flex flex-col justify-center space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50] tracking-tight leading-[1.12]">
              Mission &amp; Vision
            </h2>
            <p className="text-sm sm:text-base text-[#536171] leading-relaxed">
              Building a more sustainable energy future.
            </p>
          </Reveal>

          {/* Center & Right: Two Large Equal-Height Contrasting Cards */}
          <StaggerGrid className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7 items-stretch" staggerDelay={0.1}>
            {/* Center Card: Our Mission (Solar Yellow) */}
            <StaggerItem className="flex">
              <article className="flex flex-col justify-start rounded-3xl bg-[#FFC928] text-[#102B50] p-8 sm:p-10 min-h-[300px] sm:min-h-[340px] w-full transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-6">
                  <Target
                    className="w-9 h-9 text-[#102B50]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#102B50] tracking-tight mb-4">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-[15px] text-[#102B50]/90 leading-relaxed font-normal">
                  To deliver highly reliable, high-yield solar solutions through the continuous
                  adoption of world-class technology, operational innovation, and client-centric
                  engineering practices.
                </p>
              </article>
            </StaggerItem>

            {/* Right Card: Our Vision (Deep Navy) */}
            <StaggerItem className="flex">
              <article className="flex flex-col justify-start rounded-3xl bg-[#102B50] text-white p-8 sm:p-10 min-h-[300px] sm:min-h-[340px] w-full transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-6">
                  <Mountain
                    className="w-9 h-9 text-[#FFC928]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-white tracking-tight mb-4">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-[15px] text-[#FFF8E7]/90 leading-relaxed font-normal">
                  To become one of the most valuable solar companies worldwide, consistently
                  delivering benchmark sustainable energy solutions that power global progress
                  responsibly.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
};

export default MissionVisionSection;

