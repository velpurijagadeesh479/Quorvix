package com.quorvix.access.config;

import com.quorvix.access.entity.SubscriptionPlan;
import com.quorvix.access.enums.PlanTier;
import com.quorvix.access.repository.SubscriptionPlanRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class AccessDataSeeder implements CommandLineRunner {

    private final SubscriptionPlanRepository repository;

    @Override
    public void run(String... args) {
        // If repository is empty or only has the old friend plans, seed the UI plans!
        boolean hasUiPlans = repository.findBySlug("reader").isPresent();
        if (!hasUiPlans) {
            log.info("Seeding Quorvix UI subscription plans...");

            repository.save(SubscriptionPlan.builder()
                    .name("Reader")
                    .slug("reader")
                    .description("For personal reading.")
                    .priceMonthly(829)
                    .price(BigDecimal.valueOf(829))
                    .featuresText("Web reader\nReading history\nAccount preferences")
                    .tier(PlanTier.FREE)
                    .durationDays(30)
                    .maxDownloadsPerMonth(10)
                    .concurrentDevices(2)
                    .active(true)
                    .build());

            repository.save(SubscriptionPlan.builder()
                    .name("Scholar")
                    .slug("scholar")
                    .description("For independent research.")
                    .priceMonthly(2079)
                    .price(BigDecimal.valueOf(2079))
                    .featuresText("Everything in Reader\nCitation notes\nResearch collections")
                    .tier(PlanTier.BASIC)
                    .durationDays(30)
                    .maxDownloadsPerMonth(50)
                    .concurrentDevices(5)
                    .active(true)
                    .build());

            repository.save(SubscriptionPlan.builder()
                    .name("Institution")
                    .slug("institution")
                    .description("For teams and libraries.")
                    .priceMonthly(7499)
                    .price(BigDecimal.valueOf(7499))
                    .featuresText("Team access\nAdmin controls\nUsage reports")
                    .tier(PlanTier.PREMIUM)
                    .durationDays(365)
                    .maxDownloadsPerMonth(500)
                    .concurrentDevices(25)
                    .active(true)
                    .build());

            log.info("Successfully seeded Reader, Scholar, and Institution plans.");
        }
    }
}
