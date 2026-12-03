import React from "react";
import { cn } from "@/lib/utils";

interface SolarGlowBackgroundProps {
  className?: string;
}

/**
 * Global Soft Yellow Glow background layer.
 * Renders behind page content (`z-0`) across all routes and non-scroll-pinned sections.
 */
export const Component: React.FC<SolarGlowBackgroundProps> = ({ className }) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-0 pointer-events-none overflow-hidden",
        className
      )}
    >
      {/* Soft Yellow Glow */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, #FFF991 0%, transparent 70%)",
          opacity: 0.6,
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
};

export const SolarGlowBackground = Component;

export default Component;

