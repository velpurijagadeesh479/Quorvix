package com.quorvix.usage.controller;

import com.quorvix.usage.dto.ContentEngagementDto;
import com.quorvix.usage.dto.EngagementMetricsDto;
import com.quorvix.usage.dto.PlatformStatsDto;
import com.quorvix.usage.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usage/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/platform")
    public ResponseEntity<PlatformStatsDto> getPlatformStats() {
        return ResponseEntity.ok(analyticsService.getPlatformStats());
    }

    @GetMapping("/content/{contentItemId}")
    public ResponseEntity<ContentEngagementDto> getContentEngagement(@PathVariable Long contentItemId) {
        return ResponseEntity.ok(analyticsService.getContentEngagement(contentItemId));
    }

    @GetMapping("/top-content")
    public ResponseEntity<List<ContentEngagementDto>> getTopContent(@RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(analyticsService.getTopContent(limit));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<EngagementMetricsDto> getUserActivity(@PathVariable Long userId) {
        return ResponseEntity.ok(analyticsService.getUserActivity(userId));
    }

    @GetMapping("/active-users")
    public ResponseEntity<Long> getActiveUsersCount(@RequestParam(defaultValue = "30") int days) {
        return ResponseEntity.ok(analyticsService.getActiveUsersCount(days));
    }

    @GetMapping("/user/{userId}/metrics")
    public ResponseEntity<EngagementMetricsDto> getUserMetrics(@PathVariable Long userId) {
        return ResponseEntity.ok(analyticsService.getUserActivity(userId));
    }
}
