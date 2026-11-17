package com.quorvix.access.controller;
import com.quorvix.access.dto.AccessLogPagedResponse;
import com.quorvix.access.dto.SuspiciousActivityDto;
import com.quorvix.access.service.AccessLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/access/logs")
@RequiredArgsConstructor
public class AccessLogController {
    private final AccessLogService service;

    @GetMapping
    public AccessLogPagedResponse getAccessLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam Long userId) {
        return service.getAccessLogs(page, size, userId);
    }

    @GetMapping("/suspicious")
    public List<SuspiciousActivityDto> getSuspiciousActivity() {
        return service.getSuspiciousActivity();
    }

    @GetMapping("/stats")
    public String getAccessStats() {
        return "{}";
    }
}