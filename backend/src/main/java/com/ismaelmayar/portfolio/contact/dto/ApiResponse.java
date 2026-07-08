package com.ismaelmayar.portfolio.contact.dto;

import java.time.Instant;

public record ApiResponse<T>(
        String message,
        T data,
        Instant timestamp
) {
    public static <T> ApiResponse<T> success(String message, T data) {
        return new ApiResponse<>(message, data, Instant.now());
    }
}
