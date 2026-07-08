import { api } from "./api";
import type { AdminUser, ApiResponse, LoginResponse } from "../types/admin";

export async function loginAdmin(email: string, password: string) {
  const response = await api.post<ApiResponse<LoginResponse>>("/auth/login", { email, password });
  return response.data.data;
}

export async function getCurrentAdmin() {
  const response = await api.get<ApiResponse<AdminUser>>("/auth/me");
  return response.data.data;
}
