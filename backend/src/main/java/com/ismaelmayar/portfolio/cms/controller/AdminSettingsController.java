package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.SiteSettingsRequest;
import com.ismaelmayar.portfolio.cms.dto.SiteSettingsResponse;
import com.ismaelmayar.portfolio.cms.service.SiteSettingsCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/settings")
public class AdminSettingsController {

    private final SiteSettingsCmsService siteSettingsCmsService;

    public AdminSettingsController(SiteSettingsCmsService siteSettingsCmsService) {
        this.siteSettingsCmsService = siteSettingsCmsService;
    }

    @GetMapping
    public ApiResponse<SiteSettingsResponse> getSettings() {
        return ApiResponse.success("Site settings loaded.", siteSettingsCmsService.getSettings());
    }

    @PutMapping
    public ApiResponse<SiteSettingsResponse> update(@Valid @RequestBody SiteSettingsRequest request) {
        return ApiResponse.success("Site settings updated.", siteSettingsCmsService.update(request));
    }
}
