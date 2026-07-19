import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { trackPortfolioEvent } from "../../services/analytics";

export function AnalyticsTracker() {
  const location = useLocation();
  const lastTrackedPath = useRef("");

  useEffect(() => {
    if (location.pathname.startsWith("/admin") || lastTrackedPath.current === location.pathname) {
      return;
    }

    lastTrackedPath.current = location.pathname;
    void trackPortfolioEvent({
      eventType: "page_view",
      page: location.pathname,
    });
  }, [location.pathname]);

  return null;
}
