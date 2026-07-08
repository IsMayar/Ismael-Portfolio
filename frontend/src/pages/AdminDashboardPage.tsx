import { useEffect, useState } from "react";
import { BriefcaseBusiness, Inbox, Layers3, Loader2, MailOpen, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { getDashboardStats } from "../services/admin";
import { getApiErrorMessage } from "../services/api";
import type { DashboardStats } from "../types/admin";

const statCards = [
  { key: "totalMessages", label: "Total Messages", icon: Inbox },
  { key: "unreadMessages", label: "Unread Messages", icon: MailOpen },
  { key: "totalProjects", label: "Projects", icon: BriefcaseBusiness },
  { key: "totalSkills", label: "Skills", icon: Wrench },
  { key: "totalServices", label: "Services", icon: Layers3 },
] as const;

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStats() {
      try {
        setStats(await getDashboardStats());
      } catch (apiError) {
        setError(getApiErrorMessage(apiError, "Unable to load dashboard stats."));
      }
    }

    loadStats();
  }, []);

  return (
    <main className="section-shell py-8">
      <div>
        <p className="section-kicker">Overview</p>
        <h1 className="mt-3 text-3xl font-semibold">Dashboard</h1>
      </div>

      {error ? (
        <p className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      {!stats && !error ? (
        <div className="mt-12 flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading dashboard...
        </div>
      ) : null}

      {stats ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.key}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle className="text-sm text-muted-foreground">{card.label}</CardTitle>
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-semibold">{stats[card.key]}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : null}
    </main>
  );
}
