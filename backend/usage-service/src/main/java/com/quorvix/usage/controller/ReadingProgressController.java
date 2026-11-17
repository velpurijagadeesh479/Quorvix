package com.quorvix.usage.controller;

import com.quorvix.usage.dto.ContinueReadingDto;
import com.quorvix.usage.dto.ReadingProgressDto;
import com.quorvix.usage.dto.ReadingProgressUpdateRequest;
import com.quorvix.usage.service.ReadingProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usage/progress")
@RequiredArgsConstructor
public class ReadingProgressController {

    private final ReadingProgressService progressService;

    @PutMapping({"/", ""})
    public ResponseEntity<ReadingProgressDto> updateProgress(@Valid @RequestBody ReadingProgressUpdateRequest request) {
        return ResponseEntity.ok(progressService.updateProgress(request));
    }

    @GetMapping("/user/{userId}/{contentItemId}")
    public ResponseEntity<ReadingProgressDto> getUserProgress(
            @PathVariable Long userId,
            @PathVariable Long contentItemId) {
        return ResponseEntity.ok(progressService.getUserProgress(userId, contentItemId));
    }

    @GetMapping("/user/{userId}/continue")
    public ResponseEntity<List<ContinueReadingDto>> getContinueReading(@PathVariable Long userId) {
        return ResponseEntity.ok(progressService.getContinueReading(userId));
    }

    @PutMapping("/user/{userId}/{contentItemId}/complete")
    public ResponseEntity<ReadingProgressDto> markCompleted(
            @PathVariable Long userId,
            @PathVariable Long contentItemId) {
        return ResponseEntity.ok(progressService.markCompleted(userId, contentItemId));
    }
}
