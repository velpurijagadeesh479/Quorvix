package com.quorvix.usage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentEngagementDto {
    private Long contentItemId;
    private Long totalSessions;
    private Long totalReadingTimeSeconds;
    private Long uniqueReaders;
    private BigDecimal avgProgressPercent;
}
