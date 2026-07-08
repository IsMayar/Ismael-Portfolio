package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SiteSettingsRequest(
        @NotBlank(message = "Name is required.")
        @Size(max = 160, message = "Name must be 160 characters or less.")
        String name,

        @NotBlank(message = "Title is required.")
        @Size(max = 160, message = "Title must be 160 characters or less.")
        String title,

        @NotBlank(message = "Hero text is required.")
        String heroText,

        @NotBlank(message = "About text is required.")
        String aboutText,

        @NotBlank(message = "Email is required.")
        @Email(message = "Email must be valid.")
        @Size(max = 160, message = "Email must be 160 characters or less.")
        String email,

        @Size(max = 60, message = "Phone must be 60 characters or less.")
        String phone,

        @Size(max = 160, message = "Location must be 160 characters or less.")
        String location,

        @Size(max = 1000, message = "GitHub URL must be 1000 characters or less.")
        String githubUrl,

        @Size(max = 1000, message = "LinkedIn URL must be 1000 characters or less.")
        String linkedInUrl,

        @Size(max = 1000, message = "Profile picture URL must be 1000 characters or less.")
        String profilePictureUrl,

        @NotBlank(message = "Primary color is required.")
        @Pattern(regexp = "^#[0-9A-Fa-f]{6}$", message = "Primary color must be a hex color like #2563eb.")
        String primaryColor
) {
}
