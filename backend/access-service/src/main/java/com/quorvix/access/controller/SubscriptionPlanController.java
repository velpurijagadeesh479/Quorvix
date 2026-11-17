package com.quorvix.access.controller;
import com.quorvix.access.dto.SubscriptionPlanDto;
import com.quorvix.access.service.SubscriptionPlanService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/access/plans")
@RequiredArgsConstructor
public class SubscriptionPlanController {
    private final SubscriptionPlanService service;

    @GetMapping
    public List<SubscriptionPlanDto> getAllPlans() {
        return service.getAllPlans();
    }

    @GetMapping("/{idOrSlug}")
    public SubscriptionPlanDto getPlanBySlug(@PathVariable String idOrSlug) {
        return service.getPlanByIdOrSlug(idOrSlug);
    }

    @PostMapping
    public SubscriptionPlanDto createPlan(@RequestBody SubscriptionPlanDto dto) {
        return service.createPlan(dto);
    }

    @PutMapping("/{idOrSlug}")
    public SubscriptionPlanDto updatePlan(@PathVariable String idOrSlug, @RequestBody SubscriptionPlanDto dto) {
        return service.updatePlan(idOrSlug, dto);
    }
}