package com.ismaelmayar.portfolio.user.dto;

import com.ismaelmayar.portfolio.user.entity.UserRole;

import java.time.Instant;

public record UserResponse(
        Long id,
        String name,
        String email,
        UserRole role,
        Instant createdAt
) {
}
