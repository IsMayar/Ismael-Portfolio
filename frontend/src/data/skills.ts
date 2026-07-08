import { Code2, Container, Database, GitBranch, Server, Smartphone } from "lucide-react";
import type { SkillCategory } from "../types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Accessible, responsive interfaces with modern React patterns.",
    icon: Code2,
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
    ],
  },
  {
    title: "Backend",
    description: "Reliable APIs and services for production-ready applications.",
    icon: Server,
    skills: [{ name: "Java" }, { name: "Spring Boot" }],
  },
  {
    title: "Database",
    description: "Structured data modeling, queries, and persistence.",
    icon: Database,
    skills: [{ name: "PostgreSQL" }],
  },
  {
    title: "Mobile",
    description: "Cross-platform mobile products with shared React expertise.",
    icon: Smartphone,
    skills: [{ name: "React Native" }],
  },
  {
    title: "DevOps / Tools",
    description: "Practical tooling for shipping and maintaining applications.",
    icon: Container,
    skills: [{ name: "Docker" }, { name: "Git" }, { name: "REST APIs" }],
  },
  {
    title: "Workflow",
    description: "Clean code, typed contracts, and maintainable delivery habits.",
    icon: GitBranch,
    skills: [{ name: "API Design" }, { name: "Component Systems" }, { name: "Responsive UX" }],
  },
];
