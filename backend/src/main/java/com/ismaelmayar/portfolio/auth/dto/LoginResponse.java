package com.ismaelmayar.portfolio.auth.dto;

import com.ismaelmayar.portfolio.user.dto.UserResponse;

public record LoginResponse(
        String token,
        String tokenType,
        UserResponse user
) {
}
