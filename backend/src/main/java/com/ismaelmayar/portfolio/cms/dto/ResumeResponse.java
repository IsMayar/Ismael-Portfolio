package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;

public record ResumeResponse(
        Long id,
        String label,
        String resumeUrl,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {
}
