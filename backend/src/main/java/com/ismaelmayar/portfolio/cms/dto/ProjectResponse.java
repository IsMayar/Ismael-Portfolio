package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;
import java.util.List;

public record ProjectResponse(
        Long id,
        String title,
        String shortDescription,
        String fullDescription,
        String slug,
        String problem,
        String solution,
        List<String> keyFeatures,
        String architecture,
        String challenges,
        String learnings,
        List<String> technologies,
        String imageUrl,
        String githubUrl,
        String liveDemoUrl,
        boolean featured,
        boolean published,
        boolean caseStudyPublished,
        Instant createdAt,
        Instant updatedAt
) {
}
