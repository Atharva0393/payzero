import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import HeroSection from "@/components/home/HeroSection";
import ApproachSection from "@/components/home/ApproachSection";
import FoundationalPreview from "@/components/home/FoundationalPreview";
import FinancialValueSection from "@/components/home/FinancialValueSection";
import EpcServicesSection from "@/components/home/EpcServicesSection";
import WhyChoosePayzeroSection from "@/components/home/WhyChoosePayzeroSection";
import SolarSavingsCalculator from "@/components/home/SolarSavingsCalculator";
import ProcessSection from "@/components/home/ProcessSection";
import MetricsBar from "@/components/home/MetricsBar";
import FinalCTASection from "@/components/home/FinalCTASection";
import { Reveal, StaggerGrid, StaggerItem, SpotlightCard } from "@/components/motion/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. Dedicated Homepage Hero */}
      <HeroSection />

      <Container size="default">
        {/* 2. Core Thesis & Approach */}
        <ApproachSection />

        {/* 3. System Architecture Foundation (3-card format) */}
        <FoundationalPreview />

        {/* 4. Financial Value Architecture */}
        <FinancialValueSection />

        {/* 5. What We Do & Turnkey Solar EPC Services */}
        <EpcServicesSection />

        {/* 6. Navigation Hub to Dedicated Subpages */}
        <section className="py-16 sm:py-24 border-t border-[var(--border-light)]">
          <Reveal className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
              Dedicated System Hubs.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal">
              Explore our purpose-built system configurations, 6-step engineering methodology, and active project portfolio on their dedicated pages.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem className="flex">
              <SpotlightCard className="w-full rounded-[20px]">
                <Link
                  href="/solutions"
                  className="group p-8 rounded-[20px] bg-[#FFF0B8] text-[#102B50] border border-[#E8D8A5] hover:border-[#FFC928] transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden w-full h-full"
                >
                  <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <h3 className="font-heading text-2xl font-bold text-[#102B50] group-hover:text-[#EAA900] transition-colors">
                      Clean Energy Solutions
                    </h3>
                    <p className="text-sm text-[#536171] leading-relaxed font-normal">
                      Utility-scale ground mounts, commercial rooftops, microgrids, and industrial BESS battery storage systems.
                    </p>
                  </div>
                  <div className="relative z-10 inline-flex items-center gap-2 text-xs font-mono font-bold text-[#102B50] group-hover:text-[#EAA900] group-hover:translate-x-1 transition-all">
                    <span>Explore Solar Solutions</span>
                  </div>
                </Link>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem className="flex">
              <SpotlightCard className="w-full rounded-[20px]">
                <Link
                  href="/how-it-works"
                  className="group p-8 rounded-[20px] bg-[#FFF0B8] text-[#102B50] border border-[#E8D8A5] hover:border-[#FFC928] transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden w-full h-full"
                >
                  <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <h3 className="font-heading text-2xl font-bold text-[#102B50] group-hover:text-[#EAA900] transition-colors">
                      How It Works
                    </h3>
                    <p className="text-sm text-[#536171] leading-relaxed font-normal">
                      Explore our 6-step engineering methodology: Site Survey, Custom Design, Production, Installation, Net Metering, and Subsidy Assistance.
                    </p>
                  </div>
                  <div className="relative z-10 inline-flex items-center gap-2 text-xs font-mono font-bold text-[#102B50] group-hover:text-[#EAA900] group-hover:translate-x-1 transition-all">
                    <span>Explore 6-Step EPC Process</span>
                  </div>
                </Link>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem className="flex">
              <SpotlightCard className="w-full rounded-[20px]">
                <Link
                  href="/projects"
                  className="group p-8 rounded-[20px] bg-[#FFF0B8] text-[#102B50] border border-[#E8D8A5] hover:border-[#FFC928] transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden w-full h-full"
                >
                  <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <h3 className="font-heading text-2xl font-bold text-[#102B50] group-hover:text-[#EAA900] transition-colors">
                      Featured Projects
                    </h3>
                    <p className="text-sm text-[#536171] leading-relaxed font-normal">
                      Review our deployed commercial solar assets, power output telemetry, and documented payback yields.
                    </p>
                  </div>
                  <div className="relative z-10 inline-flex items-center gap-2 text-xs font-mono font-bold text-[#102B50] group-hover:text-[#EAA900] group-hover:translate-x-1 transition-all">
                    <span>View Featured Projects</span>
                  </div>
                </Link>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGrid>
        </section>

        {/* 6. Why Choose Payzero */}
        <WhyChoosePayzeroSection />

        {/* 7. Solar Savings and EMI Calculator */}
        <SolarSavingsCalculator />

        {/* 7. Our Work Process (6-Step Installation Journey) */}
        <ProcessSection />

        {/* 8. Metrics Bar */}
        <MetricsBar />

        {/* 9. Final Consultation CTA */}
        <FinalCTASection />
      </Container>
    </div>
  );
}
