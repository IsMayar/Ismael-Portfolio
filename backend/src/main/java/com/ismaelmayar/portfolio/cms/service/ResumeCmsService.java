package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.ResumeRequest;
import com.ismaelmayar.portfolio.cms.dto.ResumeResponse;
import com.ismaelmayar.portfolio.cms.entity.ResumeItem;
import com.ismaelmayar.portfolio.cms.repository.ResumeItemRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ResumeCmsService {

    private final ResumeItemRepository resumeItemRepository;

    public ResumeCmsService(ResumeItemRepository resumeItemRepository) {
        this.resumeItemRepository = resumeItemRepository;
    }

    @Transactional(readOnly = true)
    public ResumeResponse findActive() {
        return resumeItemRepository.findFirstByActiveTrueOrderByUpdatedAtDesc()
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Active resume not found."));
    }

    @Transactional(readOnly = true)
    public List<ResumeResponse> findAll() {
        return resumeItemRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ResumeResponse create(ResumeRequest request) {
        boolean shouldActivate = Boolean.TRUE.equals(request.active()) || resumeItemRepository.count() == 0;

        if (shouldActivate) {
            deactivateAll();
        }

        ResumeItem resumeItem = new ResumeItem(clean(request.label()), clean(request.resumeUrl()), shouldActivate);
        return toResponse(resumeItemRepository.save(resumeItem));
    }

    @Transactional
    public ResumeResponse setActive(Long id) {
        ResumeItem resumeItem = getResume(id);
        deactivateAll();
        resumeItem.setActive(true);
        return toResponse(resumeItem);
    }

    @Transactional
    public void delete(Long id) {
        ResumeItem resumeItem = getResume(id);
        boolean wasActive = resumeItem.isActive();
        resumeItemRepository.delete(resumeItem);

        if (wasActive) {
            resumeItemRepository.findAllByOrderByCreatedAtDesc()
                    .stream()
                    .findFirst()
                    .ifPresent(nextResume -> nextResume.setActive(true));
        }
    }

    private void deactivateAll() {
        resumeItemRepository.findAll().forEach(resumeItem -> resumeItem.setActive(false));
    }

    private ResumeItem getResume(Long id) {
        return resumeItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found."));
    }

    private ResumeResponse toResponse(ResumeItem resumeItem) {
        return new ResumeResponse(
                resumeItem.getId(),
                resumeItem.getLabel(),
                resumeItem.getResumeUrl(),
                resumeItem.isActive(),
                resumeItem.getCreatedAt(),
                resumeItem.getUpdatedAt()
        );
    }

    private String clean(String value) {
        return value.trim();
    }
}
