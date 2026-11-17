package com.quorvix.access.dto;
import com.quorvix.access.enums.PlanTier;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class SubscriptionPlanDto {
    private Long id;
    private String name;
    private String slug;
    private String description;
    private Integer priceMonthly;
    private java.util.List<String> features;
    private PlanTier tier;
    private BigDecimal price;
    private Integer durationDays;
    private Integer maxDownloadsPerMonth;
    private Integer concurrentDevices;
    private Boolean active;
}