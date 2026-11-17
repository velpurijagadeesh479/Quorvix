package com.quorvix.usage.controller;

import com.quorvix.usage.dto.ReadingSessionDto;
import com.quorvix.usage.dto.ReadingSessionLogRequest;
import com.quorvix.usage.service.ReadingSessionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usage/sessions")
@RequiredArgsConstructor
public class ReadingSessionController {

    private final ReadingSessionService sessionService;

    @PostMapping("/log")
    public ResponseEntity<ReadingSessionDto> logSession(@Valid @RequestBody ReadingSessionLogRequest request) {
        return ResponseEntity.ok(sessionService.logSession(request));
    }

    @PostMapping("/start")
    public ResponseEntity<ReadingSessionDto> startSession(
            @RequestParam Long userId,
            @RequestParam Long contentItemId,
            @RequestParam(required = false) String deviceType,
            @RequestParam(required = false) String browser,
            @RequestParam(required = false) String ipAddress) {
        return ResponseEntity.ok(sessionService.startSession(userId, contentItemId, deviceType, browser, ipAddress));
    }

    @PutMapping("/{sessionId}/end")
    public ResponseEntity<ReadingSessionDto> endSession(
            @PathVariable Long sessionId,
            @RequestParam(required = false) Integer durationSeconds) {
        return ResponseEntity.ok(sessionService.endSession(sessionId, durationSeconds));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Page<ReadingSessionDto>> getUserSessions(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(sessionService.getUserSessions(userId, page, size));
    }

    @GetMapping("/content/{contentItemId}")
    public ResponseEntity<List<ReadingSessionDto>> getContentSessions(@PathVariable Long contentItemId) {
        return ResponseEntity.ok(sessionService.getContentSessions(contentItemId));
    }
}
