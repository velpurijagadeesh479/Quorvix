package com.quorvix.access.dto;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AccessVerifyRequest {
    private Long userId;
    private Long contentItemId;
    private String ipAddress;
    private String userAgent;
    private String deviceFingerprint;
    private String requiredTier;
}