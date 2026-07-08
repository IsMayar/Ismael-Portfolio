package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ProjectRequest;
import com.ismaelmayar.portfolio.cms.dto.ProjectResponse;
import com.ismaelmayar.portfolio.cms.service.ProjectCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/projects")
public class AdminProjectController {

    private final ProjectCmsService projectCmsService;

    public AdminProjectController(ProjectCmsService projectCmsService) {
        this.projectCmsService = projectCmsService;
    }

    @GetMapping
    public ApiResponse<List<ProjectResponse>> findAll() {
        return ApiResponse.success("Projects loaded.", projectCmsService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<ProjectResponse> findById(@PathVariable Long id) {
        return ApiResponse.success("Project loaded.", projectCmsService.findById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProjectResponse>> create(@Valid @RequestBody ProjectRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Project created.", projectCmsService.create(request)));
    }

    @PutMapping("/{id}")
    public ApiResponse<ProjectResponse> update(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        return ApiResponse.success("Project updated.", projectCmsService.update(id, request));
    }

    @PatchMapping("/{id}/publish")
    public ApiResponse<ProjectResponse> publish(@PathVariable Long id) {
        return ApiResponse.success("Project published.", projectCmsService.publish(id));
    }

    @PatchMapping("/{id}/unpublish")
    public ApiResponse<ProjectResponse> unpublish(@PathVariable Long id) {
        return ApiResponse.success("Project unpublished.", projectCmsService.unpublish(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        projectCmsService.delete(id);
        return ApiResponse.success("Project deleted.", null);
    }
}
