import { api } from "./api";

export type PortfolioEventType = "page_view" | "project_view" | "resume_download" | "contact_submit";

interface PortfolioEventPayload {
  eventType: PortfolioEventType;
  page: string;
  projectSlug?: string | null;
  metadata?: Record<string, string | number | boolean | null>;
}

export async function trackPortfolioEvent(payload: PortfolioEventPayload) {
  try {
    await api.post("/events", {
      eventType: payload.eventType,
      page: payload.page,
      projectSlug: payload.projectSlug ?? null,
      metadata: payload.metadata ? JSON.stringify(payload.metadata) : null,
    });
  } catch {
    // Analytics must never interrupt portfolio or admin workflows.
  }
}

export function trackResumeDownload(source: string) {
  void trackPortfolioEvent({
    eventType: "resume_download",
    page: window.location.pathname,
    metadata: { source },
  });
}
