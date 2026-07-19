package com.ismaelmayar.portfolio.cms.repository;

import com.ismaelmayar.portfolio.cms.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByPublishedTrueOrderByCreatedAtDesc();

    List<Project> findByPublishedTrueAndFeaturedTrueOrderByCreatedAtDesc();

    List<Project> findAllByOrderByCreatedAtDesc();

    Optional<Project> findBySlugAndPublishedTrueAndCaseStudyPublishedTrue(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
