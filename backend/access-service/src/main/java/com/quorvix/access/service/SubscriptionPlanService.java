package com.quorvix.access.service;
import com.quorvix.access.dto.SubscriptionPlanDto;
import com.quorvix.access.entity.SubscriptionPlan;
import com.quorvix.access.exception.PlanNotFoundException;
import com.quorvix.access.repository.SubscriptionPlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubscriptionPlanService {
    private final SubscriptionPlanRepository repository;

    public List<SubscriptionPlanDto> getAllPlans() {
        return repository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public SubscriptionPlanDto getPlanByIdOrSlug(String idOrSlug) {
        try {
            Long id = Long.parseLong(idOrSlug);
            return repository.findById(id).map(this::mapToDto)
                .orElseGet(() -> repository.findBySlug(idOrSlug).map(this::mapToDto)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + idOrSlug)));
        } catch (NumberFormatException e) {
            return repository.findBySlug(idOrSlug)
                .map(this::mapToDto)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + idOrSlug));
        }
    }

    public SubscriptionPlanDto createPlan(SubscriptionPlanDto dto) {
        SubscriptionPlan plan = new SubscriptionPlan();
        if (dto.getSlug() == null || dto.getSlug().isBlank()) {
            dto.setSlug(dto.getName().toLowerCase().replaceAll("[^a-z0-9]+", "-"));
        }
        updateEntity(plan, dto);
        return mapToDto(repository.save(plan));
    }

    public SubscriptionPlanDto updatePlan(String idOrSlug, SubscriptionPlanDto dto) {
        SubscriptionPlan plan;
        try {
            Long id = Long.parseLong(idOrSlug);
            plan = repository.findById(id)
                .orElseGet(() -> repository.findBySlug(idOrSlug)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + idOrSlug)));
        } catch (NumberFormatException e) {
            plan = repository.findBySlug(idOrSlug)
                .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + idOrSlug));
        }
        updateEntity(plan, dto);
        return mapToDto(repository.save(plan));
    }

    public void deactivatePlan(String slug) {
        SubscriptionPlan plan = repository.findBySlug(slug)
            .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + slug));
        plan.setActive(false);
        repository.save(plan);
    }

    private void updateEntity(SubscriptionPlan plan, SubscriptionPlanDto dto) {
        if (dto.getName() != null) plan.setName(dto.getName());
        if (dto.getSlug() != null) plan.setSlug(dto.getSlug());
        if (dto.getDescription() != null) plan.setDescription(dto.getDescription());
        if (dto.getPriceMonthly() != null) {
            plan.setPriceMonthly(dto.getPriceMonthly());
            plan.setPrice(BigDecimal.valueOf(dto.getPriceMonthly()));
        } else if (dto.getPrice() != null) {
            plan.setPrice(dto.getPrice());
            plan.setPriceMonthly(dto.getPrice().intValue());
        }
        if (dto.getFeatures() != null) {
            plan.setFeaturesText(String.join("\n", dto.getFeatures()));
        }
        if (dto.getTier() != null) plan.setTier(dto.getTier());
        if (dto.getDurationDays() != null) plan.setDurationDays(dto.getDurationDays());
        if (dto.getMaxDownloadsPerMonth() != null) plan.setMaxDownloadsPerMonth(dto.getMaxDownloadsPerMonth());
        if (dto.getConcurrentDevices() != null) plan.setConcurrentDevices(dto.getConcurrentDevices());
        if (dto.getActive() != null) plan.setActive(dto.getActive());
    }

    private SubscriptionPlanDto mapToDto(SubscriptionPlan plan) {
        SubscriptionPlanDto dto = new SubscriptionPlanDto();
        dto.setId(plan.getId());
        dto.setName(plan.getName());
        dto.setSlug(plan.getSlug());
        dto.setDescription(plan.getDescription());
        dto.setPriceMonthly(plan.getPriceMonthly() != null ? plan.getPriceMonthly() : (plan.getPrice() != null ? plan.getPrice().intValue() : 0));
        dto.setFeatures(plan.getFeaturesText() != null ? java.util.Arrays.asList(plan.getFeaturesText().split("\n")) : java.util.List.of());
        dto.setTier(plan.getTier());
        dto.setPrice(plan.getPrice());
        dto.setDurationDays(plan.getDurationDays());
        dto.setMaxDownloadsPerMonth(plan.getMaxDownloadsPerMonth());
        dto.setConcurrentDevices(plan.getConcurrentDevices());
        dto.setActive(plan.getActive());
        return dto;
    }
}