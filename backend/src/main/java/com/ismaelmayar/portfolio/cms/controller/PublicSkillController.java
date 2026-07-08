package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.SkillResponse;
import com.ismaelmayar.portfolio.cms.service.SkillCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class PublicSkillController {

    private final SkillCmsService skillCmsService;

    public PublicSkillController(SkillCmsService skillCmsService) {
        this.skillCmsService = skillCmsService;
    }

    @GetMapping
    public ApiResponse<List<SkillResponse>> findAll() {
        return ApiResponse.success("Skills loaded.", skillCmsService.findAll());
    }
}
