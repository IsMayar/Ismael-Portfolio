import { api } from "./api";
import type { ApiResponse } from "../types/admin";
import type {
  CmsExperience,
  CmsProject,
  CmsResume,
  CmsService,
  CmsSkill,
  ExperiencePayload,
  ProjectPayload,
  ResumePayload,
  ServicePayload,
  SiteSettings,
  SiteSettingsPayload,
  SkillPayload,
} from "../types/cms";

async function getData<T>(request: Promise<{ data: ApiResponse<T> }>) {
  const response = await request;
  return response.data.data;
}

export function getPublicProjects() {
  return getData(api.get<ApiResponse<CmsProject[]>>("/projects"));
}

export function getFeaturedProjects() {
  return getData(api.get<ApiResponse<CmsProject[]>>("/projects/featured"));
}

export function getPublicProjectBySlug(slug: string) {
  return getData(api.get<ApiResponse<CmsProject>>(`/projects/${encodeURIComponent(slug)}`));
}

export function getPublicSkills() {
  return getData(api.get<ApiResponse<CmsSkill[]>>("/skills"));
}

export function getPublicServices() {
  return getData(api.get<ApiResponse<CmsService[]>>("/services"));
}

export function getPublicExperience() {
  return getData(api.get<ApiResponse<CmsExperience[]>>("/experience"));
}

export function getActiveResume() {
  return getData(api.get<ApiResponse<CmsResume>>("/resume/active"));
}

export function getPublicSettings() {
  return getData(api.get<ApiResponse<SiteSettings>>("/settings"));
}

export function getAdminProjects() {
  return getData(api.get<ApiResponse<CmsProject[]>>("/admin/projects"));
}

export function createProject(payload: ProjectPayload) {
  return getData(api.post<ApiResponse<CmsProject>>("/admin/projects", payload));
}

export function updateProject(id: number, payload: ProjectPayload) {
  return getData(api.put<ApiResponse<CmsProject>>(`/admin/projects/${id}`, payload));
}

export function publishProject(id: number) {
  return getData(api.patch<ApiResponse<CmsProject>>(`/admin/projects/${id}/publish`));
}

export function unpublishProject(id: number) {
  return getData(api.patch<ApiResponse<CmsProject>>(`/admin/projects/${id}/unpublish`));
}

export async function deleteProject(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/projects/${id}`);
}

export function getAdminSkills() {
  return getData(api.get<ApiResponse<CmsSkill[]>>("/admin/skills"));
}

export function createSkill(payload: SkillPayload) {
  return getData(api.post<ApiResponse<CmsSkill>>("/admin/skills", payload));
}

export function updateSkill(id: number, payload: SkillPayload) {
  return getData(api.put<ApiResponse<CmsSkill>>(`/admin/skills/${id}`, payload));
}

export async function deleteSkill(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/skills/${id}`);
}

export function getAdminServices() {
  return getData(api.get<ApiResponse<CmsService[]>>("/admin/services"));
}

export function createService(payload: ServicePayload) {
  return getData(api.post<ApiResponse<CmsService>>("/admin/services", payload));
}

export function updateService(id: number, payload: ServicePayload) {
  return getData(api.put<ApiResponse<CmsService>>(`/admin/services/${id}`, payload));
}

export async function deleteService(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/services/${id}`);
}

export function getAdminExperience() {
  return getData(api.get<ApiResponse<CmsExperience[]>>("/admin/experience"));
}

export function createExperience(payload: ExperiencePayload) {
  return getData(api.post<ApiResponse<CmsExperience>>("/admin/experience", payload));
}

export function updateExperience(id: number, payload: ExperiencePayload) {
  return getData(api.put<ApiResponse<CmsExperience>>(`/admin/experience/${id}`, payload));
}

export async function deleteExperience(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/experience/${id}`);
}

export function getAdminResumes() {
  return getData(api.get<ApiResponse<CmsResume[]>>("/admin/resume"));
}

export function createResume(payload: ResumePayload) {
  return getData(api.post<ApiResponse<CmsResume>>("/admin/resume", payload));
}

export function setActiveResume(id: number) {
  return getData(api.patch<ApiResponse<CmsResume>>(`/admin/resume/${id}/active`));
}

export async function deleteResume(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/resume/${id}`);
}

export function getAdminSettings() {
  return getData(api.get<ApiResponse<SiteSettings>>("/admin/settings"));
}

export function updateSettings(payload: SiteSettingsPayload) {
  return getData(api.put<ApiResponse<SiteSettings>>("/admin/settings", payload));
}
