import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Download,
  Eye,
  Inbox,
  Layers3,
  MailOpen,
  MessageSquareText,
  Plus,
  Send,
  Settings,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AdminPageHeader } from "../components/admin/AdminPageHeader";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "../lib/utils";
import { getAnalyticsSummary, getDashboardStats, getMessages } from "../services/admin";
import { getApiErrorMessage } from "../services/api";
import { getAdminProjects } from "../services/cms";
import type { AnalyticsSummary, ContactMessage, DashboardStats } from "../types/admin";
import type { CmsProject } from "../types/cms";

const contentStats = [
  { key: "totalMessages", label: "Messages", icon: Inbox },
  { key: "unreadMessages", label: "Unread", icon: MailOpen },
  { key: "totalProjects", label: "Projects", icon: BriefcaseBusiness },
  { key: "totalSkills", label: "Skills", icon: Wrench },
  { key: "totalServices", label: "Services", icon: Layers3 },
] as const;

const analyticsStats = [
  { key: "totalPageViews", label: "Page views", icon: Eye },
  { key: "totalProjectViews", label: "Project views", icon: BarChart3 },
  { key: "totalResumeDownloads", label: "Resume downloads", icon: Download },
  { key: "totalContactSubmissions", label: "Contact submissions", icon: Send },
] as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const [statsResult, analyticsResult, messagesResult, projectsResult] = await Promise.allSettled([
        getDashboardStats(),
        getAnalyticsSummary(),
        getMessages(),
        getAdminProjects(),
      ]);

      if (statsResult.status === "fulfilled") {
        setStats(statsResult.value);
      }
      if (analyticsResult.status === "fulfilled") {
        setAnalytics(analyticsResult.value);
      }
      if (messagesResult.status === "fulfilled") {
        setMessages(messagesResult.value.slice(0, 5));
      }
      if (projectsResult.status === "fulfilled") {
        setProjects(projectsResult.value.slice(0, 5));
      }

      const failedResult = [statsResult, analyticsResult, messagesResult, projectsResult].find(
        (result) => result.status === "rejected",
      );
      if (failedResult?.status === "rejected") {
        setError(getApiErrorMessage(failedResult.reason, "Some dashboard data could not be loaded."));
      }
      setIsLoading(false);
    }

    loadDashboard();
  }, []);

  return (
    <main className="admin-page">
      <AdminPageHeader
        actions={
          <Link className={cn(buttonVariants())} to="/admin/projects">
            <Plus className="h-4 w-4" />
            Add project
          </Link>
        }
        description="Monitor portfolio activity, recent inquiries, and the content currently published on your site."
        eyebrow="Overview"
        title="Dashboard"
      />

      {error ? <p className="admin-error mt-6">{error}</p> : null}

      <section className="mt-7" aria-labelledby="analytics-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="analytics-heading" className="text-lg font-semibold">Portfolio analytics</h2>
            <p className="mt-1 text-sm text-muted-foreground">First-party events stored in your local PostgreSQL database.</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {isLoading
            ? [0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-32" />)
            : analyticsStats.map((card) => {
                const Icon = card.icon;
                return (
                  <Card key={card.key} className="border-primary/15">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase text-muted-foreground">{card.label}</p>
                          <p className="mt-3 text-3xl font-semibold">{analytics?.[card.key] ?? 0}</p>
                        </div>
                        <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="content-heading">
        <h2 id="content-heading" className="text-lg font-semibold">Content overview</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {isLoading
            ? [0, 1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-28" />)
            : contentStats.map((card) => {
                const Icon = card.icon;
                return (
                  <Card key={card.key}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-md bg-muted text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="text-2xl font-semibold">{stats?.[card.key] ?? 0}</p>
                      </div>
                      <p className="mt-3 text-sm font-medium text-muted-foreground">{card.label}</p>
                    </CardContent>
                  </Card>
                );
              })}
        </div>
      </section>

      <div className="mt-8 grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent messages</CardTitle>
            <Link className="text-sm font-semibold text-primary hover:underline" to="/admin/messages">View inbox</Link>
          </CardHeader>
          <CardContent className="grid gap-2">
            {isLoading ? [0, 1, 2].map((item) => <Skeleton key={item} className="h-20" />) : null}
            {!isLoading && messages.length === 0 ? (
              <div className="rounded-md border border-dashed border-border py-10 text-center">
                <MessageSquareText className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-medium">No messages yet</p>
              </div>
            ) : null}
            {messages.map((message) => (
              <Link key={message.id} className="flex items-start justify-between gap-4 rounded-md border border-border p-3 hover:bg-muted/50" to="/admin/messages">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{message.subject}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{message.name} · {formatDate(message.createdAt)}</p>
                </div>
                <Badge variant={message.read ? "outline" : "default"}>{message.read ? "Read" : "New"}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent projects</CardTitle>
            <Link className="text-sm font-semibold text-primary hover:underline" to="/admin/projects">Manage</Link>
          </CardHeader>
          <CardContent className="grid gap-2">
            {isLoading ? [0, 1, 2].map((item) => <Skeleton key={item} className="h-20" />) : null}
            {!isLoading && projects.length === 0 ? (
              <div className="rounded-md border border-dashed border-border py-10 text-center">
                <BriefcaseBusiness className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-medium">No projects yet</p>
              </div>
            ) : null}
            {projects.map((project) => (
              <div key={project.id} className="flex items-start justify-between gap-4 rounded-md border border-border p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{project.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{project.technologies.slice(0, 3).join(" · ")}</p>
                </div>
                <Badge variant={project.published ? "default" : "outline"}>{project.published ? "Live" : "Draft"}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Quick actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Review messages", href: "/admin/messages", icon: Inbox },
            { label: "Add a project", href: "/admin/projects", icon: BriefcaseBusiness },
            { label: "Update resume", href: "/admin/resume", icon: Download },
            { label: "Edit site settings", href: "/admin/settings", icon: Settings },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 font-medium hover:border-primary/30" to={action.href}>
                <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span>
                <span className="flex-1 text-sm">{action.label}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
