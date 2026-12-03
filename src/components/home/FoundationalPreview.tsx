import React from "react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";

export interface PillarData {
  id: number;
  title: string;
  description: string;
  specLabel: string;
  specValue: string;
  statusLabel: string;
  badgeText: string;
}

const PILLARS: PillarData[] = [
  {
    id: 1,
    title: "Utility-Grade Infrastructure",
    description:
      "Tier-1 N-type solar cells integrated with industrial battery energy storage systems (BESS) designed for high energy density and thermal endurance.",
    specLabel: "ARCHITECTURE",
    specValue: "Tier-1 N-Type & BESS",
    statusLabel: "Engineering Spec",
    badgeText: "Grid Ready",
  },
  {
    id: 2,
    title: "Financial Yield Structuring",
    description:
      "Custom project sizing and structured capital planning designed around property load profiles, tariff structures, and long-term operating value.",
    specLabel: "CAPITAL MODEL",
    specValue: "Property-Specific Sizing",
    statusLabel: "Financial Model",
    badgeText: "Structured Yield",
  },
  {
    id: 3,
    title: "Telemetry & Asset O&M",
    description:
      "Inverter-level performance tracking, preventive maintenance workflows, and responsive regional field support across active installations.",
    specLabel: "OPERATIONS",
    specValue: "System Telemetry",
    statusLabel: "Operations & Fleet",
    badgeText: "Active Support",
  },
];

export const FoundationalPreview: React.FC = () => {
  return (
    <div className="py-20 md:py-28 space-y-16">
      {/* Section Header */}
      <Reveal className="max-w-3xl mx-auto text-center space-y-4">
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
          Engineered for Durability. Structured for Capital Efficiency.
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal">
          Payzero combines high-voltage electrical engineering with structured energy finance to deliver turnkey, grid-resilient power plants.
        </p>
      </Reveal>

      {/* 3-Column Pillar Cards in warm yellow box format */}
      <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PILLARS.map((pillar) => (
          <StaggerItem key={pillar.id} className="flex">
            <SpotlightCard
              spotlightColor="rgba(255, 201, 40, 0.25)"
              className="group relative p-7 sm:p-8 rounded-[20px] bg-[#FFF0B8] text-[#102B50] border border-[#E8D8A5] hover:border-[#FFC928] transition-all duration-300 hover:-translate-y-1.5 shadow-xs hover:shadow-lg flex flex-col justify-between space-y-6 overflow-hidden w-full"
            >
            {/* Subtle background technical grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

            {/* Card Content */}
            <div className="relative z-10 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#102B50] tracking-tight group-hover:text-[#0B1F3A] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#536171] leading-relaxed font-normal">
                {pillar.description}
              </p>
            </div>

            {/* Specification Highlight and Footer */}
            <div className="relative z-10 space-y-5 pt-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="uppercase tracking-wider text-[#536171] font-semibold text-[11px]">
                    {pillar.specLabel}
                  </span>
                  <span className="font-bold text-[#102B50] text-xs">
                    {pillar.specValue}
                  </span>
                </div>
                <div className="w-full h-1 rounded-full bg-gradient-to-r from-[#EAA900] via-[#FFC928] to-[#E8D8A5]/40" />
              </div>

              <div className="pt-4 border-t border-[#E8D8A5] flex items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#536171] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EAA900]" />
                  <span>{pillar.statusLabel}</span>
                </div>
                <span className="border border-[#E8D8A5] px-3 py-1 rounded-full bg-[#FFF8E7] text-[10px] sm:text-[11px] font-bold text-[#102B50] tracking-wide shadow-2xs">
                  {pillar.badgeText}
                </span>
              </div>
            </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  );
};

export default FoundationalPreview;
