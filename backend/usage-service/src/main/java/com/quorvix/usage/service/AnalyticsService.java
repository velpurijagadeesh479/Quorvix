package com.quorvix.usage.service;

import com.quorvix.usage.dto.ContentEngagementDto;
import com.quorvix.usage.dto.EngagementMetricsDto;
import com.quorvix.usage.dto.PlatformStatsDto;
import com.quorvix.usage.repository.ReadingProgressRepository;
import com.quorvix.usage.repository.ReadingSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final ReadingSessionRepository sessionRepository;
    private final ReadingProgressRepository progressRepository;
    private final EngagementMetricsService metricsService;

    public PlatformStatsDto getPlatformStats() {
        Long totalUsers = sessionRepository.countDistinctUsers();
        Long totalSessions = sessionRepository.countTotalSessions();
        Long totalReadingTimeSeconds = sessionRepository.sumTotalReadingTimeSeconds();
        Double avgSessionSeconds = sessionRepository.getAverageSessionDurationSeconds();
        
        return PlatformStatsDto.builder()
                .totalUsers(totalUsers != null ? totalUsers : 0L)
                .totalSessions(totalSessions != null ? totalSessions : 0L)
                .totalReadingTimeHours((totalReadingTimeSeconds != null ? totalReadingTimeSeconds : 0L) / 3600)
                .avgSessionMinutes(avgSessionSeconds != null ? (int)(avgSessionSeconds / 60) : 0)
                .topContentItems(getTopContent(5))
                .build();
    }

    public ContentEngagementDto getContentEngagement(Long contentItemId) {
        List<Object[]> agg = sessionRepository.getContentAggregations();
        
        for (Object[] row : agg) {
            if (row[0].equals(contentItemId)) {
                Double avgProgress = progressRepository.getAverageProgressForContentItem(contentItemId);
                return ContentEngagementDto.builder()
                        .contentItemId(contentItemId)
                        .totalSessions((Long) row[1])
                        .totalReadingTimeSeconds(((Number) row[2]).longValue())
                        .uniqueReaders((Long) row[3])
                        .avgProgressPercent(avgProgress != null ? BigDecimal.valueOf(avgProgress) : BigDecimal.ZERO)
                        .build();
            }
        }
        
        return ContentEngagementDto.builder()
                .contentItemId(contentItemId)
                .totalSessions(0L)
                .totalReadingTimeSeconds(0L)
                .uniqueReaders(0L)
                .avgProgressPercent(BigDecimal.ZERO)
                .build();
    }

    public List<ContentEngagementDto> getTopContent(int limit) {
        List<Object[]> agg = sessionRepository.getContentAggregations();
        List<ContentEngagementDto> results = new ArrayList<>();
        
        for (Object[] row : agg) {
            Long contentId = (Long) row[0];
            results.add(ContentEngagementDto.builder()
                    .contentItemId(contentId)
                    .totalSessions((Long) row[1])
                    .totalReadingTimeSeconds(((Number) row[2]).longValue())
                    .uniqueReaders((Long) row[3])
                    .build());
        }
        
        return results.stream()
                .sorted(Comparator.comparing(ContentEngagementDto::getTotalSessions).reversed())
                .limit(limit)
                .collect(Collectors.toList());
    }

    public EngagementMetricsDto getUserActivity(Long userId) {
        return metricsService.getUserMetrics(userId);
    }

    public Long getActiveUsersCount(int days) {
        return sessionRepository.countDistinctUsersSince(LocalDateTime.now().minusDays(days));
    }
}
