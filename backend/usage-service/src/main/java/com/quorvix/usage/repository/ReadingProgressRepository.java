package com.quorvix.usage.repository;

import com.quorvix.usage.entity.ReadingProgress;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReadingProgressRepository extends JpaRepository<ReadingProgress, Long> {
    Optional<ReadingProgress> findByUserIdAndContentItemId(Long userId, Long contentItemId);
    
    List<ReadingProgress> findByUserIdOrderByLastReadAtDesc(Long userId, Pageable pageable);
    
    List<ReadingProgress> findByContentItemId(Long contentItemId);
    
    @Query("SELECT COALESCE(AVG(p.progressPercent), 0) FROM ReadingProgress p WHERE p.contentItemId = :contentItemId")
    Double getAverageProgressForContentItem(Long contentItemId);
}
