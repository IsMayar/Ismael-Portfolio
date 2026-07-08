import { useEffect, useState } from "react";
import { BriefcaseBusiness, GitBranch } from "lucide-react";
import { Tooltip } from "@heroui/react";
import { navLinks } from "../../data/navigation";
import { buttonVariants } from "../ui/button";
import { cn } from "../../lib/utils";
import { getPublicSettings } from "../../services/cms";
import type { SiteSettings } from "../../types/cms";

export function Footer() {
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
  const socialLinks = [
    { label: "GitHub", href: settings?.githubUrl ?? "https://github.com/your-github-username", icon: GitBranch },
    { label: "LinkedIn", href: settings?.linkedInUrl ?? "https://www.linkedin.com/in/your-linkedin-username", icon: BriefcaseBusiness },
  ].filter((link) => Boolean(link.href));

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="section-shell grid gap-10 py-10 md:grid-cols-[1.1fr_1fr_1fr]">
        <div>
          <a href="#home" className="inline-flex items-center gap-3 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm text-primary-foreground">IM</span>
            {name}
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            {title} building web apps, backend APIs, databases, and React Native mobile experiences.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Quick links</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {navLinks.slice(0, 6).map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Connect</h2>
          <div className="mt-4 flex gap-2">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Tooltip key={link.label} content={link.label}>
                  <a
                    aria-label={link.label}
                    className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
                    href={link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </Tooltip>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border py-5">
        <div className="section-shell text-sm text-muted-foreground">
          Copyright {new Date().getFullYear()} {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
