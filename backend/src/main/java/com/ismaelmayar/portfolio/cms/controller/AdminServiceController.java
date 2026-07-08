package com.ismaelmayar.portfolio.cms.controller;

import com.ismaelmayar.portfolio.cms.dto.PortfolioServiceRequest;
import com.ismaelmayar.portfolio.cms.dto.PortfolioServiceResponse;
import com.ismaelmayar.portfolio.cms.service.PortfolioServiceCmsService;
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
@RequestMapping("/api/admin/services")
public class AdminServiceController {

    private final PortfolioServiceCmsService portfolioServiceCmsService;

    public AdminServiceController(PortfolioServiceCmsService portfolioServiceCmsService) {
        this.portfolioServiceCmsService = portfolioServiceCmsService;
    }

    @GetMapping
    public ApiResponse<List<PortfolioServiceResponse>> findAll() {
        return ApiResponse.success("Services loaded.", portfolioServiceCmsService.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<PortfolioServiceResponse> findById(@PathVariable Long id) {
        return ApiResponse.success("Service loaded.", portfolioServiceCmsService.findById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<PortfolioServiceResponse>> create(@Valid @RequestBody PortfolioServiceRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Service created.", portfolioServiceCmsService.create(request)));
    }

    @PutMapping("/{id}")
    public ApiResponse<PortfolioServiceResponse> update(@PathVariable Long id, @Valid @RequestBody PortfolioServiceRequest request) {
        return ApiResponse.success("Service updated.", portfolioServiceCmsService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        portfolioServiceCmsService.delete(id);
        return ApiResponse.success("Service deleted.", null);
    }
}
