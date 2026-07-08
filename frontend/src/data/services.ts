import { AppWindow, Database, Layers3, Server, Smartphone } from "lucide-react";
import type { Service } from "../types/portfolio";

export const services: Service[] = [
  {
    title: "Web Development",
    description: "Responsive websites and web apps built with clean React, TypeScript, and Tailwind CSS.",
    icon: AppWindow,
  },
  {
    title: "Backend API Development",
    description: "Spring Boot REST APIs with practical architecture, validation, and integration-ready contracts.",
    icon: Server,
  },
  {
    title: "Database Design",
    description: "PostgreSQL schema design, data modeling, and query-friendly structures for real products.",
    icon: Database,
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform mobile app development with React Native and API-driven workflows.",
    icon: Smartphone,
  },
  {
    title: "Full-Stack Application Development",
    description: "End-to-end product development from interface to API, database, deployment, and iteration.",
    icon: Layers3,
  },
];
