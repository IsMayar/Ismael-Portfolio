package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SkillRequest(
        @NotBlank(message = "Skill name is required.")
        @Size(max = 120, message = "Skill name must be 120 characters or less.")
        String name,

        @NotBlank(message = "Category is required.")
        @Size(max = 80, message = "Category must be 80 characters or less.")
        String category,

        @NotNull(message = "Level is required.")
        @Min(value = 0, message = "Level must be at least 0.")
        @Max(value = 100, message = "Level must be 100 or less.")
        Integer level,

        @Size(max = 80, message = "Icon must be 80 characters or less.")
        String icon,

        Integer sortOrder
) {
}
