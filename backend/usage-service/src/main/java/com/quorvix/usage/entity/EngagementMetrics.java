package com.quorvix.usage.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "engagement_metrics")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EngagementMetrics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, unique = true)
    private Long userId;

    @Column(name = "total_reading_time_seconds")
    @Builder.Default
    private Long totalReadingTimeSeconds = 0L;

    @Column(name = "total_items_opened")
    @Builder.Default
    private Integer totalItemsOpened = 0;

    @Column(name = "total_items_completed")
    @Builder.Default
    private Integer totalItemsCompleted = 0;

    @Column(name = "total_sessions")
    @Builder.Default
    private Integer totalSessions = 0;

    @Column(name = "avg_session_duration_seconds")
    @Builder.Default
    private Integer avgSessionDurationSeconds = 0;

    @Column(name = "last_active_at")
    private LocalDateTime lastActiveAt;

    @Column(name = "created_at", updatable = false)
    @CreationTimestamp
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
