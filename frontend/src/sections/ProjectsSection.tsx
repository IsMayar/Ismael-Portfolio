import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FadeIn } from "../components/motion/FadeIn";
import { ProjectDetailsDialog } from "../components/projects/ProjectDetailsDialog";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { fadeUp, staggerContainer } from "../lib/motion";
import { cn } from "../lib/utils";
import { getPublicProjects } from "../services/cms";
import type { CmsProject } from "../types/cms";

const projectFilters = ["All", "Web", "Backend", "React", "Java", "Mobile", "Spring Boot"] as const;
type ProjectFilter = (typeof projectFilters)[number];

function matchesFilter(project: CmsProject, filter: ProjectFilter) {
  if (filter === "All") {
    return true;
  }

  const searchableContent = [project.title, project.shortDescription, project.fullDescription, ...project.technologies]
    .join(" ")
    .toLowerCase();

  const terms: Record<Exclude<ProjectFilter, "All">, string[]> = {
    Web: ["web", "react", "typescript", "javascript", "html", "css", "tailwind"],
    Backend: ["backend", "api", "java", "spring", "postgresql", "rest"],
    React: ["react"],
    Java: ["java"],
    Mobile: ["mobile", "react native"],
    "Spring Boot": ["spring boot"],
  };

  return terms[filter].some((term) => searchableContent.includes(term));
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [selectedProject, setSelectedProject] = useState<CmsProject | null>(null);

  useEffect(() => {
    let isMounted = true;

    getPublicProjects()
      .then((loadedProjects) => {
        if (isMounted) {
          setProjects(loadedProjects);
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

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter, projects],
  );

  return (
    <section id="projects" className="section-pad border-y border-border bg-muted/30">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Products shaped around real users, reliable APIs, and maintainable systems.</h2>
          <p className="section-copy">
            Explore published work by discipline. Every project here is loaded from the portfolio CMS.
          </p>
        </FadeIn>

        {!isLoading && projects.length > 0 ? (
          <div className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                aria-pressed={activeFilter === filter}
                className={cn(
                  "shrink-0 rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeFilter === filter
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/35 hover:text-foreground",
                )}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        ) : null}

        {isLoading ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-2" aria-label="Loading projects">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="overflow-hidden rounded-lg border border-border bg-card">
                <Skeleton className="aspect-[16/8] w-full rounded-none" />
                <div className="p-6">
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="mt-3 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-4/5" />
                  <Skeleton className="mt-6 h-9 w-32" />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {!isLoading && projects.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card/60 px-6 py-12 text-center">
            <GitBranch className="mx-auto h-7 w-7 text-primary" />
            <h3 className="mt-4 font-semibold">Published projects are on the way</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              New case studies will appear here as they are published in the CMS.
            </p>
          </div>
        ) : null}

        {!isLoading && projects.length > 0 && filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
            <h3 className="font-semibold">No projects match this filter yet</h3>
            <button
              className="mt-2 text-sm font-semibold text-primary hover:underline"
              type="button"
              onClick={() => setActiveFilter("All")}
            >
              Show all projects
            </button>
          </div>
        ) : null}

        {!isLoading ? (
          <motion.div
            className="mt-8 grid gap-5 lg:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={staggerContainer}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id}
                  className={cn(project.featured && index === 0 && "lg:col-span-2")}
                  variants={fadeUp}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                >
                  <Card
                    className={cn(
                      "group flex h-full flex-col overflow-hidden transition-colors hover:border-primary/35",
                      project.featured && index === 0 && "lg:grid lg:grid-cols-[1.05fr_0.95fr]",
                    )}
                  >
                    {project.imageUrl ? (
                      <div className="overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} project preview`}
                          className="aspect-[16/9] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </div>
                    ) : (
                      <div className="project-placeholder aspect-[16/9]" aria-hidden="true">
                        <span>{project.title.slice(0, 2).toUpperCase()}</span>
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <CardHeader>
                        <div className="flex flex-wrap items-center gap-2">
                          {project.featured ? <Badge>Featured</Badge> : null}
                          <span className="text-xs font-medium uppercase text-muted-foreground">
                            Full-stack case study
                          </span>
                        </div>
                        <CardTitle className="mt-2">{project.title}</CardTitle>
                        <CardDescription>{project.shortDescription}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <p className="mb-5 line-clamp-3 text-sm leading-6 text-muted-foreground">
                          {project.fullDescription}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 6).map((technology) => (
                            <Badge key={technology} variant="outline">
                              {technology}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="flex-wrap gap-2">
                        {project.slug && project.caseStudyPublished ? (
                          <Link className={cn(buttonVariants({ size: "sm" }))} to={`/projects/${project.slug}`}>
                            View case study
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ) : (
                          <button
                            className={cn(buttonVariants({ size: "sm" }))}
                            type="button"
                            onClick={() => setSelectedProject(project)}
                          >
                            View details
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        )}
                        {project.githubUrl ? (
                          <a
                            aria-label={`View ${project.title} source on GitHub`}
                            className={cn(buttonVariants({ variant: "outline", size: "icon" }), "h-9 w-9")}
                            href={project.githubUrl}
                            rel="noreferrer"
                            target="_blank"
                          >
                            <GitBranch className="h-4 w-4" />
                          </a>
                        ) : null}
                        {project.liveDemoUrl ? (
                          <a
                            aria-label={`Open ${project.title} live demo`}
                            className={cn(buttonVariants({ variant: "outline", size: "icon" }), "h-9 w-9")}
                            href={project.liveDemoUrl}
                            rel="noreferrer"
                            target="_blank"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : null}
                      </CardFooter>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </div>
      <ProjectDetailsDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
