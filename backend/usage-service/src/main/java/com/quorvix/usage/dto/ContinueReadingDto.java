package com.quorvix.usage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContinueReadingDto {
    private Long contentItemId;
    private Integer currentPage;
    private Integer totalPages;
    private BigDecimal progressPercent;
    private LocalDateTime lastReadAt;
}
