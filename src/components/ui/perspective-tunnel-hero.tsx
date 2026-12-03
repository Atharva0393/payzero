"use client";

import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useScroll,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface TunnelProjectItem {
  src: string;
  title: string;
  category?: string;
}

const DEFAULT_PROJECTS: TunnelProjectItem[] = [
  {
    src: "/herobg.webp",
    title: "Utility Ground Array",
    category: "Megawatt Solar",
  },
  {
    src: "/projects/commercial-logistics-solar.jpg",
    title: "Commercial Logistics Solar",
    category: "Enterprise & SME",
  },
  {
    src: "/services/residential-rooftop-solar.webp",
    title: "Residential Rooftop Grid",
    category: "Homes & Estates",
  },
  {
    src: "/projects/industrial-bess-microgrid.jpg",
    title: "Industrial BESS Microgrid",
    category: "Energy Storage",
  },
  {
    src: "/about/residential-solar-architecture.webp",
    title: "Architectural Solar Estate",
    category: "Integrated Roof",
  },
  {
    src: "/about/turnkey-epc-installations.webp",
    title: "Turnkey Industrial Plant",
    category: "MIDC Infrastructure",
  },
  {
    src: "/about/sustainable-energy-landscape.webp",
    title: "Grid-Resilient Array",
    category: "Clean Generation",
  },
  {
    src: "/services/ground-mounted-solar.webp",
    title: "Captive Solar Park",
    category: "Open Access",
  },
  {
    src: "/why-payzero/end-to-end-epc.webp",
    title: "Precision EPC Delivery",
    category: "Maharashtra",
  },
];

interface TunnelCardData {
  item: TunnelProjectItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

function buildTunnelCards(items: TunnelProjectItem[]): TunnelCardData[] {
  return items.map((item, i) => {
    const goldenAngle = i * 137.5 * (Math.PI / 180);
    const radiusFactorX = 0.28 + (i % 3) * 0.08;
    const radiusFactorY = 0.25 + (i % 2) * 0.09;

    return {
      item,
      angleCos: Math.cos(goldenAngle),
      angleSin: Math.sin(goldenAngle),
      radiusFactorX,
      radiusFactorY,
      rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
      index: i,
    };
  });
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({
  card,
  progress,
  pointer,
  total,
  stage,
}: TunnelCardProps) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1150 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(
    localProgress,
    [0, 0.16, 0.82, 0.98],
    [0, 1, 1, 0]
  );

  const cardWidth = stage.isMobile
    ? Math.max(136, Math.min(184, stage.width * 0.4))
    : Math.max(190, Math.min(276, stage.width * 0.19));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 16 : 40;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none"
    >
      <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#FFF0B8] shadow-2xl shadow-[#102B50]/15 ring-1 ring-[#E8D8A5] transition-all duration-500 hover:ring-[#FFC928] hover:shadow-[#FFC928]/25">
        <img
          src={card.item.src}
          alt={card.item.title}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/90 via-[#102B50]/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
          {card.item.category && (
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#FFC928] mb-1">
              {card.item.category}
            </span>
          )}
          <span className="text-xs sm:text-sm font-heading font-bold tracking-wide text-white drop-shadow-md">
            {card.item.title}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export interface PerspectiveTunnelHeroProps {
  items?: TunnelProjectItem[];
  title?: string;
  subtitle?: string;
}

export default function PerspectiveTunnelHero({
  items = DEFAULT_PROJECTS,
  title = "SOLAR INFRASTRUCTURE.",
  subtitle = "Scroll to explore our residential, commercial, industrial, and utility-scale solar engineering portfolio.",
}: PerspectiveTunnelHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const tunnelCards = buildTunnelCards(items);

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.0005,
  });

  const pointer = useCameraParallax(!reduce && !stage.isMobile);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.82, 1, 1.22]);
  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.1, 0.85, 1],
    [0.85, 1, 1, 0.15]
  );
  const promptOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  if (reduce) {
    return (
      <section className="w-full pt-32 pb-20 bg-[#FFF8E7] text-[#102B50]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#102B50]">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#536171]">{subtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#FFF0B8] border border-[#E8D8A5] shadow-md"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/90 via-[#102B50]/20 to-transparent flex flex-col justify-end p-5">
                  {item.category && (
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#FFC928] mb-1">
                      {item.category}
                    </span>
                  )}
                  <span className="text-base font-heading font-bold text-white">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[320vh] bg-[#FFF8E7] text-[#102B50] select-none"
    >
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Immersive Background Grid & Solar Gold Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#E8D8A5_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)] opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,201,40,0.22)_0%,transparent_70%)]" />

        {/* Depth Ring Guides */}
        <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-[#EAA900]/25" />
        <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-[#102B50]/15" />

        {/* Central Anchor Typography */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-2xl"
        >
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.98] text-[#102B50]">
            {title}
          </h1>
          <p className="mt-4 max-w-[42ch] text-sm sm:text-base font-normal text-[#536171] leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          style={{ opacity: promptOpacity }}
          className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.28em] text-[#536171]"
        >
          <span>Scroll to Explore</span>
          <div className="h-6 w-px bg-gradient-to-b from-[#EAA900] to-transparent" />
        </motion.div>

        {/* 3D Z-Space Plane */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {tunnelCards.map((card) => (
            <TunnelCard
              key={card.index}
              card={card}
              progress={smoothProgress}
              pointer={pointer}
              total={tunnelCards.length}
              stage={stage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
