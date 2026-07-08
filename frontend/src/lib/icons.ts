import {
  BriefcaseBusiness,
  Code2,
  Database,
  GitBranch,
  Layers3,
  MonitorSmartphone,
  Network,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const cmsIcons: Record<string, LucideIcon> = {
  BriefcaseBusiness,
  Code2,
  Database,
  GitBranch,
  Layers3,
  MonitorSmartphone,
  Network,
  Server,
  Smartphone,
  Wrench,
};

export function getCmsIcon(iconName?: string | null, fallback: LucideIcon = Wrench) {
  if (!iconName) {
    return fallback;
  }

  return cmsIcons[iconName] ?? fallback;
}
