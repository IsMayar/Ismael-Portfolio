package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ProjectResponse;
import com.ismaelmayar.portfolio.cms.service.ProjectCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class PublicProjectController {

    private final ProjectCmsService projectCmsService;

    public PublicProjectController(ProjectCmsService projectCmsService) {
        this.projectCmsService = projectCmsService;
    }

    @GetMapping
    public ApiResponse<List<ProjectResponse>> findPublished() {
        return ApiResponse.success("Published projects loaded.", projectCmsService.findPublished());
    }

    @GetMapping("/featured")
    public ApiResponse<List<ProjectResponse>> findFeatured() {
        return ApiResponse.success("Featured projects loaded.", projectCmsService.findFeatured());
    }

    @GetMapping("/{slug}")
    public ApiResponse<ProjectResponse> findCaseStudy(@PathVariable String slug) {
        return ApiResponse.success("Project case study loaded.", projectCmsService.findPublishedCaseStudy(slug));
    }
}
