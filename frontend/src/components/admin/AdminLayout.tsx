import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, BriefcaseBusiness, FileText, History, Inbox, Layers3, LogOut, PanelLeft, Settings, UserRound, Wrench } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { buttonVariants } from "../ui/button";
import { cn } from "../../lib/utils";

const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard", icon: BarChart3 },
  { label: "Messages", href: "/admin/messages", icon: Inbox },
  { label: "Projects", href: "/admin/projects", icon: BriefcaseBusiness },
  { label: "Skills", href: "/admin/skills", icon: Wrench },
  { label: "Services", href: "/admin/services", icon: Layers3 },
  { label: "Experience", href: "/admin/experience", icon: History },
  { label: "Resume", href: "/admin/resume", icon: FileText },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  function handleLogout() {
    logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-border bg-card lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-16 items-center gap-3 border-b border-border px-5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            IM
          </span>
          <div>
            <p className="font-semibold">Admin</p>
            <p className="text-xs text-muted-foreground">Portfolio</p>
          </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-3 lg:grid lg:gap-1">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.href}
                className={({ isActive }) =>
                  cn(
                    "flex min-w-fit items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    isActive && "bg-primary/10 text-primary",
                  )
                }
                to={link.href}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <PanelLeft className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-semibold">Admin Dashboard</p>
              <p className="hidden text-xs text-muted-foreground sm:block">Manage messages and portfolio content</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-sm md:flex">
              <UserRound className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{user?.name}</span>
            </div>
            <button className={cn(buttonVariants({ variant: "outline", size: "sm" }))} onClick={handleLogout} type="button">
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
