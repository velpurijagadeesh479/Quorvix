package com.quorvix.usage.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReadingSessionLogRequest {
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Content Item ID is required")
    private Long contentItemId;
    
    @NotNull(message = "Duration in seconds is required")
    private Integer durationSeconds;
    
    private String deviceType;
    private String browser;
    private String ipAddress;
}
