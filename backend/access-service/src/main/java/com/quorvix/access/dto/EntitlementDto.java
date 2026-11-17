package com.quorvix.access.dto;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class EntitlementDto {
    private Long id;
    private Long userId;
    private Long contentItemId;
    private Boolean viewOnly;
    private Boolean downloadAllowed;
    private Boolean watermarkRequired;
    private LocalDateTime validFrom;
    private LocalDateTime validUntil;
}