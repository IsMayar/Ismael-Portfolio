package com.ismaelmayar.portfolio.cms.entity;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, length = 500)
    private String shortDescription;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String fullDescription;

    @Column(unique = true, length = 180)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String problem;

    @Column(columnDefinition = "TEXT")
    private String solution;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_key_features", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "sort_order")
    @Column(name = "feature", nullable = false, length = 300)
    private List<String> keyFeatures = new ArrayList<>();

    @Column(columnDefinition = "TEXT")
    private String architecture;

    @Column(columnDefinition = "TEXT")
    private String challenges;

    @Column(columnDefinition = "TEXT")
    private String learnings;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_technologies", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "sort_order")
    @Column(name = "technology", nullable = false, length = 80)
    private List<String> technologies = new ArrayList<>();

    @Column(length = 1000)
    private String imageUrl;

    @Column(length = 1000)
    private String githubUrl;

    @Column(length = 1000)
    private String liveDemoUrl;

    @Column(nullable = false)
    private boolean featured;

    @Column(nullable = false)
    private boolean published;

    private Boolean caseStudyPublished;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @Column(nullable = false)
    private Instant updatedAt;

    protected Project() {
    }

    public Project(
            String title,
            String shortDescription,
            String fullDescription,
            List<String> technologies,
            String imageUrl,
            String githubUrl,
            String liveDemoUrl,
            boolean featured,
            boolean published
    ) {
        this(
                title,
                shortDescription,
                fullDescription,
                technologies,
                imageUrl,
                githubUrl,
                liveDemoUrl,
                featured,
                published,
                null,
                null,
                null,
                List.of(),
                null,
                null,
                null,
                false
        );
    }

    public Project(
            String title,
            String shortDescription,
            String fullDescription,
            List<String> technologies,
            String imageUrl,
            String githubUrl,
            String liveDemoUrl,
            boolean featured,
            boolean published,
            String slug,
            String problem,
            String solution,
            List<String> keyFeatures,
            String architecture,
            String challenges,
            String learnings,
            boolean caseStudyPublished
    ) {
        this.title = title;
        this.shortDescription = shortDescription;
        this.fullDescription = fullDescription;
        this.technologies = new ArrayList<>(technologies);
        this.imageUrl = imageUrl;
        this.githubUrl = githubUrl;
        this.liveDemoUrl = liveDemoUrl;
        this.featured = featured;
        this.published = published;
        this.slug = slug;
        this.problem = problem;
        this.solution = solution;
        this.keyFeatures = new ArrayList<>(keyFeatures);
        this.architecture = architecture;
        this.challenges = challenges;
        this.learnings = learnings;
        this.caseStudyPublished = caseStudyPublished;
    }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public String getFullDescription() {
        return fullDescription;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getProblem() {
        return problem;
    }

    public void setProblem(String problem) {
        this.problem = problem;
    }

    public String getSolution() {
        return solution;
    }

    public void setSolution(String solution) {
        this.solution = solution;
    }

    public List<String> getKeyFeatures() {
        return keyFeatures;
    }

    public void setKeyFeatures(List<String> keyFeatures) {
        this.keyFeatures = new ArrayList<>(keyFeatures);
    }

    public String getArchitecture() {
        return architecture;
    }

    public void setArchitecture(String architecture) {
        this.architecture = architecture;
    }

    public String getChallenges() {
        return challenges;
    }

    public void setChallenges(String challenges) {
        this.challenges = challenges;
    }

    public String getLearnings() {
        return learnings;
    }

    public void setLearnings(String learnings) {
        this.learnings = learnings;
    }

    public void setFullDescription(String fullDescription) {
        this.fullDescription = fullDescription;
    }

    public List<String> getTechnologies() {
        return technologies;
    }

    public void setTechnologies(List<String> technologies) {
        this.technologies = new ArrayList<>(technologies);
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public String getLiveDemoUrl() {
        return liveDemoUrl;
    }

    public void setLiveDemoUrl(String liveDemoUrl) {
        this.liveDemoUrl = liveDemoUrl;
    }

    public boolean isFeatured() {
        return featured;
    }

    public void setFeatured(boolean featured) {
        this.featured = featured;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public boolean isCaseStudyPublished() {
        return Boolean.TRUE.equals(caseStudyPublished);
    }

    public void setCaseStudyPublished(boolean caseStudyPublished) {
        this.caseStudyPublished = caseStudyPublished;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
