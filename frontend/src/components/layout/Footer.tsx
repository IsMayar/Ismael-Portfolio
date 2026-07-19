import { useEffect, useState } from "react";
import { ArrowUp, BriefcaseBusiness, Code2, GitBranch } from "lucide-react";
import { Tooltip } from "@heroui/react";
import { useLocation } from "react-router-dom";
import { navLinks } from "../../data/navigation";
import { buttonVariants } from "../ui/button";
import { cn } from "../../lib/utils";
import { getPublicSettings } from "../../services/cms";
import type { SiteSettings } from "../../types/cms";

export function Footer() {
  const location = useLocation();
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

  const name = settings?.name ?? "Ismael Mayar";
  const title = settings?.title ?? "Full Stack Web Developer";
  const sectionHref = (href: string) => (location.pathname === "/" ? href : `/${href}`);
  const socialLinks = [
    { label: "GitHub", href: settings?.githubUrl, icon: GitBranch },
    { label: "LinkedIn", href: settings?.linkedInUrl, icon: BriefcaseBusiness },
  ].filter((link) => Boolean(link.href));

  return (
    <footer className="border-t border-border bg-foreground text-background dark:bg-card dark:text-foreground">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.25fr_0.9fr_0.85fr]">
        <div>
          <a href={sectionHref("#home")} className="inline-flex items-center gap-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm text-primary-foreground">IM</span>
            {name}
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-background/65 dark:text-muted-foreground">
            {title} building web apps, backend APIs, databases, and React Native mobile experiences.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-background/15 px-3 py-2 text-xs font-medium text-background/70 dark:border-border dark:text-muted-foreground">
            <Code2 className="h-4 w-4 text-primary" />
            Built with React, TypeScript, Spring Boot, and PostgreSQL
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Quick links</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {navLinks.slice(0, 6).map((link) => (
              <a key={link.href} href={sectionHref(link.href)} className="text-sm text-background/65 hover:text-background dark:text-muted-foreground dark:hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Connect</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Tooltip key={link.label} content={link.label}>
                  <a
                    aria-label={link.label}
                    className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
                    href={link.href!}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </Tooltip>
              );
            })}
            <Tooltip content="Back to top">
              <a
                aria-label="Back to top"
                className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
                href={sectionHref("#home")}
              >
                <ArrowUp className="h-4 w-4" />
              </a>
            </Tooltip>
          </div>
        </div>
      </div>

      <div className="border-t border-background/15 py-5 dark:border-border">
        <div className="section-shell flex flex-wrap items-center justify-between gap-2 text-sm text-background/60 dark:text-muted-foreground">
          Copyright {new Date().getFullYear()} {name}. All rights reserved.
          <span>Designed and developed with care.</span>
        </div>
      </div>
    </footer>
  );
}
