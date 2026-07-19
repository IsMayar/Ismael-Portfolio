package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ProjectRequest(
        @NotBlank(message = "Title is required.")
        @Size(max = 160, message = "Title must be 160 characters or less.")
        String title,

        @NotBlank(message = "Short description is required.")
        @Size(max = 500, message = "Short description must be 500 characters or less.")
        String shortDescription,

        @NotBlank(message = "Full description is required.")
        String fullDescription,

        @Size(max = 180, message = "Slug must be 180 characters or less.")
        @Pattern(regexp = "^$|^[a-z0-9]+(?:-[a-z0-9]+)*$", message = "Slug must use lowercase letters, numbers, and hyphens.")
        String slug,

        String problem,
        String solution,

        List<@NotBlank(message = "Key feature cannot be blank.") @Size(max = 300, message = "Key feature must be 300 characters or less.") String> keyFeatures,

        String architecture,
        String challenges,
        String learnings,

        @NotEmpty(message = "At least one technology is required.")
        List<@NotBlank(message = "Technology cannot be blank.") String> technologies,

        @Size(max = 1000, message = "Image URL must be 1000 characters or less.")
        String imageUrl,

        @Size(max = 1000, message = "GitHub URL must be 1000 characters or less.")
        String githubUrl,

        @Size(max = 1000, message = "Live demo URL must be 1000 characters or less.")
        String liveDemoUrl,

        Boolean featured,
        Boolean published,
        Boolean caseStudyPublished
) {
}
