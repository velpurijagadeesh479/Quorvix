package com.quorvix.content.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AccessVerifyResponse {
    private boolean allowed;
    private boolean viewOnly;
    private boolean watermarkRequired;
    private Long userId;
    private String userEmail;
}
