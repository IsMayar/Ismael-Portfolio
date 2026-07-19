import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Network,
  Server,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "../lib/utils";
import { trackPortfolioEvent } from "../services/analytics";
import { getPublicProjectBySlug } from "../services/cms";
import type { CmsProject } from "../types/cms";

const architectureLayers = [
  { label: "React client", detail: "TypeScript UI", icon: Code2 },
  { label: "REST layer", detail: "Axios + JSON", icon: Network },
  { label: "Spring Boot", detail: "Services + security", icon: Server },
  { label: "PostgreSQL", detail: "Relational data", icon: Database },
];

export function ProjectCaseStudyPage() {
  const { slug = "" } = useParams();
  const [project, setProject] = useState<CmsProject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getPublicProjectBySlug(slug)
      .then((loadedProject) => {
        if (!active) {
          return;
        }
        setProject(loadedProject);
        document.title = `${loadedProject.title} | Ismael Mayar`;
        const description = document.querySelector('meta[name="description"]');
        description?.setAttribute("content", loadedProject.shortDescription);
        void trackPortfolioEvent({
          eventType: "project_view",
          page: `/projects/${slug}`,
          projectSlug: slug,
        });
      })
      .catch(() => {
        if (active) {
          setError("This case study is not published or could not be found.");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      document.title = "Ismael Mayar | Full Stack Web Developer";
    };
  }, [slug]);

  if (isLoading) {
    return (
      <main className="pt-[4.5rem]">
        <div className="section-shell py-16">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-6 h-12 w-3/4" />
          <Skeleton className="mt-4 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-10 aspect-[16/7] w-full" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Skeleton className="h-56" />
            <Skeleton className="h-56" />
          </div>
        </div>
      </main>
    );
  }

  if (!project || error) {
    return (
      <main className="grid min-h-[calc(100vh-4.5rem)] place-items-center px-4 pt-[4.5rem]">
        <div className="max-w-lg text-center">
          <p className="section-kicker">Case study unavailable</p>
          <h1 className="mt-4 text-3xl font-semibold">{error}</h1>
          <Link className={cn(buttonVariants(), "mt-7")} to="/#projects">
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-[4.5rem]">
      <section className="relative overflow-hidden border-b border-border bg-muted/30">
        {project.imageUrl ? (
          <img className="absolute inset-0 h-full w-full object-cover opacity-[0.08]" src={project.imageUrl} alt="" />
        ) : null}
        <div className="section-shell relative z-10 py-14 sm:py-20">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline" to="/#projects">
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Badge>Case study</Badge>
              {project.featured ? <Badge variant="secondary">Featured project</Badge> : null}
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">{project.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{project.shortDescription}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {project.technologies.map((technology) => <Badge key={technology} variant="outline">{technology}</Badge>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a className={cn(buttonVariants({ variant: "outline" }))} href={project.githubUrl} rel="noreferrer" target="_blank">
                  <GitBranch className="h-4 w-4" />
                  GitHub
                </a>
              ) : null}
              {project.liveDemoUrl ? (
                <a className={cn(buttonVariants())} href={project.liveDemoUrl} rel="noreferrer" target="_blank">
                  <ExternalLink className="h-4 w-4" />
                  Live demo
                </a>
              ) : null}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell">
          <FadeIn>
            <p className="section-kicker">Overview</p>
            <h2 className="section-title">From product need to production-ready foundation.</h2>
            <p className="mt-6 max-w-4xl whitespace-pre-line text-lg leading-8 text-muted-foreground">{project.fullDescription}</p>
          </FadeIn>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <FadeIn className="rounded-lg border border-border bg-card p-6">
              <p className="text-xs font-semibold uppercase text-primary">The problem</p>
              <h3 className="mt-3 text-xl font-semibold">What needed to change</h3>
              <p className="mt-4 leading-7 text-muted-foreground">{project.problem ?? project.shortDescription}</p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-border bg-card p-6" delay={0.06}>
              <p className="text-xs font-semibold uppercase text-accent">The solution</p>
              <h3 className="mt-3 text-xl font-semibold">How I approached it</h3>
              <p className="mt-4 leading-7 text-muted-foreground">{project.solution ?? project.fullDescription}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-border bg-muted/30">
        <div className="section-shell">
          <FadeIn>
            <p className="section-kicker">Product details</p>
            <h2 className="section-title">Key features and interface moments.</h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            {project.imageUrl ? (
              <img className="aspect-[16/10] h-full w-full rounded-lg border border-border object-cover shadow-soft" src={project.imageUrl} alt={`${project.title} interface`} />
            ) : (
              <div className="project-placeholder aspect-[16/10] rounded-lg"><span>UI</span></div>
            )}
            <div className="grid gap-4">
              {(project.keyFeatures.length ? project.keyFeatures : ["Responsive interface", "Typed API integration", "Maintainable architecture"]).map((feature) => (
                <div key={feature} className="flex gap-3 rounded-lg border border-border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <p className="text-sm font-medium leading-6">{feature}</p>
                </div>
              ))}
              <div className="project-placeholder min-h-32 rounded-lg"><span>UX</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell">
          <FadeIn>
            <p className="section-kicker">Architecture</p>
            <h2 className="section-title">Clear layers with one direction of responsibility.</h2>
            <p className="section-copy">{project.architecture ?? "A typed client connects to a layered REST API backed by relational persistence."}</p>
          </FadeIn>
          <div className="mt-10 grid gap-3 md:grid-cols-4">
            {architectureLayers.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <div key={layer.label} className="relative flex items-center gap-3 rounded-lg border border-border bg-card p-4 md:block md:text-center">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary md:mx-auto">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-0 font-semibold md:mt-4">{layer.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{layer.detail}</p>
                  {index < architectureLayers.length - 1 ? (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-primary md:block" />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-border bg-muted/30">
        <div className="section-shell grid gap-10 lg:grid-cols-2">
          <FadeIn>
            <p className="section-kicker">Challenges</p>
            <h2 className="mt-3 text-2xl font-semibold">The difficult parts worth solving.</h2>
            <p className="mt-5 leading-8 text-muted-foreground">{project.challenges ?? "Balancing a polished user experience with clear data and API boundaries."}</p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <p className="section-kicker">What I learned</p>
            <h2 className="mt-3 text-2xl font-semibold">How the work improved my practice.</h2>
            <p className="mt-5 leading-8 text-muted-foreground">{project.learnings ?? "The project strengthened my full-stack delivery and product decision-making."}</p>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="section-kicker">Next project</p>
            <h2 className="mt-3 text-2xl font-semibold">Explore more full-stack work.</h2>
          </div>
          <Link className={cn(buttonVariants())} to="/#projects">
            View all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
