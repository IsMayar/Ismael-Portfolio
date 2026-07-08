import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { buttonVariants } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { hexToHslTriplet } from "../lib/color";
import { cn } from "../lib/utils";
import { getActiveResume, getPublicSettings } from "../services/cms";
import type { SiteSettings } from "../types/cms";

const defaultSettings = {
  name: "Ismael Mayar",
  title: "Full Stack Web Developer",
  heroText:
    "I build scalable web applications, backend APIs, PostgreSQL databases, and polished user interfaces with React and TypeScript. I also develop cross-platform mobile apps using React Native.",
  profilePictureUrl: "/assets/portfolio-hero.png",
};

export function HeroSection() {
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

  return (
    <section id="home" className="overflow-hidden pt-24">
      <div className="section-shell grid min-h-[calc(100vh-6rem)] items-center gap-12 py-12 lg:grid-cols-[1fr_0.92fr] lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Badge variant="secondary">Available for full-stack web and mobile projects</Badge>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">
            {name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-primary sm:text-3xl">{title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{heroText}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className={cn(buttonVariants({ size: "lg" }))} href="#projects">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a className={cn(buttonVariants({ variant: "outline", size: "lg" }))} href="#contact">
              Contact Me
              <Mail className="h-4 w-4" />
            </a>
            <a className={cn(buttonVariants({ variant: "secondary", size: "lg" }))} href={resumeUrl} download>
              Download Resume
              <ArrowDownToLine className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["Frontend", "React, TypeScript, Tailwind"],
              ["Backend", "Java, Spring Boot, REST APIs"],
              ["Mobile", "React Native apps"],
            ].map(([label, value]) => (
              <div key={label} className="border-l-2 border-primary pl-4">
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
        >
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-soft">
            <img
              src={profilePictureUrl}
              alt="Modern full-stack development workspace with web, API, database, and mobile app visuals"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {["React UI", "Spring APIs", "PostgreSQL"].map((item) => (
              <div key={item} className="rounded-md border border-border bg-card px-3 py-3 text-center text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
