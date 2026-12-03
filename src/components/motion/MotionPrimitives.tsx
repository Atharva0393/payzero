"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  DURATION_BASE,
  DURATION_SLOW,
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  VIEWPORT_SOME,
  createFadeInVariants,
  createFadeUpVariants,
  createImageRevealVariants,
  createStaggerContainerVariants,
  createStaggerItemVariants,
} from "@/lib/motion";

/**
 * Global MotionConfig provider respecting OS-level `prefers-reduced-motion`.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Subtle route transition on client-side navigation.
 * Skips initial SSR mount animation to preserve instant LCP and hash-anchor behavior.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [prevPath, setPrevPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setHasNavigated(true);
  }

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={hasNavigated ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "fade-up" | "fade-in";
  delay?: number;
  duration?: number;
  distance?: number;
  amount?: number | "some";
}

/**
 * Reusable scroll-triggered reveal wrapper. Runs once when entering viewport.
 */
export function Reveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = DURATION_BASE,
  distance = 20,
  amount = 0.15,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants =
    variant === "fade-in"
      ? createFadeInVariants(duration, delay)
      : createFadeUpVariants(distance, duration, delay);

  const viewport =
    amount === "some"
      ? VIEWPORT_SOME
      : { ...VIEWPORT_ONCE, amount };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  amount?: number | "some";
}

/**
 * Scroll-triggered stagger container for card grids, feature lists, and process steps.
 */
export function StaggerGrid({
  children,
  className = "",
  staggerDelay = 0.09,
  delayChildren = 0.04,
  amount = 0.12,
}: StaggerGridProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const viewport =
    amount === "some"
      ? VIEWPORT_SOME
      : { once: true, amount };

  return (
    <motion.div
      variants={createStaggerContainerVariants(staggerDelay, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}

/**
 * Individual item inside a StaggerGrid.
 */
export function StaggerItem({
  children,
  className = "",
  distance = 18,
  duration = DURATION_BASE,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={createStaggerItemVariants(distance, duration)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Subtle opacity + gentle scale-settle reveal for imagery and media frames.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
  duration = DURATION_SLOW,
  immediate = false,
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = createImageRevealVariants(duration, delay);

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
}

/**
 * Immediate mount entrance for above-the-fold hero elements.
 */
export function HeroEntrance({
  children,
  className = "",
  delay = 0,
  distance = 16,
  duration = 0.65,
}: HeroEntranceProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  scaleRange?: [number, number];
}

/**
 * Scroll-linked vertical parallax wrapper for atmospheric background layers.
 * Automatically becomes static when `prefers-reduced-motion` is enabled.
 */
export function ParallaxLayer({
  children,
  className = "",
  offsetY = 60,
  scaleRange = [1, 1.06],
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, offsetY]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

/**
 * Editorial clip-path + gentle scale reveal for imagery and featured visual blocks.
 */
export function ClipReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
}: ClipRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        clipPath: "inset(8% 0% 8% 0% round 16px)",
        scale: 1.03,
      }}
      whileInView={{
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        scale: 1,
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Mouse-tracking subtle Solar Gold spotlight card (zero React re-renders on move).
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 201, 40, 0.16)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group/spot relative ${className}`}
    >
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 z-0"
          style={{
            background: `radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 75%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

interface CountUpProps {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Scroll-triggered numerical count-up for genuine metrics.
 * Displays final value immediately when `prefers-reduced-motion` is active.
 */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.25,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(() => to.toFixed(decimals));

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return;

    const controls = animate(0, to, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate(latest) {
        setDisplay(latest.toFixed(decimals));
      },
      onComplete() {
        setDisplay(to.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [isInView, shouldReduceMotion, to, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {shouldReduceMotion ? to.toFixed(decimals) : display}
      {suffix}
    </span>
  );
}

interface AnimatedProgressBarProps {
  percent: string;
  className?: string;
}

/**
 * Scroll-triggered horizontal progress fill for engineering spec bars.
 */
export function AnimatedProgressBar({
  percent,
  className = "",
}: AnimatedProgressBarProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className} style={{ width: percent }} />;
  }

  return (
    <motion.div
      className={className}
      initial={{ width: "0%" }}
      whileInView={{ width: percent }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.95, delay: 0.15, ease: EASE_OUT_EXPO }}
    />
  );
}

/**
 * Restrained Payzero solar-orbit geometric SVG accent for atmospheric depth.
 */
export function SolarOrbitAccent({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <motion.svg
        viewBox="0 0 400 400"
        fill="none"
        className="w-full h-full opacity-[0.18]"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 90, repeat: Infinity, ease: "linear" }
        }
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          stroke="#EAA900"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="200"
          cy="200"
          r="142"
          stroke="#FFC928"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
        <circle cx="200" cy="10" r="3.5" fill="#FFC928" />
        <circle cx="342" cy="200" r="2.5" fill="#EAA900" />
      </motion.svg>
    </div>
  );
}

/**
 * Scroll-linked horizontal progression bar for multi-step sections like ProcessSection.
 */
export function ScrollProgressLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 35%"],
  });

  if (shouldReduceMotion) {
    return (
      <div className={`w-full h-[2px] bg-[#E8D8A5]/50 rounded-full overflow-hidden ${className}`}>
        <div className="h-full w-full bg-gradient-to-r from-[#EAA900] via-[#FFC928] to-[#102B50]" />
      </div>
    );
  }

  return (
    <div ref={ref} className={`w-full h-[2px] bg-[#E8D8A5]/50 rounded-full overflow-hidden ${className}`}>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#EAA900] via-[#FFC928] to-[#102B50]"
      />
    </div>
  );
}
