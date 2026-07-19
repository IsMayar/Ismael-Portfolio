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
        upgradeSampleProjectCaseStudies();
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

    private void upgradeSampleProjectCaseStudies() {
        projectRepository.findAll().forEach(project -> {
            switch (project.getTitle()) {
                case "SaaS Operations Dashboard" -> configureCaseStudy(
                        project,
                        "saas-operations-dashboard",
                        "Operations teams needed one dependable place to monitor activity, maintain records, and understand performance without switching between disconnected tools.",
                        "I designed a responsive React dashboard backed by a layered Spring Boot API and PostgreSQL. Clear domain boundaries keep the interface, business rules, and persistence concerns maintainable.",
                        List.of(
                                "Role-aware dashboard workflows",
                                "Responsive analytics and activity views",
                                "Validated REST API operations",
                                "PostgreSQL-backed record management"
                        ),
                        "React and TypeScript provide the client interface, Axios connects to Spring Boot REST controllers, service classes own business rules, and Spring Data JPA persists relational data in PostgreSQL.",
                        "The main challenge was keeping dense operational information easy to scan across desktop and mobile while preserving clear API boundaries.",
                        "I strengthened my approach to dashboard information hierarchy, reusable data states, and end-to-end contracts between TypeScript clients and Java services."
                );
                case "E-Commerce Management Platform" -> configureCaseStudy(
                        project,
                        "ecommerce-management-platform",
                        "Store teams needed a coherent workflow for products, inventory, orders, and customers while shoppers needed a fast, predictable storefront.",
                        "The solution separates storefront and management workflows while sharing a validated Spring Boot domain layer and PostgreSQL data model.",
                        List.of(
                                "Product and inventory management",
                                "Order lifecycle workflows",
                                "Responsive customer storefront",
                                "Administrative reporting views"
                        ),
                        "A React client consumes secured Spring Boot resources. Domain services coordinate order and inventory rules, with PostgreSQL enforcing relational consistency.",
                        "Inventory changes and order transitions required careful validation so the UI could stay responsive without allowing inconsistent state.",
                        "The project reinforced the value of explicit state transitions, transactional service methods, and designing admin tools for repeated daily use."
                );
                case "React Native Booking App" -> configureCaseStudy(
                        project,
                        "react-native-booking-app",
                        "Customers needed a mobile booking flow that stayed simple on small screens while remaining synchronized with backend availability and profile data.",
                        "I built a focused React Native experience that consumes the same Spring Boot API patterns used by web clients, keeping booking rules centralized.",
                        List.of(
                                "Guided mobile booking flow",
                                "Availability and profile synchronization",
                                "Cross-platform responsive screens",
                                "Reusable API client layer"
                        ),
                        "React Native and TypeScript own presentation and device interaction. A Spring Boot REST API validates bookings and persists them through Spring Data JPA.",
                        "The key challenge was handling loading, validation, and network failure states without interrupting the mobile booking journey.",
                        "I learned to design mobile flows around progressive disclosure and to keep cross-platform clients thin by centralizing rules in the API."
                );
                case "API Integration Portal" -> configureCaseStudy(
                        project,
                        "api-integration-portal",
                        "Developers needed a clearer way to understand available endpoints, review examples, and assess integration status from one interface.",
                        "I created a documentation-focused React portal with reusable endpoint views, request examples, and service health summaries.",
                        List.of(
                                "Searchable endpoint catalog",
                                "Request and response examples",
                                "Service status overview",
                                "Reusable integration patterns"
                        ),
                        "A typed React interface organizes integration metadata into reusable views while a shared API client handles requests and consistent error states.",
                        "Presenting technical detail without overwhelming the user required careful hierarchy, compact components, and predictable navigation.",
                        "The work improved my ability to turn complex API concepts into interfaces that are useful to both technical and non-technical stakeholders."
                );
                default -> {
                    // User-created projects remain untouched.
                }
            }
        });
    }

    private void configureCaseStudy(
            Project project,
            String slug,
            String problem,
            String solution,
            List<String> keyFeatures,
            String architecture,
            String challenges,
            String learnings
    ) {
        if (project.getSlug() != null && !project.getSlug().isBlank()) {
            return;
        }

        String candidate = slug;
        int suffix = 2;
        while (projectRepository.existsBySlug(candidate)) {
            candidate = slug + "-" + suffix;
            suffix++;
        }
        project.setSlug(candidate);
        project.setProblem(problem);
        project.setSolution(solution);
        project.setKeyFeatures(keyFeatures);
        project.setArchitecture(architecture);
        project.setChallenges(challenges);
        project.setLearnings(learnings);
        project.setCaseStudyPublished(project.isPublished());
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
