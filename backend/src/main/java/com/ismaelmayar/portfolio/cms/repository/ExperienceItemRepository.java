package com.ismaelmayar.portfolio.cms.repository;

import com.ismaelmayar.portfolio.cms.entity.ExperienceItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExperienceItemRepository extends JpaRepository<ExperienceItem, Long> {
    List<ExperienceItem> findAllByOrderBySortOrderAscStartDateDesc();
}
