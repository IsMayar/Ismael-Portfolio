package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.SkillRequest;
import com.ismaelmayar.portfolio.cms.dto.SkillResponse;
import com.ismaelmayar.portfolio.cms.entity.Skill;
import com.ismaelmayar.portfolio.cms.repository.SkillRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SkillCmsService {

    private final SkillRepository skillRepository;

    public SkillCmsService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    @Transactional(readOnly = true)
    public List<SkillResponse> findAll() {
        return skillRepository.findAllByOrderBySortOrderAscNameAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public SkillResponse findById(Long id) {
        return toResponse(getSkill(id));
    }

    @Transactional
    public SkillResponse create(SkillRequest request) {
        Skill skill = new Skill(
                clean(request.name()),
                clean(request.category()),
                request.level(),
                cleanNullable(request.icon()),
                request.sortOrder() == null ? 0 : request.sortOrder()
        );

        return toResponse(skillRepository.save(skill));
    }

    @Transactional
    public SkillResponse update(Long id, SkillRequest request) {
        Skill skill = getSkill(id);
        skill.setName(clean(request.name()));
        skill.setCategory(clean(request.category()));
        skill.setLevel(request.level());
        skill.setIcon(cleanNullable(request.icon()));
        skill.setSortOrder(request.sortOrder() == null ? 0 : request.sortOrder());
        return toResponse(skill);
    }

    @Transactional
    public void delete(Long id) {
        skillRepository.delete(getSkill(id));
    }

    private Skill getSkill(Long id) {
        return skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found."));
    }

    private SkillResponse toResponse(Skill skill) {
        return new SkillResponse(
                skill.getId(),
                skill.getName(),
                skill.getCategory(),
                skill.getLevel(),
                skill.getIcon(),
                skill.getSortOrder(),
                skill.getCreatedAt(),
                skill.getUpdatedAt()
        );
    }

    private String clean(String value) {
        return value.trim();
    }

    private String cleanNullable(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
