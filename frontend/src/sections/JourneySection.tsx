import { useEffect, useState } from "react";
import { BriefcaseBusiness, GraduationCap, Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import { getPublicExperience } from "../services/cms";
import type { CmsExperience } from "../types/cms";

function formatPeriod(item: CmsExperience) {
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  });
  const start = formatter.format(new Date(`${item.startDate}T00:00:00`));
  const end = item.current ? "Present" : item.endDate ? formatter.format(new Date(`${item.endDate}T00:00:00`)) : "Present";

  return `${start} - ${end}`;
}

export function JourneySection() {
  const [journeyItems, setJourneyItems] = useState<CmsExperience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getPublicExperience()
      .then((loadedExperience) => {
        if (isMounted) {
          setJourneyItems(loadedExperience);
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

  function getExperienceIcon(type: string) {
    const normalizedType = type.toLowerCase();
    if (normalizedType.includes("education")) {
      return GraduationCap;
    }
    if (normalizedType.includes("project")) {
      return Layers3;
    }
    return BriefcaseBusiness;
  }

  return (
    <section id="journey" className="section-pad border-y border-border bg-muted/35">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Journey</p>
          <h2 className="section-title">A development journey grounded in learning, building, and shipping.</h2>
          <p className="section-copy">
            Education, project milestones, and professional experience, all managed from the portfolio CMS.
          </p>
        </FadeIn>

        {isLoading ? (
          <div className="mt-12 grid gap-6" aria-label="Loading journey">
            {[0, 1, 2].map((item) => (
              <div key={item} className="ml-5 border-l border-border pl-9">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="mt-3 h-7 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-4/5" />
              </div>
            ))}
          </div>
        ) : null}

        {!isLoading && journeyItems.length === 0 ? (
          <p className="mt-12 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Experience items will appear here after they are added in the CMS.
          </p>
        ) : null}

        <div className="relative mt-12 grid gap-9 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-border md:before:left-[11.5rem]">
          {journeyItems.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.04}>
              <div className="relative grid gap-5 pl-14 md:grid-cols-[9rem_1fr] md:pl-0">
                <div className="absolute left-0 top-1 z-10 md:left-[9.75rem]">
                  <motion.span
                    className="grid h-10 w-10 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-md"
                    whileHover={{ scale: 1.08 }}
                  >
                    {(() => {
                      const Icon = getExperienceIcon(item.type);
                      return <Icon className="h-4 w-4" />;
                    })()}
                  </motion.span>
                </div>
                <div className="hidden pt-2 text-right md:block">
                  <p className="text-sm font-semibold text-primary">{formatPeriod(item)}</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-5 shadow-soft transition-colors hover:border-primary/30 md:ml-8 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-muted-foreground">{item.organization}</p>
                    </div>
                    <Badge variant="outline">{item.type}</Badge>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-primary md:hidden">{formatPeriod(item)}</p>
                  <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
