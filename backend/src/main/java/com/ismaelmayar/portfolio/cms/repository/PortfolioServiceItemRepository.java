package com.ismaelmayar.portfolio.cms.repository;

import com.ismaelmayar.portfolio.cms.entity.PortfolioServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PortfolioServiceItemRepository extends JpaRepository<PortfolioServiceItem, Long> {
    List<PortfolioServiceItem> findAllByOrderBySortOrderAscTitleAsc();
}
