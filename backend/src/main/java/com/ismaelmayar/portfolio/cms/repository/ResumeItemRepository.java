package com.ismaelmayar.portfolio.cms.repository;

import com.ismaelmayar.portfolio.cms.entity.ResumeItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ResumeItemRepository extends JpaRepository<ResumeItem, Long> {
    Optional<ResumeItem> findFirstByActiveTrueOrderByUpdatedAtDesc();

    List<ResumeItem> findAllByOrderByCreatedAtDesc();
}
