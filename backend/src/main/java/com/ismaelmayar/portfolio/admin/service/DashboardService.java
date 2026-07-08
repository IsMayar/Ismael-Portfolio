package com.ismaelmayar.portfolio.admin.service;

import com.ismaelmayar.portfolio.admin.dto.DashboardStatsResponse;
import com.ismaelmayar.portfolio.cms.repository.PortfolioServiceItemRepository;
import com.ismaelmayar.portfolio.cms.repository.ProjectRepository;
import com.ismaelmayar.portfolio.cms.repository.SkillRepository;
import com.ismaelmayar.portfolio.contact.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {

    private final ContactMessageRepository contactMessageRepository;
    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final PortfolioServiceItemRepository serviceItemRepository;

    public DashboardService(
            ContactMessageRepository contactMessageRepository,
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            PortfolioServiceItemRepository serviceItemRepository
    ) {
        this.contactMessageRepository = contactMessageRepository;
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.serviceItemRepository = serviceItemRepository;
    }

    @Transactional(readOnly = true)
    public DashboardStatsResponse getStats() {
        return new DashboardStatsResponse(
                contactMessageRepository.count(),
                contactMessageRepository.countByReadFalse(),
                projectRepository.count(),
                skillRepository.count(),
                serviceItemRepository.count()
        );
    }
}
