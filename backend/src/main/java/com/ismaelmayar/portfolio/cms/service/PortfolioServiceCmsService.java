package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.PortfolioServiceRequest;
import com.ismaelmayar.portfolio.cms.dto.PortfolioServiceResponse;
import com.ismaelmayar.portfolio.cms.entity.PortfolioServiceItem;
import com.ismaelmayar.portfolio.cms.repository.PortfolioServiceItemRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PortfolioServiceCmsService {

    private final PortfolioServiceItemRepository serviceItemRepository;

    public PortfolioServiceCmsService(PortfolioServiceItemRepository serviceItemRepository) {
        this.serviceItemRepository = serviceItemRepository;
    }

    @Transactional(readOnly = true)
    public List<PortfolioServiceResponse> findAll() {
        return serviceItemRepository.findAllByOrderBySortOrderAscTitleAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PortfolioServiceResponse findById(Long id) {
        return toResponse(getService(id));
    }

    @Transactional
    public PortfolioServiceResponse create(PortfolioServiceRequest request) {
        PortfolioServiceItem serviceItem = new PortfolioServiceItem(
                clean(request.title()),
                clean(request.description()),
                cleanNullable(request.icon()),
                request.sortOrder() == null ? 0 : request.sortOrder()
        );

        return toResponse(serviceItemRepository.save(serviceItem));
    }

    @Transactional
    public PortfolioServiceResponse update(Long id, PortfolioServiceRequest request) {
        PortfolioServiceItem serviceItem = getService(id);
        serviceItem.setTitle(clean(request.title()));
        serviceItem.setDescription(clean(request.description()));
        serviceItem.setIcon(cleanNullable(request.icon()));
        serviceItem.setSortOrder(request.sortOrder() == null ? 0 : request.sortOrder());
        return toResponse(serviceItem);
    }

    @Transactional
    public void delete(Long id) {
        serviceItemRepository.delete(getService(id));
    }

    private PortfolioServiceItem getService(Long id) {
        return serviceItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service not found."));
    }

    private PortfolioServiceResponse toResponse(PortfolioServiceItem serviceItem) {
        return new PortfolioServiceResponse(
                serviceItem.getId(),
                serviceItem.getTitle(),
                serviceItem.getDescription(),
                serviceItem.getIcon(),
                serviceItem.getSortOrder(),
                serviceItem.getCreatedAt(),
                serviceItem.getUpdatedAt()
        );
    }

    private String clean(String value) {
        return value.trim();
    }

    private String cleanNullable(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
