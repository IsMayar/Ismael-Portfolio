package com.ismaelmayar.portfolio.admin.dto;

public record DashboardStatsResponse(
        long totalMessages,
        long unreadMessages,
        long totalProjects,
        long totalSkills,
        long totalServices
) {
}
