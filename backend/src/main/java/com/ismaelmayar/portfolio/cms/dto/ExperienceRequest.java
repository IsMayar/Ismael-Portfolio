package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record ExperienceRequest(
        @NotBlank(message = "Title is required.")
        @Size(max = 160, message = "Title must be 160 characters or less.")
        String title,

        @NotBlank(message = "Organization is required.")
        @Size(max = 160, message = "Organization must be 160 characters or less.")
        String organization,

        @NotBlank(message = "Description is required.")
        String description,

        @NotNull(message = "Start date is required.")
        LocalDate startDate,

        LocalDate endDate,
        Boolean current,

        @NotBlank(message = "Type is required.")
        @Size(max = 80, message = "Type must be 80 characters or less.")
        String type,

        Integer sortOrder
) {
}
