package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.SiteSettingsRequest;
import com.ismaelmayar.portfolio.cms.dto.SiteSettingsResponse;
import com.ismaelmayar.portfolio.cms.entity.SiteSettings;
import com.ismaelmayar.portfolio.cms.repository.SiteSettingsRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SiteSettingsCmsService {

    private final SiteSettingsRepository siteSettingsRepository;

    public SiteSettingsCmsService(SiteSettingsRepository siteSettingsRepository) {
        this.siteSettingsRepository = siteSettingsRepository;
    }

    @Transactional
    public SiteSettingsResponse getSettings() {
        SiteSettings settings = siteSettingsRepository.findAll()
                .stream()
                .findFirst()
                .orElseGet(() -> siteSettingsRepository.save(defaultSettings()));

        return toResponse(settings);
    }

    @Transactional
    public SiteSettingsResponse update(SiteSettingsRequest request) {
        SiteSettings settings = siteSettingsRepository.findAll()
                .stream()
                .findFirst()
                .orElseGet(this::defaultSettings);

        settings.setName(clean(request.name()));
        settings.setTitle(clean(request.title()));
        settings.setHeroText(clean(request.heroText()));
        settings.setAboutText(clean(request.aboutText()));
        settings.setEmail(clean(request.email()).toLowerCase());
        settings.setPhone(cleanNullable(request.phone()));
        settings.setLocation(cleanNullable(request.location()));
        settings.setGithubUrl(cleanNullable(request.githubUrl()));
        settings.setLinkedInUrl(cleanNullable(request.linkedInUrl()));
        settings.setProfilePictureUrl(cleanNullable(request.profilePictureUrl()));
        settings.setPrimaryColor(clean(request.primaryColor()));

        return toResponse(siteSettingsRepository.save(settings));
    }

    private SiteSettings defaultSettings() {
        return new SiteSettings(
                "Ismael Mayar",
                "Full Stack Web Developer",
                "I build scalable web applications, backend APIs, PostgreSQL databases, and polished user interfaces with React and TypeScript. I also develop cross-platform mobile apps using React Native.",
                "I am Ismael Mayar, a Full Stack Web Developer who builds scalable web applications from the user interface through the backend, database, and deployment workflow. My work combines React, TypeScript, Tailwind CSS, Java, Spring Boot, PostgreSQL, Docker, and clean REST API design. I can also build mobile applications with React Native, which helps me create connected experiences across web and mobile while keeping the architecture clear, maintainable, and ready for growth.",
                "ismael@example.com",
                "",
                "Remote",
                "https://github.com/your-github-username",
                "https://www.linkedin.com/in/your-linkedin-username",
                "/assets/portfolio-hero.png",
                "#2563eb"
        );
    }

    private SiteSettingsResponse toResponse(SiteSettings settings) {
        return new SiteSettingsResponse(
                settings.getId(),
                settings.getName(),
                settings.getTitle(),
                settings.getHeroText(),
                settings.getAboutText(),
                settings.getEmail(),
                settings.getPhone(),
                settings.getLocation(),
                settings.getGithubUrl(),
                settings.getLinkedInUrl(),
                settings.getProfilePictureUrl(),
                settings.getPrimaryColor(),
                settings.getCreatedAt(),
                settings.getUpdatedAt()
        );
    }

    private String clean(String value) {
        return value.trim();
    }

    private String cleanNullable(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
