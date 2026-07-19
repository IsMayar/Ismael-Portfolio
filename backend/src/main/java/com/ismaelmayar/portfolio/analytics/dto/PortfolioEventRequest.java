package com.ismaelmayar.portfolio.analytics.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PortfolioEventRequest(
        @NotBlank(message = "Event type is required.")
        @Size(max = 50, message = "Event type must be 50 characters or less.")
        String eventType,

        @NotBlank(message = "Page is required.")
        @Size(max = 500, message = "Page must be 500 characters or less.")
        String page,

        @Size(max = 180, message = "Project slug must be 180 characters or less.")
        String projectSlug,

        @Size(max = 4000, message = "Metadata must be 4000 characters or less.")
        String metadata
) {
}
