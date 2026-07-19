export interface CmsProject {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  slug: string | null;
  problem: string | null;
  solution: string | null;
  keyFeatures: string[];
  architecture: string | null;
  challenges: string | null;
  learnings: string | null;
  technologies: string[];
  imageUrl: string | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  featured: boolean;
  published: boolean;
  caseStudyPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectPayload {
  title: string;
  shortDescription: string;
  fullDescription: string;
  slug?: string | null;
  problem?: string | null;
  solution?: string | null;
  keyFeatures: string[];
  architecture?: string | null;
  challenges?: string | null;
  learnings?: string | null;
  technologies: string[];
  imageUrl?: string | null;
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
  featured: boolean;
  published: boolean;
  caseStudyPublished: boolean;
}

export interface CmsSkill {
  id: number;
  name: string;
  category: string;
  level: number;
  icon: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface SkillPayload {
  name: string;
  category: string;
  level: number;
  icon?: string | null;
  sortOrder: number;
}

export interface CmsService {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServicePayload {
  title: string;
  description: string;
  icon?: string | null;
  sortOrder: number;
}

export interface CmsExperience {
  id: number;
  title: string;
  organization: string;
  description: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  type: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ExperiencePayload {
  title: string;
  organization: string;
  description: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  type: string;
  sortOrder: number;
}

export interface CmsResume {
  id: number;
  label: string;
  resumeUrl: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ResumePayload {
  label: string;
  resumeUrl: string;
  active: boolean;
}

export interface SiteSettings {
  id: number;
  name: string;
  title: string;
  heroText: string;
  aboutText: string;
  email: string;
  phone: string | null;
  location: string | null;
  githubUrl: string | null;
  linkedInUrl: string | null;
  profilePictureUrl: string | null;
  primaryColor: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettingsPayload {
  name: string;
  title: string;
  heroText: string;
  aboutText: string;
  email: string;
  phone?: string | null;
  location?: string | null;
  githubUrl?: string | null;
  linkedInUrl?: string | null;
  profilePictureUrl?: string | null;
  primaryColor: string;
}
