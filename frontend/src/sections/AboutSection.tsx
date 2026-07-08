import { useEffect, useMemo, useState } from "react";
import { Code2, Database, Server, Smartphone } from "lucide-react";
import { FadeIn } from "../components/motion/FadeIn";
import { cn } from "../lib/utils";
import { getPublicSettings } from "../services/cms";
import type { SiteSettings } from "../types/cms";

const strengths = [
  { label: "Frontend apps", icon: Code2 },
  { label: "Backend APIs", icon: Server },
  { label: "Databases", icon: Database },
  { label: "Mobile apps", icon: Smartphone },
];

const defaultAboutText =
  "I am Ismael Mayar, a Full Stack Web Developer who builds scalable web applications from the user interface through the backend, database, and deployment workflow. My work combines React, TypeScript, Tailwind CSS, Java, Spring Boot, PostgreSQL, Docker, and clean REST API design.\n\nI can also build mobile applications with React Native, which helps me create connected experiences across web and mobile while keeping the architecture clear, maintainable, and ready for growth.";

export function AboutSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    let isMounted = true;

    getPublicSettings()
      .then((loadedSettings) => {
        if (isMounted) {
          setSettings(loadedSettings);
        }
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  const aboutParagraphs = useMemo(() => {
    return (settings?.aboutText ?? defaultAboutText)
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }, [settings]);

  return (
    <section id="about" className="section-pad border-t border-border bg-muted/35">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <FadeIn>
          <p className="section-kicker">About</p>
          <h2 className="section-title">A practical full-stack developer focused on complete product delivery.</h2>
        </FadeIn>

        <FadeIn delay={0.08}>
          {aboutParagraphs.map((paragraph, index) => (
            <p key={paragraph} className={cn("text-lg leading-8 text-muted-foreground", index > 0 && "mt-5")}>
              {paragraph}
            </p>
          ))}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold">{item.label}</span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
