import { api } from "./api";
import type { AnalyticsSummary, ApiResponse, ContactMessage, DashboardStats } from "../types/admin";

export async function getDashboardStats() {
  const response = await api.get<ApiResponse<DashboardStats>>("/admin/dashboard/stats");
  return response.data.data;
}

export async function getMessages() {
  const response = await api.get<ApiResponse<ContactMessage[]>>("/admin/messages");
  return response.data.data;
}

export async function getMessage(id: number) {
  const response = await api.get<ApiResponse<ContactMessage>>(`/admin/messages/${id}`);
  return response.data.data;
}

export async function markMessageRead(id: number) {
  const response = await api.patch<ApiResponse<ContactMessage>>(`/admin/messages/${id}/read`);
  return response.data.data;
}

export async function markMessageUnread(id: number) {
  const response = await api.patch<ApiResponse<ContactMessage>>(`/admin/messages/${id}/unread`);
  return response.data.data;
}

export async function deleteMessage(id: number) {
  await api.delete<ApiResponse<null>>(`/admin/messages/${id}`);
}

export async function getAnalyticsSummary() {
  const response = await api.get<ApiResponse<AnalyticsSummary>>("/admin/analytics/summary");
  return response.data.data;
}
