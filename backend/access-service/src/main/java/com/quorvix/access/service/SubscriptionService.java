package com.quorvix.access.service;
import com.quorvix.access.dto.UserSubscriptionDto;
import com.quorvix.access.dto.SubscriptionPlanDto;
import com.quorvix.access.entity.SubscriptionPlan;
import com.quorvix.access.entity.UserSubscription;
import com.quorvix.access.enums.SubscriptionStatus;
import com.quorvix.access.exception.AlreadySubscribedException;
import com.quorvix.access.exception.PlanNotFoundException;
import com.quorvix.access.exception.SubscriptionNotFoundException;
import com.quorvix.access.repository.SubscriptionPlanRepository;
import com.quorvix.access.repository.UserSubscriptionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class SubscriptionService {
    private final UserSubscriptionRepository subscriptionRepository;
    private final SubscriptionPlanRepository planRepository;

    @Transactional
    public UserSubscriptionDto subscribe(Long userId, String planSlug) {
        SubscriptionPlan plan = planRepository.findBySlug(planSlug)
            .orElseThrow(() -> new PlanNotFoundException("Plan not found: " + planSlug));

        // If user already has an active subscription, update or replace it
        subscriptionRepository.findByUserIdAndStatus(userId, SubscriptionStatus.ACTIVE)
            .ifPresent(existing -> {
                existing.setStatus(SubscriptionStatus.CANCELLED);
                subscriptionRepository.save(existing);
            });
        
        UserSubscription sub = UserSubscription.builder()
            .userId(userId)
            .plan(plan)
            .status(SubscriptionStatus.ACTIVE)
            .startedAt(LocalDateTime.now())
            .expiresAt(LocalDateTime.now().plusDays(plan.getDurationDays() != null ? plan.getDurationDays() : 30))
            .autoRenew(false)
            .build();
            
        return mapToDto(subscriptionRepository.save(sub));
    }

    public UserSubscriptionDto getUserSubscription(Long userId) {
        return subscriptionRepository.findByUserIdAndStatus(userId, SubscriptionStatus.ACTIVE)
            .map(this::mapToDto)
            .orElseThrow(() -> new SubscriptionNotFoundException("Active subscription not found"));
    }

    @Transactional
    public void cancelSubscription(Long userId) {
        UserSubscription sub = subscriptionRepository.findByUserIdAndStatus(userId, SubscriptionStatus.ACTIVE)
            .orElseThrow(() -> new SubscriptionNotFoundException("Active subscription not found"));
        sub.setStatus(SubscriptionStatus.CANCELLED);
        subscriptionRepository.save(sub);
    }

    public boolean isUserSubscribed(Long userId) {
        return subscriptionRepository.findByUserIdAndStatus(userId, SubscriptionStatus.ACTIVE).isPresent();
    }

    @Scheduled(fixedRate = 3600000)
    @Transactional
    public void checkAndExpireSubscriptions() {
        log.info("Checking for expired subscriptions...");
        List<UserSubscription> expired = subscriptionRepository.findByStatusAndExpiresAtBefore(
            SubscriptionStatus.ACTIVE, LocalDateTime.now());
        for (UserSubscription sub : expired) {
            sub.setStatus(SubscriptionStatus.EXPIRED);
            subscriptionRepository.save(sub);
        }
        log.info("Expired {} subscriptions", expired.size());
    }

    private UserSubscriptionDto mapToDto(UserSubscription sub) {
        UserSubscriptionDto dto = new UserSubscriptionDto();
        dto.setId(sub.getId());
        dto.setUserId(sub.getUserId());
        dto.setStatus(sub.getStatus());
        dto.setStartedAt(sub.getStartedAt());
        dto.setExpiresAt(sub.getExpiresAt());
        
        SubscriptionPlanDto planDto = new SubscriptionPlanDto();
        planDto.setId(sub.getPlan().getId());
        planDto.setName(sub.getPlan().getName());
        planDto.setSlug(sub.getPlan().getSlug());
        planDto.setTier(sub.getPlan().getTier());
        dto.setPlan(planDto);
        return dto;
    }
}