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
public class ReadingSessionDto {
    private Long id;
    private Long userId;
    private Long contentItemId;
    private LocalDateTime sessionStart;
    private LocalDateTime sessionEnd;
    private Integer durationSeconds;
    private String deviceType;
    private String browser;
    private String ipAddress;
    private LocalDateTime createdAt;
}
