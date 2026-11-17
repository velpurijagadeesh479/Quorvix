package com.quorvix.access.entity;
import com.quorvix.access.enums.SubscriptionStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_subscriptions")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class UserSubscription {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_id")
    private Long userId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_id")
    private SubscriptionPlan plan;
    @Enumerated(EnumType.STRING)
    private SubscriptionStatus status;
    @Column(name = "started_at")
    private LocalDateTime startedAt;
    @Column(name = "expires_at")
    private LocalDateTime expiresAt;
    @Column(name = "auto_renew")
    private Boolean autoRenew;
    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}