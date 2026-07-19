export interface ApiResponse<T> {
  message: string;
  data: T;
  timestamp: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "ADMIN";
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  tokenType: "Bearer";
  user: AdminUser;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalMessages: number;
  unreadMessages: number;
  totalProjects: number;
  totalSkills: number;
  totalServices: number;
}

export interface MostViewedProject {
  slug: string;
  views: number;
}

export interface AnalyticsSummary {
  totalPageViews: number;
  totalProjectViews: number;
  totalResumeDownloads: number;
  totalContactSubmissions: number;
  mostViewedProjects: MostViewedProject[];
}
