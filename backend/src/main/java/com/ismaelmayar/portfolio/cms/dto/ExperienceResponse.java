package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;
import java.time.LocalDate;

public record ExperienceResponse(
        Long id,
        String title,
        String organization,
        String description,
        LocalDate startDate,
        LocalDate endDate,
        boolean current,
        String type,
        int sortOrder,
        Instant createdAt,
        Instant updatedAt
) {
}
