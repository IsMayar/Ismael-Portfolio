package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.ExperienceRequest;
import com.ismaelmayar.portfolio.cms.dto.ExperienceResponse;
import com.ismaelmayar.portfolio.cms.entity.ExperienceItem;
import com.ismaelmayar.portfolio.cms.repository.ExperienceItemRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ExperienceCmsService {

    private final ExperienceItemRepository experienceItemRepository;

    public ExperienceCmsService(ExperienceItemRepository experienceItemRepository) {
        this.experienceItemRepository = experienceItemRepository;
    }

    @Transactional(readOnly = true)
    public List<ExperienceResponse> findAll() {
        return experienceItemRepository.findAllByOrderBySortOrderAscStartDateDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ExperienceResponse findById(Long id) {
        return toResponse(getExperience(id));
    }

    @Transactional
    public ExperienceResponse create(ExperienceRequest request) {
        ExperienceItem experienceItem = new ExperienceItem(
                clean(request.title()),
                clean(request.organization()),
                clean(request.description()),
                request.startDate(),
                Boolean.TRUE.equals(request.current()) ? null : request.endDate(),
                Boolean.TRUE.equals(request.current()),
                clean(request.type()),
                request.sortOrder() == null ? 0 : request.sortOrder()
        );

        return toResponse(experienceItemRepository.save(experienceItem));
    }

    @Transactional
    public ExperienceResponse update(Long id, ExperienceRequest request) {
        ExperienceItem experienceItem = getExperience(id);
        experienceItem.setTitle(clean(request.title()));
        experienceItem.setOrganization(clean(request.organization()));
        experienceItem.setDescription(clean(request.description()));
        experienceItem.setStartDate(request.startDate());
        experienceItem.setCurrent(Boolean.TRUE.equals(request.current()));
        experienceItem.setEndDate(experienceItem.isCurrent() ? null : request.endDate());
        experienceItem.setType(clean(request.type()));
        experienceItem.setSortOrder(request.sortOrder() == null ? 0 : request.sortOrder());
        return toResponse(experienceItem);
    }

    @Transactional
    public void delete(Long id) {
        experienceItemRepository.delete(getExperience(id));
    }

    private ExperienceItem getExperience(Long id) {
        return experienceItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience item not found."));
    }

    private ExperienceResponse toResponse(ExperienceItem experienceItem) {
        return new ExperienceResponse(
                experienceItem.getId(),
                experienceItem.getTitle(),
                experienceItem.getOrganization(),
                experienceItem.getDescription(),
                experienceItem.getStartDate(),
                experienceItem.getEndDate(),
                experienceItem.isCurrent(),
                experienceItem.getType(),
                experienceItem.getSortOrder(),
                experienceItem.getCreatedAt(),
                experienceItem.getUpdatedAt()
        );
    }

    private String clean(String value) {
        return value.trim();
    }
}
