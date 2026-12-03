import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  ClipReveal,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";

export interface ProjectCardItem {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  systemType: string;
  gridMode: string;
  scope: string;
  description: string;
  image: string;
  alt: string;
}

const PROJECT_CARDS: ProjectCardItem[] = [
  {
    id: "utility-ground-array",
    number: "01",
    title: "Utility Ground Array",
    category: "MEGAWATT SOLAR",
    location: "Maharashtra",
    systemType: "Ground-Mounted PV",
    gridMode: "Open Access / Captive",
    scope: "Turnkey EPC & Grid Sync",
    description:
      "Large-scale ground-mounted photovoltaic plant engineered for maximum land utilization, structural wind-load resilience, and sustained high-voltage generation.",
    image: "/herobg.webp",
    alt: "Utility-scale ground-mounted solar farm array across open terrain",
  },
  {
    id: "commercial-logistics-solar",
    number: "02",
    title: "Commercial Logistics Solar",
    category: "ENTERPRISE & SME",
    location: "MIDC & Industrial Hubs",
    systemType: "Commercial Rooftop",
    gridMode: "Grid-Tied Net Metering",
    scope: "3D Design to Commissioning",
    description:
      "High-capacity rooftop solar array tailored for logistics warehouses and commercial hubs to offset daytime peak tariffs and stabilize long-term operating costs.",
    image: "/projects/commercial-logistics-solar.jpg",
    alt: "Commercial logistics warehouse with expansive rooftop solar photovoltaic array",
  },
  {
    id: "industrial-bess-microgrid",
    number: "03",
    title: "Industrial BESS Microgrid",
    category: "ENERGY STORAGE",
    location: "Industrial Estates",
    systemType: "Solar + BESS Hybrid",
    gridMode: "Peak Shaving & Backup",
    scope: "Engineering & Integration",
    description:
      "Industrial manufacturing solar array paired with modular battery energy storage (BESS) for continuous power quality, demand-charge management, and grid resilience.",
    image: "/projects/industrial-bess-microgrid.jpg",
    alt: "Industrial manufacturing facility with rooftop solar panels and battery energy storage container",
  },
  {
    id: "residential-rooftop-grid",
    number: "04",
    title: "Residential Rooftop Grid",
    category: "HOMES & ESTATES",
    location: "Chhatrapati Sambhajinagar",
    systemType: "Residential Rooftop",
    gridMode: "MSEDCL Net Metering",
    scope: "Survey, Subsidy & Install",
    description:
      "Clean, architecturally balanced rooftop solar system for private homes and housing societies with complete net metering and government subsidy assistance.",
    image: "/services/residential-rooftop-solar.webp",
    alt: "Residential rooftop solar panel installation on modern home",
  },
  {
    id: "architectural-solar-estate",
    number: "05",
    title: "Architectural Solar Estate",
    category: "INTEGRATED ROOF",
    location: "Maharashtra",
    systemType: "Elevated Rooftop Structure",
    gridMode: "Grid-Tied / Hybrid",
    scope: "Custom Structural Mounting",
    description:
      "Elevated, flush-aligned solar canopy designed to preserve usable terrace space while delivering clean residential power generation and thermal shading.",
    image: "/about/residential-solar-architecture.webp",
    alt: "Modern residential estate with architecturally integrated rooftop solar system",
  },
  {
    id: "turnkey-industrial-plant",
    number: "06",
    title: "Turnkey Industrial Plant",
    category: "MIDC INFRASTRUCTURE",
    location: "Maharashtra MIDC",
    systemType: "High-Yield Industrial PV",
    gridMode: "Captive Synchronization",
    scope: "End-to-End EPC Execution",
    description:
      "Heavy-duty industrial rooftop installation built with Tier-1 modules, precision cable routing, and inverter-level telemetry for continuous plant operations.",
    image: "/about/turnkey-epc-installations.webp",
    alt: "Turnkey industrial rooftop solar EPC installation",
  },
];

export const ProjectsCatalogSection: React.FC = () => {
  return (
    <section
      id="projects-catalog"
      className="py-20 sm:py-28 lg:py-32 bg-transparent text-[#102B50] border-t border-[#E8D8A5]/70 relative"
    >
      <Container size="default">
        {/* Section Header */}
        <Reveal className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-18">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B50] tracking-tight leading-[1.12]">
            Engineered Solar Configurations &amp; Project Portfolio
          </h2>
          <p className="text-base sm:text-lg text-[#536171] leading-relaxed font-normal max-w-2xl mx-auto">
            Explore our turnkey solar system architectures across utility, commercial, industrial, and residential sectors—each engineered around property geometry and load requirements.
          </p>
        </Reveal>

        {/* Project Cards Grid */}
        <StaggerGrid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8"
          staggerDelay={0.08}
        >
          {PROJECT_CARDS.map((project) => (
            <StaggerItem key={project.id} className="flex">
              <SpotlightCard
                spotlightColor="rgba(255, 201, 40, 0.2)"
                className="group relative flex flex-col justify-between w-full rounded-[24px] bg-white border border-[#E8D8A5] hover:border-[#FFC928] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
              >
                <div>
                  {/* Project Photography */}
                  <ClipReveal className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF0B8]/50">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/65 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-[#102B50]/90 text-[#FFF8E7] backdrop-blur-xs border border-white/15">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-4 z-10 font-mono text-xs font-bold text-white/95 drop-shadow-sm">
                      PROJECT // {project.number}
                    </div>
                  </ClipReveal>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#102B50] tracking-tight group-hover:text-[#EAA900] transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#536171] leading-relaxed font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Structured Specification Details */}
                    <dl className="pt-4 border-t border-[#E8D8A5]/70 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono uppercase tracking-wider text-[#536171]">
                          System
                        </dt>
                        <dd className="font-semibold text-[#102B50] text-right">
                          {project.systemType}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono uppercase tracking-wider text-[#536171]">
                          Integration
                        </dt>
                        <dd className="font-semibold text-[#102B50] text-right">
                          {project.gridMode}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono uppercase tracking-wider text-[#536171]">
                          Scope
                        </dt>
                        <dd className="font-semibold text-[#102B50] text-right">
                          {project.scope}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono uppercase tracking-wider text-[#536171]">
                          Region
                        </dt>
                        <dd className="font-semibold text-[#102B50] text-right">
                          {project.location}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="px-6 sm:px-7 py-4 bg-[#FFF8E7]/65 border-t border-[#E8D8A5]/70 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-[#102B50] hover:text-[#EAA900] transition-colors group/link"
                  >
                    <span>Request Site Assessment</span>
                    <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Bottom Consultation Callout */}
        <Reveal className="mt-16 sm:mt-20 p-8 sm:p-12 rounded-[24px] bg-[#FFF0B8] border border-[#E8D8A5] text-center space-y-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50] tracking-tight">
              Planning a Solar Installation for Your Property?
            </h3>
            <p className="text-sm sm:text-base text-[#536171] leading-relaxed">
              Share your property details and electricity requirements. Our engineering team will evaluate roof geometry, load demand, and system sizing before recommending an optimal configuration.
            </p>
            <div className="pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="bg-[#102B50] text-white hover:bg-[#0B1F3A] border-none font-bold shadow-md"
              >
                Book a Free Solar Consultation
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default ProjectsCatalogSection;

