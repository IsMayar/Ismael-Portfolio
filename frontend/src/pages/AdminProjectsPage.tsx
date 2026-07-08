import { Eye, EyeOff, Star } from "lucide-react";
import { AdminCmsManager, type AdminFieldConfig, type AdminFormState, StatusBadge } from "../components/admin/AdminCmsManager";
import { Button } from "../components/ui/button";
import { useToast } from "../context/ToastContext";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  publishProject,
  unpublishProject,
  updateProject,
} from "../services/cms";
import type { CmsProject, ProjectPayload } from "../types/cms";

const projectFields: AdminFieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true, placeholder: "SaaS Operations Dashboard" },
  { name: "technologies", label: "Technologies", type: "tags", required: true, placeholder: "React, TypeScript, Spring Boot" },
  { name: "shortDescription", label: "Short Description", type: "textarea", required: true },
  { name: "fullDescription", label: "Full Description", type: "textarea", required: true },
  { name: "imageUrl", label: "Image URL", type: "text", placeholder: "/assets/portfolio-hero.png" },
  { name: "githubUrl", label: "GitHub URL", type: "text", placeholder: "https://github.com/..." },
  { name: "liveDemoUrl", label: "Live Demo URL", type: "text", placeholder: "https://example.com" },
  { name: "featured", label: "Featured", type: "checkbox", helper: "Show this project in featured public lists." },
  { name: "published", label: "Published", type: "checkbox", helper: "Published projects appear on the public portfolio." },
];

const initialProjectForm: AdminFormState = {
  title: "",
  shortDescription: "",
  fullDescription: "",
  technologies: "",
  imageUrl: "",
  githubUrl: "",
  liveDemoUrl: "",
  featured: false,
  published: true,
};

function nullableText(value: AdminFormState[string]) {
  const text = String(value ?? "").trim();
  return text.length > 0 ? text : null;
}

function projectToPayload(form: AdminFormState): ProjectPayload {
  return {
    title: String(form.title).trim(),
    shortDescription: String(form.shortDescription).trim(),
    fullDescription: String(form.fullDescription).trim(),
    technologies: String(form.technologies)
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean),
    imageUrl: nullableText(form.imageUrl),
    githubUrl: nullableText(form.githubUrl),
    liveDemoUrl: nullableText(form.liveDemoUrl),
    featured: Boolean(form.featured),
    published: Boolean(form.published),
  };
}

function projectToForm(project: CmsProject): AdminFormState {
  return {
    title: project.title,
    shortDescription: project.shortDescription,
    fullDescription: project.fullDescription,
    technologies: project.technologies.join(", "),
    imageUrl: project.imageUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    liveDemoUrl: project.liveDemoUrl ?? "",
    featured: project.featured,
    published: project.published,
  };
}

export function AdminProjectsPage() {
  const { toast } = useToast();

  return (
    <AdminCmsManager<CmsProject, ProjectPayload>
      createItem={createProject}
      deleteItem={deleteProject}
      description="Create, edit, feature, publish, and remove portfolio projects shown on the public website."
      emptyMessage="No projects yet. Add your first project to publish it on the portfolio."
      eyebrow="CMS"
      fetchItems={getAdminProjects}
      fields={projectFields}
      getDescription={(project) => project.shortDescription}
      getTitle={(project) => project.title}
      initialForm={initialProjectForm}
      renderExtraActions={(project, helpers) => (
        <Button
          disabled={false}
          onClick={async () => {
            helpers.setMutating(true);
            try {
              const updatedProject = project.published ? await unpublishProject(project.id) : await publishProject(project.id);
              helpers.updateItemInList(updatedProject);
              toast({ title: project.published ? "Project unpublished" : "Project published", variant: "success" });
            } catch (apiError) {
              helpers.showError(apiError, "Unable to update publish status.");
            } finally {
              helpers.setMutating(false);
            }
          }}
          size="sm"
          type="button"
          variant={project.published ? "secondary" : "outline"}
        >
          {project.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {project.published ? "Unpublish" : "Publish"}
        </Button>
      )}
      renderMeta={(project) => (
        <>
          <StatusBadge variant={project.published ? "default" : "outline"}>{project.published ? "Published" : "Draft"}</StatusBadge>
          {project.featured ? (
            <StatusBadge variant="secondary">
              <Star className="h-3 w-3" />
              Featured
            </StatusBadge>
          ) : null}
          {project.technologies.slice(0, 4).map((technology) => (
            <StatusBadge key={technology}>{technology}</StatusBadge>
          ))}
        </>
      )}
      title="Projects"
      toForm={projectToForm}
      toPayload={projectToPayload}
      updateItem={updateProject}
    />
  );
}
