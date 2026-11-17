package com.quorvix.access.service;

import com.quorvix.access.dto.AccessVerifyRequest;
import com.quorvix.access.dto.AccessVerifyResponse;
import com.quorvix.access.dto.EntitlementCreateRequest;
import com.quorvix.access.enums.EntitlementSource;
import com.quorvix.access.enums.SubscriptionStatus;
import com.quorvix.access.entity.SubscriptionPlan;
import com.quorvix.access.entity.UserSubscription;
import com.quorvix.access.enums.PlanTier;
import com.quorvix.access.repository.AccessLogRepository;
import com.quorvix.access.repository.EntitlementRepository;
import com.quorvix.access.repository.SubscriptionPlanRepository;
import com.quorvix.access.repository.UserSubscriptionRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
@ActiveProfiles("test")
public class AccessVerificationServiceTest {

    @Autowired
    private AccessVerificationService accessVerificationService;

    @Autowired
    private EntitlementService entitlementService;

    @Autowired
    private SubscriptionPlanRepository planRepository;

    @Autowired
    private UserSubscriptionRepository subscriptionRepository;

    @Autowired
    private AccessLogRepository accessLogRepository;

    @BeforeEach
    void setUp() {
        // Clean up repositories for isolated tests
        accessLogRepository.deleteAll();
        subscriptionRepository.deleteAll();
        planRepository.deleteAll();
    }

    @Test
    void shouldAllowFreeContent() {
        AccessVerifyRequest request = new AccessVerifyRequest(1L, 100L, "127.0.0.1", "curl", "fp-1", "FREE");
        AccessVerifyResponse response = accessVerificationService.verifyAccess(request);

        assertTrue(response.isAllowed());
        assertTrue(response.isViewOnly());
        assertTrue(response.isWatermarkRequired());
        assertEquals(1, accessLogRepository.findAll().size());
    }

    @Test
    void shouldAllowWhenEntitlementExists() {
        EntitlementCreateRequest entitlementReq = new EntitlementCreateRequest();
        entitlementReq.setUserId(2L);
        entitlementReq.setContentItemId(200L);
        entitlementReq.setGrantedBy(EntitlementSource.INDIVIDUAL);
        entitlementReq.setViewOnly(false);
        entitlementReq.setDownloadAllowed(true);
        entitlementReq.setWatermarkRequired(false);
        entitlementReq.setValidUntil(LocalDateTime.now().plusDays(10));
        
        entitlementService.grantEntitlement(entitlementReq);

        AccessVerifyRequest request = new AccessVerifyRequest(2L, 200L, "127.0.0.1", "curl", "fp-2", "PREMIUM");
        AccessVerifyResponse response = accessVerificationService.verifyAccess(request);

        assertTrue(response.isAllowed());
        assertFalse(response.isViewOnly());
        assertFalse(response.isWatermarkRequired());
    }

    @Test
    void shouldAllowPremiumContentForPremiumUser() {
        SubscriptionPlan premium = SubscriptionPlan.builder()
                .name("Premium")
                .slug("premium")
                .tier(PlanTier.PREMIUM)
                .price(BigDecimal.valueOf(24.99))
                .durationDays(30)
                .active(true)
                .build();
        planRepository.save(premium);

        UserSubscription sub = UserSubscription.builder()
                .userId(3L)
                .plan(premium)
                .status(SubscriptionStatus.ACTIVE)
                .startedAt(LocalDateTime.now())
                .expiresAt(LocalDateTime.now().plusDays(30))
                .autoRenew(true)
                .build();
        subscriptionRepository.save(sub);

        AccessVerifyRequest request = new AccessVerifyRequest(3L, 300L, "127.0.0.1", "curl", "fp-3", "PREMIUM");
        AccessVerifyResponse response = accessVerificationService.verifyAccess(request);

        assertTrue(response.isAllowed());
        assertFalse(response.isWatermarkRequired());
    }

    @Test
    void shouldDenyPremiumContentForBasicUser() {
        SubscriptionPlan basic = SubscriptionPlan.builder()
                .name("Basic")
                .slug("basic")
                .tier(PlanTier.BASIC)
                .price(BigDecimal.valueOf(9.99))
                .durationDays(30)
                .active(true)
                .build();
        planRepository.save(basic);

        UserSubscription sub = UserSubscription.builder()
                .userId(4L)
                .plan(basic)
                .status(SubscriptionStatus.ACTIVE)
                .startedAt(LocalDateTime.now())
                .expiresAt(LocalDateTime.now().plusDays(30))
                .autoRenew(true)
                .build();
        subscriptionRepository.save(sub);

        AccessVerifyRequest request = new AccessVerifyRequest(4L, 400L, "127.0.0.1", "curl", "fp-4", "PREMIUM");
        AccessVerifyResponse response = accessVerificationService.verifyAccess(request);

        assertFalse(response.isAllowed());
        assertNotNull(response.getDenialReason());
    }
}
