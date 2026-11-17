package com.quorvix.access.dto;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AccessVerifyResponse {
    private boolean allowed;
    private boolean viewOnly;
    private boolean watermarkRequired;
    private Long userId;
    private String userEmail;
    private String denialReason;
}