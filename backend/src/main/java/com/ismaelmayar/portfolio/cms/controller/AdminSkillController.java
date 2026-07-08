package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.SkillRequest;
import com.ismaelmayar.portfolio.cms.dto.SkillResponse;
import com.ismaelmayar.portfolio.cms.service.SkillCmsService;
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
@RequestMapping("/api/admin/skills")
public class AdminSkillController {

    private final SkillCmsService skillCmsService;

    public AdminSkillController(SkillCmsService skillCmsService) {
        this.skillCmsService = skillCmsService;
    }

    @GetMapping
    public ApiResponse<List<SkillResponse>> findAll() {
        return ApiResponse.success("Skills loaded.", skillCmsService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<SkillResponse> findById(@PathVariable Long id) {
        return ApiResponse.success("Skill loaded.", skillCmsService.findById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<SkillResponse>> create(@Valid @RequestBody SkillRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Skill created.", skillCmsService.create(request)));
    }

    @PutMapping("/{id}")
    public ApiResponse<SkillResponse> update(@PathVariable Long id, @Valid @RequestBody SkillRequest request) {
        return ApiResponse.success("Skill updated.", skillCmsService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        skillCmsService.delete(id);
        return ApiResponse.success("Skill deleted.", null);
    }
}
