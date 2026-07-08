package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;
import java.util.List;

public record ProjectResponse(
        Long id,
        String title,
        String shortDescription,
        String fullDescription,
        List<String> technologies,
        String imageUrl,
        String githubUrl,
        String liveDemoUrl,
        boolean featured,
        boolean published,
        Instant createdAt,
        Instant updatedAt
) {
}
