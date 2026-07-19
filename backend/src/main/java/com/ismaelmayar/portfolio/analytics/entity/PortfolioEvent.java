package com.ismaelmayar.portfolio.analytics.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.Index;

import java.time.Instant;

@Entity
@Table(
        name = "portfolio_events",
        indexes = {
                @Index(name = "idx_portfolio_events_type", columnList = "eventType"),
                @Index(name = "idx_portfolio_events_project", columnList = "projectSlug")
        }
)
public class PortfolioEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String eventType;

    @Column(nullable = false, length = 500)
    private String page;

    @Column(length = 180)
    private String projectSlug;

    @Column(columnDefinition = "TEXT")
    private String metadata;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected PortfolioEvent() {
    }

    public PortfolioEvent(String eventType, String page, String projectSlug, String metadata) {
        this.eventType = eventType;
        this.page = page;
        this.projectSlug = projectSlug;
        this.metadata = metadata;
    }

    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public String getEventType() {
        return eventType;
    }

    public String getPage() {
        return page;
    }

    public String getProjectSlug() {
        return projectSlug;
    }

    public String getMetadata() {
        return metadata;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
