package com.ismaelmayar.portfolio.admin.controller;

import com.ismaelmayar.portfolio.admin.dto.DashboardStatsResponse;
import com.ismaelmayar.portfolio.admin.service.DashboardService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final DashboardService dashboardService;

    public AdminDashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/stats")
    public ApiResponse<DashboardStatsResponse> stats() {
        return ApiResponse.success("Dashboard stats loaded.", dashboardService.getStats());
    }
}
