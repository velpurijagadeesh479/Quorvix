package com.quorvix.access.dto;
import com.quorvix.access.enums.EntitlementSource;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class EntitlementCreateRequest {
    private Long userId;
    private Long contentItemId;
    private EntitlementSource grantedBy;
    private Boolean viewOnly;
    private Boolean downloadAllowed;
    private Boolean watermarkRequired;
    private LocalDateTime validUntil;
}