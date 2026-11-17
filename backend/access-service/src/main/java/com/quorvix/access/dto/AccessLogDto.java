package com.quorvix.access.dto;
import com.quorvix.access.enums.AccessAction;
import com.quorvix.access.enums.AccessResult;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AccessLogDto {
    private Long id;
    private Long userId;
    private Long contentItemId;
    private AccessAction action;
    private String ipAddress;
    private String userAgent;
    private String deviceFingerprint;
    private AccessResult result;
    private String denialReason;
    private LocalDateTime createdAt;
}