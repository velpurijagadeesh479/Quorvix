package com.quorvix.usage.service;

import com.quorvix.usage.dto.EngagementMetricsDto;
import com.quorvix.usage.entity.EngagementMetrics;
import com.quorvix.usage.entity.ReadingSession;
import com.quorvix.usage.repository.EngagementMetricsRepository;
import com.quorvix.usage.repository.ReadingSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EngagementMetricsService {

    private final EngagementMetricsRepository metricsRepository;
    private final ReadingSessionRepository sessionRepository;

    public EngagementMetricsDto getUserMetrics(Long userId) {
        EngagementMetrics metrics = metricsRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultMetrics(userId));
        return mapToDto(metrics);
    }

    @Transactional
    public void updateMetrics(Long userId, Integer sessionDurationSeconds) {
        EngagementMetrics metrics = metricsRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultMetrics(userId));
                
        metrics.setTotalReadingTimeSeconds(metrics.getTotalReadingTimeSeconds() + sessionDurationSeconds);
        metrics.setTotalSessions(metrics.getTotalSessions() + 1);
        metrics.setAvgSessionDurationSeconds((int) (metrics.getTotalReadingTimeSeconds() / metrics.getTotalSessions()));
        metrics.setLastActiveAt(LocalDateTime.now());
        
        metricsRepository.save(metrics);
    }
    
    @Transactional
    public void incrementItemsOpened(Long userId) {
        EngagementMetrics metrics = metricsRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultMetrics(userId));
        metrics.setTotalItemsOpened(metrics.getTotalItemsOpened() + 1);
        metricsRepository.save(metrics);
    }
    
    @Transactional
    public void incrementItemsCompleted(Long userId) {
        EngagementMetrics metrics = metricsRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultMetrics(userId));
        metrics.setTotalItemsCompleted(metrics.getTotalItemsCompleted() + 1);
        metricsRepository.save(metrics);
    }

    @Transactional
    public EngagementMetricsDto recalculateMetrics(Long userId) {
        List<ReadingSession> sessions = sessionRepository.findByUserId(userId);
        EngagementMetrics metrics = metricsRepository.findByUserId(userId)
                .orElseGet(() -> createDefaultMetrics(userId));
                
        long totalTime = sessions.stream().mapToLong(ReadingSession::getDurationSeconds).sum();
        int totalSessions = sessions.size();
        int avgDuration = totalSessions > 0 ? (int) (totalTime / totalSessions) : 0;
        
        metrics.setTotalReadingTimeSeconds(totalTime);
        metrics.setTotalSessions(totalSessions);
        metrics.setAvgSessionDurationSeconds(avgDuration);
        
        return mapToDto(metricsRepository.save(metrics));
    }

    private EngagementMetrics createDefaultMetrics(Long userId) {
        return metricsRepository.save(EngagementMetrics.builder()
                .userId(userId)
                .build());
    }

    private EngagementMetricsDto mapToDto(EngagementMetrics metrics) {
        return EngagementMetricsDto.builder()
                .id(metrics.getId())
                .userId(metrics.getUserId())
                .totalReadingTimeSeconds(metrics.getTotalReadingTimeSeconds())
                .totalItemsOpened(metrics.getTotalItemsOpened())
                .totalItemsCompleted(metrics.getTotalItemsCompleted())
                .totalSessions(metrics.getTotalSessions())
                .avgSessionDurationSeconds(metrics.getAvgSessionDurationSeconds())
                .lastActiveAt(metrics.getLastActiveAt())
                .build();
    }
}
