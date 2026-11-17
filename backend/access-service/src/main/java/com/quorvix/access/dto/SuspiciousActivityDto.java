package com.quorvix.access.dto;
import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class SuspiciousActivityDto {
    private Long userId;
    private String ipAddress;
    private long accessCount;
    private int timeWindowMinutes;
    private String flagReason;
}