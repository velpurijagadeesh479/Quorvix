package com.quorvix.usage.service;

import com.quorvix.usage.dto.ActivityLogDto;
import com.quorvix.usage.entity.ActivityLog;
import com.quorvix.usage.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ActivityLogService {

    private final ActivityLogRepository repository;

    public List<ActivityLogDto> getAllActivity() {
        return repository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public ActivityLogDto recordActivity(ActivityLogDto dto) {
        String logTime = dto.getTime() != null ? dto.getTime() : Instant.now().toString();
        ActivityLog log = ActivityLog.builder()
                .action(dto.getAction())
                .target(dto.getTarget())
                .time(logTime)
                .userId(dto.getUserId())
                .build();
        return mapToDto(repository.save(log));
    }

    private ActivityLogDto mapToDto(ActivityLog log) {
        return ActivityLogDto.builder()
                .id(log.getId() != null ? log.getId().toString() : null)
                .action(log.getAction())
                .target(log.getTarget())
                .time(log.getTime())
                .userId(log.getUserId())
                .build();
    }
}
