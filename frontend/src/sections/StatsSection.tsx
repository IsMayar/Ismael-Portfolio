import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const stats = [
  { value: 4, suffix: "+", label: "Projects built" },
  { value: 12, suffix: "+", label: "Technologies" },
  { value: 100, suffix: "%", label: "Full-stack focus" },
  { value: 100, suffix: "%", label: "Responsive design" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!isInView || reduceMotion) {
      return;
    }

    const startedAt = performance.now();
    const duration = 900;
    let frame = 0;

    const update = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      setDisplayValue(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section aria-label="Portfolio highlights" className="border-y border-border/70 bg-card/70">
      <div className="section-shell grid grid-cols-2 divide-x divide-y divide-border/70 sm:grid-cols-4 sm:divide-y-0">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="px-4 py-7 text-center sm:px-5 sm:py-9"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ delay: index * 0.06 }}
          >
            <p className="text-2xl font-semibold text-foreground sm:text-3xl">
              <AnimatedCounter suffix={stat.suffix} value={stat.value} />
            </p>
            <p className="mt-1 text-xs font-medium uppercase text-muted-foreground sm:text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
