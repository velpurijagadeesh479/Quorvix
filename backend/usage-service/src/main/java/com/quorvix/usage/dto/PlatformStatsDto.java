package com.quorvix.usage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PlatformStatsDto {
    private Long totalUsers;
    private Long totalSessions;
    private Long totalReadingTimeHours;
    private Integer avgSessionMinutes;
    private List<ContentEngagementDto> topContentItems;
}
