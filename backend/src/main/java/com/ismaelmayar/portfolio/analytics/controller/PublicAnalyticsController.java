package com.ismaelmayar.portfolio.analytics.controller;

import com.ismaelmayar.portfolio.analytics.dto.PortfolioEventRequest;
import com.ismaelmayar.portfolio.analytics.service.PortfolioAnalyticsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/events")
public class PublicAnalyticsController {

    private final PortfolioAnalyticsService portfolioAnalyticsService;

    public PublicAnalyticsController(PortfolioAnalyticsService portfolioAnalyticsService) {
        this.portfolioAnalyticsService = portfolioAnalyticsService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> record(@Valid @RequestBody PortfolioEventRequest request) {
        portfolioAnalyticsService.record(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Portfolio event recorded.", null));
    }
}
