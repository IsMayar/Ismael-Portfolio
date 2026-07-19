import { useEffect, useState } from "react";
import { Layers3, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Skeleton } from "../components/ui/skeleton";
import { getCmsIcon } from "../lib/icons";
import { fadeUp, staggerContainer } from "../lib/motion";
import { getPublicServices } from "../services/cms";
import type { CmsService } from "../types/cms";

export function ServicesSection() {
  const [services, setServices] = useState<CmsService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getPublicServices()
      .then((loadedServices) => {
        if (isMounted) {
          setServices(loadedServices);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="services" className="section-pad">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Services</p>
          <h2 className="section-title">Focused engineering support, from a single API to a complete product.</h2>
          <p className="section-copy">
            Each engagement is shaped around useful outcomes: a polished interface, a dependable backend, well-modeled
            data, or the complete system working together.
          </p>
        </FadeIn>

        {isLoading ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading services">
            {[0, 1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-lg border border-border bg-card p-6">
                <Skeleton className="h-11 w-11" />
                <Skeleton className="mt-5 h-6 w-2/3" />
                <Skeleton className="mt-4 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
              </div>
            ))}
          </div>
        ) : null}
        {!isLoading && services.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border px-6 py-12 text-center">
            <Sparkles className="mx-auto h-7 w-7 text-primary" />
            <h3 className="mt-4 font-semibold">Services are being updated</h3>
            <p className="mt-2 text-sm text-muted-foreground">The current service offering will appear here shortly.</p>
          </div>
        ) : null}

        {!isLoading ? <motion.div
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer}
        >
          {services.map((service, index) => {
            const Icon = getCmsIcon(service.icon, Layers3);
            return (
              <motion.div
                key={service.title}
                className="group relative h-full overflow-hidden rounded-lg border border-border bg-card p-6 shadow-soft transition-colors hover:border-primary/35"
                variants={fadeUp}
                whileHover={{ y: -5 }}
              >
                    <div className="flex items-start justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                      <span className="text-3xl font-semibold text-border">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div> : null}
      </div>
    </section>
  );
}
