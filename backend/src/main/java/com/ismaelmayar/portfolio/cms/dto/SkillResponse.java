package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;

public record SkillResponse(
        Long id,
        String name,
        String category,
        int level,
        String icon,
        int sortOrder,
        Instant createdAt,
        Instant updatedAt
) {
}
