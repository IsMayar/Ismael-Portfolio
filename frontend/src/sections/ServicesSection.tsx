import { useEffect, useState } from "react";
import { Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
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
          <h2 className="section-title">Development services that cover the complete application lifecycle.</h2>
          <p className="section-copy">
            From focused API work to full-stack applications, each service is built around maintainable code and clear
            delivery.
          </p>
        </FadeIn>

        {isLoading ? <p className="mt-10 text-sm text-muted-foreground">Loading services...</p> : null}
        {!isLoading && services.length === 0 ? (
          <p className="mt-10 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Services will appear here after they are added in the CMS.
          </p>
        ) : null}

        <motion.div
          className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer}
        >
          {services.map((service) => {
            const Icon = getCmsIcon(service.icon, Layers3);
            return (
              <motion.div key={service.title} variants={fadeUp}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="grid h-11 w-11 place-items-center rounded-md bg-accent/12 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
