import React from "react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

interface CapabilityHighlight {
  code: string;
  label: string;
  detail: string;
}

const CAPABILITY_HIGHLIGHTS: CapabilityHighlight[] = [
  {
    code: "TURNKEY EPC",
    label: "End-to-End Execution",
    detail: "Site survey, design, procurement, and commissioning",
  },
  {
    code: "CUSTOM FIT",
    label: "Property-Specific Sizing",
    detail: "Engineered around roof geometry and load profile",
  },
  {
    code: "TIER-1 SPEC",
    label: "Quality Components",
    detail: "High-efficiency modules and certified balance of system",
  },
  {
    code: "FULL SUPPORT",
    label: "Net Metering & Subsidy",
    detail: "Structured guidance for utility approvals and compliance",
  },
];

export const MetricsBar: React.FC = () => {
  return (
    <Reveal className="my-12 sm:my-16 rounded-[20px] bg-[var(--bg-surface)] border border-[var(--border-light)] p-8 sm:p-10 lg:p-12 shadow-[0_4px_20px_rgba(16,43,80,0.05)]">
      <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-[var(--border-light)] items-center" staggerDelay={0.08}>
        {CAPABILITY_HIGHLIGHTS.map((item, i) => (
          <StaggerItem
            key={i}
            className="flex flex-col items-center text-center space-y-2.5 px-2 sm:px-4 lg:px-6 xl:px-8"
          >
            <div className="font-mono text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight leading-none">
              {item.code}
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tracking-tight">
              {item.label}
            </div>
            <div className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-[240px]">
              {item.detail}
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Reveal>
  );
};

export default MetricsBar;
