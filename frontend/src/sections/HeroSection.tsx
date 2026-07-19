import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowRight, Code2, Database, Mail, Server, Smartphone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedBackground } from "../components/effects/AnimatedBackground";
import { buttonVariants } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { hexToHslTriplet } from "../lib/color";
import { cn } from "../lib/utils";
import { getActiveResume, getPublicSettings } from "../services/cms";
import type { SiteSettings } from "../types/cms";
import { trackResumeDownload } from "../services/analytics";

const defaultSettings = {
  name: "Ismael Mayar",
  title: "Full Stack Web Developer",
  heroText:
    "I build scalable web applications, backend APIs, PostgreSQL databases, and polished user interfaces with React and TypeScript. I also develop cross-platform mobile apps using React Native.",
  profilePictureUrl: "/assets/portfolio-hero.png",
};

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [resumeUrl, setResumeUrl] = useState("/Ismael-Mayar-Resume.pdf");

  useEffect(() => {
    let isMounted = true;

    async function loadHeroContent() {
      try {
        const [loadedSettings, activeResume] = await Promise.all([getPublicSettings(), getActiveResume()]);

        if (!isMounted) {
          return;
        }

        setSettings(loadedSettings);
        setResumeUrl(activeResume.resumeUrl);

        const primaryColor = hexToHslTriplet(loadedSettings.primaryColor);
        if (primaryColor) {
          document.documentElement.style.setProperty("--primary", primaryColor);
          document.documentElement.style.setProperty("--ring", primaryColor);
        }
      } catch {
        // Keep the seeded static defaults visible if the API is temporarily unavailable.
      }
    }

    loadHeroContent();

    return () => {
      isMounted = false;
    };
  }, []);

  const name = settings?.name ?? defaultSettings.name;
  const title = settings?.title ?? defaultSettings.title;
  const heroText = settings?.heroText ?? defaultSettings.heroText;
  const profilePictureUrl = settings?.profilePictureUrl || defaultSettings.profilePictureUrl;
  const techBadges = [
    { label: "React + TypeScript", icon: Code2, className: "-left-5 top-16" },
    { label: "Spring Boot", icon: Server, className: "-right-5 top-28" },
    { label: "PostgreSQL", icon: Database, className: "-left-3 bottom-24" },
    { label: "React Native", icon: Smartphone, className: "-right-3 bottom-12" },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-[4.5rem]">
      <AnimatedBackground variant="hero" />
      <img
        aria-hidden="true"
        alt=""
        className="absolute bottom-0 right-0 w-[34rem] max-w-none opacity-[0.055] lg:hidden"
        src={profilePictureUrl}
      />
      <div className="section-shell relative z-10 grid min-h-[min(44rem,calc(100svh-7rem))] items-center gap-12 py-5 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <Badge className="availability-badge border-accent/30 bg-accent/10 text-foreground" variant="outline">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for work
          </Badge>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-primary">{name}</span>
          </h1>
          <p className="mt-5 text-xl font-semibold text-foreground sm:text-2xl">{title}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{heroText}</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Smartphone className="h-4 w-4 text-accent" />
            React Native mobile experiences, built on the same reliable APIs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className={cn(buttonVariants({ size: "lg" }))} href="#projects">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              href={resumeUrl}
              download
              onClick={() => trackResumeDownload("hero")}
            >
              Download Resume
              <ArrowDownToLine className="h-4 w-4" />
            </a>
            <a className={cn(buttonVariants({ variant: "outline", size: "lg" }), "glass-surface")} href="#contact">
              Contact Me
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-3 border-t border-border/70 pt-6">
            {[
              ["Frontend", "React + TS"],
              ["Backend", "Spring Boot"],
              ["Mobile", "React Native"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative mx-auto hidden w-full max-w-[36rem] lg:ml-auto lg:block"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
        >
          <div className="glass-panel relative overflow-hidden rounded-lg p-2 shadow-2xl">
            <div className="absolute inset-x-0 top-0 flex h-10 items-center gap-1.5 border-b border-border/70 px-4" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="ml-3 text-xs font-medium text-muted-foreground">portfolio.tsx</span>
            </div>
            <img
              src={profilePictureUrl}
              alt={`A visual overview of ${name}'s full-stack development work`}
              className="mt-10 aspect-[4/3] w-full rounded-md object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-md border border-white/30 bg-background/88 p-4 shadow-lg backdrop-blur-md">
              <p className="text-xs font-semibold uppercase text-primary">Currently building</p>
              <p className="mt-1 text-sm font-semibold">Scalable products across web, APIs, and mobile</p>
            </div>
          </div>

          {techBadges.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className={cn(
                  "glass-surface absolute hidden items-center gap-2 rounded-md border border-border/80 px-3 py-2 text-xs font-semibold shadow-lg sm:flex",
                  item.className,
                )}
                animate={reduceMotion ? undefined : { y: [0, index % 2 === 0 ? -7 : 7, 0] }}
                transition={{ duration: 4 + index * 0.4, ease: "easeInOut", repeat: Infinity }}
              >
                <Icon className="h-4 w-4 text-primary" />
                {item.label}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
