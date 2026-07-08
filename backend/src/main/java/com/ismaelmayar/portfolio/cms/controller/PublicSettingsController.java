package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.SiteSettingsResponse;
import com.ismaelmayar.portfolio.cms.service.SiteSettingsCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/settings")
public class PublicSettingsController {

    private final SiteSettingsCmsService siteSettingsCmsService;

    public PublicSettingsController(SiteSettingsCmsService siteSettingsCmsService) {
        this.siteSettingsCmsService = siteSettingsCmsService;
    }

    @GetMapping
    public ApiResponse<SiteSettingsResponse> getSettings() {
        return ApiResponse.success("Site settings loaded.", siteSettingsCmsService.getSettings());
    }
}
