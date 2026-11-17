package com.quorvix.usage.repository;

import com.quorvix.usage.entity.EngagementMetrics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EngagementMetricsRepository extends JpaRepository<EngagementMetrics, Long> {
    Optional<EngagementMetrics> findByUserId(Long userId);
}
