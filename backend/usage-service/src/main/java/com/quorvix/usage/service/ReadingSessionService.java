package com.quorvix.usage.service;

import com.quorvix.usage.dto.ReadingSessionDto;
import com.quorvix.usage.dto.ReadingSessionLogRequest;
import com.quorvix.usage.entity.ReadingSession;
import com.quorvix.usage.exception.SessionNotFoundException;
import com.quorvix.usage.repository.ReadingSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReadingSessionService {

    private final ReadingSessionRepository sessionRepository;
    private final EngagementMetricsService metricsService;

    @Transactional
    public ReadingSessionDto logSession(ReadingSessionLogRequest request) {
        ReadingSession session = ReadingSession.builder()
                .userId(request.getUserId())
                .contentItemId(request.getContentItemId())
                .durationSeconds(request.getDurationSeconds())
                .deviceType(request.getDeviceType())
                .browser(request.getBrowser())
                .ipAddress(request.getIpAddress())
                .sessionStart(LocalDateTime.now().minusSeconds(request.getDurationSeconds()))
                .sessionEnd(LocalDateTime.now())
                .build();
                
        ReadingSession saved = sessionRepository.save(session);
        metricsService.updateMetrics(request.getUserId(), request.getDurationSeconds());
        
        return mapToDto(saved);
    }

    public Page<ReadingSessionDto> getUserSessions(Long userId, int page, int size) {
        return sessionRepository.findByUserIdOrderBySessionStartDesc(userId, PageRequest.of(page, size))
                .map(this::mapToDto);
    }

    public List<ReadingSessionDto> getContentSessions(Long contentItemId) {
        return sessionRepository.findByContentItemIdOrderBySessionStartDesc(contentItemId)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public ReadingSessionDto startSession(Long userId, Long contentItemId, String deviceType, String browser, String ipAddress) {
        ReadingSession session = ReadingSession.builder()
                .userId(userId)
                .contentItemId(contentItemId)
                .deviceType(deviceType)
                .browser(browser)
                .ipAddress(ipAddress)
                .sessionStart(LocalDateTime.now())
                .build();
                
        return mapToDto(sessionRepository.save(session));
    }

    @Transactional
    public ReadingSessionDto endSession(Long sessionId, Integer durationSeconds) {
        ReadingSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new SessionNotFoundException("Session not found with ID: " + sessionId));
                
        session.setSessionEnd(LocalDateTime.now());
        if (durationSeconds != null) {
            session.setDurationSeconds(durationSeconds);
            metricsService.updateMetrics(session.getUserId(), durationSeconds);
        }
        
        return mapToDto(sessionRepository.save(session));
    }

    private ReadingSessionDto mapToDto(ReadingSession session) {
        return ReadingSessionDto.builder()
                .id(session.getId())
                .userId(session.getUserId())
                .contentItemId(session.getContentItemId())
                .sessionStart(session.getSessionStart())
                .sessionEnd(session.getSessionEnd())
                .durationSeconds(session.getDurationSeconds())
                .deviceType(session.getDeviceType())
                .browser(session.getBrowser())
                .ipAddress(session.getIpAddress())
                .createdAt(session.getCreatedAt())
                .build();
    }
}
