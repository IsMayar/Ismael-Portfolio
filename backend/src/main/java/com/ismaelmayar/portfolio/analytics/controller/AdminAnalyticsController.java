package com.ismaelmayar.portfolio.analytics.controller;

import com.ismaelmayar.portfolio.analytics.dto.AnalyticsSummaryResponse;
import com.ismaelmayar.portfolio.analytics.service.PortfolioAnalyticsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/analytics")
public class AdminAnalyticsController {

    private final PortfolioAnalyticsService portfolioAnalyticsService;

    public AdminAnalyticsController(PortfolioAnalyticsService portfolioAnalyticsService) {
        this.portfolioAnalyticsService = portfolioAnalyticsService;
    }

    @GetMapping("/summary")
    public ApiResponse<AnalyticsSummaryResponse> summary() {
        return ApiResponse.success("Analytics summary loaded.", portfolioAnalyticsService.getSummary());
    }
}
