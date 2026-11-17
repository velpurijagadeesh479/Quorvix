package com.quorvix.usage.service;

import com.quorvix.usage.dto.ContinueReadingDto;
import com.quorvix.usage.dto.ReadingProgressDto;
import com.quorvix.usage.dto.ReadingProgressUpdateRequest;
import com.quorvix.usage.entity.ReadingProgress;
import com.quorvix.usage.exception.ProgressNotFoundException;
import com.quorvix.usage.repository.ReadingProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReadingProgressService {

    private final ReadingProgressRepository progressRepository;
    private final EngagementMetricsService metricsService;

    @Transactional
    public ReadingProgressDto updateProgress(ReadingProgressUpdateRequest request) {
        ReadingProgress progress = progressRepository.findByUserIdAndContentItemId(request.getUserId(), request.getContentItemId())
                .orElseGet(() -> {
                    metricsService.incrementItemsOpened(request.getUserId());
                    return ReadingProgress.builder()
                            .userId(request.getUserId())
                            .contentItemId(request.getContentItemId())
                            .build();
                });

        progress.setCurrentPage(request.getCurrentPage());
        progress.setTotalPages(request.getTotalPages());
        
        if (request.getTotalPages() > 0) {
            BigDecimal percent = BigDecimal.valueOf(request.getCurrentPage())
                    .multiply(BigDecimal.valueOf(100))
                    .divide(BigDecimal.valueOf(request.getTotalPages()), 2, RoundingMode.HALF_UP);
            
            // Check if newly completed
            if (percent.compareTo(BigDecimal.valueOf(100)) >= 0 && 
                progress.getProgressPercent().compareTo(BigDecimal.valueOf(100)) < 0) {
                metricsService.incrementItemsCompleted(request.getUserId());
                percent = BigDecimal.valueOf(100);
            }
            
            progress.setProgressPercent(percent);
        }
        
        progress.setLastReadAt(LocalDateTime.now());
        
        return mapToDto(progressRepository.save(progress));
    }

    public ReadingProgressDto getUserProgress(Long userId, Long contentItemId) {
        ReadingProgress progress = progressRepository.findByUserIdAndContentItemId(userId, contentItemId)
                .orElseThrow(() -> new ProgressNotFoundException("Progress not found for user " + userId + " and content " + contentItemId));
        return mapToDto(progress);
    }

    public List<ContinueReadingDto> getContinueReading(Long userId) {
        return progressRepository.findByUserIdOrderByLastReadAtDesc(userId, PageRequest.of(0, 5))
                .stream()
                .filter(p -> p.getProgressPercent().compareTo(BigDecimal.valueOf(100)) < 0)
                .map(p -> ContinueReadingDto.builder()
                        .contentItemId(p.getContentItemId())
                        .currentPage(p.getCurrentPage())
                        .totalPages(p.getTotalPages())
                        .progressPercent(p.getProgressPercent())
                        .lastReadAt(p.getLastReadAt())
                        .build())
                .collect(Collectors.toList());
    }

    @Transactional
    public ReadingProgressDto markCompleted(Long userId, Long contentItemId) {
        ReadingProgress progress = progressRepository.findByUserIdAndContentItemId(userId, contentItemId)
                .orElseThrow(() -> new ProgressNotFoundException("Progress not found"));
                
        if (progress.getProgressPercent().compareTo(BigDecimal.valueOf(100)) < 0) {
            metricsService.incrementItemsCompleted(userId);
        }
        
        progress.setCurrentPage(progress.getTotalPages());
        progress.setProgressPercent(BigDecimal.valueOf(100));
        progress.setLastReadAt(LocalDateTime.now());
        
        return mapToDto(progressRepository.save(progress));
    }

    private ReadingProgressDto mapToDto(ReadingProgress progress) {
        return ReadingProgressDto.builder()
                .id(progress.getId())
                .userId(progress.getUserId())
                .contentItemId(progress.getContentItemId())
                .currentPage(progress.getCurrentPage())
                .totalPages(progress.getTotalPages())
                .progressPercent(progress.getProgressPercent())
                .lastReadAt(progress.getLastReadAt())
                .createdAt(progress.getCreatedAt())
                .updatedAt(progress.getUpdatedAt())
                .build();
    }
}
