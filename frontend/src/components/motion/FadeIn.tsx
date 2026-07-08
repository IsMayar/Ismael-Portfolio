import type { PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "../../lib/motion";
import { cn } from "../../lib/utils";

interface FadeInProps extends PropsWithChildren {
  className?: string;
  delay?: number;
}

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={fadeUp}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
