package com.ismaelmayar.portfolio.analytics.dto;

public record MostViewedProjectResponse(
        String slug,
        long views
) {
}
