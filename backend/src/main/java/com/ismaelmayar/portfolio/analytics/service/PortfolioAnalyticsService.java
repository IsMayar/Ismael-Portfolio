package com.ismaelmayar.portfolio.analytics.service;

import com.ismaelmayar.portfolio.analytics.dto.AnalyticsSummaryResponse;
import com.ismaelmayar.portfolio.analytics.dto.MostViewedProjectResponse;
import com.ismaelmayar.portfolio.analytics.dto.PortfolioEventRequest;
import com.ismaelmayar.portfolio.analytics.entity.PortfolioEvent;
import com.ismaelmayar.portfolio.analytics.repository.PortfolioEventRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.Set;

@Service
public class PortfolioAnalyticsService {

    private static final Set<String> ALLOWED_EVENT_TYPES = Set.of(
            "page_view",
            "project_view",
            "resume_download",
            "contact_submit"
    );

    private final PortfolioEventRepository portfolioEventRepository;

    public PortfolioAnalyticsService(PortfolioEventRepository portfolioEventRepository) {
        this.portfolioEventRepository = portfolioEventRepository;
    }

    @Transactional
    public void record(PortfolioEventRequest request) {
        String eventType = request.eventType().trim().toLowerCase(Locale.ROOT);
        if (!ALLOWED_EVENT_TYPES.contains(eventType)) {
            throw new IllegalArgumentException("Unsupported analytics event type.");
        }

        String projectSlug = cleanNullable(request.projectSlug());
        if ("project_view".equals(eventType) && projectSlug == null) {
            throw new IllegalArgumentException("Project slug is required for project views.");
        }

        portfolioEventRepository.save(new PortfolioEvent(
                eventType,
                request.page().trim(),
                projectSlug,
                cleanNullable(request.metadata())
        ));
    }

    @Transactional(readOnly = true)
    public AnalyticsSummaryResponse getSummary() {
        var mostViewedProjects = portfolioEventRepository.findMostViewedProjects(PageRequest.of(0, 5))
                .stream()
                .map(result -> new MostViewedProjectResponse(result.getProjectSlug(), result.getViewCount()))
                .toList();

        return new AnalyticsSummaryResponse(
                portfolioEventRepository.countByEventType("page_view"),
                portfolioEventRepository.countByEventType("project_view"),
                portfolioEventRepository.countByEventType("resume_download"),
                portfolioEventRepository.countByEventType("contact_submit"),
                mostViewedProjects
        );
    }

    private String cleanNullable(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
