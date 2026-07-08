package com.ismaelmayar.portfolio.cms.repository;

import com.ismaelmayar.portfolio.cms.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByPublishedTrueOrderByCreatedAtDesc();

    List<Project> findByPublishedTrueAndFeaturedTrueOrderByCreatedAtDesc();

    List<Project> findAllByOrderByCreatedAtDesc();
}
