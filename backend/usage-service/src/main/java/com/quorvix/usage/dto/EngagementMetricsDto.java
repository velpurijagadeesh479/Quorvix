package com.quorvix.usage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EngagementMetricsDto {
    private Long id;
    private Long userId;
    private Long totalReadingTimeSeconds;
    private Integer totalItemsOpened;
    private Integer totalItemsCompleted;
    private Integer totalSessions;
    private Integer avgSessionDurationSeconds;
    private LocalDateTime lastActiveAt;
}
