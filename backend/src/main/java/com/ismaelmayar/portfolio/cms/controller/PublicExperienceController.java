package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ExperienceResponse;
import com.ismaelmayar.portfolio.cms.service.ExperienceCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/experience")
public class PublicExperienceController {

    private final ExperienceCmsService experienceCmsService;

    public PublicExperienceController(ExperienceCmsService experienceCmsService) {
        this.experienceCmsService = experienceCmsService;
    }

    @GetMapping
    public ApiResponse<List<ExperienceResponse>> findAll() {
        return ApiResponse.success("Experience loaded.", experienceCmsService.findAll());
    }
}
