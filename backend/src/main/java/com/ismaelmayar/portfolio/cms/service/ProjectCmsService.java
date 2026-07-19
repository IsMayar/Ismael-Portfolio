package com.ismaelmayar.portfolio.cms.service;

import com.ismaelmayar.portfolio.cms.dto.ProjectRequest;
import com.ismaelmayar.portfolio.cms.dto.ProjectResponse;
import com.ismaelmayar.portfolio.cms.entity.Project;
import com.ismaelmayar.portfolio.cms.repository.ProjectRepository;
import com.ismaelmayar.portfolio.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;
import java.util.List;
import java.util.Locale;

@Service
public class ProjectCmsService {

    private final ProjectRepository projectRepository;

    public ProjectCmsService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> findPublished() {
        return projectRepository.findByPublishedTrueOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> findFeatured() {
        return projectRepository.findByPublishedTrueAndFeaturedTrueOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> findAll() {
        return projectRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProjectResponse findById(Long id) {
        return toResponse(getProject(id));
    }

    @Transactional(readOnly = true)
    public ProjectResponse findPublishedCaseStudy(String slug) {
        return projectRepository.findBySlugAndPublishedTrueAndCaseStudyPublishedTrue(slug.toLowerCase(Locale.ROOT))
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Project case study not found."));
    }

    @Transactional
    public ProjectResponse create(ProjectRequest request) {
        Project project = new Project(
                clean(request.title()),
                clean(request.shortDescription()),
                clean(request.fullDescription()),
                cleanTechnologies(request.technologies()),
                cleanNullable(request.imageUrl()),
                cleanNullable(request.githubUrl()),
                cleanNullable(request.liveDemoUrl()),
                Boolean.TRUE.equals(request.featured()),
                request.published() == null || request.published(),
                resolveSlug(request.slug(), request.title(), null),
                cleanNullable(request.problem()),
                cleanNullable(request.solution()),
                cleanList(request.keyFeatures()),
                cleanNullable(request.architecture()),
                cleanNullable(request.challenges()),
                cleanNullable(request.learnings()),
                Boolean.TRUE.equals(request.caseStudyPublished())
        );

        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public ProjectResponse update(Long id, ProjectRequest request) {
        Project project = getProject(id);
        project.setTitle(clean(request.title()));
        project.setShortDescription(clean(request.shortDescription()));
        project.setFullDescription(clean(request.fullDescription()));
        project.setSlug(resolveSlug(request.slug(), request.title(), id));
        project.setProblem(cleanNullable(request.problem()));
        project.setSolution(cleanNullable(request.solution()));
        project.setKeyFeatures(cleanList(request.keyFeatures()));
        project.setArchitecture(cleanNullable(request.architecture()));
        project.setChallenges(cleanNullable(request.challenges()));
        project.setLearnings(cleanNullable(request.learnings()));
        project.setTechnologies(cleanTechnologies(request.technologies()));
        project.setImageUrl(cleanNullable(request.imageUrl()));
        project.setGithubUrl(cleanNullable(request.githubUrl()));
        project.setLiveDemoUrl(cleanNullable(request.liveDemoUrl()));
        project.setFeatured(Boolean.TRUE.equals(request.featured()));
        project.setPublished(Boolean.TRUE.equals(request.published()));
        project.setCaseStudyPublished(Boolean.TRUE.equals(request.caseStudyPublished()));
        return toResponse(project);
    }

    @Transactional
    public ProjectResponse publish(Long id) {
        Project project = getProject(id);
        project.setPublished(true);
        return toResponse(project);
    }

    @Transactional
    public ProjectResponse unpublish(Long id) {
        Project project = getProject(id);
        project.setPublished(false);
        return toResponse(project);
    }

    @Transactional
    public void delete(Long id) {
        projectRepository.delete(getProject(id));
    }

    private Project getProject(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found."));
    }

    private ProjectResponse toResponse(Project project) {
        return new ProjectResponse(
                project.getId(),
                project.getTitle(),
                project.getShortDescription(),
                project.getFullDescription(),
                project.getSlug(),
                project.getProblem(),
                project.getSolution(),
                project.getKeyFeatures(),
                project.getArchitecture(),
                project.getChallenges(),
                project.getLearnings(),
                project.getTechnologies(),
                project.getImageUrl(),
                project.getGithubUrl(),
                project.getLiveDemoUrl(),
                project.isFeatured(),
                project.isPublished(),
                project.isCaseStudyPublished(),
                project.getCreatedAt(),
                project.getUpdatedAt()
        );
    }

    private List<String> cleanTechnologies(List<String> technologies) {
        return technologies.stream()
                .map(this::clean)
                .filter(value -> !value.isBlank())
                .distinct()
                .toList();
    }

    private List<String> cleanList(List<String> values) {
        if (values == null) {
            return List.of();
        }

        return values.stream()
                .filter(value -> value != null && !value.isBlank())
                .map(String::trim)
                .distinct()
                .toList();
    }

    private String resolveSlug(String requestedSlug, String title, Long currentProjectId) {
        String baseSlug = slugify(requestedSlug == null || requestedSlug.isBlank() ? title : requestedSlug);
        String candidate = baseSlug;
        int suffix = 2;

        while (currentProjectId == null
                ? projectRepository.existsBySlug(candidate)
                : projectRepository.existsBySlugAndIdNot(candidate, currentProjectId)) {
            candidate = baseSlug + "-" + suffix;
            suffix++;
        }

        return candidate;
    }

    private String slugify(String value) {
        String normalized = Normalizer.normalize(value, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");

        return normalized.isBlank() ? "project" : normalized;
    }

    private String clean(String value) {
        return value.trim();
    }

    private String cleanNullable(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
