package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;

public record PortfolioServiceResponse(
        Long id,
        String title,
        String description,
        String icon,
        int sortOrder,
        Instant createdAt,
        Instant updatedAt
) {
}
