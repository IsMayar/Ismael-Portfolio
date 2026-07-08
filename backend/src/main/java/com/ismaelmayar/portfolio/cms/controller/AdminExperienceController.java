package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ExperienceRequest;
import com.ismaelmayar.portfolio.cms.dto.ExperienceResponse;
import com.ismaelmayar.portfolio.cms.service.ExperienceCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/experience")
public class AdminExperienceController {

    private final ExperienceCmsService experienceCmsService;

    public AdminExperienceController(ExperienceCmsService experienceCmsService) {
        this.experienceCmsService = experienceCmsService;
    }

    @GetMapping
    public ApiResponse<List<ExperienceResponse>> findAll() {
        return ApiResponse.success("Experience loaded.", experienceCmsService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<ExperienceResponse> findById(@PathVariable Long id) {
        return ApiResponse.success("Experience item loaded.", experienceCmsService.findById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ExperienceResponse>> create(@Valid @RequestBody ExperienceRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Experience item created.", experienceCmsService.create(request)));
    }

    @PutMapping("/{id}")
    public ApiResponse<ExperienceResponse> update(@PathVariable Long id, @Valid @RequestBody ExperienceRequest request) {
        return ApiResponse.success("Experience item updated.", experienceCmsService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        experienceCmsService.delete(id);
        return ApiResponse.success("Experience item deleted.", null);
    }
}
