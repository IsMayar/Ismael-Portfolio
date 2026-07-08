package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.PortfolioServiceResponse;
import com.ismaelmayar.portfolio.cms.service.PortfolioServiceCmsService;
import com.ismaelmayar.portfolio.contact.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class PublicServiceController {

    private final PortfolioServiceCmsService portfolioServiceCmsService;

    public PublicServiceController(PortfolioServiceCmsService portfolioServiceCmsService) {
        this.portfolioServiceCmsService = portfolioServiceCmsService;
    }

    @GetMapping
    public ApiResponse<List<PortfolioServiceResponse>> findAll() {
        return ApiResponse.success("Services loaded.", portfolioServiceCmsService.findAll());
    }
}
