import { Eye, EyeOff, ExternalLink, Star } from "lucide-react";
import { Link } from "react-router-dom";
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
  {
    name: "slug",
    label: "Case Study Slug",
    type: "text",
    placeholder: "saas-operations-dashboard",
    helper: "Leave blank to generate from the title. Use lowercase letters, numbers, and hyphens.",
  },
  { name: "problem", label: "Problem", type: "textarea", placeholder: "What user or business problem did the project address?" },
  { name: "solution", label: "Solution", type: "textarea", placeholder: "How did you approach and solve the problem?" },
  { name: "keyFeatures", label: "Key Features", type: "tags", placeholder: "Authentication, Analytics dashboard, Responsive workflows" },
  { name: "architecture", label: "Architecture Overview", type: "textarea", placeholder: "Describe the client, API, service, and database layers." },
  { name: "challenges", label: "Challenges", type: "textarea", placeholder: "What were the most important technical or product challenges?" },
  { name: "learnings", label: "What I Learned", type: "textarea", placeholder: "What did this project improve in your engineering practice?" },
  { name: "imageUrl", label: "Image URL", type: "text", placeholder: "/assets/portfolio-hero.png" },
  { name: "githubUrl", label: "GitHub URL", type: "text", placeholder: "https://github.com/..." },
  { name: "liveDemoUrl", label: "Live Demo URL", type: "text", placeholder: "https://example.com" },
  { name: "featured", label: "Featured", type: "checkbox", helper: "Show this project in featured public lists." },
  { name: "published", label: "Published", type: "checkbox", helper: "Published projects appear on the public portfolio." },
  {
    name: "caseStudyPublished",
    label: "Publish Case Study",
    type: "checkbox",
    helper: "The public case-study route is available only when both the project and case study are published.",
  },
];

const initialProjectForm: AdminFormState = {
  title: "",
  shortDescription: "",
  fullDescription: "",
  technologies: "",
  slug: "",
  problem: "",
  solution: "",
  keyFeatures: "",
  architecture: "",
  challenges: "",
  learnings: "",
  imageUrl: "",
  githubUrl: "",
  liveDemoUrl: "",
  featured: false,
  published: true,
  caseStudyPublished: false,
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
    slug: nullableText(form.slug),
    problem: nullableText(form.problem),
    solution: nullableText(form.solution),
    keyFeatures: String(form.keyFeatures ?? "")
      .split(",")
      .map((feature) => feature.trim())
      .filter(Boolean),
    architecture: nullableText(form.architecture),
    challenges: nullableText(form.challenges),
    learnings: nullableText(form.learnings),
    technologies: String(form.technologies)
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean),
    imageUrl: nullableText(form.imageUrl),
    githubUrl: nullableText(form.githubUrl),
    liveDemoUrl: nullableText(form.liveDemoUrl),
    featured: Boolean(form.featured),
    published: Boolean(form.published),
    caseStudyPublished: Boolean(form.caseStudyPublished),
  };
}

function projectToForm(project: CmsProject): AdminFormState {
  return {
    title: project.title,
    shortDescription: project.shortDescription,
    fullDescription: project.fullDescription,
    technologies: project.technologies.join(", "),
    slug: project.slug ?? "",
    problem: project.problem ?? "",
    solution: project.solution ?? "",
    keyFeatures: project.keyFeatures.join(", "),
    architecture: project.architecture ?? "",
    challenges: project.challenges ?? "",
    learnings: project.learnings ?? "",
    imageUrl: project.imageUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    liveDemoUrl: project.liveDemoUrl ?? "",
    featured: project.featured,
    published: project.published,
    caseStudyPublished: project.caseStudyPublished,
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
        <>
        {project.slug && project.caseStudyPublished && project.published ? (
          <Link className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold text-primary hover:bg-primary/10" to={`/projects/${project.slug}`}>
            <ExternalLink className="h-4 w-4" />
            Case study
          </Link>
        ) : null}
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
        </>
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
          <StatusBadge variant={project.caseStudyPublished ? "secondary" : "outline"}>
            {project.caseStudyPublished ? "Case study live" : "Case study draft"}
          </StatusBadge>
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
