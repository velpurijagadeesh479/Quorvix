package com.quorvix.access.repository;
import com.quorvix.access.entity.AccessLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.time.LocalDateTime;
import java.util.List;

public interface AccessLogRepository extends JpaRepository<AccessLog, Long> {
    Page<AccessLog> findByUserId(Long userId, Pageable pageable);
    
    @Query("SELECT COUNT(DISTINCT a.contentItemId) FROM AccessLog a WHERE a.ipAddress = :ipAddress AND a.createdAt > :since")
    long countDistinctContentItemsByIpAddressSince(String ipAddress, LocalDateTime since);
}