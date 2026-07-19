import { useEffect } from "react";
import { ExternalLink, GitBranch, X } from "lucide-react";
import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";
import { cn } from "../../lib/utils";
import type { CmsProject } from "../../types/cms";

interface ProjectDetailsDialogProps {
  project: CmsProject | null;
  onClose: () => void;
}

export function ProjectDetailsDialog({ project, onClose }: ProjectDetailsDialogProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, project]);

  if (!project) {
    return null;
  }

  return (
    <div
      aria-label={`${project.title} project details`}
      aria-modal="true"
      className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-foreground/55 p-4 backdrop-blur-sm"
      role="dialog"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) {
          onClose();
        }
      }}
    >
      <div className="relative my-8 w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
        <button
          aria-label="Close project details"
          className={cn(buttonVariants({ variant: "outline", size: "icon" }), "absolute right-3 top-3 z-10 bg-background/90")}
          type="button"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </button>

        {project.imageUrl ? (
          <img className="aspect-[16/7] w-full object-cover" src={project.imageUrl} alt="" />
        ) : (
          <div className="project-placeholder aspect-[16/7] w-full" aria-hidden="true">
            <span>{project.title.slice(0, 2).toUpperCase()}</span>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-semibold sm:text-3xl">{project.title}</h2>
            {project.featured ? <Badge>Featured</Badge> : null}
          </div>
          <p className="mt-4 whitespace-pre-line leading-7 text-muted-foreground">{project.fullDescription}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <Badge key={technology} variant="outline">
                {technology}
              </Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl ? (
              <a className={cn(buttonVariants({ variant: "outline" }))} href={project.githubUrl} rel="noreferrer" target="_blank">
                <GitBranch className="h-4 w-4" />
                View source
              </a>
            ) : null}
            {project.liveDemoUrl ? (
              <a className={cn(buttonVariants())} href={project.liveDemoUrl} rel="noreferrer" target="_blank">
                <ExternalLink className="h-4 w-4" />
                Open live demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
