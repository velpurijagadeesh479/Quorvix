package com.quorvix.usage.controller;

import com.quorvix.usage.entity.PlatformSettings;
import com.quorvix.usage.repository.PlatformSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usage/settings")
@RequiredArgsConstructor
public class PlatformSettingsController {

    private final PlatformSettingsRepository repository;

    @GetMapping
    public ResponseEntity<PlatformSettings> getSettings() {
        PlatformSettings settings = repository.findById(1L).orElseGet(() ->
                repository.save(PlatformSettings.builder()
                        .id(1L)
                        .platformName("Quorvix")
                        .supportEmail("support@quorvix.com")
                        .maintenance(false)
                        .build()));
        return ResponseEntity.ok(settings);
    }

    @PostMapping
    public ResponseEntity<PlatformSettings> updateSettings(@RequestBody PlatformSettings settings) {
        settings.setId(1L);
        return ResponseEntity.ok(repository.save(settings));
    }
}
