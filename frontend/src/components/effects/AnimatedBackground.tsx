import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

interface AnimatedBackgroundProps {
  className?: string;
  variant?: "hero" | "section";
}

export function AnimatedBackground({ className, variant = "section" }: AnimatedBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="ambient-grid absolute inset-0" />
      <motion.div
        className={cn(
          "ambient-glow absolute rounded-full",
          variant === "hero" ? "-left-28 top-8 h-80 w-80 sm:h-[30rem] sm:w-[30rem]" : "-left-24 top-1/3 h-72 w-72",
        )}
        animate={reduceMotion ? undefined : { x: [0, 36, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 16, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className={cn(
          "ambient-glow ambient-glow-secondary absolute rounded-full",
          variant === "hero" ? "-right-24 bottom-4 h-72 w-72 sm:h-[26rem] sm:w-[26rem]" : "-right-20 bottom-0 h-64 w-64",
        )}
        animate={reduceMotion ? undefined : { x: [0, -28, 0], y: [0, 22, 0], scale: [1, 0.96, 1] }}
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  );
}
