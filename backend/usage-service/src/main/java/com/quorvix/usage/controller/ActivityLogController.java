package com.quorvix.usage.controller;

import com.quorvix.usage.dto.ActivityLogDto;
import com.quorvix.usage.service.ActivityLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usage/activity")
@RequiredArgsConstructor
public class ActivityLogController {

    private final ActivityLogService service;

    @GetMapping
    public ResponseEntity<List<ActivityLogDto>> getAllActivity() {
        return ResponseEntity.ok(service.getAllActivity());
    }

    @PostMapping
    public ResponseEntity<ActivityLogDto> recordActivity(@RequestBody ActivityLogDto dto) {
        return new ResponseEntity<>(service.recordActivity(dto), HttpStatus.CREATED);
    }
}
