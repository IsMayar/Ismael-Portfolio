import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { FadeIn } from "../components/motion/FadeIn";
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

  return (
    <section id="journey" className="section-pad border-y border-border bg-muted/35">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Journey</p>
          <h2 className="section-title">An editable professional timeline for growth and experience.</h2>
          <p className="section-copy">This timeline is managed from the admin CMS and updates automatically on the public site.</p>
        </FadeIn>

        {isLoading ? (
          <div className="mt-12 flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading journey...
          </div>
        ) : null}

        {!isLoading && journeyItems.length === 0 ? (
          <p className="mt-12 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Experience items will appear here after they are added in the CMS.
          </p>
        ) : null}

        <div className="mt-12 grid gap-6">
          {journeyItems.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.04}>
              <div className="grid gap-5 rounded-lg border border-border bg-card p-5 md:grid-cols-[10rem_1fr] md:p-6">
                <div className="flex items-center gap-3 md:block">
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <p className="text-sm font-semibold text-primary md:mt-4">{formatPeriod(item)}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{item.organization}</p>
                  <p className="mt-3 leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
