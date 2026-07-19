package com.ismaelmayar.portfolio.analytics.repository;

import com.ismaelmayar.portfolio.analytics.entity.PortfolioEvent;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface PortfolioEventRepository extends JpaRepository<PortfolioEvent, Long> {

    long countByEventType(String eventType);

    @Query("""
            select event.projectSlug as projectSlug, count(event) as viewCount
            from PortfolioEvent event
            where event.eventType = 'project_view' and event.projectSlug is not null
            group by event.projectSlug
            order by count(event) desc
            """)
    List<ProjectViewCount> findMostViewedProjects(Pageable pageable);
}
