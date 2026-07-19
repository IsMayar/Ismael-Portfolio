package com.ismaelmayar.portfolio.analytics.dto;

import java.util.List;

public record AnalyticsSummaryResponse(
        long totalPageViews,
        long totalProjectViews,
        long totalResumeDownloads,
        long totalContactSubmissions,
        List<MostViewedProjectResponse> mostViewedProjects
) {
}
