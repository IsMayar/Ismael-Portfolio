import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    title: "SaaS Operations Dashboard",
    description:
      "A full-stack dashboard for teams to monitor activity, manage records, and review operational metrics with secure API access.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/your-github-username/saas-dashboard",
    liveUrl: "https://example.com/saas-dashboard",
  },
  {
    title: "E-Commerce API Platform",
    description:
      "A backend commerce platform with product catalog, order workflows, authentication-ready endpoints, and PostgreSQL persistence.",
    technologies: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/your-github-username/ecommerce-api",
    liveUrl: "https://example.com/ecommerce-api",
  },
  {
    title: "React Native Field Service App",
    description:
      "A mobile app concept for field teams to review tasks, update status, and sync activity through a REST API backend.",
    technologies: ["React Native", "TypeScript", "REST APIs", "JavaScript"],
    githubUrl: "https://github.com/your-github-username/field-service-app",
    liveUrl: "https://example.com/field-service-app",
  },
  {
    title: "Developer Collaboration Portal",
    description:
      "A clean web portal for project notes, issue tracking, and team collaboration with reusable UI components and typed data flows.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    githubUrl: "https://github.com/your-github-username/collaboration-portal",
    liveUrl: "https://example.com/collaboration-portal",
  },
];
