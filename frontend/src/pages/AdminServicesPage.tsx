import { AdminCmsManager, type AdminFieldConfig, type AdminFormState, StatusBadge } from "../components/admin/AdminCmsManager";
import { createService, deleteService, getAdminServices, updateService } from "../services/cms";
import type { CmsService, ServicePayload } from "../types/cms";

const serviceFields: AdminFieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true, placeholder: "Web Development" },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "icon", label: "Icon", type: "text", placeholder: "MonitorSmartphone" },
  { name: "sortOrder", label: "Sort Order", type: "number", min: 0 },
];

const initialServiceForm: AdminFormState = {
  title: "",
  description: "",
  icon: "MonitorSmartphone",
  sortOrder: 0,
};

function serviceToPayload(form: AdminFormState): ServicePayload {
  return {
    title: String(form.title).trim(),
    description: String(form.description).trim(),
    icon: String(form.icon ?? "").trim() || null,
    sortOrder: Number(form.sortOrder ?? 0),
  };
}

function serviceToForm(service: CmsService): AdminFormState {
  return {
    title: service.title,
    description: service.description,
    icon: service.icon ?? "",
    sortOrder: service.sortOrder,
  };
}

export function AdminServicesPage() {
  return (
    <AdminCmsManager<CmsService, ServicePayload>
      createItem={createService}
      deleteItem={deleteService}
      description="Manage service cards displayed on the public portfolio."
      emptyMessage="No services yet. Add a service card to show it on the homepage."
      eyebrow="CMS"
      fetchItems={getAdminServices}
      fields={serviceFields}
      getDescription={(service) => service.description}
      getTitle={(service) => service.title}
      initialForm={initialServiceForm}
      renderMeta={(service) => (
        <>
          <StatusBadge>{service.icon ?? "No icon"}</StatusBadge>
          <StatusBadge>Order {service.sortOrder}</StatusBadge>
        </>
      )}
      title="Services"
      toForm={serviceToForm}
      toPayload={serviceToPayload}
      updateItem={updateService}
    />
  );
}
