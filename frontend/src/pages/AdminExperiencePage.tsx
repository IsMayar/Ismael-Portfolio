import { AdminCmsManager, type AdminFieldConfig, type AdminFormState, StatusBadge } from "../components/admin/AdminCmsManager";
import { createExperience, deleteExperience, getAdminExperience, updateExperience } from "../services/cms";
import type { CmsExperience, ExperiencePayload } from "../types/cms";

const experienceFields: AdminFieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "organization", label: "Organization", type: "text", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "startDate", label: "Start Date", type: "date", required: true },
  { name: "endDate", label: "End Date", type: "date" },
  { name: "type", label: "Type", type: "text", required: true, placeholder: "Development" },
  { name: "sortOrder", label: "Sort Order", type: "number", min: 0 },
  { name: "current", label: "Current", type: "checkbox", helper: "Current items display Present as the end date." },
];

const initialExperienceForm: AdminFormState = {
  title: "",
  organization: "",
  description: "",
  startDate: "",
  endDate: "",
  current: false,
  type: "Development",
  sortOrder: 0,
};

function experienceToPayload(form: AdminFormState): ExperiencePayload {
  const current = Boolean(form.current);

  return {
    title: String(form.title).trim(),
    organization: String(form.organization).trim(),
    description: String(form.description).trim(),
    startDate: String(form.startDate),
    endDate: current ? null : String(form.endDate || "") || null,
    current,
    type: String(form.type).trim(),
    sortOrder: Number(form.sortOrder ?? 0),
  };
}

function experienceToForm(experience: CmsExperience): AdminFormState {
  return {
    title: experience.title,
    organization: experience.organization,
    description: experience.description,
    startDate: experience.startDate,
    endDate: experience.endDate ?? "",
    current: experience.current,
    type: experience.type,
    sortOrder: experience.sortOrder,
  };
}

export function AdminExperiencePage() {
  return (
    <AdminCmsManager<CmsExperience, ExperiencePayload>
      createItem={createExperience}
      deleteItem={deleteExperience}
      description="Manage the editable professional journey timeline shown on the portfolio."
      emptyMessage="No experience items yet. Add a timeline item to publish it."
      eyebrow="CMS"
      fetchItems={getAdminExperience}
      fields={experienceFields}
      getDescription={(experience) => experience.description}
      getTitle={(experience) => experience.title}
      initialForm={initialExperienceForm}
      renderMeta={(experience) => (
        <>
          <StatusBadge variant="secondary">{experience.type}</StatusBadge>
          <StatusBadge>{experience.current ? "Current" : "Past"}</StatusBadge>
          <StatusBadge>Order {experience.sortOrder}</StatusBadge>
        </>
      )}
      title="Experience"
      toForm={experienceToForm}
      toPayload={experienceToPayload}
      updateItem={updateExperience}
    />
  );
}
