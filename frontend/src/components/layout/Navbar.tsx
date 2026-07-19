import { useEffect, useState } from "react";
import { ArrowDownToLine, Mail, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { navLinks } from "../../data/navigation";
import { cn } from "../../lib/utils";
import { getActiveResume } from "../../services/cms";
import { trackResumeDownload } from "../../services/analytics";
import { buttonVariants } from "../ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [resumeUrl, setResumeUrl] = useState("/Ismael-Mayar-Resume.pdf");
  const isHomePage = location.pathname === "/";
  const sectionHref = (href: string) => (isHomePage ? href : `/${href}`);

  useEffect(() => {
    getActiveResume()
      .then((resume) => setResumeUrl(resume.resumeUrl))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/82 backdrop-blur-xl">
      <nav aria-label="Primary navigation" className="section-shell flex h-[4.5rem] items-center justify-between">
        <a
          href={sectionHref("#home")}
          className="group flex items-center gap-3 font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setIsOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm text-primary-foreground shadow-sm transition-transform group-hover:-translate-y-0.5">
            IM
          </span>
          <span className="hidden sm:inline">Ismael Mayar</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.slice(1).map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive && "text-foreground",
                )}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    layoutId="active-navigation"
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <a
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            href={resumeUrl}
            download
            onClick={() => trackResumeDownload("navbar")}
          >
            <ArrowDownToLine className="h-4 w-4" />
            Resume
          </a>
          <a className={cn(buttonVariants({ size: "sm" }))} href={sectionHref("#contact")}>
            <Mail className="h-4 w-4" />
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            className="border-t border-border bg-background/96 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="section-shell grid gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={sectionHref(link.href)}
                  className={cn(
                    "rounded-md px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                    activeSection === link.href.slice(1) && "bg-muted text-foreground",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-4">
                <a
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  href={resumeUrl}
                  download
                  onClick={() => {
                    trackResumeDownload("mobile_navigation");
                    setIsOpen(false);
                  }}
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Resume
                </a>
                <a className={cn(buttonVariants({ size: "sm" }))} href={sectionHref("#contact")} onClick={() => setIsOpen(false)}>
                  <Mail className="h-4 w-4" />
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
