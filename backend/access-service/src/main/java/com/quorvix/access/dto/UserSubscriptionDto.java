package com.quorvix.access.dto;
import com.quorvix.access.enums.SubscriptionStatus;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class UserSubscriptionDto {
    private Long id;
    private Long userId;
    private SubscriptionPlanDto plan;
    private SubscriptionStatus status;
    private LocalDateTime startedAt;
    private LocalDateTime expiresAt;
}