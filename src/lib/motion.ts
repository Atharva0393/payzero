import type { Transition, Variants } from "motion/react";

/**
 * Payzero Motion Design Tokens
 * Restrained, architectural motion inspired by Apple, Stripe, and Linear.
 */

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_CUBIC = [0.33, 1, 0.68, 1] as const;

export const DURATION_FAST = 0.25;
export const DURATION_BASE = 0.65;
export const DURATION_SLOW = 0.85;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const VIEWPORT_SOME = {
  once: true,
  amount: "some" as const,
};

export const baseTransition: Transition = {
  duration: DURATION_BASE,
  ease: EASE_OUT_EXPO,
};

export function createFadeUpVariants(
  distance = 20,
  duration = DURATION_BASE,
  delay = 0
): Variants {
  return {
    hidden: {
      opacity: 0,
      y: distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };
}

export function createFadeInVariants(
  duration = DURATION_BASE,
  delay = 0
): Variants {
  return {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration,
        delay,
        ease: EASE_OUT_CUBIC,
      },
    },
  };
}

export function createImageRevealVariants(
  duration = DURATION_SLOW,
  delay = 0
): Variants {
  return {
    hidden: {
      opacity: 0,
      scale: 1.025,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };
}

export function createStaggerContainerVariants(
  staggerChildren = 0.09,
  delayChildren = 0.04
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export function createStaggerItemVariants(
  distance = 18,
  duration = DURATION_BASE
): Variants {
  return {
    hidden: {
      opacity: 0,
      y: distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: EASE_OUT_EXPO,
      },
    },
  };
}

