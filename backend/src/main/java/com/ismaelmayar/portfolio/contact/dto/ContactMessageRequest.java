package com.ismaelmayar.portfolio.contact.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactMessageRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 100, message = "Name must be 100 characters or fewer")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        @Size(max = 150, message = "Email must be 150 characters or fewer")
        String email,

        @NotBlank(message = "Subject is required")
        @Size(max = 160, message = "Subject must be 160 characters or fewer")
        String subject,

        @NotBlank(message = "Message is required")
        @Size(max = 5000, message = "Message must be 5000 characters or fewer")
        String message
) {
}
