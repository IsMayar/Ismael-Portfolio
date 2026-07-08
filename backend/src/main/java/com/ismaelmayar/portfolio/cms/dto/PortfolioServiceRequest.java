package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PortfolioServiceRequest(
        @NotBlank(message = "Service title is required.")
        @Size(max = 160, message = "Service title must be 160 characters or less.")
        String title,

        @NotBlank(message = "Service description is required.")
        @Size(max = 700, message = "Service description must be 700 characters or less.")
        String description,

        @Size(max = 80, message = "Icon must be 80 characters or less.")
        String icon,

        Integer sortOrder
) {
}
