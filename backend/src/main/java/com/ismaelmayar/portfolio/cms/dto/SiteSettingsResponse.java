package com.ismaelmayar.portfolio.cms.dto;

import java.time.Instant;

public record SiteSettingsResponse(
        Long id,
        String name,
        String title,
        String heroText,
        String aboutText,
        String email,
        String phone,
        String location,
        String githubUrl,
        String linkedInUrl,
        String profilePictureUrl,
        String primaryColor,
        Instant createdAt,
        Instant updatedAt
) {
}
