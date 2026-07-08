package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.ResumeRequest;
import com.ismaelmayar.portfolio.cms.dto.ResumeResponse;
import com.ismaelmayar.portfolio.cms.service.ResumeCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/resume")
public class AdminResumeController {

    private final ResumeCmsService resumeCmsService;

    public AdminResumeController(ResumeCmsService resumeCmsService) {
        this.resumeCmsService = resumeCmsService;
    }

    @GetMapping
    public ApiResponse<List<ResumeResponse>> findAll() {
        return ApiResponse.success("Resumes loaded.", resumeCmsService.findAll());
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ResumeResponse>> create(@Valid @RequestBody ResumeRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Resume saved.", resumeCmsService.create(request)));
    }

    @PatchMapping("/{id}/active")
    public ApiResponse<ResumeResponse> setActive(@PathVariable Long id) {
        return ApiResponse.success("Active resume updated.", resumeCmsService.setActive(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        resumeCmsService.delete(id);
        return ApiResponse.success("Resume deleted.", null);
    }
}
