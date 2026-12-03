import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { HeroEntrance, ParallaxLayer } from "@/components/motion/MotionPrimitives";

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home-hero"
      className="relative w-full h-screen min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-6 sm:pb-8 text-white overflow-hidden"
    >
      {/* Optimized Background Image with subtle scroll-linked parallax */}
      <ParallaxLayer
        offsetY={64}
        scaleRange={[1.02, 1.09]}
        className="absolute inset-0 pointer-events-none"
      >
        <Image
          src="/herobg.webp"
          alt="Solar energy infrastructure and photovoltaic panel installation"
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-center pointer-events-none"
        />
      </ParallaxLayer>

      {/* Subtle top & bottom vignette gradient overlays for high text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/35 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFF8E7]/20 to-transparent pointer-events-none"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 my-auto text-center px-4 sm:px-6 -translate-y-6 sm:-translate-y-10 lg:-translate-y-14">
        <Container size="default">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            {/* Main Headline Lockup */}
            <h1 className="tracking-tight text-center">
              <HeroEntrance delay={0.05} distance={14} duration={0.6}>
                <span className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[84px] text-white tracking-widest uppercase block drop-shadow-md leading-none">
                  PAYZERO
                </span>
              </HeroEntrance>
              <HeroEntrance delay={0.18} distance={14} duration={0.65}>
                <span className="font-heading italic font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[46px] text-[#FFC928] leading-tight tracking-tight mt-3 sm:mt-4 block drop-shadow-sm">
                  Let the Sun Pay Your Energy Bills.
                </span>
              </HeroEntrance>
            </h1>

            {/* Single Primary CTA */}
            <HeroEntrance delay={0.3} distance={12} duration={0.6} className="mt-6 sm:mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3 text-sm sm:text-base font-semibold text-[#102B50] bg-white hover:bg-neutral-100 hover:-translate-y-0.5 active:scale-[0.98] rounded-full shadow-2xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-white/80"
              >
                <span>Get a Free Solar Consultation</span>
              </Link>
            </HeroEntrance>
          </div>
        </Container>
      </div>

      {/* Bottom Scroll Indicator */}
      <HeroEntrance delay={0.45} distance={8} duration={0.6} className="relative z-10 text-center flex flex-col items-center justify-center space-y-1 pt-4 pb-4 sm:pb-6">
        <a
          href="#solutions"
          className="inline-flex flex-col items-center text-[10px] font-mono tracking-widest text-white/75 hover:text-white uppercase transition-colors duration-200 group"
          aria-label="Scroll down to explore homepage sections"
        >
          <span>SCROLL TO EXPLORE</span>
          <span className="text-xs transition-transform duration-300 group-hover:translate-y-0.5 font-bold">
            ↓
          </span>
        </a>
      </HeroEntrance>
    </section>
  );
};

export default HeroSection;
