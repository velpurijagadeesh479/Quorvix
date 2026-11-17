package com.quorvix.usage.config;

import com.quorvix.usage.entity.PlatformSettings;
import com.quorvix.usage.repository.ActivityLogRepository;
import com.quorvix.usage.repository.PlatformSettingsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class UsageDataSeeder implements CommandLineRunner {

    private final ActivityLogRepository activityLogRepository;
    private final PlatformSettingsRepository platformSettingsRepository;

    @Override
    public void run(String... args) {
        if (!platformSettingsRepository.existsById(1L)) {
            platformSettingsRepository.save(PlatformSettings.builder()
                    .id(1L)
                    .platformName("Quorvix")
                    .supportEmail("support@quorvix.com")
                    .maintenance(false)
                    .build());
            log.info("Default platform settings configured.");
        }
        log.info("UsageDataSeeder: No fake activity logs seeded.");
    }
}
