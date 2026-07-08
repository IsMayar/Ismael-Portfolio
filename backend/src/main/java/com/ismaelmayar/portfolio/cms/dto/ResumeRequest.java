package com.ismaelmayar.portfolio.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResumeRequest(
        @NotBlank(message = "Resume label is required.")
        @Size(max = 160, message = "Resume label must be 160 characters or less.")
        String label,

        @NotBlank(message = "Resume URL is required.")
        @Size(max = 1000, message = "Resume URL must be 1000 characters or less.")
        String resumeUrl,

        Boolean active
) {
}
