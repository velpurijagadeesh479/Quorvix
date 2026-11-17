package com.quorvix.usage.repository;

import com.quorvix.usage.entity.ReadingSession;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ReadingSessionRepository extends JpaRepository<ReadingSession, Long> {
    Page<ReadingSession> findByUserIdOrderBySessionStartDesc(Long userId, Pageable pageable);
    List<ReadingSession> findByContentItemIdOrderBySessionStartDesc(Long contentItemId);
    
    @Query("SELECT COUNT(DISTINCT r.userId) FROM ReadingSession r")
    Long countDistinctUsers();

    @Query("SELECT COUNT(DISTINCT r.userId) FROM ReadingSession r WHERE r.sessionStart >= :since")
    Long countDistinctUsersSince(LocalDateTime since);

    @Query("SELECT COUNT(r) FROM ReadingSession r")
    Long countTotalSessions();

    @Query("SELECT COALESCE(SUM(r.durationSeconds), 0) FROM ReadingSession r")
    Long sumTotalReadingTimeSeconds();

    @Query("SELECT COALESCE(AVG(r.durationSeconds), 0) FROM ReadingSession r")
    Double getAverageSessionDurationSeconds();
    
    List<ReadingSession> findByUserId(Long userId);
    
    @Query("SELECT r.contentItemId, COUNT(r), COALESCE(SUM(r.durationSeconds), 0), COUNT(DISTINCT r.userId) FROM ReadingSession r GROUP BY r.contentItemId")
    List<Object[]> getContentAggregations();
}
