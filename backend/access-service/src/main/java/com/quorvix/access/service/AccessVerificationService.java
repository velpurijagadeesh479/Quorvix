package com.quorvix.access.service;
import com.quorvix.access.dto.AccessVerifyRequest;
import com.quorvix.access.dto.AccessVerifyResponse;
import com.quorvix.access.entity.AccessLog;
import com.quorvix.access.entity.Entitlement;
import com.quorvix.access.entity.UserSubscription;
import com.quorvix.access.enums.AccessAction;
import com.quorvix.access.enums.AccessResult;
import com.quorvix.access.enums.PlanTier;
import com.quorvix.access.enums.SubscriptionStatus;
import com.quorvix.access.repository.AccessLogRepository;
import com.quorvix.access.repository.UserSubscriptionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AccessVerificationService {
    
    private final UserSubscriptionRepository subscriptionRepository;
    private final EntitlementService entitlementService;
    private final AccessLogRepository accessLogRepository;

    @Transactional
    public AccessVerifyResponse verifyAccess(AccessVerifyRequest request) {
        log.info("Verifying access for user {} content {}", request.getUserId(), request.getContentItemId());
        
        // 1. Suspicious check
        if (request.getIpAddress() != null) {
            long distinctItems = accessLogRepository.countDistinctContentItemsByIpAddressSince(
                request.getIpAddress(), LocalDateTime.now().minusMinutes(10));
            if (distinctItems > 50) {
                logAccess(request, AccessResult.DENIED, AccessAction.SUSPICIOUS, "Exceeded 50 items per 10min");
                return AccessVerifyResponse.builder().allowed(false).denialReason("Suspicious activity detected").build();
            }
        }

        // 2. Free content check
        if ("FREE".equalsIgnoreCase(request.getRequiredTier())) {
            logAccess(request, AccessResult.ALLOWED, AccessAction.VIEW, null);
            return AccessVerifyResponse.builder().allowed(true).viewOnly(true).watermarkRequired(true).userId(request.getUserId()).build();
        }

        // 3. Entitlement check
        Optional<Entitlement> entitlementOpt = entitlementService.checkEntitlement(request.getUserId(), request.getContentItemId());
        if (entitlementOpt.isPresent()) {
            Entitlement e = entitlementOpt.get();
            logAccess(request, AccessResult.ALLOWED, AccessAction.VIEW, null);
            return AccessVerifyResponse.builder()
                .allowed(true)
                .viewOnly(e.getViewOnly())
                .watermarkRequired(e.getWatermarkRequired())
                .userId(request.getUserId())
                .build();
        }

        // 4. Subscription check
        Optional<UserSubscription> subOpt = subscriptionRepository.findByUserIdAndStatus(request.getUserId(), SubscriptionStatus.ACTIVE);
        if (subOpt.isPresent()) {
            PlanTier tier = subOpt.get().getPlan().getTier();
            boolean allowed = false;
            
            if ("SUBSCRIBER".equalsIgnoreCase(request.getRequiredTier()) && (tier == PlanTier.BASIC || tier == PlanTier.PREMIUM)) {
                allowed = true;
            } else if ("PREMIUM".equalsIgnoreCase(request.getRequiredTier()) && tier == PlanTier.PREMIUM) {
                allowed = true;
            }

            if (allowed) {
                logAccess(request, AccessResult.ALLOWED, AccessAction.VIEW, null);
                return AccessVerifyResponse.builder()
                    .allowed(true)
                    .viewOnly(false)
                    .watermarkRequired(tier == PlanTier.BASIC)
                    .userId(request.getUserId())
                    .build();
            }
        }

        // Denied
        logAccess(request, AccessResult.DENIED, AccessAction.DENIED, "Insufficient tier or no entitlement");
        return AccessVerifyResponse.builder().allowed(false).denialReason("Access denied").build();
    }

    private void logAccess(AccessVerifyRequest req, AccessResult result, AccessAction action, String reason) {
        AccessLog logEntry = AccessLog.builder()
            .userId(req.getUserId())
            .contentItemId(req.getContentItemId())
            .action(action)
            .ipAddress(req.getIpAddress())
            .userAgent(req.getUserAgent())
            .deviceFingerprint(req.getDeviceFingerprint())
            .result(result)
            .denialReason(reason)
            .build();
        accessLogRepository.save(logEntry);
    }
}