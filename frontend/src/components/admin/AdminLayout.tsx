import { FormEvent, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  FileText,
  History,
  Inbox,
  Layers3,
  LogOut,
  Menu,
  PanelLeftClose,
  Plus,
  Search,
  Settings,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../lib/utils";
import { Button, buttonVariants } from "../ui/button";
import { ThemeToggle } from "../layout/ThemeToggle";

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

function getPageTitle(pathname: string) {
  return adminLinks.find((link) => pathname.startsWith(link.href))?.label ?? "Portfolio Admin";
}

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  function handleLogout() {
    logout();
    navigate("/admin/login", { replace: true });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/admin/messages?search=${encodeURIComponent(query)}` : "/admin/messages");
    setIsMobileOpen(false);
  }

  function SidebarContent({ mobile = false }: { mobile?: boolean }) {
    const showLabels = mobile || !isCollapsed;

    return (
      <>
        <div className="flex h-[4.5rem] items-center gap-3 border-b border-border px-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            IM
          </span>
          {showLabels ? (
            <div className="min-w-0">
              <p className="truncate font-semibold">Portfolio Admin</p>
              <p className="text-xs text-muted-foreground">Content workspace</p>
            </div>
          ) : null}
          {mobile ? (
            <Button aria-label="Close navigation" className="ml-auto" onClick={() => setIsMobileOpen(false)} size="icon" type="button" variant="ghost">
              <X className="h-4 w-4" />
            </Button>
          ) : null}
        </div>

        <nav aria-label="Admin navigation" className="grid flex-1 content-start gap-1 overflow-y-auto p-3">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.href}
                aria-label={!showLabels ? link.label : undefined}
                className={({ isActive }) =>
                  cn(
                    "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive && "bg-primary/10 text-primary",
                    !showLabels && "justify-center px-0",
                  )
                }
                to={link.href}
                onClick={() => setIsMobileOpen(false)}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {showLabels ? <span>{link.label}</span> : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-border p-3">
          <div className={cn("flex items-center gap-3 rounded-md bg-muted/45 p-3", !showLabels && "justify-center px-2")}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-card text-primary">
              <UserRound className="h-4 w-4" />
            </span>
            {showLabels ? (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{user?.name}</p>
                <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
              </div>
            ) : null}
          </div>
          <Button
            aria-label={!showLabels ? "Logout" : undefined}
            className={cn("mt-2 w-full", !showLabels && "px-0")}
            onClick={handleLogout}
            type="button"
            variant="ghost"
          >
            <LogOut className="h-4 w-4" />
            {showLabels ? "Logout" : null}
          </Button>
        </div>
      </>
    );
  }

  return (
    <div
      className={cn(
        "min-h-screen bg-muted/25 text-foreground lg:grid",
        isCollapsed ? "lg:grid-cols-[5rem_1fr]" : "lg:grid-cols-[16rem_1fr]",
      )}
    >
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-border bg-card lg:flex">
        <SidebarContent />
        <button
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-24 grid h-7 w-7 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground"
          type="button"
          onClick={() => setIsCollapsed((current) => !current)}
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </aside>

      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[70] bg-foreground/45 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.currentTarget === event.target) {
                setIsMobileOpen(false);
              }
            }}
          >
            <motion.aside
              className="flex h-full w-[min(20rem,88vw)] flex-col border-r border-border bg-card"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
            >
              <SidebarContent mobile />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex h-[4.5rem] items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-xl md:px-6">
          <Button
            aria-label="Open admin navigation"
            className="lg:hidden"
            onClick={() => setIsMobileOpen(true)}
            size="icon"
            type="button"
            variant="ghost"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <PanelLeftClose className="hidden h-5 w-5 text-muted-foreground lg:block" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{getPageTitle(location.pathname)}</p>
            <p className="hidden text-xs text-muted-foreground sm:block">Manage portfolio content and activity</p>
          </div>

          <form className="ml-auto hidden w-full max-w-xs md:block" onSubmit={handleSearch}>
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                aria-label="Search messages"
                className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search messages..."
                value={search}
              />
            </label>
          </form>

          <ThemeToggle />
          <NavLink className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")} to="/admin/projects">
            <Plus className="h-4 w-4" />
            New project
          </NavLink>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
