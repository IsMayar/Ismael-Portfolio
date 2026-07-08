import { useEffect, useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "../components/motion/FadeIn";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { fadeUp, staggerContainer } from "../lib/motion";
import { cn } from "../lib/utils";
import { getPublicProjects } from "../services/cms";
import type { CmsProject } from "../types/cms";

export function ProjectsSection() {
  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <section id="projects" className="section-pad border-y border-border bg-muted/35">
      <div className="section-shell">
        <FadeIn>
          <p className="section-kicker">Projects</p>
          <h2 className="section-title">Professional project cards ready for real case studies.</h2>
          <p className="section-copy">Published projects are loaded from the portfolio CMS and stay editable from the admin dashboard.</p>
        </FadeIn>

        {isLoading ? <p className="mt-10 text-sm text-muted-foreground">Loading projects...</p> : null}
        {!isLoading && projects.length === 0 ? (
          <p className="mt-10 rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Projects will appear here after they are published.
          </p>
        ) : null}

        <motion.div
          className="mt-10 grid gap-5 lg:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer}
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={fadeUp}>
              <Card className="flex h-full flex-col">
                {project.imageUrl ? (
                  <img src={project.imageUrl} alt={project.title} className="aspect-[16/9] w-full rounded-t-lg object-cover" />
                ) : null}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.shortDescription}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="mb-5 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.fullDescription}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <Badge key={technology}>{technology}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-3">
                  {project.githubUrl ? (
                    <a
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                      href={project.githubUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <GitBranch className="h-4 w-4" />
                      GitHub
                    </a>
                  ) : null}
                  {project.liveDemoUrl ? (
                    <a className={cn(buttonVariants({ size: "sm" }))} href={project.liveDemoUrl} rel="noreferrer" target="_blank">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  ) : null}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
