package com.quorvix.access.entity;
import com.quorvix.access.enums.PlanTier;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "subscription_plans")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class SubscriptionPlan {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String slug;
    private String description;

    @Column(name = "price_monthly")
    private Integer priceMonthly;

    @Column(columnDefinition = "TEXT")
    private String featuresText;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private PlanTier tier = PlanTier.BASIC;

    @Builder.Default
    private BigDecimal price = BigDecimal.ZERO;

    @Column(name = "duration_days")
    @Builder.Default
    private Integer durationDays = 30;

    @Column(name = "max_downloads_per_month")
    @Builder.Default
    private Integer maxDownloadsPerMonth = 100;

    @Column(name = "concurrent_devices")
    @Builder.Default
    private Integer concurrentDevices = 5;

    @Builder.Default
    private Boolean active = true;
    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}