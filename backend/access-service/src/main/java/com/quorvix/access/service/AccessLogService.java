package com.quorvix.access.service;
import com.quorvix.access.dto.AccessLogDto;
import com.quorvix.access.dto.AccessLogPagedResponse;
import com.quorvix.access.dto.SuspiciousActivityDto;
import com.quorvix.access.entity.AccessLog;
import com.quorvix.access.repository.AccessLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AccessLogService {
    private final AccessLogRepository repository;

    public AccessLogPagedResponse getAccessLogs(int page, int size, Long userId) {
        Page<AccessLog> logs = repository.findByUserId(userId, PageRequest.of(page, size));
        AccessLogPagedResponse res = new AccessLogPagedResponse();
        res.setContent(logs.getContent().stream().map(this::mapToDto).collect(Collectors.toList()));
        res.setPageNumber(logs.getNumber());
        res.setPageSize(logs.getSize());
        res.setTotalElements(logs.getTotalElements());
        res.setTotalPages(logs.getTotalPages());
        res.setLast(logs.isLast());
        return res;
    }

    public List<SuspiciousActivityDto> getSuspiciousActivity() {
        return Collections.emptyList(); // placeholder for future aggregation
    }

    private AccessLogDto mapToDto(AccessLog log) {
        AccessLogDto dto = new AccessLogDto();
        dto.setId(log.getId());
        dto.setUserId(log.getUserId());
        dto.setContentItemId(log.getContentItemId());
        dto.setAction(log.getAction());
        dto.setIpAddress(log.getIpAddress());
        dto.setUserAgent(log.getUserAgent());
        dto.setDeviceFingerprint(log.getDeviceFingerprint());
        dto.setResult(log.getResult());
        dto.setDenialReason(log.getDenialReason());
        dto.setCreatedAt(log.getCreatedAt());
        return dto;
    }
}