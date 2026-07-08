import { AdminCmsManager, type AdminFieldConfig, type AdminFormState, StatusBadge } from "../components/admin/AdminCmsManager";
import { createSkill, deleteSkill, getAdminSkills, updateSkill } from "../services/cms";
import type { CmsSkill, SkillPayload } from "../types/cms";

const skillFields: AdminFieldConfig[] = [
  { name: "name", label: "Name", type: "text", required: true, placeholder: "React" },
  { name: "category", label: "Category", type: "text", required: true, placeholder: "Frontend" },
  { name: "level", label: "Level", type: "number", required: true, min: 0, max: 100 },
  { name: "icon", label: "Icon", type: "text", placeholder: "Code2" },
  { name: "sortOrder", label: "Sort Order", type: "number", min: 0 },
];

const initialSkillForm: AdminFormState = {
  name: "",
  category: "Frontend",
  level: 80,
  icon: "Code2",
  sortOrder: 0,
};

function skillToPayload(form: AdminFormState): SkillPayload {
  return {
    name: String(form.name).trim(),
    category: String(form.category).trim(),
    level: Number(form.level),
    icon: String(form.icon ?? "").trim() || null,
    sortOrder: Number(form.sortOrder ?? 0),
  };
}

function skillToForm(skill: CmsSkill): AdminFormState {
  return {
    name: skill.name,
    category: skill.category,
    level: skill.level,
    icon: skill.icon ?? "",
    sortOrder: skill.sortOrder,
  };
}

export function AdminSkillsPage() {
  return (
    <AdminCmsManager<CmsSkill, SkillPayload>
      createItem={createSkill}
      deleteItem={deleteSkill}
      description="Manage the skills and categories rendered in the public skills section."
      emptyMessage="No skills yet. Add skills to populate the public skills section."
      eyebrow="CMS"
      fetchItems={getAdminSkills}
      fields={skillFields}
      getDescription={(skill) => `${skill.category} - ${skill.level}%`}
      getTitle={(skill) => skill.name}
      initialForm={initialSkillForm}
      renderMeta={(skill) => (
        <>
          <StatusBadge variant="secondary">{skill.category}</StatusBadge>
          <StatusBadge>{skill.level}%</StatusBadge>
          <StatusBadge>Order {skill.sortOrder}</StatusBadge>
        </>
      )}
      title="Skills"
      toForm={skillToForm}
      toPayload={skillToPayload}
      updateItem={updateSkill}
    />
  );
}
