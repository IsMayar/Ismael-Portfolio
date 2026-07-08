package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ResumeResponse;
import com.ismaelmayar.portfolio.cms.service.ResumeCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/resume")
public class PublicResumeController {

    private final ResumeCmsService resumeCmsService;

    public PublicResumeController(ResumeCmsService resumeCmsService) {
        this.resumeCmsService = resumeCmsService;
    }

    @GetMapping("/active")
    public ApiResponse<ResumeResponse> findActive() {
        return ApiResponse.success("Active resume loaded.", resumeCmsService.findActive());
    }
}
