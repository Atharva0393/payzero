import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { StepStack, type Step } from "@/components/ui/step-stack";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Site Survey",
    description: "Detailed site analysis for accurate solar planning.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Clipboard board */}
        <rect x="10" y="10" width="28" height="32" rx="4" strokeWidth="2.5" />
        {/* Clip on top */}
        <path d="M18 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" strokeWidth="2.5" strokeLinecap="round" />
        {/* Checkmark 1 */}
        <path d="M16 20l3 3 6-6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="28" y1="20" x2="33" y2="20" strokeWidth="2.5" strokeLinecap="round" />
        {/* Checkmark 2 */}
        <path d="M16 29l3 3 6-6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="28" y1="29" x2="33" y2="29" strokeWidth="2.5" strokeLinecap="round" />
        {/* Checklist line 3 */}
        <line x1="16" y1="36" x2="32" y2="36" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design",
    description: "Custom Solar System Design for Maximum Efficiency.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Monitor frame */}
        <rect x="6" y="8" width="36" height="25" rx="3" strokeWidth="2.5" />
        {/* Stand */}
        <path d="M24 33v8M17 41h14" strokeWidth="2.5" strokeLinecap="round" />
        {/* Solar grid on screen */}
        <path d="M12 15h11v11H12zM25 15h11v11H25z" strokeWidth="2" />
        {/* Stylus / pen tool overlay */}
        <path d="M33 13l4-4 2 2-4 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Procurement",
    description: "Quality Components Built for Long-term Performance.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Industrial precision gear teeth */}
        <path
          d="M24 6v4M24 38v4M6 24h4M38 24h4M11.3 11.3l2.8 2.8M33.9 33.9l2.8 2.8M11.3 36.7l2.8-2.8M33.9 14.1l2.8-2.8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Central quality core */}
        <circle cx="24" cy="24" r="10" strokeWidth="2.5" />
        {/* Quality verified checkmark */}
        <path d="M19 24l3.5 3.5 6.5-6.5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Installation",
    description: "Safe and Precise Solar System Installation.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Solar Panel Array */}
        <polygon points="8,26 40,26 35,12 13,12" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="24" y1="12" x2="24" y2="26" strokeWidth="2" />
        <line x1="10.5" y1="19" x2="37.5" y2="19" strokeWidth="2" />
        {/* Ground / Roof Mounting Brackets */}
        <path d="M14 26v12M34 26v12M8 38h32" strokeWidth="2.5" strokeLinecap="round" />
        {/* Technician hardhat symbol */}
        <path d="M21 34h6a3 3 0 0 0-6 0z" strokeWidth="2" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Net Metering",
    description: "Complete Support for Grid Connection Approvals.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Round meter housing */}
        <circle cx="24" cy="24" r="16" strokeWidth="2.5" />
        {/* Meter dial / gauge scale */}
        <path d="M14 28a12 12 0 1 1 20 0" strokeWidth="2.5" strokeLinecap="round" />
        {/* Central lightning energy indicator */}
        <path d="M24 16l-3 7h5l-2 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Connection terminals at bottom */}
        <path d="M18 40v3M30 40v3" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Subsidy",
    description: "Assistance with Government Solar Subsidy Process.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-8 h-8 sm:w-9 sm:h-9"
        stroke="currentColor"
        aria-hidden="true"
      >
        {/* Certificate / official document */}
        <rect x="11" y="8" width="26" height="32" rx="3" strokeWidth="2.5" />
        {/* Document content lines */}
        <line x1="17" y1="15" x2="31" y2="15" strokeWidth="2" strokeLinecap="round" />
        <line x1="17" y1="21" x2="27" y2="21" strokeWidth="2" strokeLinecap="round" />
        {/* Government ribbon / medal seal */}
        <circle cx="24" cy="30" r="6" strokeWidth="2.5" />
        <path d="M21 35l-2 5 5-2 5 2-2-5" strokeWidth="2" strokeLinejoin="round" />
        {/* Checkmark inside seal */}
        <path d="M22 30l1.5 1.5 3-3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const ProcessSection: React.FC = () => {
  const steps: Step[] = PROCESS_STEPS.map((step, i) => ({
    label: `Step ${i + 1} of ${PROCESS_STEPS.length}: ${step.title}. ${step.description}`,
    content: (
      <div className="h-full w-full bg-[var(--step-bg,#FFF8E7)] text-[var(--step-ink,#102B50)] [container-type:size] border border-[#E8D8A5]/80">
        <div className="flex h-full flex-col px-[8cqw] pt-[9cqw] pb-[7cqw]">
          {/* Top row: Big step numeral + Icon badge */}
          <div className="flex items-start justify-between gap-4">
            <span className="font-heading text-[26cqw] leading-[0.78] font-bold tracking-[-0.04em] text-[var(--step-accent,#EAA900)]">
              {step.number}
            </span>
            <div className="flex items-center justify-center w-[16cqw] h-[16cqw] rounded-[4cqw] bg-[var(--step-ink,#102B50)] text-[var(--step-bg,#FFC928)] shadow-sm">
              <div className="scale-75 sm:scale-90">{step.icon}</div>
            </div>
          </div>

          {/* Title & Description */}
          <span className="mt-auto font-heading text-[9.5cqw] leading-[1.06] font-bold tracking-tight">
            {step.title}
          </span>
          <span className="mt-[2.5cqw] text-[4.5cqw] leading-[1.4] text-[var(--step-mute,#536171)]">
            {step.description}
          </span>

          {/* 6-Segment Progress Bar */}
          <span className="mt-[6cqw] flex gap-[1.5cqw]">
            {PROCESS_STEPS.map((_, j) => (
              <span
                key={j}
                className="h-[1.2cqw] flex-1 rounded-full"
                style={{
                  background:
                    j <= i
                      ? "var(--step-accent, #EAA900)"
                      : "var(--step-track, rgba(16,43,80,0.12))",
                }}
              />
            ))}
          </span>
        </div>
      </div>
    ),
  }));

  return (
    <section id="process" className="py-20 sm:py-28 lg:py-32 border-b border-[#E8D8A5]/60 relative">
      {/* Section Header */}
      <Reveal className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B50] tracking-tight leading-[1.12]">
          Our Work Process
        </h2>

        <p className="text-base sm:text-lg text-[#536171] leading-relaxed font-normal max-w-2xl mx-auto">
          From your first consultation to a fully operational solar system, we manage every step with precision, transparency, and expert guidance.
        </p>
      </Reveal>

      {/* Interactive Scroll-Driven 6-Step Deck */}
      <StepStack
        steps={steps}
        marquee="Our Work Process"
        length={2.8}
        aspect={1.06}
        tint="#FFC928"
        tintInk="#102B50"
        curl={100}
        bounce={0.5}
        panelClassName="rounded-[24px] sm:rounded-[28px] border border-[#E8D8A5]/50 shadow-2xl"
        marqueeClassName="font-heading text-[clamp(3.2rem,8vw,8rem)] leading-none font-bold tracking-tight text-white/90"
      >
        <div className="absolute inset-0 bg-[#0B1F3A]" />
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-45 pointer-events-none" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(255,201,40,0.28),rgba(234,169,0,0.08)_50%,transparent_80%)] pointer-events-none" />
      </StepStack>

      {/* Action / Next Step Link */}
      <Reveal className="mt-12 sm:mt-16 text-center" delay={0.1}>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102B50] text-white hover:bg-[#0B1F3A] hover:-translate-y-0.5 active:scale-[0.98] text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg group"
        >
          <span>Schedule a Free Site Survey</span>
        </Link>
      </Reveal>
    </section>
  );
};

export default ProcessSection;
