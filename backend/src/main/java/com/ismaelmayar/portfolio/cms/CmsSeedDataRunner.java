package com.ismaelmayar.portfolio.cms;

import com.ismaelmayar.portfolio.cms.entity.ExperienceItem;
import com.ismaelmayar.portfolio.cms.entity.PortfolioServiceItem;
import com.ismaelmayar.portfolio.cms.entity.Project;
import com.ismaelmayar.portfolio.cms.entity.ResumeItem;
import com.ismaelmayar.portfolio.cms.entity.SiteSettings;
import com.ismaelmayar.portfolio.cms.entity.Skill;
import com.ismaelmayar.portfolio.cms.repository.ExperienceItemRepository;
import com.ismaelmayar.portfolio.cms.repository.PortfolioServiceItemRepository;
import com.ismaelmayar.portfolio.cms.repository.ProjectRepository;
import com.ismaelmayar.portfolio.cms.repository.ResumeItemRepository;
import com.ismaelmayar.portfolio.cms.repository.SiteSettingsRepository;
import com.ismaelmayar.portfolio.cms.repository.SkillRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Component
public class CmsSeedDataRunner implements CommandLineRunner {

    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final PortfolioServiceItemRepository serviceItemRepository;
    private final ExperienceItemRepository experienceItemRepository;
    private final ResumeItemRepository resumeItemRepository;
    private final SiteSettingsRepository siteSettingsRepository;

    public CmsSeedDataRunner(
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            PortfolioServiceItemRepository serviceItemRepository,
            ExperienceItemRepository experienceItemRepository,
            ResumeItemRepository resumeItemRepository,
            SiteSettingsRepository siteSettingsRepository
    ) {
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.serviceItemRepository = serviceItemRepository;
        this.experienceItemRepository = experienceItemRepository;
        this.resumeItemRepository = resumeItemRepository;
        this.siteSettingsRepository = siteSettingsRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedProjects();
        seedSkills();
        seedServices();
        seedExperience();
        seedResume();
        seedSettings();
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) {
            return;
        }

        projectRepository.saveAll(List.of(
                new Project(
                        "SaaS Operations Dashboard",
                        "A full-stack dashboard for teams to monitor activity, manage records, and review operational metrics.",
                        "A production-style SaaS dashboard with reusable React components, authenticated API access, PostgreSQL-backed data, and responsive analytics views for operational teams.",
                        List.of("React", "TypeScript", "Spring Boot", "PostgreSQL", "Tailwind CSS"),
                        "/assets/portfolio-hero.png",
                        "https://github.com/your-github-username/saas-dashboard",
                        "https://example.com/saas-dashboard",
                        true,
                        true
                ),
                new Project(
                        "E-Commerce Management Platform",
                        "A storefront and admin workflow for products, orders, inventory, and customer records.",
                        "A full-stack commerce platform focused on clean product management, RESTful order workflows, inventory updates, and secure administrative screens.",
                        List.of("React", "Java", "Spring Boot", "PostgreSQL", "Docker"),
                        "/assets/portfolio-hero.png",
                        "https://github.com/your-github-username/ecommerce-platform",
                        "https://example.com/ecommerce-platform",
                        true,
                        true
                ),
                new Project(
                        "React Native Booking App",
                        "A mobile-first booking experience connected to a Java REST API and relational database.",
                        "A cross-platform React Native app with polished booking flows, profile screens, API integration, and backend persistence through Spring Boot and PostgreSQL.",
                        List.of("React Native", "TypeScript", "Spring Boot", "REST APIs"),
                        "/assets/portfolio-hero.png",
                        "https://github.com/your-github-username/mobile-booking-app",
                        "https://example.com/mobile-booking-app",
                        false,
                        true
                ),
                new Project(
                        "API Integration Portal",
                        "A developer-focused portal for testing, documenting, and managing REST API integrations.",
                        "A professional integration portal with endpoint documentation, request examples, service status cards, and reusable API client patterns.",
                        List.of("React", "TypeScript", "Tailwind CSS", "REST APIs"),
                        "/assets/portfolio-hero.png",
                        "https://github.com/your-github-username/api-portal",
                        "https://example.com/api-portal",
                        false,
                        true
                )
        ));
    }

    private void seedSkills() {
        if (skillRepository.count() > 0) {
            return;
        }

        skillRepository.saveAll(List.of(
                new Skill("HTML", "Frontend", 95, "Code2", 10),
                new Skill("CSS", "Frontend", 92, "Code2", 20),
                new Skill("Tailwind CSS", "Frontend", 90, "Code2", 30),
                new Skill("JavaScript", "Frontend", 92, "Code2", 40),
                new Skill("TypeScript", "Frontend", 88, "Code2", 50),
                new Skill("React", "Frontend", 90, "Code2", 60),
                new Skill("Java", "Backend", 86, "Server", 70),
                new Skill("Spring Boot", "Backend", 86, "Server", 80),
                new Skill("PostgreSQL", "Database", 84, "Database", 90),
                new Skill("React Native", "Mobile", 82, "Smartphone", 100),
                new Skill("Docker", "DevOps/Tools", 78, "Container", 110),
                new Skill("Git", "DevOps/Tools", 88, "GitBranch", 120),
                new Skill("REST APIs", "DevOps/Tools", 90, "Network", 130)
        ));
    }

    private void seedServices() {
        if (serviceItemRepository.count() > 0) {
            return;
        }

        serviceItemRepository.saveAll(List.of(
                new PortfolioServiceItem("Web Development", "Responsive React and TypeScript frontends built with maintainable components and clean UI patterns.", "MonitorSmartphone", 10),
                new PortfolioServiceItem("Backend API Development", "Secure Spring Boot REST APIs with validation, service layers, and PostgreSQL persistence.", "Server", 20),
                new PortfolioServiceItem("Database Design", "Relational schemas, query-friendly models, and PostgreSQL foundations for scalable applications.", "Database", 30),
                new PortfolioServiceItem("Mobile App Development", "Cross-platform React Native apps connected to reliable backend services.", "Smartphone", 40),
                new PortfolioServiceItem("Full-Stack Applications", "End-to-end applications covering UI, API, database, authentication, and deployment readiness.", "Layers3", 50)
        ));
    }

    private void seedExperience() {
        if (experienceItemRepository.count() > 0) {
            return;
        }

        experienceItemRepository.saveAll(List.of(
                new ExperienceItem(
                        "Full-Stack Web Development",
                        "Portfolio and Client Projects",
                        "Built complete web applications with React, TypeScript, Spring Boot, PostgreSQL, and REST API architecture.",
                        LocalDate.of(2024, 1, 1),
                        null,
                        true,
                        "Development",
                        10
                ),
                new ExperienceItem(
                        "Backend API and Database Work",
                        "Java / Spring Boot",
                        "Designed service-layer APIs, validation flows, PostgreSQL entities, and clean controller contracts for production-style apps.",
                        LocalDate.of(2023, 8, 1),
                        LocalDate.of(2023, 12, 31),
                        false,
                        "Backend",
                        20
                ),
                new ExperienceItem(
                        "React Native Mobile Apps",
                        "Cross-Platform Development",
                        "Created mobile application flows that connect to backend APIs while keeping shared product behavior consistent across platforms.",
                        LocalDate.of(2023, 4, 1),
                        LocalDate.of(2023, 7, 31),
                        false,
                        "Mobile",
                        30
                )
        ));
    }

    private void seedResume() {
        if (resumeItemRepository.count() > 0) {
            return;
        }

        resumeItemRepository.save(new ResumeItem("Default Resume", "/Ismael-Mayar-Resume.pdf", true));
    }

    private void seedSettings() {
        if (siteSettingsRepository.count() > 0) {
            return;
        }

        siteSettingsRepository.save(new SiteSettings(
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
        ));
    }
}
